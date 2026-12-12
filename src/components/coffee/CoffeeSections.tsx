import type { ReactNode } from "react";
import { ExternalLink, Mail, PawPrint, Camera, Sparkles } from "lucide-react";
import { navItems, type SectionId } from "@/data/nav";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { experiences } from "@/data/experiences";
import { certifications } from "@/data/certifications";
import { profile } from "@/data/profile";
import { SocialLinks } from "../layout/SocialLinks";
import { GithubIcon } from "../layout/icons";
import { PixelCup } from "./PixelCup";
import { PixelBean, PixelPlant } from "./Pixel";

const card = "rounded-2xl border border-border bg-card p-6 backdrop-blur-sm";
const ph = "text-subtle italic";

function CoffeeSection({ id, children, accent }: { id: SectionId; children: ReactNode; accent?: ReactNode }) {
  const item = navItems.find((n) => n.id === id)!;
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-20 py-16 sm:py-24">
      <div className="mb-10 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">{item.metaphor}</p>
          <h2 id={`${id}-t`} className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{item.label}</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">{item.line}</p>
        </div>
        {accent && <div className="shrink-0 opacity-80">{accent}</div>}
      </div>
      {children}
    </section>
  );
}

export function Opening({ mode }: { mode: string }) {
  return (
    <section id="abertura" aria-label="Abertura" className="flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-16 sm:pb-24">
      <div className="max-w-xl rounded-2xl border border-border bg-card p-6 backdrop-blur-md sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {mode === "night" ? "Coffee Time: Night" : "Coffee Time: Morning"}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">Coffee Time</h1>
        <p className="mt-4 text-muted-foreground">
          {profile.name} — desenvolvedor júnior em formação. <span className={ph}>[Uma frase curta sobre você aqui.]</span>
        </p>
        <a href="#projetos" className="mt-6 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5">
          Ver o cardápio de projetos
        </a>
      </div>
    </section>
  );
}

export function AboutCounter() {
  return (
    <CoffeeSection id="sobre" accent={<PixelCup className="size-10" />}>
      <div className={`${card} space-y-4 leading-relaxed`}>
        <p className={ph}>[Apresentação — quem você é, o que estuda e o que te motiva na tecnologia.]</p>
        <p className={ph}>[Seu foco atual — áreas que está estudando e o tipo de oportunidade que procura.]</p>
      </div>
    </CoffeeSection>
  );
}

export function Menu() {
  const list = projects.length ? projects : [1, 2, 3].map((n) => ({
    slug: `ph-${n}`, title: `[Projeto ${n}]`, shortDescription: `[Projeto ${n} — descrição aqui]`, technologies: ["[Tecnologia]"], githubUrl: undefined, demoUrl: undefined, placeholder: true,
  }));
  return (
    <CoffeeSection id="projetos">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => {
          const isPh = "placeholder" in p;
          return (
            <article key={p.slug} className={`${card} flex flex-col ${isPh ? "border-dashed" : ""}`}>
              <h3 className={`font-display text-xl font-semibold ${isPh ? "text-muted-foreground" : ""}`}>{p.title}</h3>
              <p className={`mt-2 flex-1 text-sm leading-relaxed ${isPh ? ph : "text-muted-foreground"}`}>{p.shortDescription}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.technologies.map((t) => <li key={t} className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{t}</li>)}
              </ul>
              <div className="mt-5 flex gap-4 text-sm">
                {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"><GithubIcon className="size-4" /> Código</a>}
                {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"><ExternalLink className="size-4" /> Ver projeto</a>}
                {!p.githubUrl && !p.demoUrl && <span className={`${ph} text-xs`}>[Link do projeto]</span>}
              </div>
            </article>
          );
        })}
      </div>
    </CoffeeSection>
  );
}

export function Ingredients() {
  const groups = skills.length ? skills : ["Linguagens", "Ferramentas", "Conceitos"].map((c) => ({ category: c, skills: [{ name: "[Competência]" }, { name: "[Competência]" }] }));
  return (
    <CoffeeSection id="competencias" accent={<PixelBean className="size-8" />}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {groups.map((g) => (
          <div key={g.category} className={card}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-subtle">{g.category}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.skills.map((s, i) => <li key={i} className={`rounded-md bg-muted px-2.5 py-1 text-sm ${skills.length ? "" : ph}`}>{s.name}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </CoffeeSection>
  );
}

function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="notebook rounded-xl border border-border bg-card p-6 pl-8">
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <div className="mt-3 space-y-2 text-sm leading-7">{children}</div>
    </div>
  );
}

export function Notebook() {
  return (
    <CoffeeSection id="trajetoria">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Note title="Formação">
          <p className={ph}>[Curso — Instituição — período]</p>
          {certifications.map((c) => <p key={c.title}>{c.title} · {c.institution}</p>)}
        </Note>
        <Note title="Experiências">
          {experiences.length ? experiences.map((e) => <p key={e.title + e.period}><strong>{e.title}</strong> · {e.organization} <span className="text-subtle">({e.period})</span></p>)
            : <p className={ph}>[Experiência — onde, quando e o que você fez]</p>}
        </Note>
        <Note title="Próximos passos">
          <p className={ph}>[Plano futuro — o que você quer aprender ou construir]</p>
        </Note>
      </div>
    </CoffeeSection>
  );
}

export function OffCounter() {
  const items = [
    { Icon: PawPrint, title: "Animais", text: "[Seus animais de estimação, se quiser compartilhar]" },
    { Icon: Camera, title: "Fotos", text: "[Fotos descontraídas — em breve]" },
    { Icon: Sparkles, title: "Interesses", text: "[Hobbies e interesses fora da tecnologia]" },
  ];
  return (
    <CoffeeSection id="pessoal" accent={<PixelPlant className="size-10" />}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map(({ Icon, title, text }) => (
          <div key={title} className={`${card} border-dashed`}>
            <div className="mb-4 flex aspect-[4/3] items-center justify-center rounded-xl bg-muted" role="img" aria-label={`Espaço reservado para foto: ${title}`}>
              <Icon className="size-7 text-subtle" aria-hidden="true" />
            </div>
            <h3 className="font-medium">{title}</h3>
            <p className={`mt-1 text-sm ${ph}`}>{text}</p>
          </div>
        ))}
      </div>
    </CoffeeSection>
  );
}

export function Table() {
  return (
    <CoffeeSection id="contato" accent={<PixelCup className="size-10" />}>
      <div className={`${card} sm:p-8`}>
        <p className="max-w-lg text-muted-foreground">
          Estou aberto a conversas sobre oportunidades, projetos e aprendizado. Fique à vontade para escrever.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          {profile.links.email ? (
            <a href={`mailto:${profile.links.email}`} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"><Mail className="size-4" /> Enviar e-mail</a>
          ) : <span className={`text-sm ${ph}`}>[Seu e-mail]</span>}
          <SocialLinks />
        </div>
      </div>
      <footer className="mt-16 text-center text-xs text-subtle">
        Coffee Time · {profile.name} · v{profile.version}
      </footer>
    </CoffeeSection>
  );
}
