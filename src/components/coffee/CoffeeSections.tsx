import { useId, useState, type ReactNode } from "react";
import { ChevronDown, Download, ExternalLink, Mail, MapPin, PawPrint, Camera, Sparkles, Target, GraduationCap } from "lucide-react";
import { navItems, type SectionId } from "@/data/nav";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { experiences } from "@/data/experiences";
import { certifications } from "@/data/certifications";
import { education } from "@/data/education";
import type { Project } from "@/types/portfolio";
import { profile } from "@/data/profile";
import { SocialLinks } from "../layout/SocialLinks";
import { GithubIcon } from "../layout/icons";
import { BeanToy, CatToy, CupToy, PlantToy } from "./PixelToys";
import { ScrambleText } from "./ScrambleText";
import { MagneticLink } from "./MagneticLink";
import { Typewriter } from "./Typewriter";
import { TornEdge } from "./TornEdge";
import { VisitorCounter } from "./VisitorCounter";

const card = "rounded-2xl border border-border bg-card p-6 backdrop-blur-sm";
const ph = "text-subtle italic";

function CoffeeSection({ id, children, accent }: { id: SectionId; children: ReactNode; accent?: ReactNode }) {
  const item = navItems.find((n) => n.id === id);
  if (!item) return null;
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-20 break-words py-16 sm:py-24">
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
    <section id="abertura" aria-label="Abertura" className="pb-16 pt-8 sm:pb-24 sm:pt-10">
      <div className="max-w-xl rounded-2xl border border-border bg-card p-6 backdrop-blur-md sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <ScrambleText text={mode === "night" ? "Coffee Time: Night" : "Coffee Time: Morning"} />
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">Coffee Time</h1>
        <p className="mt-4 min-h-14 text-lg sm:min-h-7">
          {profile.name}, <span className="font-medium"><Typewriter words={profile.roles} /></span>
        </p>
        <p className="mt-1 text-muted-foreground">{profile.headline}</p>
        <div className="mt-5">
          <MagneticLink href="#projetos">Ver o cardápio de projetos</MagneticLink>
        </div>
      </div>
    </section>
  );
}

export function AboutCounter() {
  return (
    <CoffeeSection id="sobre" accent={<CupToy />}>
      <div className={`${card} space-y-4 leading-relaxed`}>
        <p>
          Sou estudante de Engenharia da Computação na Facens, com formação técnica em Tecnologia da Informação e em Logística.
          Aprendo fazendo: meus projetos até aqui são sites em HTML, CSS e JavaScript, como o SoundBPM, uma plataforma de
          avaliações musicais em que ajudei na programação, em parceria.
        </p>
        <p>
          Hoje busco um estágio em TI, em suporte técnico ou desenvolvimento de sistemas. Da Logística trago a metodologia DMAIC
          para analisar problemas; da experiência como Jovem Aprendiz na Sorocaba Refrescos, o hábito de seguir procedimentos e
          padrões de qualidade. Também uso ferramentas de inteligência artificial para pesquisar, desenvolver e agilizar tarefas.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
          <li className="inline-flex items-center gap-2"><MapPin className="size-4" aria-hidden="true" />{profile.location}</li>
          <li className="inline-flex items-center gap-2"><GraduationCap className="size-4" aria-hidden="true" />{profile.education}</li>
          <li className="inline-flex items-center gap-2"><Target className="size-4" aria-hidden="true" />{profile.goal}</li>
        </ul>
      </div>
    </CoffeeSection>
  );
}

function Detail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="font-mono text-xs uppercase tracking-widest text-subtle">{title}</h4>
      <div className="mt-2 text-muted-foreground">{children}</div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((t) => (
        <li key={t} className="flex gap-2.5"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />{t}</li>
      ))}
    </ul>
  );
}

