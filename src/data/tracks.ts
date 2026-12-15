import type { ThemeMode } from "@/components/coffee/useTheme";

/**
 * Faixas do player (arquivos em public/music/). Para trocar: coloque o arquivo em public/music/ e
 * aponte `src` para ele. Use só músicas que você tem direito de publicar (própria, domínio público
 * ou licença que permita uso em site) e anote a fonte/licença abaixo.
 */
export const tracks: Record<ThemeMode, { title: string; src: string }> = {
  // Provisório: ainda não há faixa de Bossa Nova para o Dia, então o Dia usa a mesma faixa. Troque por /music/bossa.mp3.
  morning: { title: "Coffee Time: Night (Lo-fi)", src: "/music/lofi.mp3" },
  night: { title: "Coffee Time: Night (Lo-fi)", src: "/music/lofi.mp3" },
};
