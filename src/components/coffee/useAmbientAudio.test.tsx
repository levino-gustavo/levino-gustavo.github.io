import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AUDIO_FADE_MS, toAudioVolume, useAmbientAudio } from "./useAmbientAudio";

/** <audio> falso: jsdom não toca mídia. Guarda src/volume/pausado para conferirmos o comportamento. */
class FakeAudio extends EventTarget {
  static all: FakeAudio[] = [];
  src = ""; volume = 1; loop = false; preload = ""; paused = true;
  constructor() { super(); FakeAudio.all.push(this); }
  play() { this.paused = false; return Promise.resolve(); }
  pause() { if (!this.paused) { this.paused = true; this.dispatchEvent(new Event("pause")); } }
}

let frames: Array<(t: number) => void> = [];
let now = 0;
/** Avança o relógio simulado, rodando os quadros de animação pendentes (~60 fps). */
function advance(ms: number) {
  const end = now + ms;
  while (now < end) {
    now += 16;
    const batch = frames; frames = [];
    act(() => batch.forEach((f) => f(now)));
  }
}

beforeEach(() => {
  FakeAudio.all = []; frames = []; now = 0;
  vi.stubGlobal("Audio", FakeAudio);
  vi.stubGlobal("requestAnimationFrame", (cb: (t: number) => void) => frames.push(cb));
  vi.stubGlobal("cancelAnimationFrame", () => { frames = []; });
  localStorage.clear();
});
afterEach(() => vi.unstubAllGlobals());

describe("useAmbientAudio", () => {
  it("nunca toca sozinho", () => {
    renderHook(() => useAmbientAudio("dia.mp3"));
    expect(FakeAudio.all.every((a) => a.paused)).toBe(true);
  });

  it("troca de faixa com crossfade quando já está tocando", () => {
    const { result, rerender } = renderHook(({ s }) => useAmbientAudio(s), { initialProps: { s: "dia.mp3" } });
    act(() => result.current.toggle());
    expect(result.current.playing).toBe(true);
    rerender({ s: "noite.mp3" });
    advance(AUDIO_FADE_MS + 100);
    const tocando = FakeAudio.all.filter((a) => !a.paused);
    expect(tocando).toHaveLength(1);
    expect(tocando[0]?.src).toBe("noite.mp3");
  });

  it("mexer no volume DURANTE a troca não prende a faixa antiga (bug original)", () => {
    const { result, rerender } = renderHook(({ s }) => useAmbientAudio(s), { initialProps: { s: "dia.mp3" } });
    act(() => result.current.toggle());
    rerender({ s: "noite.mp3" });
    advance(300);
    act(() => result.current.setVolume(0.8)); // meio do fade
    advance(AUDIO_FADE_MS + 100);
    const tocando = FakeAudio.all.filter((a) => !a.paused);
    expect(tocando.map((a) => a.src)).toEqual(["noite.mp3"]);
    expect(tocando[0]?.volume).toBeCloseTo(toAudioVolume(0.8), 2);
  });

  it("volume escolhido vale também depois da troca, inclusive volume 0", () => {
    const { result, rerender } = renderHook(({ s }) => useAmbientAudio(s), { initialProps: { s: "dia.mp3" } });
    act(() => result.current.toggle());
    act(() => result.current.setVolume(0));
    rerender({ s: "noite.mp3" });
    advance(AUDIO_FADE_MS + 100);
    expect(FakeAudio.all.find((a) => !a.paused)?.src).toBe("noite.mp3");
    act(() => result.current.setVolume(0.55));
    expect(FakeAudio.all.find((a) => !a.paused)?.volume).toBeCloseTo(toAudioVolume(0.55), 2);
  });

  it("várias trocas seguidas terminam na faixa do último modo", () => {
    const { result, rerender } = renderHook(({ s }) => useAmbientAudio(s), { initialProps: { s: "dia.mp3" } });
    act(() => result.current.toggle());
    for (const s of ["noite.mp3", "dia.mp3", "noite.mp3"]) { rerender({ s }); advance(250); act(() => result.current.setVolume(0.3)); }
    advance(AUDIO_FADE_MS + 100);
    expect(FakeAudio.all.filter((a) => !a.paused).map((a) => a.src)).toEqual(["noite.mp3"]);
  });

  it("trocar de modo com a música pausada só prepara a faixa nova", () => {
    const { result, rerender } = renderHook(({ s }) => useAmbientAudio(s), { initialProps: { s: "dia.mp3" } });
    rerender({ s: "noite.mp3" });
    expect(result.current.playing).toBe(false);
    act(() => result.current.toggle());
    expect(FakeAudio.all.find((a) => !a.paused)?.src).toBe("noite.mp3");
  });

  it("o controle de 0% a 100% corresponde a 8% a 88% do volume real", () => {
    const { result } = renderHook(() => useAmbientAudio("dia.mp3"));
    act(() => result.current.toggle());
    act(() => result.current.setVolume(0));
    expect(FakeAudio.all.find((a) => !a.paused)?.volume).toBeCloseTo(0.08, 2);
    act(() => result.current.setVolume(1));
    expect(FakeAudio.all.find((a) => !a.paused)?.volume).toBeCloseTo(0.88, 2);
    expect(result.current.volume).toBe(1);
  });

  it("restaura o volume salvo sem tocar e ignora valores inválidos", () => {
    localStorage.setItem("coffee-volume", "0.35");
    const { result } = renderHook(() => useAmbientAudio("dia.mp3"));
    expect(result.current.volume).toBe(0.35);
    expect(FakeAudio.all.every((a) => a.paused)).toBe(true);
    act(() => result.current.setVolume(Number.NaN));
    expect(result.current.volume).toBe(0.35);
    act(() => result.current.setVolume(7));
    expect(result.current.volume).toBe(1);
  });
});
