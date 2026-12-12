/** Detalhe decorativo em pixel art. */
export function PixelCup({ className = "" }: { className?: string }) {
  const px = [
    "..s.s...", ".s.s....", "........", "cccccc..", "cmmmmcc.", "cmmmmc.c", "cmmmmcc.", ".cccc...",
  ];
  return (
    <svg viewBox="0 0 8 8" className={`pixel ${className}`} aria-hidden="true">
      {px.flatMap((row, y) => [...row].map((ch, x) => ch === "." ? null : (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1"
          fill={ch === "c" ? "var(--foreground)" : ch === "m" ? "var(--accent)" : "var(--subtle)"} />
      )))}
    </svg>
  );
}
