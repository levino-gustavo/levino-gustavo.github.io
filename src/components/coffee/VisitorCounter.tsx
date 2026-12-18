import { useEffect, useState } from "react";
import { visitorCounter } from "@/data/site";
import { RollingCounter } from "./RollingCounter";
import { useVisitorCount } from "./useVisitorCount";

/** "Visitantes do café": o número real de visitas, que rola até o valor ao carregar. Some se não houver dado. */
export function VisitorCounter() {
  const data = useVisitorCount();
  const [shown, setShown] = useState(0);
  // Começa em 0 e vai para o valor real no quadro seguinte, para os dígitos rolarem.
  useEffect(() => {
    if (!data) return;
    const id = requestAnimationFrame(() => setShown(data.value));
    return () => cancelAnimationFrame(id);
  }, [data]);

  if (!visitorCounter.enabled || !data) return null;
  return (
    <section aria-label="Visitantes do café" className="mx-auto mt-16 w-fit max-w-full rounded-2xl border border-dashed border-border bg-card px-8 py-5 text-center">
      <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">Visitantes do café</p>
      <RollingCounter value={shown} className="mt-2 font-display text-4xl font-semibold text-foreground" />
      <p className="mt-2 text-xs text-muted-foreground">
        {data.counted ? "Obrigado por passar por aqui!" : "Contagem simples, sem dados pessoais."}
      </p>
    </section>
  );
}
