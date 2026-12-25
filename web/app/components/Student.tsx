/** Student s účtenkou vyšší než on sám. Na papíru je nadpis a tři řádky, poslední je součet. */
export function Student({
  head,
  rows,
  className = "",
}: {
  head: string;
  rows: [label: string, value: string][];
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <img
        src="/img/student-1100.webp"
        srcSet="/img/student-560.webp 560w, /img/student-1100.webp 1100w"
        sizes="(min-width: 1024px) 38vw, 90vw"
        alt="Student si před obličejem drží účtenku, která mu sahá až na zem."
        width={1100}
        height={1920}
        className="w-full"
      />
      <svg
        viewBox="0 0 549 958"
        role="img"
        aria-label={`Na účtence stojí: ${head}. ${rows.map((r) => r.join(" ")).join(", ")}.`}
        className="absolute inset-0 h-full w-full fill-ink"
      >
        <text transform="translate(134 164) rotate(11.5)" className="huge" fontSize="46">
          {head}
        </text>
        <g transform="translate(163 268) rotate(-7.3)">
          {rows.map(([label, value], i) => (
            <g key={label} transform={`translate(${i * 1.5} ${i * 92})`}>
              <text fontSize="13" fontWeight="600" style={{ fontStretch: "66%" }}>
                {label}
              </text>
              <text y="30" className="huge" fontSize={i === rows.length - 1 ? 31 : 25}>
                {value}
              </text>
              {i < rows.length - 1 && (
                <path d="M0 48H76" className="stroke-ink" strokeWidth="1.5" strokeDasharray="4 3" />
              )}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
