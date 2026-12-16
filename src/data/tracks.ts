import type { ThemeMode } from "@/components/coffee/useTheme";

/**
 * Faixas do player (arquivos em public/music/). Para trocar: coloque o arquivo em public/music/ e
 * aponte `src` para ele. Use só músicas que você tem direito de publicar (própria, domínio público
 * ou licença que permita uso em site).
 */
export const tracks: Record<ThemeMode, { title: string; src: string }> = {
  morning: { title: "goody news day", src: "/music/goody-news-day.mp3" },
  night: { title: "u've to exist", src: "/music/uve-to-exist.mp3" },
};
