import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Menu } from "./CoffeeSections";

describe("Menu de projetos", () => {
  it("cartão com detalhes abre e fecha ao clicar no título", () => {
    render(<Menu />);
    const botao = screen.getByRole("button", { name: /SoundBPM/ });
    expect(botao.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(botao);
    expect(botao.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getAllByText("O problema").length).toBeGreaterThan(0);
    fireEvent.click(botao);
    expect(botao.getAttribute("aria-expanded")).toBe("false");
  });

  it("cada cartão abre de forma independente", () => {
    render(<Menu />);
    const a = screen.getByRole("button", { name: /SoundBPM/ });
    const b = screen.getByRole("button", { name: /Portfólio de Leandro/ });
    fireEvent.click(a);
    fireEvent.click(b);
    expect(a.getAttribute("aria-expanded")).toBe("true");
    expect(b.getAttribute("aria-expanded")).toBe("true");
  });

  it("projeto sem detalhes não vira botão (nada inventado)", () => {
    render(<Menu />);
    expect(screen.queryByRole("button", { name: /Site do TCC/ })).toBeNull();
    expect(screen.getByRole("heading", { name: /Site do TCC/ })).toBeTruthy();
  });
});
