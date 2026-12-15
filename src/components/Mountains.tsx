/** Ala-Too silhouette with snowy peaks and a few city lights. */
export function Mountains({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      aria-hidden
      className={className}
    >
      <defs>
        <linearGradient id="m-far" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3b4c8f" />
          <stop offset="1" stopColor="#1a2554" />
        </linearGradient>
        <linearGradient id="m-near" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1b2862" />
          <stop offset="1" stopColor="#0b1233" />
        </linearGradient>
      </defs>
      <path
        fill="url(#m-far)"
        d="M0 220 L120 140 L200 180 L330 70 L430 160 L520 110 L640 40 L760 150 L860 90 L980 160 L1090 60 L1200 150 L1310 100 L1440 170 L1440 320 L0 320Z"
      />
      <path
        fill="#e9f3ff"
        opacity=".85"
        d="M330 70 L300 96 L320 92 L338 104 L352 88 L370 96Z M640 40 L606 74 L630 68 L648 82 L664 66 L684 76Z M1090 60 L1058 90 L1080 86 L1096 98 L1112 84 L1130 92Z"
      />
      <path
        fill="url(#m-near)"
        d="M0 260 L160 200 L280 240 L420 180 L560 250 L700 200 L860 260 L1000 210 L1160 255 L1300 215 L1440 250 L1440 320 L0 320Z"
      />
      {Array.from({ length: 28 }, (_, i) => (
        <circle
          key={i}
          className="twinkle"
          style={{ animationDelay: `${(i * 0.37) % 3}s` }}
          cx={40 + i * 50 + ((i * 17) % 23)}
          cy={292 + ((i * 13) % 20)}
          r={1.6}
          fill={i % 3 === 0 ? "#ffd36b" : "#ffeccc"}
        />
      ))}
    </svg>
  );
}
