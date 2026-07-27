import { useEffect, useRef, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { EXECUTION_GRAPH_NODES } from "../data/industryWorkflows";
import { useInViewPause } from "../hooks/useInViewPause";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { ScrollReveal } from "../components/ScrollReveal";

const BRAND_BLUE = "54, 95, 154";
const BRAND_GOLD = "247, 209, 7";

interface GraphNode {
  id: string;
  label: string;
  type: string;
  x: number;
  y: number;
}

const CONNECTIONS: [number, number][] = [
  [0, 2], [0, 4], [1, 2], [1, 3], [2, 5], [3, 5], [4, 5], [5, 6], [2, 6], [1, 6],
];

export function EnterpriseExecutionGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const { ref: sectionRef, isInView } = useInViewPause<HTMLElement>(0.15);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = theme === "dark";
    let animationId: number;
    let running = true;

    const nodes: GraphNode[] = EXECUTION_GRAPH_NODES.map((n, i) => {
      const angle = (i / EXECUTION_GRAPH_NODES.length) * Math.PI * 2 - Math.PI / 2;
      const radius = 0.32;
      return {
        ...n,
        x: 0.5 + Math.cos(angle) * radius,
        y: 0.5 + Math.sin(angle) * radius,
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!running) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      if (isInView && !reducedMotion) {
        progressRef.current = Math.min(progressRef.current + 0.008, 1);
      } else if (reducedMotion) {
        progressRef.current = 1;
      }

      const progress = progressRef.current;

      for (const [from, to] of CONNECTIONS) {
        const connectionProgress = Math.max(0, Math.min(1, (progress - from * 0.08) * 2));
        if (connectionProgress <= 0) continue;

        const x1 = nodes[from].x * w;
        const y1 = nodes[from].y * h;
        const x2 = nodes[to].x * w;
        const y2 = nodes[to].y * h;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        const cx = x1 + (x2 - x1) * connectionProgress;
        const cy = y1 + (y2 - y1) * connectionProgress;
        ctx.lineTo(cx, cy);
        ctx.strokeStyle = `rgba(${BRAND_GOLD}, ${isDark ? 0.35 : 0.3})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      for (const node of nodes) {
        const nx = node.x * w;
        const ny = node.y * h;
        const isHovered = hoveredNode === node.id;
        const r = isHovered ? 10 : 7;

        ctx.beginPath();
        ctx.arc(nx, ny, r, 0, Math.PI * 2);
        ctx.fillStyle = isHovered
          ? `rgba(${BRAND_GOLD}, 0.9)`
          : isDark
            ? `rgba(${BRAND_GOLD}, 0.55)`
            : `rgba(${BRAND_BLUE}, 0.65)`;
        ctx.fill();

        ctx.font = "600 11px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = isDark ? "#e5e7eb" : "#374151";
        ctx.fillText(node.label, nx, ny + 22);
      }

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const handleResize = () => resize();
    window.addEventListener("resize", handleResize);

    return () => {
      running = false;
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, [theme, isInView, reducedMotion, hoveredNode]);

  const handleCanvasMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) / rect.width;
    const my = (e.clientY - rect.top) / rect.height;

    let found: string | null = null;
    EXECUTION_GRAPH_NODES.forEach((n, i) => {
      const angle = (i / EXECUTION_GRAPH_NODES.length) * Math.PI * 2 - Math.PI / 2;
      const radius = 0.32;
      const nx = 0.5 + Math.cos(angle) * radius;
      const ny = 0.5 + Math.sin(angle) * radius;
      const dist = Math.sqrt((mx - nx) ** 2 + (my - ny) ** 2);
      if (dist < 0.06) found = n.id;
    });
    setHoveredNode(found);
  };

  const hoveredType = EXECUTION_GRAPH_NODES.find((n) => n.id === hoveredNode)?.type;

  return (
    <section
      id="execution-graph"
      ref={sectionRef}
      className="section-padding"
      aria-labelledby="execution-graph-heading"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-center text-sm font-semibold tracking-widest text-primary uppercase">
            Intelligence Layer
          </p>
          <h2
            id="execution-graph-heading"
            className="mt-4 text-center font-heading text-4xl font-bold text-secondary md:text-5xl"
          >
            The Intelligence Layer Behind Execution
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-gray-600 dark:text-gray-300">
            Every workflow creates execution knowledge. Every completed workflow improves the
            intelligence available to future execution.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="relative mt-10 rounded-3xl border border-primary/10 bg-white p-4 dark:border-primary/20 dark:bg-gray-800">
            <canvas
              ref={canvasRef}
              className="h-[320px] w-full cursor-pointer md:h-[400px]"
              onMouseMove={handleCanvasMove}
              onMouseLeave={() => setHoveredNode(null)}
              role="img"
              aria-label="Enterprise execution graph showing connections between humans, AI agents, processes, tools, data, projects, and outcomes"
            />

            {hoveredType && (
              <div
                className="absolute top-4 right-4 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white"
                role="tooltip"
              >
                {hoveredType}
              </div>
            )}

            <div className="mt-2 flex flex-wrap justify-center gap-3 px-2 pb-2">
              {EXECUTION_GRAPH_NODES.map((n) => (
                <span
                  key={n.id}
                  className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600 dark:border-gray-600 dark:text-gray-300"
                >
                  {n.label}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
