const COLORS = [
  "#c8102e",
  "#e6a532",
  "#fff1c2",
  "#2e8a57",
  "#e6a532",
  "#ff4d5e",
];
const SWAGS = 32; // enough 72px swags to cover a 2300px-wide screen

/** One sagging swag of wire with three bulbs hanging from it. */
function Swag({ index }: { index: number }) {
  const bulbs = [14, 36, 58];
  return (
    <svg
      width="72"
      height="34"
      viewBox="0 0 72 34"
      className="shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <path
        d="M0 4 Q36 22 72 4"
        fill="none"
        stroke="#3b2a1e"
        strokeWidth="1.6"
      />
      {bulbs.map((x, i) => {
        const y = 4 + 18 * (1 - ((x - 36) / 36) ** 2) * 0.5; // follow the curve
        const color = COLORS[(index * 3 + i) % COLORS.length];
        return (
          <g key={x} transform={`translate(${x} ${y})`}>
            <rect x="-2.5" y="0" width="5" height="4" rx="1" fill="#5a4636" />
            <ellipse
              cx="0"
              cy="10"
              rx="4.2"
              ry="6.5"
              fill={color}
              className="garland-bulb"
              style={{
                animationDelay: `${((index * 3 + i) % 7) * 0.35}s`,
                color,
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}

/** Twinkling string of lights across the top of the page. */
export function Garland({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none flex justify-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: SWAGS }, (_, i) => (
        <Swag key={i} index={i} />
      ))}
    </div>
  );
}
