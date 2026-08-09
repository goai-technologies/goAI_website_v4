import { useId, type ReactNode } from "react";
import { POD, panelGradient } from "../../lib/podTheme";
import type { SceneKind } from "../../data/podExperience";

/**
 * On-brand SVG "screens" that stand in for product imagery inside the Work
 * cards. Everything is drawn locally — no external asset hosts.
 */

const W = 400;
const H = 300;

const HAIRLINE = "rgba(215, 226, 234, 0.16)";

interface SceneIds {
  bg: string;
  accent: string;
}

/** Shared chrome: gradient background, faint grid, per-instance gradient ids. */
function Frame({ children }: { children: (ids: SceneIds) => ReactNode }) {
  // Each scene renders its own <defs>, so the ids have to be unique per instance.
  const uid = useId().replace(/:/g, "");
  const ids: SceneIds = { bg: `pod-bg-${uid}`, accent: `pod-accent-${uid}` };

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={ids.bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#08111F" />
          <stop offset="100%" stopColor={POD.deep} />
        </linearGradient>
        <linearGradient id={ids.accent} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={POD.blue} stopOpacity="0.2" />
          <stop offset="100%" stopColor={POD.sky} stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill={`url(#${ids.bg})`} />

      <g stroke={HAIRLINE} strokeWidth="0.5">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={(i + 1) * 40} y1="0" x2={(i + 1) * 40} y2={H} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={(i + 1) * 40} x2={W} y2={(i + 1) * 40} />
        ))}
      </g>

      {children(ids)}
    </svg>
  );
}

const GRAPH_NODES = [
  { x: 200, y: 150, r: 26 },
  { x: 92, y: 74, r: 14 },
  { x: 318, y: 88, r: 14 },
  { x: 74, y: 214, r: 14 },
  { x: 326, y: 226, r: 14 },
  { x: 200, y: 44, r: 11 },
  { x: 200, y: 258, r: 11 },
];

function GraphScene() {
  const [core, ...satellites] = GRAPH_NODES;
  return (
    <Frame>
      {() => (
        <>
          <g stroke={POD.sky} strokeWidth="1" opacity="0.45">
            {satellites.map((node, i) => (
              <line key={i} x1={core.x} y1={core.y} x2={node.x} y2={node.y} />
            ))}
          </g>
          {satellites.map((node, i) => (
            <circle
              key={i}
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={POD.deep}
              stroke={i % 3 === 1 ? POD.gold : POD.sky}
              strokeWidth="1.5"
              opacity="0.9"
            />
          ))}
          <circle cx={core.x} cy={core.y} r={core.r + 12} fill={POD.blue} opacity="0.18" />
          <circle
            cx={core.x}
            cy={core.y}
            r={core.r}
            fill={POD.blue}
            stroke={POD.skyPale}
            strokeWidth="1.5"
          />
          <circle cx={core.x} cy={core.y} r={core.r} fill="none" stroke={POD.sky} strokeWidth="1">
            <animate
              attributeName="r"
              values={`${core.r};${core.r + 34}`}
              dur="3s"
              repeatCount="indefinite"
            />
            <animate attributeName="opacity" values="0.7;0" dur="3s" repeatCount="indefinite" />
          </circle>
        </>
      )}
    </Frame>
  );
}

const PIPELINE_STAGES = ["INGEST", "EMBED", "INDEX", "RETRIEVE", "GROUND"];

function PipelineScene() {
  return (
    <Frame>
      {(ids) =>
        PIPELINE_STAGES.map((stage, i) => {
          const y = 34 + i * 48;
          return (
            <g key={stage}>
              <rect x="26" y={y} width="348" height="30" rx="15" fill="rgba(54, 95, 154, 0.18)" />
              <rect
                x="26"
                y={y}
                width={110 + i * 52}
                height="30"
                rx="15"
                fill={`url(#${ids.accent})`}
                opacity="0.6"
              />
              <text
                x="42"
                y={y + 20}
                fill={POD.fg}
                fontFamily="var(--font-body), sans-serif"
                fontSize="11"
                letterSpacing="2"
                opacity="0.85"
              >
                {stage}
              </text>
              <circle cx={140 + i * 52} cy={y + 15} r="4" fill={i === 4 ? POD.gold : POD.skyPale} />
            </g>
          );
        })
      }
    </Frame>
  );
}

const KPIS = [
  { label: "AGENTS LIVE", value: "33" },
  { label: "AVG COST", value: "$0.85" },
  { label: "REVIEWS", value: "4" },
];

function DashboardScene() {
  return (
    <Frame>
      {() => (
        <>
          {KPIS.map((kpi, i) => (
            <g key={kpi.label}>
              <rect
                x={22 + i * 120}
                y="26"
                width="108"
                height="64"
                rx="10"
                fill="rgba(54, 95, 154, 0.22)"
                stroke={HAIRLINE}
              />
              <text
                x={36 + i * 120}
                y="54"
                fill={POD.skyPale}
                fontFamily="var(--font-heading), sans-serif"
                fontSize="22"
                fontWeight="700"
              >
                {kpi.value}
              </text>
              <text
                x={36 + i * 120}
                y="74"
                fill={POD.fg}
                fontFamily="var(--font-body), sans-serif"
                fontSize="8"
                letterSpacing="1.5"
                opacity="0.6"
              >
                {kpi.label}
              </text>
            </g>
          ))}

          {[0, 1, 2, 3].map((row) => {
            const y = 116 + row * 42;
            const merged = row === 3;
            return (
              <g key={row}>
                <rect x="22" y={y} width="356" height="30" rx="8" fill="rgba(215, 226, 234, 0.05)" />
                <circle cx="40" cy={y + 15} r="5" fill={merged ? POD.gold : POD.sky} />
                <rect x="56" y={y + 9} width={130 - row * 18} height="5" rx="2.5" fill={POD.fg} opacity="0.45" />
                <rect x="56" y={y + 19} width={86 - row * 12} height="4" rx="2" fill={POD.fg} opacity="0.22" />
                <rect
                  x="300"
                  y={y + 10}
                  width="60"
                  height="10"
                  rx="5"
                  fill={merged ? "rgba(247, 209, 7, 0.22)" : "rgba(125, 196, 240, 0.22)"}
                />
              </g>
            );
          })}
        </>
      )}
    </Frame>
  );
}

