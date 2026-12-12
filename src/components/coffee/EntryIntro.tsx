import { useCallback, useEffect, useState } from "react";

export const INTRO_KEY = "coffee-intro-seen";
/** Linha do tempo (ms): porta parada → abre → zoom atravessando → some. Total ≈ 3,6 s. */
const T = { open: 1500, zoom: 2300, done: 3600 };

type Phase = "closed" | "opening" | "zooming" | "done";

/**
 * Introdução da primeira visita. Um script em __root.tsx marca <html data-intro="show">
 * antes da pintura quando ela deve rodar; caso contrário o overlay nunca aparece.
 * Para trocar o placeholder, passe doorImage (URL da ilustração da porta).
 */
export function EntryIntro({ doorImage }: { doorImage?: string }) {
  const [phase, setPhase] = useState<Phase>("closed");

  const finish = useCallback(() => {
    try { localStorage.setItem(INTRO_KEY, "1"); } catch { /* ignore */ }
    delete document.documentElement.dataset["intro"];
    setPhase("done");
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset["intro"] !== "show") { setPhase("done"); return; }
    const timers = [
      setTimeout(() => setPhase("opening"), T.open),
      setTimeout(() => setPhase("zooming"), T.zoom),
      setTimeout(finish, T.done),
    ];
    return () => timers.forEach(clearTimeout);
  }, [finish]);

  if (phase === "done") return null;
  const open = phase !== "closed";
  const panel = doorImage ? { backgroundImage: `url(${doorImage})` } : undefined;

  return (
    <div className="intro-overlay fixed inset-0 z-50 overflow-hidden bg-background" aria-label="Introdução" role="dialog" aria-modal="true">
      <div className={`intro-camera absolute inset-0 flex items-center justify-center ${phase === "zooming" ? "intro-zoom" : ""}`}>
        <div className="intro-frame relative h-[78svh] w-[min(72vw,26rem)]">
          <div className="absolute inset-0 bg-background" />
          <div style={panel} className={`intro-door ${doorImage ? "bg-cover bg-center" : "door-placeholder"} ${open ? "intro-door-open" : ""}`}>
            {!doorImage && <span className="door-knob" aria-hidden="true" />}
          </div>
        </div>
      </div>
      <p className="sr-only">Porta provisória da cafeteria Coffee Time se abrindo.</p>
      <button type="button" onClick={finish}
        className="absolute bottom-5 right-5 min-h-11 rounded-full border border-border bg-card px-4 text-sm text-muted-foreground backdrop-blur-sm transition-colors hover:text-foreground">
        Pular
      </button>
    </div>
  );
}
