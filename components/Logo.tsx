/* Darpan monogram (logo route B): R and S mirrored, as Radha Rani and Shyam Sundar reflect each other. */
const BF = "var(--font-bodoni), 'Bodoni Moda', serif";

function T({ ch, x, y, fs, mir, it, ko }: { ch: string; x: number; y: number; fs: number; mir?: boolean; it?: boolean; ko?: string }) {
  return (
    <text
      x={mir ? -x : x}
      y={y}
      fontFamily={BF}
      fontWeight={500}
      fontSize={fs}
      fontStyle={it ? "italic" : undefined}
      transform={mir ? "scale(-1 1)" : undefined}
      textAnchor="middle"
      style={ko ? { stroke: ko, strokeWidth: 5, paintOrder: "stroke", strokeLinejoin: "round" } : undefined}
    >
      {ch}
    </text>
  );
}

export function Mark({ size = 40, color = "currentColor", bg = "var(--mark-bg, #F7F2EA)", className }: { size?: number; color?: string; bg?: string; className?: string }) {
  return (
    <svg viewBox="-88 -82 176 196" width={size} height={(size * 196) / 176} className={className} role="img" aria-label="R2S2">
      <g fill={color}>
        <T ch="R" x={-30} y={104} fs={130} mir />
        <T ch="R" x={30} y={104} fs={130} />
        <T ch="S" x={-13} y={10} fs={98} mir it ko={bg} />
        <T ch="S" x={13} y={10} fs={98} it ko={bg} />
        <circle cy={-70} r={3.4} />
      </g>
    </svg>
  );
}

export function Wordmark({ className, tagline = true }: { className?: string; tagline?: boolean }) {
  return (
    <span className={"wordmark " + (className ?? "")}>
      <span className="wm-name">R2S2</span>
      {tagline && <span className="wm-tag">राधा रानी · श्याम सुन्दर</span>}
    </span>
  );
}
