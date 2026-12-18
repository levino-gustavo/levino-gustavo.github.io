import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * Botão de confirmação por segurar: o preenchimento cresce da esquerda para a direita e a ação só acontece se o dedo
 * (ou a tecla Espaço/Enter) ficar até o fim. Soltar antes esvazia rápido. Para quem não consegue segurar, existe um
 * botão "sem segurar", que aparece ao receber foco pelo teclado. Adaptado do "Segurar para confirmar" da biblioteca
 * aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
 */
export function HoldButton({ duration = 1200, onConfirm, children, done, skipLabel = "Revelar sem segurar" }: {
  duration?: number; onConfirm: () => void; children: ReactNode; done?: ReactNode; skipLabel?: string;
}) {
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const finish = () => { setHolding(false); setConfirmed(true); onConfirm(); };
  const start = () => {
    if (confirmed) return;
    setHolding(true);
    timer.current = window.setTimeout(finish, duration);
  };
  const stop = () => { clearTimeout(timer.current); setHolding(false); };
  const onKeyDown = (e: KeyboardEvent) => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); }
  };

  return (
    <span className="relative inline-flex flex-col items-start gap-2">
      <button type="button" onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
        onKeyDown={onKeyDown} onKeyUp={stop} onBlur={stop} onContextMenu={(e) => e.preventDefault()}
        aria-live="polite"
        className={`relative h-12 touch-none select-none overflow-hidden rounded-xl border-2 px-5 text-sm font-semibold text-foreground outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring ${confirmed ? "border-[var(--sage)]" : "border-[var(--accent)]"} ${holding ? "scale-[0.97]" : ""}`}>
        {/* O preenchimento é translúcido: o texto continua legível nos dois temas. */}
        <span aria-hidden="true"
          className={`absolute inset-y-0 left-0 transition-[width] ${confirmed ? "w-full bg-[color-mix(in_oklab,var(--sage)_40%,transparent)]" : "bg-[color-mix(in_oklab,var(--accent)_40%,transparent)]"} ${holding ? "w-full ease-linear" : confirmed ? "" : "w-0 duration-300 ease-out"}`}
          style={holding ? { transitionDuration: `${duration}ms` } : undefined} />
        <span className="relative inline-flex items-center gap-2">{confirmed ? done : children}</span>
      </button>
      {!confirmed && (
        <button type="button" onClick={finish} className="sr-only rounded-md px-2 py-1 text-xs text-muted-foreground underline focus:not-sr-only focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {skipLabel}
        </button>
      )}
    </span>
  );
}
