import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "@/data/profile";
import { CoffeeFooter } from "./CoffeeFooter";

describe("CoffeeFooter", () => {
  it("tem as colunas com os seus links e nada que não existe (Blog, newsletter)", () => {
    render(<CoffeeFooter />);
    expect(screen.getByRole("navigation", { name: "Navegar" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /GitHub/ }).getAttribute("href")).toBe(profile.links.github);
    expect(screen.getByRole("link", { name: /LinkedIn/ }).getAttribute("href")).toBe(profile.links.linkedin);
    expect(screen.getByRole("link", { name: /Currículo/ }).hasAttribute("download")).toBe(true);
    expect(screen.queryByText(/blog/i)).toBeNull();
    expect(screen.queryByText(/newsletter|assinar/i)).toBeNull();
  });

  it("os projetos no ar abrem em outra aba, com os endereços dos projetos", () => {
    render(<CoffeeFooter />);
    const link = screen.getByRole("link", { name: /SoundBPM/ });
    expect(link.getAttribute("href")).toMatch(/^https:\/\//);
    expect(link.getAttribute("target")).toBe("_blank");
  });

  it("o recado é um formulário mailto honesto (sem servidor) e avisa o que acontece", () => {
    render(<CoffeeFooter />);
    const campo = screen.getByLabelText(/Deixe um recado/);
    const form = campo.closest("form")!;
    expect(form.getAttribute("action")).toBe(`mailto:${profile.links.email}`);
    expect(form.getAttribute("method")).toBe("get");
    expect(campo.getAttribute("name")).toBe("body");
    expect(screen.getByText(/nada é guardado aqui/)).toBeTruthy();
    fireEvent.change(campo, { target: { value: "oi!" } });
    fireEvent.submit(form);
    expect(screen.getByText("Valeu!")).toBeTruthy();
  });
});
