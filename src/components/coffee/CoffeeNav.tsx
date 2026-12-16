import { useEffect, useId, useState } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import { navItems } from "@/data/nav";
import { useActiveSection } from "../layout/useActiveSection";
import { PixelCup } from "./PixelCup";
import { ThemeToggle } from "./ThemeToggle";
import type { ThemeMode, ThemeOrigin } from "./useTheme";

const ids = navItems.map((n) => n.id);
const links = navItems.slice(1);

/**
 * Cabeçalho fixo. No computador os links ficam em linha, com um sublinhado que cresce do centro; no celular
 * viram um menu que desce com altura animada. Adaptado do "Header de site" da biblioteca aberta de
 * Vitor Cavalcante Gomes (vitorcg.com.br).
 */
export function CoffeeNav({ mode, onToggle }: { mode: ThemeMode; onToggle: (origin?: ThemeOrigin) => void }) {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-2 sm:px-8">
        <a href="#abertura" className="group flex shrink-0 items-center font-display text-lg font-semibold">
          <PixelCup className="brand-cup size-6" />
          <span className="brand-name grid min-w-0">
            <span className="min-w-0 overflow-hidden"><span className="block whitespace-nowrap pl-2">Coffee Time</span></span>
          </span>
        </a>
        <nav aria-label="Seções" className="hidden min-w-0 flex-1 justify-center lg:flex">
          <ul className="flex gap-1">
            {links.map((n) => {
              const on = active === n.id;
              return (
                <li key={n.id}>
                  <a href={`#${n.id}`} aria-current={on ? "true" : undefined}
                    className={`group/ln relative block whitespace-nowrap px-3 py-2 text-sm transition-colors duration-200 ${on ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                    {n.label}
                    <span aria-hidden="true" className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-center rounded-sm bg-accent transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0 group-hover/ln:scale-x-100"}`} />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1">
          <ThemeToggle mode={mode} onToggle={onToggle} />
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls={menuId}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex size-11 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-muted lg:hidden">
            {open ? <X className="size-5" aria-hidden="true" /> : <MenuIcon className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {/* Menu do celular: desce com altura animada. `inert` tira os links do foco enquanto fechado. */}
      <div id={menuId} inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <nav aria-label="Seções (menu)" className="mx-auto flex max-w-5xl flex-col px-5 pb-3 sm:px-8">
            {links.map((n) => (
              <a key={n.id} href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined} onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-sm transition-colors hover:bg-muted ${active === n.id ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
