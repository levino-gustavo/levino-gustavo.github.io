import { useState } from "react";
import { Disc3, Pause, Play, Volume, Volume1, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { tracks } from "@/data/tracks";
import { useAmbientAudio } from "./useAmbientAudio";
import type { ThemeMode } from "./useTheme";

/**
 * Player discreto: nunca toca sozinho; troca de faixa com crossfade ao mudar Dia/Noite.
 * O disco gira enquanto toca e mostra o nome da faixa ao passar o mouse ou receber foco.
 */
export function MusicPlayer({ mode }: { mode: ThemeMode }) {
  const [open, setOpen] = useState(false);
  const track = tracks[mode];
  const { playing, volume, setVolume, toggle, error } = useAmbientAudio(track.src);

  // Como no YouTube: o alto-falante mostra mais ondas conforme o volume sobe.
  const VolumeIcon = volume < 0.34 ? Volume : volume < 0.67 ? Volume1 : Volume2;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full border border-border bg-card p-2 shadow-sm backdrop-blur-md">
      {/* O disco só mostra a faixa; não é um botão. */}
      <div className="music-disc-control flex min-w-0 items-center" role="group" tabIndex={0} aria-label={`Faixa atual: ${track.title}`}>
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full">
          <span className={`music-disc size-7 ${playing ? "is-playing" : "opacity-70"}`} aria-hidden="true">
            <Disc3 className="music-disc-spin size-full" />
          </span>
        </span>
        <span className="music-track grid min-w-0" aria-hidden="true">
          <span className="min-w-0 overflow-hidden">
            <span key={track.title} className="music-track-title block w-40 truncate whitespace-nowrap pl-1 pr-2 text-sm font-medium">{track.title}</span>
          </span>
        </span>
      </div>
      {error && <span className="pr-1 text-xs text-muted-foreground" role="status">Faixa indisponível</span>}
      {open && (
        // No celular o volume abre num painel acima do player, largo e fácil de arrastar.
        <div id="music-volume"
          className="absolute bottom-full right-0 mb-2 flex items-center gap-3 rounded-full border border-border bg-card px-4 shadow-sm sm:static sm:mb-0 sm:gap-0 sm:border-0 sm:bg-transparent sm:px-0 sm:pl-1 sm:shadow-none">
          <input type="range" min={0} max={1} step={0.05} value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Volume" aria-valuetext={`${Math.round(volume * 100)}%`}
            className="h-12 w-52 cursor-pointer accent-(--accent) sm:h-8 sm:w-24" />
          <span className="w-9 text-right text-sm tabular-nums text-muted-foreground sm:hidden" aria-hidden="true">{Math.round(volume * 100)}%</span>
        </div>
      )}
      {/* Volume fica à parte do disco: sempre visível, sem depender de hover. */}
      <Button size="icon" variant="ghost" type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={open ? "music-volume" : undefined}
        aria-label={open ? "Esconder controle de volume" : "Mostrar controle de volume"}
        className="inline-flex size-12 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-card-hover hover:text-foreground">
        <VolumeIcon className="size-5" aria-hidden="true" />
      </Button>
      <Button size="icon" type="button" onClick={toggle} aria-pressed={playing}
        aria-label={playing ? `Pausar ${track.title}` : `Tocar ${track.title}`}
        className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90">
        {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
      </Button>
    </div>
  );
}
