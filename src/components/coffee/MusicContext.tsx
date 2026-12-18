import { createContext, useContext, type ReactNode } from "react";
import { tracks } from "@/data/tracks";
import { useAmbientAudio } from "./useAmbientAudio";
import type { ThemeMode } from "./useTheme";

type Music = ReturnType<typeof useAmbientAudio> & { track: { title: string; src: string } };
const Ctx = createContext<Music | null>(null);

/** Um só player de áudio para a página inteira: o player flutuante e o bilhete "Tocando agora" falam com o mesmo. */
export function MusicProvider({ mode, children }: { mode: ThemeMode; children: ReactNode }) {
  const track = tracks[mode];
  const audio = useAmbientAudio(track.src);
  return <Ctx.Provider value={{ ...audio, track }}>{children}</Ctx.Provider>;
}

export function useMusic(): Music {
  const m = useContext(Ctx);
  if (!m) throw new Error("useMusic precisa estar dentro de <MusicProvider>");
  return m;
}
