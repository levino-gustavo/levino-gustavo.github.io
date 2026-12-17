import { act, createEvent, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CustomCursor } from "./CustomCursor";
import { RollingCounter } from "./RollingCounter";
import { VisitorCounter } from "./VisitorCounter";

const localHost = vi.hoisted(() => ({ value: false }));
vi.mock("@/lib/env", () => ({ isLocalHost: () => localHost.value }));

const fetchMock = vi.fn();
function resposta(value: unknown, ok = true, status = 200) {
  return Promise.resolve({ ok, status, json: () => Promise.resolve({ value }) });
}

beforeEach(() => {
  localStorage.clear();
  localHost.value = false;
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => window.setTimeout(() => cb(0), 0));
  vi.stubGlobal("cancelAnimationFrame", (id: number) => window.clearTimeout(id));
});
afterEach(() => vi.unstubAllGlobals());

describe("RollingCounter", () => {
  it("lê o número formatado e tem uma fita por dígito", () => {
    const { container } = render(<RollingCounter value={12480} />);
    expect(screen.getByText("12.480")).toBeTruthy();
    expect(container.querySelectorAll("[style*='translateY']")).toHaveLength(5);
  });
});

describe("VisitorCounter", () => {
  it("conta a visita (hit) uma vez e mostra o número real", async () => {
    fetchMock.mockReturnValue(resposta("1234"));
    render(<VisitorCounter />);
    await waitFor(() => expect(screen.getByText("Obrigado por passar por aqui!")).toBeTruthy());
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain("/hit/");
    expect(localStorage.getItem("coffee-visit-at")).toBeTruthy();
  });

  it("recarregar a página logo depois só lê (get), sem somar de novo", async () => {
    localStorage.setItem("coffee-visit-at", String(Date.now()));
    fetchMock.mockReturnValue(resposta("1234"));
    render(<VisitorCounter />);
    await waitFor(() => expect(screen.getByText("Contagem simples, sem dados pessoais.")).toBeTruthy());
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain("/get/");
  });

  it("no localhost só lê, mesmo na primeira visita", async () => {
    localHost.value = true;
    fetchMock.mockReturnValue(resposta("7"));
    render(<VisitorCounter />);
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(String(fetchMock.mock.calls[0]?.[0])).toContain("/get/");
    expect(localStorage.getItem("coffee-visit-at")).toBeNull();
  });

  it("se o serviço falhar, não aparece nada (nunca um número inventado)", async () => {
    fetchMock.mockReturnValue(Promise.reject(new Error("fora do ar")));
    const { container } = render(<VisitorCounter />);
    await act(async () => { await Promise.resolve(); });
    expect(container.textContent).toBe("");
  });

  it("resposta estranha também não mostra nada", async () => {
    fetchMock.mockReturnValue(resposta("abc"));
    const { container } = render(<VisitorCounter />);
    await act(async () => { await Promise.resolve(); });
    expect(container.textContent).toBe("");
  });
});

/** O jsdom não tem PointerEvent: criamos o evento e acrescentamos o tipo de ponteiro. */
function mexer(tipo: "mouse" | "touch", x = 100, y = 80) {
  const ev = createEvent.pointerMove(window, { clientX: x, clientY: y });
  Object.defineProperty(ev, "pointerType", { value: tipo });
  fireEvent(window, ev);
}

describe("CustomCursor", () => {
  const mm = (matches: (q: string) => boolean) =>
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: matches(q), media: q, addEventListener() {}, removeEventListener() {} }));

  it("com mouse: liga a classe ao mexer o ponteiro e desliga ao sair da janela", async () => {
    mm((q) => q.includes("hover: hover"));
    render(<CustomCursor />);
    await waitFor(() => expect(document.querySelector(".cursor-layer")).toBeTruthy());
    mexer("mouse");
    expect(document.documentElement.classList.contains("custom-cursor")).toBe(true);
    fireEvent.pointerLeave(document.documentElement);
    expect(document.documentElement.classList.contains("custom-cursor")).toBe(false);
  });

  it("no toque (sem hover/ponteiro fino) o cursor do sistema fica como está", async () => {
    mm(() => false);
    render(<CustomCursor />);
    await waitFor(() => expect(document.querySelector(".cursor-layer")).toBeTruthy());
    mexer("touch");
    expect(document.documentElement.classList.contains("custom-cursor")).toBe(false);
  });

  it("em cores forçadas (alto contraste) mantém o cursor do sistema", async () => {
    mm((q) => q.includes("hover: hover") || q.includes("forced-colors"));
    render(<CustomCursor />);
    await waitFor(() => expect(document.querySelector(".cursor-layer")).toBeTruthy());
    mexer("mouse", 5, 5);
    expect(document.documentElement.classList.contains("custom-cursor")).toBe(false);
  });
});
