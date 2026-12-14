import { useEffect, useState } from "react";

/**
 * Digita uma frase, espera, apaga e passa para a próxima, com cursor piscando. O ritmo varia um pouco
 * para parecer gente digitando. Começa com a primeira frase já escrita (some o "vazio" antes do JS carregar)
 * e fica parado nela se o sistema pedir "reduzir animações". Leitores de tela leem todas as frases de uma vez.
 * Adaptado da "Máquina de escrever" da biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
 */
export function Typewriter({ words, speed = 70, pause = 1800 }: { words: string[]; speed?: number; pause?: number }) {
  const [i, setI] = useState(0);
  const [len, setLen] = useState(words[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);
  const [still, setStill] = useState(false);
  const word = words[i % words.length] ?? "";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (still || words.length < 2) return;
    let delay = deleting ? speed / 2 : speed + Math.random() * speed * 0.8;
    if (!deleting && len === word.length) delay = pause;
    const id = window.setTimeout(() => {
      if (!deleting && len === word.length) setDeleting(true);
      else if (deleting && len === 0) { setDeleting(false); setI((n) => n + 1); }
      else setLen((n) => n + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(id);
  }, [len, deleting, word, speed, pause, still, words.length]);

  return (
    <span>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true">{word.slice(0, len)}</span>
      <span aria-hidden="true" className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[0.12em] animate-[caret_1s_steps(1)_infinite] bg-primary" />
    </span>
  );
}
