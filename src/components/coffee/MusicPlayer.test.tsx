import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { tracks } from "@/data/tracks";
import { MusicProvider } from "./MusicContext";
import { MusicPlayer } from "./MusicPlayer";
import type { ThemeMode } from "./useTheme";

const Player = ({ mode }: { mode: ThemeMode }) => <MusicProvider mode={mode}><MusicPlayer /></MusicProvider>;

vi.stubGlobal("Audio", class { src = ""; volume = 1; loop = false; preload = ""; paused = true; play() { this.paused = false; return Promise.resolve(); } pause() { this.paused = true; } addEventListener() {} removeEventListener() {} });

describe("MusicPlayer", () => {
  it("mostra a faixa do período e troca ao mudar Dia/Noite", () => {
    const { rerender } = render(<Player mode="morning" />);
    expect(screen.getByRole("button", { name: `Tocar ${tracks.morning.title}` })).toBeTruthy();
    rerender(<Player mode="night" />);
    expect(screen.getByRole("button", { name: `Tocar ${tracks.night.title}` })).toBeTruthy();
  });

  it("o volume abre e fecha por um botão, sem depender de hover", () => {
    render(<Player mode="morning" />);
    const botao = screen.getByRole("button", { name: "Mostrar controle de volume" });
    fireEvent.click(botao);
    expect(screen.getByRole("slider", { name: "Volume" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Esconder controle de volume" }));
    expect(screen.queryByRole("slider", { name: "Volume" })).toBeNull();
  });

  it("os dois arquivos de música apontam para public/music", () => {
    expect(tracks.morning.src).toMatch(/^\/music\/.+\.mp3$/);
    expect(tracks.night.src).toMatch(/^\/music\/.+\.mp3$/);
    expect(tracks.morning.src).not.toBe(tracks.night.src);
  });
});
