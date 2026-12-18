import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { personalBoard } from "@/data/personal";
import { tracks } from "@/data/tracks";
import { HoldButton } from "./HoldButton";
import { MusicProvider } from "./MusicContext";
import { PersonalBoard } from "./PersonalBoard";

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

  it("mostra as fotos reservadas, a comanda e o texto provisório", () => {
    ui();
    expect(screen.getAllByRole("img", { name: /Espaço reservado para foto/ })).toHaveLength(personalBoard.polaroids.length);
    expect(screen.getByRole("heading", { name: new RegExp(`Mesa: ${personalBoard.ticket.table}`) })).toBeTruthy();
    expect(screen.getByText("[Curiosidade 1]")).toBeTruthy();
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
