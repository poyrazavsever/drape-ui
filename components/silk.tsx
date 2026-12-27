export function Silk({ end = false }: { end?: boolean }) {
  const uid = end ? "end" : "hero";
  return (
    <svg className="silk" aria-hidden="true" viewBox="0 0 1440 840" preserveAspectRatio="none">
      <defs>
        <linearGradient id={uid + "silk"} x1="0" y1=".8" x2="1" y2=".2">
          <stop stopColor="#9aea91" stopOpacity="0" />
          <stop offset=".3" stopColor="#7edea6" />
          <stop offset=".74" stopColor="#00af74" />
          <stop offset=".9" stopColor="#99ef59" />
          <stop offset="1" stopColor="#97ef86" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={uid + "thread"} x1="0" x2="0" y2="1">
          <stop stopColor="#138966" />
          <stop offset=".46" stopColor="#14cc86" />
          <stop offset="1" stopColor="#adeb51" />
        </linearGradient>
      </defs>
      {Array.from({ length: 72 }, (_, i) => {
        const k = i / 71;
        return (
          <path
            key={i}
            d={`M ${-80 + 440 * k} 940 C ${430 + 108 * k} ${820 - 128 * k} ${570 + 260 * k} ${445 + 140 * k} ${863 + 126 * k} ${365 + 68 * k} S ${1210 - 158 * k} ${102 - 92 * k} ${1430 + 80 * k} ${-160 + 65 * k}`}
            stroke={"url(#" + uid + (i % 3 === 0 ? "thread" : "silk") + ")"}
            strokeOpacity={(0.09 + 0.43 * Math.sin(Math.PI * k)).toFixed(3)}
            strokeWidth={i % 3 === 0 ? 0.9 : 1.1}
            fill="none"
          />
        );
      })}
    </svg>
  );
}
