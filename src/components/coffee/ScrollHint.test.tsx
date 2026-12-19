import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ScrollHint } from "./ScrollHint";

const sfx = vi.hoisted(() => ({ key: vi.fn() }));
vi.mock("@/lib/sfx", () => ({ sfx }));

let alvo: HTMLElement;
const rolar = vi.fn();

beforeEach(() => {
  vi.stubGlobal("matchMedia", (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} }));
  alvo = document.createElement("section");
  alvo.id = "sobre";
  alvo.scrollIntoView = rolar;
  document.body.append(alvo);
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
  delete document.documentElement.dataset["intro"];
  rolar.mockClear(); sfx.key.mockClear();
});
afterEach(() => { alvo.remove(); vi.unstubAllGlobals(); });

describe("ScrollHint", () => {
  it("clicar na tecla desce para a próxima seção", () => {
    render(<ScrollHint />);
    fireEvent.click(screen.getByRole("button", { name: "Descer para a próxima seção" }));
    expect(rolar).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
    expect(sfx.key).toHaveBeenCalledTimes(1);
  });

  it("a seta para baixo no topo faz o mesmo", () => {
    render(<ScrollHint />);
    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(rolar).toHaveBeenCalledTimes(1);
  });

  it("não captura a seta fora do topo, com modificadores, em controles ou durante a introdução", () => {
    render(<ScrollHint />);
    Object.defineProperty(window, "scrollY", { value: 300, configurable: true });
    fireEvent.keyDown(window, { key: "ArrowDown" });
    Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
    fireEvent.keyDown(window, { key: "ArrowDown", ctrlKey: true });
    const campo = document.createElement("input"); campo.type = "range"; document.body.append(campo);
    fireEvent.keyDown(campo, { key: "ArrowDown" });
    campo.remove();
    document.documentElement.dataset["intro"] = "show";
    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(rolar).not.toHaveBeenCalled();
  });

  it("some (e sai do foco) ao rolar a página", () => {
    const { container } = render(<ScrollHint />);
    Object.defineProperty(window, "scrollY", { value: 400, configurable: true });
    act(() => { fireEvent.scroll(window); });
    expect(container.firstElementChild?.hasAttribute("inert")).toBe(true);
  });

  it("com 'reduzir animações' a rolagem é imediata", () => {
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: true, media: q, addEventListener() {}, removeEventListener() {} }));
    render(<ScrollHint />);
    fireEvent.keyDown(window, { key: "ArrowDown" });
    expect(rolar).toHaveBeenCalledWith({ behavior: "auto", block: "start" });
  });
});
