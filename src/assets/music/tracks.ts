/**
 * Faixas do player. Para trocar: envie o arquivo como asset nesta pasta e
 * aponte `src` para o novo .asset.json (ou para uma URL). Use só faixas livres de direitos.
 */
import bossa from "./placeholder-bossa.mp3.asset.json";
import lofi from "./placeholder-lofi.mp3.asset.json";
import type { ThemeMode } from "@/components/coffee/useTheme";

export const TRACKS = {
  morning: {
    title: "Bossa Nova",
    src: "/music/bossa-nova.mp3",
  },
  night: {
    title: "Lo-Fi",
    src: "/music/lofi.mp3",
  },
};
