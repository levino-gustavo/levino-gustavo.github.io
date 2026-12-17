import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { sfx } from "@/lib/sfx";

/**
 * Brinquedos em pixel art: tocar muda o estado (com animação e um som curto) e, com mouse, dá para
 * arrastar pela seção (um arraste não conta como clique). No toque é só tocar, e o dedo continua rolando a página.
 * Todas as cores vêm dos tokens do tema, então cada brinquedo vale para o Dia e para a Noite.
 * A ideia vem da "Fogueira pixel" da biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
 */

const COLORS: Record<string, string> = {
  c: "var(--foreground)",
  m: "var(--accent)",
  d: "color-mix(in oklab, var(--accent) 60%, var(--foreground))",
  s: "var(--subtle)",
  g: "var(--sage)",
  e: "var(--card)",
  f: "var(--card)",
  p: "oklch(0.8 0.09 20)",
  k: "var(--foreground)",
  o: "var(--accent)",
  z: "var(--subtle)",
};

/** Desenha linhas de texto como pixels; junta pixels vizinhos da mesma cor para ter menos elementos. */
function Sprite({ rows, y = 0, x = 0 }: { rows: readonly string[]; y?: number; x?: number }) {
  const rects: ReactNode[] = [];
  rows.forEach((row, j) => {
    let i = 0;
    while (i < row.length) {
      const ch = row[i]!;
      if (ch === ".") { i++; continue; }
      let k = i;
      while (k + 1 < row.length && row[k + 1] === ch) k++;
      rects.push(<rect key={`${j}-${i}`} x={x + i} y={y + j} width={k - i + 1} height={1} fill={COLORS[ch]} />);
      i = k + 1;
    }
  });
  return <g>{rects}</g>;
}

/** Arrastar com mouse, limitado à seção. Devolve se o último gesto foi um arraste (para ignorar o clique). */
function useToyDrag() {
  const ref = useRef<HTMLButtonElement>(null);
  const off = useRef({ x: 0, y: 0 });
  const start = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);
  const moved = useRef(false);

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    start.current = { px: e.clientX, py: e.clientY, ox: off.current.x, oy: off.current.y };
    moved.current = false;
  };
  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const s = start.current, el = ref.current;
    if (!s || !el) return;
    const dx = e.clientX - s.px, dy = e.clientY - s.py;
    if (!moved.current) {
      if (Math.hypot(dx, dy) <= 5) return;
      moved.current = true;
      el.setPointerCapture?.(e.pointerId);
      el.dataset["dragging"] = "true";
    }
    let x = s.ox + dx, y = s.oy + dy;
    const host = el.closest("section")?.getBoundingClientRect();
    if (host) {
      const me = el.getBoundingClientRect();
      const bl = me.left - off.current.x, bt = me.top - off.current.y;
      x = Math.min(Math.max(x, host.left - bl), host.right - bl - me.width);
      y = Math.min(Math.max(y, host.top - bt), host.bottom - bt - me.height);
    }
    off.current = { x, y };
    el.style.translate = `${x}px ${y}px`;
  };
  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    start.current = null;
    const el = ref.current;
    if (el) { delete el.dataset["dragging"]; el.releasePointerCapture?.(e.pointerId); }
  };
  /** Chame no onClick: se foi um arraste, devolve true (e zera) para você não ativar o brinquedo. */
  const consumeDrag = () => { const was = moved.current; moved.current = false; return was; };

  return { ref, handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp }, consumeDrag };
}

function Toy({ label, hint, onActivate, hintAlign = "right", children }: {
  label: string; hint: string; onActivate: () => void; hintAlign?: "right" | "center"; children: ReactNode;
}) {
  const { ref, handlers, consumeDrag } = useToyDrag();
  return (
    <button ref={ref} type="button" {...handlers} onClick={() => { if (!consumeDrag()) onActivate(); }} aria-label={label}
      className="group/toy relative inline-flex select-none flex-col items-center rounded-xl p-1.5 outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ring lg:cursor-grab data-[dragging=true]:cursor-grabbing">
      {children}
      <span aria-hidden="true"
        className={`pointer-events-none absolute top-full z-20 mt-1 whitespace-nowrap rounded-md border border-border bg-card px-2 py-1 font-mono text-[11px] text-muted-foreground opacity-0 shadow-sm transition-opacity duration-200 group-hover/toy:opacity-100 group-focus-visible/toy:opacity-100 ${hintAlign === "center" ? "left-1/2 -translate-x-1/2" : "right-0"}`}>
        {hint}
      </span>
    </button>
  );
}

/** Reinicia o pulinho a cada clique (a chave muda). */
function Hop({ round, children }: { round: number; children: ReactNode }) {
  return <span key={round} className="toy-hop block">{children}</span>;
}

const svgBase = "pixel block overflow-visible";

// ---------- Xícara: dar um gole / encher de novo ----------
const STEAM_A = ["..s...s.....", "...s...s....", "..s...s....."];
const STEAM_B = ["...s...s....", "..s...s.....", "...s...s...."];
const CUP_FULL = ["cccccccc....", "cmmmmmmcccc.", "cmmmmmmc..c.", "cmmmmmmc..c.", ".cmmmmcccc..", "..cmmmc.....", "...cccc.....", ".cccccccccc."];
const CUP_EMPTY = ["cccccccc....", "ceeeeeecccc.", "ceeeeeec..c.", "ceeeeeec..c.", ".cemmecccc..", "..ceeec.....", "...cccc.....", ".cccccccccc."];

