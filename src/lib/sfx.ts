/**
 * Sons curtos e baixinhos, sintetizados na hora (sem arquivos), para os brinquedos em pixel art.
 * Só tocam depois de um clique (o navegador exige) e nunca com a aba escondida.
 */
type Win = Window & { webkitAudioContext?: typeof AudioContext };
let ctx: AudioContext | null = null;
const MASTER = 0.07;

function audio(): AudioContext | null {
  if (typeof window === "undefined" || document.visibilityState === "hidden") return null;
  const AC = window.AudioContext ?? (window as Win).webkitAudioContext;
  if (!AC) return null;
  ctx ??= new AC();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function out(c: AudioContext, at: number, dur: number, peak: number) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(Math.max(peak * MASTER, 0.0002), at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  g.connect(c.destination);
  return g;
}

function tone(c: AudioContext, o: { freq: number; to?: number; dur: number; type?: OscillatorType; at?: number; peak?: number }) {
  const at = c.currentTime + (o.at ?? 0);
  const osc = c.createOscillator();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.freq, at);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, at + o.dur);
  osc.connect(out(c, at, o.dur, o.peak ?? 1));
  osc.start(at);
  osc.stop(at + o.dur + 0.02);
}

function noise(c: AudioContext, o: { dur: number; freq: number; to?: number; q?: number; type?: BiquadFilterType; at?: number; peak?: number }) {
  const at = c.currentTime + (o.at ?? 0);
  const buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * o.dur)), c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = o.type ?? "bandpass";
  f.Q.value = o.q ?? 1;
  f.frequency.setValueAtTime(o.freq, at);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, at + o.dur);
  src.connect(f);
  f.connect(out(c, at, o.dur, o.peak ?? 1));
  src.start(at);
}

export const sfx = {
  /** Gole: dois "glup" graves. */
  sip() { const c = audio(); if (!c) return; tone(c, { freq: 230, to: 140, dur: 0.14 }); tone(c, { freq: 190, to: 120, dur: 0.12, at: 0.17 }); },
  /** Café sendo servido: chiado que sobe. */
  pour() { const c = audio(); if (!c) return; noise(c, { dur: 0.7, freq: 700, to: 1900, q: 1.4, peak: 0.9 }); },
  /** Moedor: três raspadinhas. */
  grind() { const c = audio(); if (!c) return; [0, 0.1, 0.2].forEach((at) => noise(c, { dur: 0.08, freq: 1500, q: 2, at, peak: 0.8 })); },
  /** Pop: grão novo. */
  pop() { const c = audio(); if (!c) return; tone(c, { freq: 480, to: 900, dur: 0.09 }); },
  /** Regador: respingos. */
  water() { const c = audio(); if (!c) return; noise(c, { dur: 0.5, freq: 3200, type: "highpass", peak: 0.5 }); [0.12, 0.26, 0.38].forEach((at) => tone(c, { freq: 900 + at * 900, to: 500, dur: 0.07, at, peak: 0.5 })); },
  /** Tecla: um clique seco, como de teclado mecânico. */
  key() { const c = audio(); if (!c) return; tone(c, { freq: 900, to: 380, dur: 0.05, type: "square", peak: 0.5 }); noise(c, { dur: 0.04, freq: 2400, q: 1.5, peak: 0.6 }); },
  /** Miado curtinho. */
  mrrp() { const c = audio(); if (!c) return; tone(c, { freq: 320, to: 540, dur: 0.12, type: "triangle" }); tone(c, { freq: 500, to: 390, dur: 0.11, type: "triangle", at: 0.13 }); },
};
