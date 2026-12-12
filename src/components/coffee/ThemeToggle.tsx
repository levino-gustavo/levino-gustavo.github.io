import { Moon, Sun } from "lucide-react";
import type { ThemeMode } from "./useTheme";

export function ThemeToggle({ mode, onToggle }: { mode: ThemeMode; onToggle: () => void }) {
  const isNight = mode === "night";
  return (
    <button type="button" onClick={onToggle} aria-pressed={isNight}
      aria-label={isNight ? "Mudar para o modo Dia" : "Mudar para o modo Noite"}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-card text-foreground backdrop-blur-sm transition-colors duration-300 hover:bg-card-hover">
      {isNight ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
    </button>
  );
}
