import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { CoffeeNav } from "./CoffeeNav";
import { SpringSwitch } from "./SpringSwitch";
import { ThemeToggle } from "./ThemeToggle";
import { Typewriter } from "./Typewriter";

beforeAll(() => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.stubGlobal("matchMedia", (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} }));
});

describe("SpringSwitch / ThemeToggle", () => {
  it("é um interruptor de verdade e avisa a mudança", () => {
    const onChange = vi.fn();
    render(<SpringSwitch checked={false} label="Som" onChange={onChange} />);
    const sw = screen.getByRole("switch", { name: "Som" });
    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledWith(true, expect.anything());
  });

  it("o toggle de tema entrega o ponto de origem da revelação", () => {
    const onToggle = vi.fn();
    render(<ThemeToggle mode="morning" onToggle={onToggle} />);
    fireEvent.click(screen.getByRole("switch", { name: "Modo Noite" }));
    expect(onToggle).toHaveBeenCalledWith({ x: expect.any(Number), y: expect.any(Number) });
  });
});

describe("Typewriter", () => {
  it("mostra a 1ª frase de cara e deixa todas para leitores de tela", () => {
    render(<Typewriter words={["primeira", "segunda"]} />);
    expect(screen.getByText("primeira")).toBeTruthy();
    expect(screen.getByText("primeira, segunda")).toBeTruthy();
  });
});

describe("CoffeeNav (menu do celular)", () => {
  it("abre e fecha pelo botão, e fecha com Esc", () => {
    render(<CoffeeNav mode="morning" onToggle={() => {}} />);
    const botao = screen.getByRole("button", { name: "Abrir menu" });
    expect(botao.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(botao);
    expect(screen.getByRole("button", { name: "Fechar menu" }).getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Abrir menu" }).getAttribute("aria-expanded")).toBe("false");
  });
});
