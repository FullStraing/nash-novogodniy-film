/**
 * Kochkor muyuz (ram's horn) band — the classic Kyrgyz ornament, drawn as a repeating SVG pattern.
 */
export function Ornament({
  className = "",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  const id = "kochkor";
  return (
    <svg className={`block h-5 w-full ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M20 18V9M20 9c0-5-7-7-9-3s3 6 5 3M20 9c0-5 7-7 9-3s-3 6-5 3M2 18c0-6 6-6 6-2M38 18c0-6-6-6-6-2"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
