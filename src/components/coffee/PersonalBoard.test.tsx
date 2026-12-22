import { act, createEvent, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { personalBoard } from "@/data/personal";
import { tracks } from "@/data/tracks";
import { HoldButton } from "./HoldButton";
import { MusicProvider } from "./MusicContext";
import { PersonalBoard } from "./PersonalBoard";

vi.mock("@/lib/sfx", () => ({ sfx: { pop: vi.fn(), sip: vi.fn(), pour: vi.fn(), grind: vi.fn(), water: vi.fn(), mrrp: vi.fn(), key: vi.fn() } }));

vi.stubGlobal("Audio", class { src = ""; volume = 1; loop = false; preload = ""; paused = true; play() { this.paused = false; return Promise.resolve(); } pause() { this.paused = true; } addEventListener() {} removeEventListener() {} });

const down = (el: Element) => { const e = createEvent.pointerDown(el); fireEvent(el, e); };
const up = (el: Element) => { const e = createEvent.pointerUp(el); fireEvent(el, e); };

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("HoldButton", () => {
  it("só confirma se segurar até o fim", () => {
    const onConfirm = vi.fn();
    render(<HoldButton duration={1000} onConfirm={onConfirm} done="Pronto">Segure</HoldButton>);
    const b = screen.getByRole("button", { name: "Segure" });
    down(b); act(() => { vi.advanceTimersByTime(600); }); up(b); act(() => { vi.advanceTimersByTime(1000); });
    expect(onConfirm).not.toHaveBeenCalled(); // soltou antes
    down(b); act(() => { vi.advanceTimersByTime(1000); });
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Pronto")).toBeTruthy();
  });

  it("tem um caminho sem segurar para teclado e leitor de tela", () => {
    const onConfirm = vi.fn();
    render(<HoldButton onConfirm={onConfirm}>Segure</HoldButton>);
    fireEvent.click(screen.getByRole("button", { name: "Revelar sem segurar" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});

describe("PersonalBoard", () => {
  const ui = () => render(<MusicProvider mode="morning"><PersonalBoard /></MusicProvider>);

  it("mostra a comanda 'Padrões da casa' com as suas curiosidades e as fotos ainda reservadas", () => {
    ui();
    expect(screen.getByRole("heading", { name: "Padrões da casa" })).toBeTruthy();
    expect(screen.getByText("Não pode faltar café..")).toBeTruthy();
    expect(screen.getByText("....E MAIS CAFÉ!!!!!!")).toBeTruthy();
    expect(screen.getByText("Tenho fascínio por calistenia e café...")).toBeTruthy();
    expect(screen.getAllByRole("img", { name: /Espaço reservado para foto/ })).toHaveLength(personalBoard.polaroids.length);
  });

  it("a foto Animais solta uma foto por toque e, na quarta, tocar recolhe todas", () => {
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: q.includes("reduce"), media: q, addEventListener() {}, removeEventListener() {} }));
    ui();
    const baralho = () => screen.getByRole("button", { name: /^Animais:/ });
    expect(screen.queryByRole("list", { name: "Fotos dos animais" })).toBeNull();
    for (let i = 1; i <= 4; i++) {
      fireEvent.click(baralho());
      expect(within(screen.getByRole("list", { name: "Fotos dos animais" })).getAllByRole("figure")).toHaveLength(i);
    }
    expect(screen.getByRole("img", { name: /Gata cinza rajada/ })).toBeTruthy();
    expect(screen.getByRole("img", { name: /Gata branca com manchas pretas/ })).toBeTruthy();
    // só a última foto é botão para recolher
    fireEvent.click(screen.getByRole("button", { name: /Clarice, Improba da silva\. Recolher todas as fotos/ }));
    expect(screen.queryByRole("list", { name: "Fotos dos animais" })).toBeNull();
    vi.unstubAllGlobals();
  });

  it("o baralho também recolhe quando todas já caíram", () => {
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: q.includes("reduce"), media: q, addEventListener() {}, removeEventListener() {} }));
    ui();
    for (let i = 0; i < 4; i++) fireEvent.click(screen.getByRole("button", { name: /^Animais:/ }));
    fireEvent.click(screen.getByRole("button", { name: /Recolher todas$/ }));
    expect(screen.queryByRole("list", { name: "Fotos dos animais" })).toBeNull();
    vi.unstubAllGlobals();
  });

  it("o bilhete 'Tocando agora' controla a faixa do período", () => {
    ui();
    const tocar = screen.getByRole("button", { name: `Tocar ${tracks.morning.title}` });
    fireEvent.click(tocar);
    expect(screen.getByRole("button", { name: `Pausar ${tracks.morning.title}` }).getAttribute("aria-pressed")).toBe("true");
  });

  it("o pedido especial revela a curiosidade e dá para esconder de novo", () => {
    ui();
    fireEvent.click(screen.getByRole("button", { name: "Revelar sem segurar" }));
    expect(screen.getByText(personalBoard.secret.reveal)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Esconder de novo/ }));
    expect(screen.queryByText(personalBoard.secret.reveal)).toBeNull();
  });
});
