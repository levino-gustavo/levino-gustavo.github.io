/** Pequenos acentos em pixel art (decorativos). */
const colors: Record<string, string> = { c: "var(--foreground)", m: "var(--accent)", s: "var(--subtle)", g: "var(--sage)", b: "var(--accent)" };
function Pixel({ rows, className = "" }: { rows: string[]; className?: string }) {
  const w = rows[0]?.length ?? 8;
  return (
    <svg viewBox={`0 0 ${w} ${rows.length}`} className={`pixel ${className}`} aria-hidden="true">
      {rows.flatMap((row, y) => [...row].map((ch, x) => ch === "." ? null : (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[ch]} />
      )))}
    </svg>
  );
}
export const PixelPlant = (p: { className?: string }) => (
  <Pixel {...p} rows={["...g....", ".g.g.g..", "..ggg.g.", ".g.g.g..", "...g....", ".cccccc.", "..cmmc..", "..cccc.."]} />
);
export const PixelBean = (p: { className?: string }) => (
  <Pixel {...p} rows={["..mmm.", ".mmcmm", "mmcmmm", "mmcmmm", "mmmcm.", ".mmm.."]} />
);
