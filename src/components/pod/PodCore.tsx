import { POD } from "../../lib/podTheme";

const HUMAN_RING_ANGLES = [0, 72, 144, 216, 288];
const AGENT_RING_ANGLES = [20, 110, 200, 290];

function pointOn(radius: number, degrees: number) {
  const rad = (degrees * Math.PI) / 180;
  return {
    x: 260 + radius * Math.cos(rad),
    y: 260 + radius * Math.sin(rad),
  };
}

/**
 * The hero signature mark: a pod core wrapped by a human ring (outer, slow) and
 * an agent ring (inner, counter-rotating, gold).
 */
export function PodCore() {
  return (
    <svg viewBox="0 0 520 520" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="pod-core-fill" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#EAF4FF" />
          <stop offset="34%" stopColor={POD.sky} />
          <stop offset="70%" stopColor={POD.blue} />
          <stop offset="100%" stopColor={POD.deep} />
        </radialGradient>
        <linearGradient id="pod-ring-stroke" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={POD.slate} />
          <stop offset="100%" stopColor={POD.skyPale} />
        </linearGradient>
        <filter id="pod-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="22" result="blurred" />
          <feMerge>
            <feMergeNode in="blurred" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ambient halo */}
      <circle
        cx="260"
        cy="260"
        r="120"
        fill={POD.blue}
        opacity="0.3"
        filter="url(#pod-glow)"
        style={{
          transformOrigin: "260px 260px",
          animation: "pod-pulse 5s ease-in-out infinite",
        }}
      />

      {/* outer orbit — the human ring */}
      <g
        style={{
          transformOrigin: "260px 260px",
          animation: "pod-spin 28s linear infinite",
        }}
      >
        <circle
          cx="260"
          cy="260"
          r="226"
          fill="none"
          stroke="url(#pod-ring-stroke)"
          strokeWidth="1"
          opacity="0.45"
          strokeDasharray="2 10"
        />
        {HUMAN_RING_ANGLES.map((angle) => {
          const { x, y } = pointOn(226, angle);
          return <circle key={angle} cx={x} cy={y} r="6" fill={POD.fg} opacity="0.8" />;
        })}
      </g>

      {/* mid orbit — the agent ring */}
      <g
        style={{
          transformOrigin: "260px 260px",
          animation: "pod-spin-reverse 18s linear infinite",
        }}
      >
        <circle
          cx="260"
          cy="260"
          r="172"
          fill="none"
          stroke={POD.sky}
          strokeWidth="1.5"
          opacity="0.5"
        />
        {AGENT_RING_ANGLES.map((angle) => {
          const { x, y } = pointOn(172, angle);
          return (
            <rect
              key={angle}
              x={x - 5}
              y={y - 5}
              width="10"
              height="10"
              rx="2"
              fill={POD.gold}
            />
          );
        })}
      </g>

      {/* static inner ring */}
      <circle
        cx="260"
        cy="260"
        r="140"
        fill="none"
        stroke="url(#pod-ring-stroke)"
        strokeWidth="1"
        opacity="0.3"
      />

      {/* the pod itself */}
      <circle cx="260" cy="260" r="104" fill="url(#pod-core-fill)" />
      <circle
        cx="260"
        cy="260"
        r="104"
        fill="none"
        stroke={POD.fg}
        strokeWidth="1.5"
        opacity="0.5"
      />
      <ellipse
        cx="228"
        cy="222"
        rx="34"
        ry="22"
        fill="#FFFFFF"
        opacity="0.26"
        transform="rotate(-28 228 222)"
      />

      <text
        x="260"
        y="272"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="var(--font-heading), sans-serif"
        fontWeight="700"
        fontSize="30"
        letterSpacing="6"
        opacity="0.92"
      >
        POD
      </text>
    </svg>
  );
}
