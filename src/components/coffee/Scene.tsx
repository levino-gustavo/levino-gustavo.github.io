import type { ThemeMode, ThemeShift } from "./useTheme";

/**
 * Fundo fixo da página: apenas o degradê de céu/parede/chão, que acompanha o tema.
 * A ilustração da abertura (janela, balcão, barista, máquina) fica em HeroScene.tsx.
 */
export function Scene({ mode: _mode, shift }: { mode: ThemeMode; shift: ThemeShift }) {
  return (
    <>
      <div className="scene fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="scene-overlay" />
      </div>
      {/* Brilho passageiro do horizonte; só aparece no fade sem View Transitions. `key` reinicia a animação. */}
      {shift && <div key={shift} className="horizon-wash" data-kind={shift} aria-hidden="true" />}
    </>
  );
}
