import { useState, type ReactNode } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { PixelCup } from "./PixelCup";

/** Linha de cardápio: nome, pontinhos até a borda e uma setinha, como "Café ........ R$ 5". */
function MenuLine({ href, external = false, download = false, children }: { href: string; external?: boolean; download?: boolean; children: ReactNode }) {
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} {...(download ? { download: true } : {})}
      className="group/line flex items-baseline gap-2 py-1 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:underline">
      <span>{children}</span>
      <span aria-hidden="true" className="min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-border" />
      <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 transition-transform duration-200 group-hover/line:-translate-y-0.5 group-hover/line:translate-x-0.5" />
    </a>
  );
}

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title}>
      <h3 className="font-mono text-[11px] uppercase tracking-widest text-subtle">{title}</h3>
      <div className="mt-2">{children}</div>
    </nav>
  );
}

/**
 * Rodapé em forma de cardápio: marca e recado, três colunas (navegar, projetos e contato) e a linha de baixo.
 * O recado abre o seu programa de e-mail já preenchido (nada é guardado em servidor). Estrutura adaptada do
 * "Rodapé completo" da biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
 */
export function CoffeeFooter() {
  const [sent, setSent] = useState(false);
  const { links } = profile;
  const live = projects.filter((p) => p.demoUrl);

  return (
    <footer className="mt-12 pb-16">
      <div className="rounded-2xl border border-dashed border-border bg-card p-6 sm:p-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div className="min-w-0">
            <p className="flex items-center gap-2 font-display text-xl font-semibold"><PixelCup className="size-7" /> Coffee Time</p>
            <p className="mt-3 max-w-[34ch] text-sm text-muted-foreground">{profile.headline}</p>
            {profile.available && (
              <p className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[var(--sage)]" /> Aberto: {profile.availability}
              </p>
            )}
            {links.email && (
              <form action={`mailto:${links.email}`} method="get" onSubmit={() => setSent(true)} className="mt-5 max-w-sm">
                <input type="hidden" name="subject" value="Recado pelo portfólio Coffee Time" />
                <label htmlFor="recado" className="font-mono text-[11px] uppercase tracking-widest text-subtle">Deixe um recado no balcão</label>
                <div className="mt-2 flex gap-2">
                  <input id="recado" name="body" required maxLength={500} placeholder="Escreva aqui..." disabled={sent}
                    className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60" />
                  <button type="submit" disabled={sent}
                    className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground outline-none transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60">
                    {sent ? "Valeu!" : <>Enviar <Send className="size-4" aria-hidden="true" /></>}
                  </button>
                </div>
                <p role="status" className="mt-2 text-xs text-muted-foreground">
                  {sent ? <>Seu e-mail deve abrir agora. Se não abrir, escreva para <a className="underline" href={`mailto:${links.email}`}>{links.email}</a>.</> : "Abre o seu e-mail já preenchido; nada é guardado aqui."}
                </p>
              </form>
            )}
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <Column title="Navegar">
              {navItems.slice(1).map((n) => <MenuLine key={n.id} href={`#${n.id}`}>{n.label}</MenuLine>)}
            </Column>
            <Column title="Projetos no ar">
              {live.map((p) => <MenuLine key={p.slug} href={p.demoUrl!} external>{p.title}</MenuLine>)}
              <MenuLine href="#projetos">Todos os projetos</MenuLine>
            </Column>
            <Column title="Contato">
              {links.email && <MenuLine href={`mailto:${links.email}`}>E-mail</MenuLine>}
              {links.linkedin && <MenuLine href={links.linkedin} external>LinkedIn</MenuLine>}
              {links.github && <MenuLine href={links.github} external>GitHub</MenuLine>}
              {links.resume && <MenuLine href={links.resume} download>Currículo (PDF)</MenuLine>}
            </Column>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-dashed border-border pt-5 text-xs text-muted-foreground">
          <span><span suppressHydrationWarning>© {new Date().getFullYear()}</span> {profile.name}. Feito com café e carinho.</span>
          <span>v{profile.version}</span>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-subtle">
        Alguns componentes de interface foram adaptados da biblioteca aberta de Vitor Cavalcante Gomes (vitorcg.com.br).
      </p>
    </footer>
  );
}
