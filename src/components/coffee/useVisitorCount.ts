import { useEffect, useState } from "react";
import { visitorCounter } from "@/data/site";
import { isLocalHost } from "@/lib/env";

const KEY = "coffee-visit-at";

async function call(kind: "hit" | "get", signal: AbortSignal): Promise<number> {
  const { endpoint, key } = visitorCounter;
  const res = await fetch(`${endpoint}/${kind}/${encodeURIComponent(key)}`, { signal });
  if (!res.ok) throw new Error(`contador: HTTP ${res.status}`);
  const n = Number(((await res.json()) as { value?: unknown }).value);
  if (!Number.isFinite(n) || n < 0) throw new Error("contador: resposta inválida");
  return n;
}

/**
 * Número de visitantes, ou null enquanto carrega / se o serviço falhar (aí o contador não aparece).
 * Conta 1 visita por navegador a cada `hoursBetweenCounts` horas; no seu computador (localhost) e em
 * navegadores automatizados só LÊ o número, para não inflar a contagem.
 */
export function useVisitorCount() {
  const [state, setState] = useState<{ value: number; counted: boolean } | null>(null);
  useEffect(() => {
    if (!visitorCounter.enabled) return;
    const ctl = new AbortController();
    const timeout = window.setTimeout(() => ctl.abort(), 5000);
    (async () => {
      let last = 0;
      try { last = Number(localStorage.getItem(KEY)) || 0; } catch { /* sem storage: só lê */ last = Date.now(); }
      const stale = Date.now() - last > visitorCounter.hoursBetweenCounts * 3_600_000;
      const mayCount = stale && !isLocalHost() && !navigator.webdriver;
      try {
        if (mayCount) {
          const value = await call("hit", ctl.signal);
          try { localStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ }
          setState({ value, counted: true });
        } else {
          setState({ value: await call("get", ctl.signal), counted: false });
        }
      } catch { /* serviço fora do ar ou bloqueado: o contador simplesmente não aparece */ }
    })();
    return () => { window.clearTimeout(timeout); ctl.abort(); };
  }, []);
  return state;
}
