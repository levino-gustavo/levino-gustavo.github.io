import { Moon, Sun } from "lucide-react";
import type { ThemeMode, ThemeOrigin } from "./useTheme";

export function ThemeToggle({ mode, onToggle }: { mode: ThemeMode; onToggle: (origin?: ThemeOrigin) => void }) {
  const isNight = mode === "night";
  return (
    <button type="button" onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        onToggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }} aria-pressed={isNight}
      aria-label={isNight ? "Mudar para o modo Dia" : "Mudar para o modo Noite"}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-card text-foreground backdrop-blur-sm transition-colors duration-300 hover:bg-card-hover">
      {isNight ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
    </button>
  );
}