export function CupToy({ className = "size-12" }: { className?: string }) {
  const [full, setFull] = useState(true);
  const [round, setRound] = useState(0);
  const act = () => { if (full) sfx.sip(); else sfx.pour(); setFull(!full); setRound((r) => r + 1); };
  return (
    <Toy label={`Xícara de café, ${full ? "cheia. Dar um gole" : "vazia. Encher de novo"}`} hint={full ? "dar um gole" : "encher de novo"} onActivate={act}>
      <Hop round={round}>
        <svg viewBox="0 0 12 11" shapeRendering="crispEdges" className={`${svgBase} ${className}`} aria-hidden="true">
          {full && (<>
            <g className="toy-frame-a"><Sprite rows={STEAM_A} /></g>
            <g className="toy-frame-b"><Sprite rows={STEAM_B} /></g>
          </>)}
          <Sprite rows={full ? CUP_FULL : CUP_EMPTY} y={3} />
        </svg>
      </Hop>
    </Toy>
  );
}

// ---------- Grão: moer / outro grão ----------
const BEAN = ["..mmm.", ".mmcmm", "mmcmmm", "mmcmmm", "mmmcm.", ".mmm.."];
const GROUNDS = ["......", "......", "..m...", ".d.m.d", "mmdmmm", "dmmmdm"];

export function BeanToy({ className = "size-10" }: { className?: string }) {
  const [whole, setWhole] = useState(true);
  const [round, setRound] = useState(0);
  const act = () => { if (whole) sfx.grind(); else sfx.pop(); setWhole(!whole); setRound((r) => r + 1); };
  return (
    <Toy label={`Grão de café, ${whole ? "inteiro. Moer" : "moído. Pegar outro grão"}`} hint={whole ? "moer" : "outro grão"} onActivate={act}>
      <Hop round={round}>
        <svg viewBox="0 0 6 6" shapeRendering="crispEdges" className={`${svgBase} ${className}`} aria-hidden="true">
          <Sprite rows={whole ? BEAN : GROUNDS} />
        </svg>
      </Hop>
    </Toy>
  );
}

// ---------- Planta: regar / deixar secar ----------
const PLANT_DRY = ["........", "........", "...g....", ".g.g.g..", "..ggg.g.", ".g.g.g..", "...g....", ".cccccc.", "..cmmc..", "..cccc.."];
const PLANT_LUSH = ["...m....", "..mmm...", "...g....", ".g.g.gg.", "gggggggg", ".gggggg.", "...g....", ".cccccc.", "..cmmc..", "..cccc.."];

export function PlantToy({ className = "size-12" }: { className?: string }) {
  const [watered, setWatered] = useState(false);
  const [round, setRound] = useState(0);
  const act = () => { if (!watered) sfx.water(); else sfx.pop(); setWatered(!watered); setRound((r) => r + 1); };
  return (
    <Toy label={`Plantinha, ${watered ? "viçosa e florida. Deixar secar" : "seca. Regar"}`} hint={watered ? "deixar secar" : "regar"} onActivate={act}>
      <Hop round={round}>
        <svg viewBox="0 0 8 10" shapeRendering="crispEdges" className={`${svgBase} ${className}`} aria-hidden="true">
          <Sprite rows={watered ? PLANT_LUSH : PLANT_DRY} />
          {watered && [2, 4, 6].map((x, i) => (
            <rect key={`${round}-${x}`} x={x} y={-1} width={1} height={1} fill="var(--accent)" className="toy-drop" style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </svg>
      </Hop>
    </Toy>
  );
}

// ---------- Gatinho: acordar / deixar dormir ----------
const CAT_SLEEP = [
  "............k....k..",
  "...........kok..kok.",
  "...........kooooook.",
  "...........kooooook.",
  "...........kokookok.",
  "....kkkkkkkkooppook.",
  "..k" + "o".repeat(9) + "k" + "oooo" + "k" + "..",
  ".k" + "oodoodoodooooooo" + "k.",
  ".k" + "ooodoodoodoooooo" + "k.",
  ".k" + "ooooooooooofffff" + "k.",
  "..kkkkkkkkkkkkkkkk..",
];
const CAT_AWAKE = CAT_SLEEP.map((r, i) => (i === 4 ? "...........kfkoofkk." : r));
const Z = ["zzzz", "..z.", ".z..", "zzzz"];
const HEART = [".p.p.", "ppppp", ".ppp.", "..p.."];
CAT_SLEEP.forEach((r) => { if (r.length !== 20) throw new Error(`gatinho: linha com ${r.length} colunas`); });

export function CatToy({ className = "w-28" }: { className?: string }) {
  const [awake, setAwake] = useState(false);
  const [round, setRound] = useState(0);
  const act = () => { if (!awake) sfx.mrrp(); setAwake(!awake); setRound((r) => r + 1); };
  return (
    <Toy label={`Gatinho, ${awake ? "acordado. Deixar dormir" : "dormindo. Acordar"}`} hint={awake ? "deixar dormir" : "acordar"} hintAlign="center" onActivate={act}>
      <Hop round={round}>
        <svg viewBox="0 -6 20 17" shapeRendering="crispEdges" className={`${svgBase} ${className}`} aria-hidden="true">
          <Sprite rows={awake ? CAT_AWAKE : CAT_SLEEP} />
          {awake
            ? <g key={`h${round}`} className="toy-float"><Sprite rows={HEART} x={13} y={-6} /></g>
            : [0, 1].map((i) => <g key={i} className="toy-float" style={{ animationDelay: `${i * 1.2}s` }}><Sprite rows={Z} x={15 + i} y={-6 + i * 2} /></g>)}
        </svg>
      </Hop>
    </Toy>
  );
}
