import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const INTERACTIVE = 'a, button, [role="button"], [role="switch"], label, select, summary, input[type="range"]';
const RING_EASE = 0.2; // fração do caminho que o anel anda por quadro atrás do ponto
const SPARKS = 6;

/**
 * Cursor próprio, só para quem usa mouse: um ponto que segue o ponteiro na hora e um anel que vem atrás com
 * leve atraso. Em links e botões o anel cresce; ao clicar ele encolhe e solta uma onda de café com quadradinhos
 * de pixel. As cores vêm dos tokens do tema (muda sozinho entre Dia e Noite). Nada aparece no toque, com
 * "reduzir animações" o anel não tem atraso nem onda, e em "cores forçadas" o cursor do sistema é mantido.
 * Adaptado do "Cursor personalizado" da biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
 */
export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(forced-colors: active)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const burst = burstRef.current!;
    const root = document.documentElement;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let frame = 0;
    let visible = false;

    const tick = () => {
      pos.x += (target.x - pos.x) * (reduce ? 1 : RING_EASE);
      pos.y += (target.y - pos.y) * (reduce ? 1 : RING_EASE);
      ring.style.translate = `${pos.x}px ${pos.y}px`;
      // Para quando o anel alcança o ponto: sem movimento, sem rAF rodando.
      frame = Math.hypot(target.x - pos.x, target.y - pos.y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const show = (v: boolean) => {
      visible = v;
      dot.dataset["visible"] = ring.dataset["visible"] = String(v);
      root.classList.toggle("custom-cursor", v); // o cursor do sistema só some enquanto o nosso está visível
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      dot.style.translate = `${e.clientX}px ${e.clientY}px`;
      if (!visible) { pos.x = target.x; pos.y = target.y; show(true); }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onOver = (e: PointerEvent) => {
      ring.dataset["hover"] = String(!!(e.target as Element).closest?.(INTERACTIVE));
    };
    const onLeave = () => show(false);
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      ring.dataset["pressed"] = "true";
      if (reduce) return;
      // Onda e faíscas nascem no ponto do clique e se desmontam sozinhas.
      const wave = document.createElement("span");
      wave.className = "cursor-wave";
      wave.style.translate = `${e.clientX}px ${e.clientY}px`;
      burst.append(wave);
      wave.addEventListener("animationend", () => wave.remove(), { once: true });
      for (let i = 0; i < SPARKS; i++) {
        const spark = document.createElement("span");
        const angle = (i / SPARKS) * Math.PI * 2 + Math.random() * 0.6;
        const dist = 18 + Math.random() * 14;
        spark.className = "cursor-spark";
        spark.style.background = i % 2 ? "var(--foreground)" : "var(--accent)";
        spark.style.translate = `${e.clientX}px ${e.clientY}px`;
        spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
        spark.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
        burst.append(spark);
        spark.addEventListener("animationend", () => spark.remove(), { once: true });
      }
    };
    const onUp = () => { ring.dataset["pressed"] = "false"; };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [mounted]);

  if (!mounted) return null;
  return createPortal(
    <div aria-hidden="true" className="cursor-layer pointer-events-none fixed inset-0 z-[100]">
      <div ref={burstRef} className="absolute inset-0" />
      <div ref={ringRef} data-visible="false" className="cursor-ring"><span /></div>
      <div ref={dotRef} data-visible="false" className="cursor-dot"><span /></div>
    </div>,
    document.body,
  );
}