const BARS = [38, 62, 51, 88, 74, 118, 96, 142, 126, 168];

function ReportScene() {
  return (
    <Frame>
      {(ids) => (
        <>
          <line x1="34" y1="252" x2="378" y2="252" stroke={HAIRLINE} strokeWidth="1" />
          {BARS.map((value, i) => (
            <rect
              key={i}
              x={40 + i * 34}
              y={252 - value}
              width="20"
              height={value}
              rx="4"
              fill={i === BARS.length - 1 ? POD.gold : `url(#${ids.accent})`}
              opacity={i === BARS.length - 1 ? 0.95 : 0.8}
            />
          ))}
          <polyline
            points={BARS.map((value, i) => `${50 + i * 34},${252 - value - 14}`).join(" ")}
            fill="none"
            stroke={POD.skyPale}
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0.6"
          />
          <text
            x="34"
            y="34"
            fill={POD.fg}
            fontFamily="var(--font-body), sans-serif"
            fontSize="10"
            letterSpacing="2.5"
            opacity="0.55"
          >
            AI VALUE REPORT · SPRINT COMPRESSION
          </text>
        </>
      )}
    </Frame>
  );
}

const TERMINAL_LINES: { indent: number; width: number; accent?: boolean }[] = [
  { indent: 0, width: 176 },
  { indent: 16, width: 232, accent: true },
  { indent: 16, width: 148 },
  { indent: 32, width: 268 },
  { indent: 32, width: 118 },
  { indent: 16, width: 206 },
  { indent: 0, width: 92, accent: true },
  { indent: 16, width: 250 },
  { indent: 16, width: 164 },
];

function TerminalScene() {
  return (
    <Frame>
      {() => (
        <>
          <rect
            x="18"
            y="18"
            width="364"
            height="264"
            rx="12"
            fill="rgba(6, 11, 20, 0.72)"
            stroke={HAIRLINE}
          />
          <circle cx="38" cy="38" r="4" fill={POD.gold} opacity="0.8" />
          <circle cx="52" cy="38" r="4" fill={POD.sky} opacity="0.8" />
          <circle cx="66" cy="38" r="4" fill={POD.fg} opacity="0.35" />
          <line x1="18" y1="56" x2="382" y2="56" stroke={HAIRLINE} />
          {TERMINAL_LINES.map((line, i) => (
            <rect
              key={i}
              x={36 + line.indent}
              y={74 + i * 22}
              width={line.width}
              height="7"
              rx="3.5"
              fill={line.accent ? POD.sky : POD.fg}
              opacity={line.accent ? 0.75 : 0.28}
            />
          ))}
          <rect x="36" y={74 + TERMINAL_LINES.length * 22} width="10" height="7" rx="2" fill={POD.gold}>
            <animate attributeName="opacity" values="1;0.1;1" dur="1.4s" repeatCount="indefinite" />
          </rect>
        </>
      )}
    </Frame>
  );
}

const SLABS = [
  { y: 214, width: 300, label: "MONOLITH" },
  { y: 166, width: 246, label: "DOMAIN SERVICES" },
  { y: 118, width: 192, label: "API GATEWAY" },
  { y: 70, width: 138, label: "AI POD", accent: true },
];

function LayersScene() {
  return (
    <Frame>
      {() => (
        <>
          {SLABS.slice(0, -1).map((slab, i) => (
            <line
              key={i}
              x1={W / 2}
              y1={slab.y}
              x2={W / 2}
              y2={SLABS[i + 1].y + 38}
              stroke={POD.sky}
              strokeWidth="1"
              opacity="0.45"
            />
          ))}
          {SLABS.map((slab) => (
            <g key={slab.label}>
              <rect
                x={(W - slab.width) / 2}
                y={slab.y}
                width={slab.width}
                height="38"
                rx="8"
                fill={slab.accent ? "rgba(247, 209, 7, 0.16)" : "rgba(54, 95, 154, 0.3)"}
                stroke={slab.accent ? POD.gold : POD.sky}
                strokeWidth="1"
                opacity="0.95"
              />
              <text
                x={W / 2}
                y={slab.y + 24}
                textAnchor="middle"
                fill={slab.accent ? POD.gold : POD.skyPale}
                fontFamily="var(--font-body), sans-serif"
                fontSize="9"
                letterSpacing="2.5"
                opacity="0.9"
              >
                {slab.label}
              </text>
            </g>
          ))}
        </>
      )}
    </Frame>
  );
}

const SCENES: Record<SceneKind, () => ReactNode> = {
  graph: GraphScene,
  pipeline: PipelineScene,
  dashboard: DashboardScene,
  report: ReportScene,
  terminal: TerminalScene,
  layers: LayersScene,
};

interface PodArtifactProps {
  scene: SceneKind;
  height: string;
  radius: string;
  label: string;
}

export function PodArtifact({ scene, height, radius, label }: PodArtifactProps) {
  const Scene = SCENES[scene];
  return (
    <div
      className="w-full overflow-hidden"
      role="img"
      aria-label={label}
      style={{ height, borderRadius: radius, background: panelGradient }}
    >
      <Scene />
    </div>
  );
}
