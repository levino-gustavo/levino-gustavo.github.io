import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { sfx } from "@/lib/sfx";

const NEXT = "sobre";
// Teclas que já têm função própria em controles: nesses casos a seta NÃO é capturada.
const OWN_ARROWS = 'input, textarea, select, [contenteditable], [role="slider"], [role="listbox"], [role="menu"], [role="tablist"]';

/**
 * Aviso de rolagem em forma de tecla (fica no canto do balcão da cena de abertura, sem cobrir texto): afunda sozinha de tempos em tempos; clicar nela, ou apertar a seta para baixo
 * no topo da página, desce para a próxima seção. A seta só é capturada no topo, sem teclas modificadoras, fora de
 * campos/controles que usam as setas e enquanto a introdução não terminou. Some ao rolar. Com "reduzir animações" a tecla
 * fica parada e a rolagem é imediata. Adaptado da "Tecla de rolagem" da biblioteca aberta de Vitor Cavalcante Gomes
 * (vitorcg.com.br).
 */
export function ScrollHint() {
  const [pressed, setPressed] = useState(false);
  const [atTop, setAtTop] = useState(true);
  const timer = useRef(0);

  const go = () => {
    sfx.key();
    setPressed(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPressed(false), 160);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(NEXT)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowDown" || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (window.scrollY > 8 || document.documentElement.dataset["intro"] === "show") return;
      if ((e.target as Element | null)?.closest?.(OWN_ARROWS)) return;
      e.preventDefault();
      go();
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); window.clearTimeout(timer.current); };
    // `go` só usa refs, setters estáveis e o DOM
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div inert={!atTop}
      className={`absolute bottom-3 left-3 z-10 flex items-center gap-3 transition-opacity duration-500 sm:bottom-5 sm:left-5 ${atTop ? "opacity-100" : "pointer-events-none opacity-0"}`}>
      <button type="button" onClick={go} aria-label="Descer para a próxima seção" aria-keyshortcuts="ArrowDown" data-pressed={pressed}
        className="group/key relative block size-14 rounded-2xl bg-[color-mix(in_oklab,var(--foreground)_24%,transparent)] p-1.5 shadow-[0_10px_16px_-8px_rgb(0_0_0/0.6)] outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-16 sm:rounded-[1.2rem]">
        {/* Lateral da tecla: aparece embaixo do topo e some quando ele afunda. */}
        <span aria-hidden="true" className="absolute inset-1.5 top-3 rounded-xl bg-[color-mix(in_oklab,var(--primary)_62%,var(--foreground))] sm:rounded-[0.9rem]" />
        <span className="relative grid size-full -translate-y-1.5 animate-[key-tap_3.2s_ease-out_infinite] place-items-center rounded-xl bg-primary text-primary-foreground shadow-[inset_0_2px_0_rgb(255_255_255/0.25)] transition-[translate] duration-100 ease-out group-hover/key:-translate-y-2 group-hover/key:animate-none group-active/key:translate-y-0 group-data-[pressed=true]/key:translate-y-0 group-data-[pressed=true]/key:animate-none sm:rounded-[0.9rem]">
          <ArrowDown className="size-6 sm:size-7" strokeWidth={3} aria-hidden="true" />
        </span>
      </button>
      <p aria-hidden="true" className="hidden rounded-md bg-card px-2 py-1 font-display text-sm italic text-muted-foreground shadow-sm sm:block">role ou aperte a seta</p>
    </div>
  );
}
