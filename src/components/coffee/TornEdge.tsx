const W = 1440;
const H = 30;

// Semente fixa: o rasgo é sempre o mesmo, sem Math.random no render (evita diferença entre servidor e navegador).
function tornPath() {
  let seed = 11;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let d = `M0 0H${W}V${H * 0.45}`;
  let x = W;
  while (x > 0) {
    x -= 6 + rand() * 26;
    // Quase tudo é um serrilhado miúdo; de vez em quando uma lasca mais funda.
    const deep = rand() < 0.12;
    const y = H * 0.3 + rand() * H * 0.25 + (deep ? H * 0.35 : 0);
    d += `L${Math.max(x, 0).toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}
const PATH = tornPath();

/**
 * Borda de papel rasgado com sombra curta. Por padrão fica no topo do elemento pai e o pé irregular desce;
 * com `above`, a faixa é virada e fica ACIMA do pai, com o serrilhado para cima (a "página arrancada").
 * `color` é a cor do papel (aceita var(--token)). Adaptado de "Borda rasgada" da biblioteca aberta de
 * Vitor Cavalcante Gomes (vitorcg.com.br).
 */
export function TornEdge({ color, above = false, className = "" }: { color: string; above?: boolean; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 h-5 w-full sm:h-6 ${above ? "bottom-full -scale-y-100" : "top-0"} ${className}`}
      style={{ filter: "drop-shadow(0 3px 2px rgb(0 0 0 / var(--torn-shadow, 0.2)))" }}>
      <path d={PATH} style={{ fill: color }} />
    </svg>
  );
}
