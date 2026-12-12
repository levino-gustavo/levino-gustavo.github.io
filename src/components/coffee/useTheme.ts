import { useCallback, useEffect, useRef, useState } from "react";

export type ThemeMode = "morning" | "night";
/** Tipo da transição em andamento: "dawn" = amanhecendo (Noite → Dia), "dusk" = anoitecendo. */
export type ThemeShift = "dawn" | "dusk" | null;

const KEY = "coffee-theme";
/** Duração da troca Dia/Noite. Mantenha igual a --shift-ms em styles.css e a AUDIO_FADE_MS. */
export const THEME_SHIFT_MS = 2200;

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

  const toggle = useCallback(() => {
    const next: ThemeMode = current.current === "morning" ? "night" : "morning";
    current.current = next;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    // O atributo muda as variáveis de cor; o CSS (@property) as interpola ao longo de THEME_SHIFT_MS.
    root.dataset["theme"] = next;
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
    setMode(next);
    if (timer.current) clearTimeout(timer.current);
    if (reduce) { setShift(null); return; }
    setShift(next === "morning" ? "dawn" : "dusk");
    timer.current = setTimeout(() => setShift(null), THEME_SHIFT_MS + 100);
  }, []);

  return { mode, shift, toggle };
}
