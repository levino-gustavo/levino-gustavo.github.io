import { navItems } from "@/data/nav";
import { useActiveSection } from "../layout/useActiveSection";
import { PixelCup } from "./PixelCup";
import { ThemeToggle } from "./ThemeToggle";
import type { ThemeOrigin } from "./useTheme";
import type { ThemeMode } from "./useTheme";

const ids = navItems.map((n) => n.id);
const links = navItems.slice(1);

export function CoffeeNav({ mode, onToggle }: { mode: ThemeMode; onToggle: (origin?: ThemeOrigin) => void }) {
  const active = useActiveSection(ids);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 py-2.5 sm:px-8">
        <a href="#abertura" className="flex shrink-0 items-center gap-2 font-display text-lg font-semibold">
          <PixelCup className="size-6" /> <span className="hidden sm:inline">Coffee Time</span>
        </a>
        <nav aria-label="Seções" className="min-w-0 flex-1 overflow-x-auto">
          <ul className="flex w-max gap-1 sm:mx-auto">
            {links.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={active === n.id ? "true" : undefined}
                  className={`block whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors duration-200 ${active === n.id ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shrink-0"><ThemeToggle mode={mode} onToggle={onToggle} /></div>
      </div>
    </header>
  );
}
