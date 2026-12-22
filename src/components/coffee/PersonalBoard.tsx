import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Camera, Eye, EyeOff, Lock, Pause, PawPrint, Play, Sparkles, type LucideIcon } from "lucide-react";
import { personalBoard, type AnimalPhoto, type Polaroid } from "@/data/personal";
import { sfx } from "@/lib/sfx";
import { HoldButton } from "./HoldButton";
import { useMusic } from "./MusicContext";
import { CatToy } from "./PixelToys";

const ICONS: Record<Polaroid["icon"], LucideIcon> = { paw: PawPrint, camera: Camera, sparkles: Sparkles };
const PIN: Record<Polaroid["pin"], string> = { accent: "var(--accent)", sage: "var(--sage)", primary: "var(--primary)" };
/** Texto entre [colchetes] é provisório (ver src/data/personal.ts) e aparece em itálico. */
const provisional = (t: string) => (t.startsWith("[") ? "italic text-subtle" : "");
const tilt = (deg: number): CSSProperties => ({ rotate: `${deg}deg` });

function Pin({ color }: { color: string }) {
  return <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full shadow-[inset_-2px_-2px_3px_rgb(0_0_0/0.3),inset_2px_2px_3px_rgb(255_255_255/0.45),0_3px_4px_rgb(0_0_0/0.35)]" style={{ background: color }} />;
}

/** Foto instantânea pendurada no quadro. Sem `imageSrc`, mostra um espaço reservado. */
function PolaroidCard({ p, children }: { p: Polaroid; children?: React.ReactNode }) {
  const Icon = ICONS[p.icon];
  return (
    <figure style={tilt(p.tilt)} className="relative mx-auto w-full max-w-[17rem] rounded-sm bg-card p-3 pb-4 shadow-[0_8px_14px_-6px_rgb(0_0_0/0.45)] transition-[rotate,translate] duration-300 hover:z-10 hover:-translate-y-1 hover:[rotate:0deg] motion-reduce:transition-none">
      <Pin color={PIN[p.pin]} />
      {p.imageSrc ? (
        <img src={p.imageSrc} alt={p.alt ?? ""} loading="lazy" className="aspect-[4/5] w-full object-cover" />
      ) : (
        <div role="img" aria-label={`Espaço reservado para foto: ${p.title}`} className="flex aspect-[4/5] w-full items-center justify-center bg-muted">
          <Icon className="size-8 text-subtle" aria-hidden="true" />
        </div>
      )}
      <figcaption className="mt-3 text-center font-display text-sm">
        <span className="block font-medium">{p.title}</span>
        <span className={`block text-xs ${provisional(p.caption) || "text-muted-foreground"}`}>{p.caption}</span>
      </figcaption>
      {children}
    </figure>
  );
}

/** Bilhete de pedido: bordas serrilhadas embaixo, como uma comanda de verdade. */
function Ticket({ children, rotate = 0, label, pin }: { children: React.ReactNode; rotate?: number; label: string; pin: Polaroid["pin"] }) {
  return (
    <div style={{ ...tilt(rotate), filter: "drop-shadow(0 8px 6px rgb(0 0 0 / 0.28))" }} className="relative mx-auto w-full max-w-sm transition-[rotate,translate] duration-300 hover:z-10 hover:-translate-y-1 hover:[rotate:0deg] motion-reduce:transition-none">
      {/* O alfinete fica fora do <article>: a máscara serrilhada cortaria o que passa da borda. */}
      <Pin color={PIN[pin]} />
      <article aria-label={label} className="ticket-zigzag bg-card px-5 pb-8 pt-6">{children}</article>
    </div>
  );
}

