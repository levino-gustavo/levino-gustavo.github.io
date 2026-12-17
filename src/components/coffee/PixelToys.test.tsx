import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BeanToy, CatToy, CupToy, PlantToy } from "./PixelToys";
import { ScrambleText } from "./ScrambleText";

const sfx = vi.hoisted(() => ({ sip: vi.fn(), pour: vi.fn(), grind: vi.fn(), pop: vi.fn(), water: vi.fn(), mrrp: vi.fn() }));
vi.mock("@/lib/sfx", () => ({ sfx }));

beforeEach(() => Object.values(sfx).forEach((f) => f.mockClear()));

describe("brinquedos em pixel art", () => {
  it("a xícara alterna entre cheia e vazia, com som e nome acessível", () => {
    render(<CupToy />);
    fireEvent.click(screen.getByRole("button", { name: /cheia\. Dar um gole/ }));
    expect(sfx.sip).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: /vazia\. Encher de novo/ }));
    expect(sfx.pour).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button", { name: /cheia/ })).toBeTruthy();
  });

  it("grão, planta e gatinho também mudam de estado", () => {
    render(<><BeanToy /><PlantToy /><CatToy /></>);
    fireEvent.click(screen.getByRole("button", { name: /inteiro\. Moer/ }));
    expect(sfx.grind).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /moído/ })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /seca\. Regar/ }));
    expect(sfx.water).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /viçosa/ })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /dormindo\. Acordar/ }));
    expect(sfx.mrrp).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /acordado/ })).toBeTruthy();
  });

  it("um arraste com o mouse não conta como clique", () => {
    render(<CupToy />);
    const botao = screen.getByRole("button", { name: /cheia/ });
    const ev = (tipo: "pointerDown" | "pointerMove" | "pointerUp", x: number, y: number) => {
      // O jsdom não tem PointerEvent: acrescentamos as propriedades à mão.
      const e = createEvent[tipo](botao);
      Object.entries({ pointerType: "mouse", clientX: x, clientY: y, button: 0, pointerId: 1 }).forEach(([k, v]) => Object.defineProperty(e, k, { value: v }));
      fireEvent(botao, e);
    };
    ev("pointerDown", 10, 10); ev("pointerMove", 80, 60); ev("pointerUp", 80, 60);
    fireEvent.click(botao);
    expect(sfx.sip).not.toHaveBeenCalled();
    fireEvent.click(botao); // o clique seguinte, sem arrastar, funciona
    expect(sfx.sip).toHaveBeenCalledTimes(1);
  });
});

describe("ScrambleText", () => {
  it("leitores de tela leem o texto pronto", () => {
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: q.includes("reduce"), media: q, addEventListener() {}, removeEventListener() {} }));
    render(<ScrambleText text="Coffee Time: Night" />);
    expect(screen.getByText("Coffee Time: Night", { selector: ".sr-only" })).toBeTruthy();
    vi.unstubAllGlobals();
  });
});
