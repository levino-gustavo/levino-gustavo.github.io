import { useCallback, useEffect, useRef, useState } from "react";

const VOL_KEY = "coffee-volume";
/** Duração do crossfade entre faixas. Acompanha a transição Dia/Noite (THEME_SHIFT_MS em useTheme). */
export const AUDIO_FADE_MS = 2200;

// O controle vai de 0% a 100%, mas isso corresponde a esta faixa audível do áudio:
// 0% = 8% do volume real, 100% = 88%. (Para silenciar de vez, use o botão de pausa.)
const VOL_MIN = 0.08;
const VOL_MAX = 0.88;
/** Converte o valor do controle (0 a 1) no volume real do <audio>. */
export const toAudioVolume = (v: number) => VOL_MIN + v * (VOL_MAX - VOL_MIN);

interface Slot {
  el: HTMLAudioElement;
  src: string;
  /** Progresso do fade (0 = mudo, 1 = pleno). O volume real é vol × curva(gain). */
  gain: number;
  goal: 0 | 1;
  /** Marca pausas feitas por nós, para o evento "pause" não ser confundido com pausa externa. */
  ownPause: boolean;
}

/**
 * Lógica de áudio isolada da interface.
 *
 * Dois elementos <audio> fazem crossfade entre as faixas de Dia e Noite.
 * O volume escolhido pelo visitante (`vol`) e o fade (`gain`) são independentes:
 * mexer no slider NUNCA interrompe nem cancela uma troca de faixa em andamento.
 * (Antes, mudar o volume durante o fade cancelava a troca e a faixa antiga ficava presa.)
 */
export function useAmbientAudio(src: string) {
  const slots = useRef<Slot[]>([]);
  const active = useRef(0);
  const vol = useRef(0.5);
  const playingRef = useRef(false);
  const target = useRef(src);
  const raf = useRef<number | null>(null);
  const lastT = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.5);
  const [error, setError] = useState(false);

  const fail = useCallback(() => {
    playingRef.current = false;
    setPlaying(false);
    setError(true);
    slots.current.forEach((s) => { s.goal = 0; s.gain = 0; if (!s.el.paused) { s.ownPause = true; s.el.pause(); } });
  }, []);

  const slot = useCallback((i: number): Slot => {
    const existing = slots.current[i];
    if (existing) return existing;
    const el = new Audio();
    el.loop = true;
    el.preload = "none";
    const s: Slot = { el, src: "", gain: 0, goal: 0, ownPause: false };
    el.addEventListener("pause", () => {
      if (s.ownPause) { s.ownPause = false; return; }
      // Pausa externa (tecla de mídia, ligação, outro app): reflete na interface.
      if (slots.current[active.current] === s) { playingRef.current = false; setPlaying(false); }
    });
    el.addEventListener("playing", () => { if (slots.current[active.current] === s) setError(false); });
    el.addEventListener("error", () => { if (s.src && slots.current[active.current] === s) fail(); });
    slots.current[i] = s;
    return s;
  }, [fail]);

  const apply = useCallback(() => {
    slots.current.forEach((s) => {
      // Curva de potência igual: a soma das duas faixas mantém o volume percebido constante.
      s.el.volume = Math.min(1, Math.max(0, toAudioVolume(vol.current) * Math.sin((s.gain * Math.PI) / 2)));
    });
  }, []);

  const tick = useCallback((t: number) => {
    const dt = lastT.current ? t - lastT.current : 16;
    lastT.current = t;
    const step = dt / AUDIO_FADE_MS;
    let busy = false;
    slots.current.forEach((s) => {
      if (s.gain === s.goal) return;
      s.gain = s.goal === 1 ? Math.min(1, s.gain + step) : Math.max(0, s.gain - step);
      if (s.gain !== s.goal) busy = true;
      else if (s.goal === 0 && !s.el.paused) { s.ownPause = true; s.el.pause(); }
    });
    apply();
    if (busy) raf.current = requestAnimationFrame(tick);
    else { raf.current = null; lastT.current = 0; }
  }, [apply]);

  const run = useCallback(() => {
    if (raf.current === null) { lastT.current = 0; raf.current = requestAnimationFrame(tick); }
  }, [tick]);

  const start = useCallback((s: Slot) => {
    const p = s.el.play();
    if (p) p.catch((e: unknown) => { if ((e as { name?: string })?.name !== "AbortError") fail(); });
  }, [fail]);

  const load = (s: Slot, url: string) => { if (s.src !== url) { s.el.src = url; s.src = url; } };

  useEffect(() => {
    const list = slots.current; // o array nunca é recriado, só preenchido
    let v = Number.NaN;
    try { const raw = localStorage.getItem(VOL_KEY); if (raw !== null) v = Number(raw); } catch { /* ignore */ }
    if (Number.isFinite(v) && v >= 0 && v <= 1) { vol.current = v; setVolumeState(v); apply(); }
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
      raf.current = null;
      list.forEach((s) => { s.ownPause = !s.el.paused; s.el.pause(); });
    };
  }, [apply]);

  // Troca de faixa (Dia ↔ Noite). Sempre usa a faixa-alvo mais recente.
  useEffect(() => {
    target.current = src;
    const cur = slot(active.current);
    if (!playingRef.current) { load(cur, src); return; }
    if (cur.src === src && cur.goal === 1) return;
    const nextIdx = 1 - active.current;
    const next = slot(nextIdx);
    if (next.src !== src) { load(next, src); next.gain = 0; }
    next.goal = 1;
    cur.goal = 0;
    active.current = nextIdx;
    apply();
    start(next);
    run();
  }, [src, slot, apply, start, run]);

  /** O volume só muda o volume: o fade em andamento continua e termina normalmente. */
  const setVolume = useCallback((raw: number) => {
    const v = Number.isFinite(raw) ? Math.min(1, Math.max(0, raw)) : vol.current;
    vol.current = v;
    setVolumeState(v);
    apply();
    try { localStorage.setItem(VOL_KEY, String(v)); } catch { /* ignore */ }
  }, [apply]);

  const toggle = useCallback(() => {
    if (playingRef.current) {
      playingRef.current = false;
      setPlaying(false);
      slots.current.forEach((s) => { s.goal = 0; s.gain = 0; if (!s.el.paused) { s.ownPause = true; s.el.pause(); } });
      return;
    }
    const cur = slot(active.current);
    const other = slot(1 - active.current);
    load(cur, target.current);
    cur.gain = 1; cur.goal = 1;
    other.gain = 0; other.goal = 0;
    apply();
    playingRef.current = true;
    setPlaying(true);
    setError(false);
    start(cur);
  }, [slot, apply, start]);

  return { playing, volume, setVolume, toggle, error };
}