/** "Tocando agora": mostra a faixa do período e comanda o MESMO player do canto da tela. */
function NowPlaying() {
  const { track, playing, toggle, error } = useMusic();
  return (
    <Ticket label="Tocando agora no café" rotate={-1.5} pin="accent">
      <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">Tocando agora no café</p>
      <div className="mt-3 flex items-center gap-3">
        <button type="button" onClick={toggle} aria-pressed={playing} aria-label={playing ? `Pausar ${track.title}` : `Tocar ${track.title}`}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring">
          {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
        </button>
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-semibold">{track.title}</p>
          <p className="text-xs text-muted-foreground">{error ? "Faixa indisponível" : "música minha, feita para este café"}</p>
        </div>
        <span aria-hidden="true" className={`eq ml-auto ${playing ? "is-playing" : ""}`}><i /><i /><i /></span>
      </div>
    </Ticket>
  );
}

/** "Pedido especial": a curiosidade só aparece se você segurar o botão até o fim. */
function SecretOrder() {
  const [shown, setShown] = useState(false);
  const { secret } = personalBoard;
  return (
    <Ticket label="Pedido especial" rotate={1.2} pin="sage">
      <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">Pedido especial</p>
      {shown ? (
        <div className="mt-3">
          <p className={`font-display text-lg ${provisional(secret.reveal)}`} role="status">{secret.reveal}</p>
          <button type="button" onClick={() => setShown(false)} className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground underline outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
            <EyeOff className="size-3.5" aria-hidden="true" /> Esconder de novo
          </button>
        </div>
      ) : (
        <div className="mt-3">
          <HoldButton duration={1200} onConfirm={() => setShown(true)} done={<><Eye className="size-4" aria-hidden="true" /> Revelado</>}>
            <Lock className="size-4" aria-hidden="true" /> Segure para revelar
          </HoldButton>
          <p className="mt-2 text-xs text-muted-foreground">{secret.hint}.</p>
        </div>
      )}
    </Ticket>
  );
}

/** A foto "Animais" é um baralho: cada toque solta uma foto no quadro; depois da quarta, tocar recolhe todas. */
function AnimalDeck({ dropped, total, onPress }: { dropped: number; total: number; onPress: () => void }) {
  const full = dropped >= total;
  return (
    <figure style={tilt(-2.5)} className="relative mx-auto w-full max-w-[17rem] rounded-sm bg-card p-3 pb-4 shadow-[0_8px_14px_-6px_rgb(0_0_0/0.45)] transition-[rotate,translate] duration-300 hover:z-10 hover:-translate-y-1 hover:[rotate:0deg] motion-reduce:transition-none">
      <Pin color={PIN.accent} />
      <button type="button" onClick={onPress}
        aria-label={full ? "Animais: as quatro fotos estão soltas. Recolher todas" : `Animais: ${dropped} de ${total} fotos soltas. Soltar a próxima foto`}
        className="flex aspect-[4/5] w-full cursor-pointer flex-col items-center justify-center gap-3 bg-muted outline-none transition-colors hover:bg-[color-mix(in_oklab,var(--muted)_85%,var(--accent))] focus-visible:ring-2 focus-visible:ring-ring">
        <PawPrint className="size-8 text-subtle" aria-hidden="true" />
        <span aria-hidden="true" className="px-4 text-center font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{full ? "toque para recolher" : "toque para soltar uma foto"}</span>
        <span aria-hidden="true" className="flex gap-1.5">
          {Array.from({ length: total }, (_, i) => <i key={i} className={`block size-2 rounded-sm ${i < dropped ? "bg-accent" : "bg-border"}`} />)}
        </span>
      </button>
      <figcaption className="mt-3 text-center font-display text-sm">
        <span className="block font-medium">Animais</span>
        <span className="block text-xs text-muted-foreground">{personalBoard.animalsCaption}</span>
      </figcaption>
      {/* O gatinho em pixel art "cola" no canto da foto, como um adesivo. */}
      <span className="absolute -bottom-6 -left-5 z-10"><CatToy className="w-20" /></span>
    </figure>
  );
}

function AnimalPolaroid({ a, onRecall }: { a: AnimalPhoto; onRecall?: (() => void) | undefined }) {
  const photo = <img src={a.imageSrc} alt={a.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />;
  return (
    <figure className="rounded-sm bg-card p-2 pb-3 shadow-[0_8px_14px_-6px_rgb(0_0_0/0.45)]">
      {onRecall ? (
        <button type="button" onClick={onRecall} aria-label={`${a.name}, ${a.title}. Recolher todas as fotos`}
          className="block w-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring">{photo}</button>
      ) : photo}
      <figcaption className="mt-2 text-center font-display text-xs leading-tight">
        <span className="block text-sm font-medium">{a.name}</span>
        <span className="block italic text-muted-foreground">{a.title}</span>
      </figcaption>
    </figure>
  );
}

/** As fotos que já caíram: aparecem uma a uma e voltam todas juntas. */
function AnimalSpread({ dropped, returning, onRecall }: { dropped: number; returning: boolean; onRecall: () => void }) {
  const { animals } = personalBoard;
  if (dropped === 0) return null;
  return (
    <ul aria-label="Fotos dos animais" className="grid grid-cols-2 gap-x-3 gap-y-6">
      {animals.slice(0, dropped).map((a, i) => (
        <li key={a.id} style={{ "--tilt": `${a.tilt}deg`, animationDelay: returning ? `${(dropped - 1 - i) * 40}ms` : undefined } as CSSProperties}
          className={`photo-card ${returning ? "photo-return" : "photo-fall"}`}>
          <AnimalPolaroid a={a} onRecall={dropped === animals.length && i === animals.length - 1 ? onRecall : undefined} />
        </li>
      ))}
    </ul>
  );
}

/** O quadro de pedidos: cortiça com moldura de madeira, fotos, a comanda do dia e a música tocando. */
export function PersonalBoard() {
  const { animals, polaroids, ticket } = personalBoard;
  const [fotos, interesses] = polaroids as [Polaroid, Polaroid];
  const [dropped, setDropped] = useState(0);
  const [returning, setReturning] = useState(false);
  const [note, setNote] = useState("");
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const recall = () => {
    if (dropped === 0 || returning) return;
    setNote("Fotos recolhidas.");
    sfx.pop();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDropped(0); return; }
    setReturning(true);
    timer.current = window.setTimeout(() => { setDropped(0); setReturning(false); }, 520);
  };
  const press = () => {
    if (returning) return;
    if (dropped < animals.length) {
      const next = animals[dropped]!;
      setDropped(dropped + 1);
      setNote(`${next.name}, ${next.title}.`);
      sfx.pop();
    } else recall();
  };

  return (
    <div className="cork rounded-2xl border-[10px] border-[var(--art-counter-front)] p-5 sm:p-8">
      <p role="status" className="sr-only">{note}</p>
      <div className="grid grid-cols-1 items-start gap-x-6 gap-y-10 lg:grid-cols-3">
        <div className="lg:col-start-1 lg:row-start-1"><AnimalDeck dropped={dropped} total={animals.length} onPress={press} /></div>

        {/* Em telas grandes as fotos caem no espaço livre embaixo da comanda; no celular, logo abaixo do baralho. */}
        <div className="lg:col-start-2 lg:row-start-2"><AnimalSpread dropped={dropped} returning={returning} onRecall={recall} /></div>

        <div className="lg:col-start-2 lg:row-start-1">
          <Ticket label={`Pedido número ${ticket.number}`} rotate={-0.8} pin="primary">
            <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">Pedido nº {ticket.number}</p>
            <h3 className="mt-1 font-display text-xl font-semibold leading-tight">{ticket.title}</h3>
            <div className="my-3 border-t border-dashed border-border" />
            <div className="space-y-4 text-sm">
              {ticket.groups.map((g) => (
                <section key={g.title} aria-label={g.title}>
                  <h4 className="font-medium">{g.title}</h4>
                  <ul className="mt-1.5 space-y-1.5">
                    {g.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <span aria-hidden="true" className="mt-[0.45rem] size-1.5 shrink-0 rounded-sm bg-accent" />
                        <span className={provisional(it) || "text-muted-foreground"}>{it}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <div className="my-3 border-t border-dashed border-border" />
            <p className="text-center font-mono text-[11px] uppercase tracking-widest text-subtle">obrigado pela preferência</p>
          </Ticket>
        </div>

        <div className="lg:col-start-3 lg:row-start-1"><PolaroidCard p={fotos} /></div>
        <div className="lg:col-start-1 lg:row-start-2"><PolaroidCard p={interesses} /></div>
        <div className="space-y-10 lg:col-start-3 lg:row-start-2"><NowPlaying /><SecretOrder /></div>
      </div>
    </div>
  );
}
