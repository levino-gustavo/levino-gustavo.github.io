import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>_/\\[]{}=+*^?#%&01";

/**
 * Texto que embaralha e vai se revelando letra por letra, da esquerda para a direita. Roda ao montar, quando o
 * texto muda e ao passar o mouse. Com "reduzir animações" mostra o texto pronto. Leitores de tela leem o texto normal.
 * Adaptado do "Texto embaralhado" da biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
 */
export function ScrambleText({ text, duration = 900, className = "" }: { text: string; duration?: number; className?: string }) {
  const [chars, setChars] = useState(() => [...text].map((c) => ({ c, done: true })));
  const raf = useRef(0);

  const run = () => {
    cancelAnimationFrame(raf.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    const letters = [...text];
    const frame = (now: number) => {
      const p = (now - start) / duration;
      setChars(letters.map((c, i) => {
        // Cada letra se fixa num momento, com uma folga para embaralhar antes.
        const done = c === " " || p > (i / letters.length) * 0.7 + 0.3;
        return { c: done ? c : (GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? c), done };
      }));
      if (p < 1) raf.current = requestAnimationFrame(frame);
      else setChars(letters.map((c) => ({ c, done: true })));
    };
    raf.current = requestAnimationFrame(frame);
  };

  useEffect(() => {
    run();
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span onPointerEnter={run} className={className}>
      <span className="sr-only">{text}</span>
      {chars.map((ch, i) => <span key={i} aria-hidden="true" className={ch.done ? "" : "text-accent"}>{ch.c}</span>)}
    </span>
  );
}
