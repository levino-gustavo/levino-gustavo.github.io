import { useState } from "react";
import { useAmbientAudio } from "./useAmbientAudio";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { tracks } from "@/assets/music/tracks";
import { PixelCup } from "./PixelCup";
import type { ThemeMode } from "./useTheme";

/** Player discreto: nunca toca sozinho; troca de faixa com fade ao mudar Dia/Noite. */
export function MusicPlayer({ mode }: { mode: ThemeMode }) {
  const [open, setOpen] = useState(false);
  const track = tracks[mode];
  const { playing, volume, setVolume, toggle, error } = useAmbientAudio(track.src);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-border bg-card p-1.5 shadow-sm backdrop-blur-md">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="music-volume"
        aria-label={open ? "Esconder controle de volume" : "Mostrar controle de volume"}
        className="inline-flex size-9 items-center justify-center rounded-full hover:bg-card-hover">
        <PixelCup className={`size-6 ${playing ? "" : "opacity-70"}`} />
      </button>
      {open && (
        <div id="music-volume" className="flex items-center gap-2 pl-1">
          <span className="sr-only" aria-live="polite">{error ? "Não foi possível carregar a faixa." : track.title}</span>
          {volume === 0 ? <VolumeX className="size-4 text-muted-foreground" aria-hidden="true" /> : <Volume2 className="size-4 text-muted-foreground" aria-hidden="true" />}
          <input type="range" min={0} max={1} step={0.05} value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Volume" aria-valuetext={`${Math.round(volume * 100)}%`}
            className="w-24 accent-(--accent)" />
        </div>
      )}
      {error && <span className="pl-1 text-xs text-muted-foreground">Faixa indisponível</span>}
      <button type="button" onClick={toggle} aria-pressed={playing}
        aria-label={playing ? `Pausar ${track.title}` : `Tocar ${track.title}`}
        className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90">
        {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
      </button>
    </div>
  );
}
