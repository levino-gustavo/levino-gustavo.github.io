import { useId, useRef, type ReactNode } from "react";

/**
 * Interruptor com mola: a bolinha estica enquanto anda e assenta com um pequeno quique.
 * É um checkbox de verdade por baixo (role="switch"), então teclado e leitores de tela funcionam.
 * Adaptado do componente "Interruptor com mola" da biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
 */
export function SpringSwitch({ checked, onChange, label, icon }: {
  checked: boolean;
  onChange: (next: boolean, track: DOMRect) => void;
  /** Nome do interruptor para leitores de tela (o estado vem do `checked`). */
  label: string;
  /** Ícone desenhado dentro da bolinha. */
  icon?: ReactNode;
}) {
  const id = useId();
  const track = useRef<HTMLSpanElement>(null);
  return (
    <label htmlFor={id} className="group/sw inline-flex min-h-11 cursor-pointer select-none items-center p-1">
      <input id={id} type="checkbox" role="switch" aria-label={label} checked={checked} className="peer sr-only"
        onChange={(e) => onChange(e.target.checked, track.current!.getBoundingClientRect())} />
      <span ref={track} aria-hidden="true"
        className="relative h-9 w-16 rounded-xl border-2 border-border bg-muted transition-colors duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
        <span className={`absolute top-1 grid h-6 place-items-center rounded-lg bg-primary text-primary-foreground transition-[left,width] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-active/sw:w-8 ${checked ? "left-[calc(100%-1.75rem)] w-6 group-active/sw:left-[calc(100%-2.25rem)]" : "left-1 w-6"}`}>
          {icon}
        </span>
      </span>
    </label>
  );
}
