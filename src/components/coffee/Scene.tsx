import type { ThemeMode, ThemeShift } from "./useTheme";

/**
 * Cenário de fundo em camadas (placeholder em CSS até as ilustrações chegarem).
 * Sol, lua, lâmpadas e cores são guiados por --day-k em styles.css, então a troca Dia/Noite
 * acontece como um amanhecer/anoitecer contínuo, sem corte.
 */
export function Scene({ mode, shift }: { mode: ThemeMode; shift: ThemeShift }) {
  return (
    <>
      <div className="scene fixed inset-0 -z-10 overflow-hidden" role="img"
        aria-label={mode === "night" ? "Cenário provisório: cafeteria à noite, luz âmbar" : "Cenário provisório: cafeteria pela manhã, luz do sol na janela"}>
        <div className="scene-shaft" />
        <div className="scene-sun" />
        <div className="scene-moon" />
        <div className="scene-lamps"><span /></div>
        <div className="scene-overlay" />
      </div>
      {/* Brilho passageiro do horizonte; só existe durante a troca. `key` reinicia a animação a cada troca. */}
      {shift && <div key={shift} className="horizon-wash" data-kind={shift} aria-hidden="true" />}
    </>
  );
}
