import { Moon, Sun } from "lucide-react";
import { SpringSwitch } from "./SpringSwitch";
import type { ThemeMode, ThemeOrigin } from "./useTheme";

/** Interruptor Dia/Noite. O centro dele é a origem da revelação circular da troca de tema. */
export function ThemeToggle({ mode, onToggle }: { mode: ThemeMode; onToggle: (origin?: ThemeOrigin) => void }) {
  const isNight = mode === "night";
  return (
    <SpringSwitch checked={isNight} label="Modo Noite"
      icon={isNight ? <Moon className="size-3.5" aria-hidden="true" /> : <Sun className="size-3.5" aria-hidden="true" />}
      onChange={(_, r) => onToggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 })} />
  );
}