/** Cartão de projeto. Com `details`, o cartão inteiro vira um botão que abre e fecha o conteúdo. */
function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const btnId = `${uid}-btn`;
  const panelId = `${uid}-panel`;
  const d = p.details;
  const links = (
    <div className="relative z-10 flex flex-wrap gap-4 text-sm">
      {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"><GithubIcon className="size-4" /> Código</a>}
      {p.demoUrl && <a href={p.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"><ExternalLink className="size-4" /> Ver projeto</a>}
      {!p.githubUrl && !p.demoUrl && <span className="text-xs text-subtle">Sem link público</span>}
    </div>
  );
  return (
    <article className={`${card} relative flex flex-col transition-shadow duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${d ? "cursor-pointer hover:shadow-md" : ""}`}>
      <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">{p.categoryLabel} · {p.status}</p>
      <h3 className="mt-2 font-display text-xl font-semibold">
        {d ? (
          <button type="button" id={btnId} aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}
            className="flex w-full items-start justify-between gap-3 text-left after:absolute after:inset-0 after:content-[''] focus:outline-none">
            <span>{p.title}</span>
            <ChevronDown aria-hidden="true" className={`mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </button>
        ) : p.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.shortDescription}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {p.technologies.map((t) => <li key={t} className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{t}</li>)}
      </ul>

      {d && (
        <div id={panelId} role="region" aria-labelledby={btnId} inert={!open}
          className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <div className="overflow-hidden">
            <div className="mt-5 space-y-5 border-t border-border pt-5 text-sm leading-relaxed">
              {d.context && <p className="italic text-muted-foreground">{d.context}</p>}
              <Detail title="O problema"><p>{d.problem}</p></Detail>
              <Detail title="A solução"><p>{d.solution}</p></Detail>
              <Detail title="O que tem dentro"><BulletList items={d.highlights} /></Detail>
              {d.applied && <Detail title="O que o projeto exigiu"><BulletList items={d.applied} /></Detail>}
              {d.role && <Detail title="Minha parte"><p>{d.role}</p></Detail>}
            </div>
          </div>
        </div>
      )}

      <div className="mt-5 flex items-center justify-between gap-4">
        {links}
        {d && <span aria-hidden="true" className="text-xs text-subtle">{open ? "Recolher" : "Ver detalhes"}</span>}
      </div>
    </article>
  );
}

export function Menu() {
  const list: Project[] = projects.length ? projects : [1, 2, 3].map((n) => ({
    slug: `ph-${n}`, title: `[Projeto ${n}]`, shortDescription: `[Projeto ${n} — descrição aqui]`, technologies: ["[Tecnologia]"],
    categories: ["Web"], categoryLabel: "Projeto", status: "Planejamento", featured: false,
  }));
  return (
    <CoffeeSection id="projetos">
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
      </div>
    </CoffeeSection>
  );
}

export function Ingredients() {
  const groups = skills.length ? skills : ["Linguagens", "Ferramentas", "Conceitos"].map((c) => ({ category: c, skills: [{ name: "[Competência]" }, { name: "[Competência]" }] }));
  return (
    <CoffeeSection id="competencias" accent={<BeanToy />}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {groups.map((g) => (
          <div key={g.category} className={card}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-subtle">{g.category}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.skills.map((s, i) => (
                <li key={i} className={`rounded-md bg-muted px-2.5 py-1 text-sm ${skills.length ? "" : ph}`}>
                  {s.name}
                  {(s as { level?: string }).level && <span className="ml-1.5 text-xs text-muted-foreground">({(s as { level?: string }).level})</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </CoffeeSection>
  );
}

function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="notebook relative rounded-b-xl border border-t-0 border-border bg-card p-6 pl-8 pt-4">
      <TornEdge above color="var(--card)" />
      <h3 className="font-display text-lg font-semibold">{title}</h3>
      <div className="mt-3 space-y-2 text-sm leading-7">{children}</div>
    </div>
  );
}

export function Notebook() {
  return (
    <CoffeeSection id="trajetoria">
      <div className="grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-2">
        <Note title="Formação">
          {education.map((e) => (
            <p key={e.title}><strong>{e.title}</strong> · {e.institution} <span className="text-subtle">({e.period})</span></p>
          ))}
        </Note>
        <Note title="Experiência">
          {experiences.length ? experiences.map((e) => (
            <div key={e.title + e.period}>
              <p><strong>{e.title}</strong> · {e.organization} <span className="text-subtle">({e.period})</span></p>
              {e.highlights && <ul className="mt-1 list-disc space-y-1 pl-5">{e.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
            </div>
          )) : <p className={ph}>[Experiência — onde, quando e o que você fez]</p>}
        </Note>
        <Note title="Cursos">
          {certifications.map((c) => (
            <p key={c.title}>{c.title}{c.institution ? ` · ${c.institution}` : ""} <span className="text-subtle">({c.workload}, {c.date})</span></p>
          ))}
        </Note>
        <Note title="Próximos passos">
          <p>{profile.goal}.</p>
          <p>Seguir na Engenharia da Computação e transformar o que aprendo em projetos publicados.</p>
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
    <CoffeeSection id="pessoal" accent={<PlantToy />}>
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
    <CoffeeSection id="contato" accent={<CupToy />}>
      <div className={`${card} sm:p-8`}>
        <p className="max-w-lg text-muted-foreground">
          Estou aberto a conversas sobre oportunidades, projetos e aprendizado. Fique à vontade para escrever.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          {profile.links.email ? (
            <a href={`mailto:${profile.links.email}`} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"><Mail className="size-4" /> Enviar e-mail</a>
          ) : <span className={`text-sm ${ph}`}>[Seu e-mail]</span>}
          {profile.links.resume && (
            <a href={profile.links.resume} download className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"><Download className="size-4" /> Baixar currículo (PDF)</a>
          )}
          <SocialLinks />
        </div>
      </div>
      <div className="mt-16 flex justify-center"><CatToy /></div>
      <VisitorCounter />
      <footer className="mt-10 pb-16 text-center text-xs text-subtle">
        Coffee Time · {profile.name} · v{profile.version}
        <br />
        Alguns componentes de interface foram adaptados da biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
      </footer>
    </CoffeeSection>
  );
}
