import { useEffect, useRef, type AnchorHTMLAttributes, type PointerEvent } from "react";

/**
 * Link-botão que é puxado pelo mouse quando ele chega perto e volta com mola ao sair.
 * O texto anda um pouco mais que o fundo, o que dá sensação de profundidade.
 * Só reage a mouse (no toque não existe "chegar perto") e fica parado com "reduzir animações".
 * Adaptado do "Botão magnético" da biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
 */
/** Deslocamento máximo, em pixels: o botão só dá uma "puxadinha", nunca foge do lugar. */
const MAX_PULL = 6;

export function MagneticLink({ strength = 0.12, className = "", children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { strength?: number }) {
  const area = useRef<HTMLSpanElement>(null);
  const body = useRef<HTMLAnchorElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const tick = () => {
    const p = pos.current;
    const t = target.current;
    p.x += (t.x - p.x) * 0.16;
    p.y += (t.y - p.y) * 0.16;
    if (body.current) body.current.style.transform = `translate(${p.x}px,${p.y}px)`;
    if (label.current) label.current.style.transform = `translate(${p.x * 0.5}px,${p.y * 0.5}px)`;
    raf.current = Math.abs(t.x - p.x) + Math.abs(t.y - p.y) > 0.1 ? requestAnimationFrame(tick) : 0;
  };
  const aim = (x: number, y: number) => {
    target.current = { x, y };
    if (!raf.current) raf.current = requestAnimationFrame(tick);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = area.current!.getBoundingClientRect();
    let x = (e.clientX - r.left - r.width / 2) * strength;
    let y = (e.clientY - r.top - r.height / 2) * strength;
    const len = Math.hypot(x, y);
    if (len > MAX_PULL) { x = (x / len) * MAX_PULL; y = (y / len) * MAX_PULL; }
    aim(x, y);
  };

  return (
    // Área invisível um pouco maior que o botão: o ímã começa a puxar antes do ponteiro encostar.
    // A margem negativa compensa o preenchimento para não mudar o layout.
    <span ref={area} onPointerMove={onMove} onPointerLeave={() => aim(0, 0)} className="-m-4 inline-block p-4">
      <a ref={body} className={`inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground outline-none will-change-transform focus-visible:ring-2 focus-visible:ring-ring active:scale-95 ${className}`} {...rest}>
        <span ref={label} className="inline-flex items-center gap-2 will-change-transform">{children}</span>
      </a>
    </span>
  );
}
