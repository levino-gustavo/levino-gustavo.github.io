/**
 * Número em que cada dígito é uma fita de 0 a 9 que rola até o valor novo, como um hodômetro.
 * Separadores ficam parados. Leitores de tela leem o número normal. Adaptado do "Contador rolante" da
 * biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
 */
export function RollingCounter({ value, className = "" }: { value: number; className?: string }) {
  const text = value.toLocaleString("pt-BR");
  const chars = [...text];
  return (
    <span className={`inline-flex leading-none tabular-nums ${className}`}>
      <span className="sr-only">{text}</span>
      {chars.map((c, i) => {
        // A chave conta da direita: as unidades continuam sendo a mesma fita quando o número cresce.
        const key = chars.length - i;
        if (!/\d/.test(c)) return <span key={`s${key}`} aria-hidden="true">{c}</span>;
        return (
          <span key={key} aria-hidden="true" className="relative inline-block h-[1em] w-[0.62em] overflow-hidden">
            <span className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateY(-${Number(c) * 10}%)` }}>
              {Array.from({ length: 10 }, (_, d) => <span key={d} className="h-[1em] text-center">{d}</span>)}
            </span>
          </span>
        );
      })}
    </span>
  );
}
