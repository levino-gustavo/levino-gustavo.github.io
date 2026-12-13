import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "morning" | "night";
/** Só no fade sem View Transitions: "dawn" = amanhecendo (Noite → Dia), "dusk" = anoitecendo. */
export type ThemeShift = "dawn" | "dusk" | null;
export interface ThemeOrigin { x: number; y: number }

const KEY = "coffee-theme";
/** Fade de cores (navegadores sem View Transitions). Mantenha igual a --shift-ms em styles.css. */
export const THEME_SHIFT_MS = 2200;
/** Duração da revelação circular a partir do botão. */
export const THEME_REVEAL_MS = 1500;

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>("morning");
  const [shift, setShift] = useState<ThemeShift>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const current = useRef<ThemeMode>("morning");

  useEffect(() => {
    const t = document.documentElement.dataset["theme"];
    if (t === "night" || t === "morning") { current.current = t; setMode(t); }
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, []);

  /**
   * Alterna Dia/Noite. Com `origin` (centro do botão) e suporte do navegador, o novo tema é revelado
   * por um círculo que cresce a partir do botão. Caso contrário, as cores se interpolam (@property).
   */
  const toggle = useCallback((origin?: ThemeOrigin) => {
    const next: ThemeMode = current.current === "morning" ? "night" : "morning";
    current.current = next;
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => {
      root.dataset["theme"] = next;
      try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
      setMode(next);
    };
    if (timer.current) clearTimeout(timer.current);

    if (!reduce && origin && typeof document.startViewTransition === "function") {
      root.dataset["vt"] = "1"; // desliga o fade por @property: quem anima aqui é o círculo
      const vt = document.startViewTransition(() => { flushSync(apply); });
      void vt.ready.then(() => {
        const { x, y } = origin;
        const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: THEME_REVEAL_MS, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      });
      void vt.finished.finally(() => { delete root.dataset["vt"]; });
      return;
    }

    apply();
    if (reduce) { setShift(null); return; }
    setShift(next === "morning" ? "dawn" : "dusk");
    timer.current = setTimeout(() => setShift(null), THEME_SHIFT_MS + 100);
  }, []);

  return { mode, shift, toggle };
}
