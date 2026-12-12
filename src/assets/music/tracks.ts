/**
 * Faixas do player. Para trocar: envie o arquivo como asset nesta pasta e
 * aponte `src` para o novo .asset.json (ou para uma URL). Use só faixas livres de direitos.
 */
import bossa from "./placeholder-bossa.mp3.asset.json";
import lofi from "./placeholder-lofi.mp3.asset.json";
import type { ThemeMode } from "@/components/coffee/useTheme";

export const tracks: Record<ThemeMode, { title: string; src: string }> = {
  morning: { title: "[Faixa provisória — Bossa Nova]", src: bossa.url },
  night: { title: "[Faixa provisória — Lo-fi]", src: lofi.url },
};
