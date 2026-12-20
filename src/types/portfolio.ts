export type ProjectCategory = "Web" | "Software" | "Inteligência Artificial" | "Dados" | "Acadêmicos" | "Outros";
export type ProjectStatus = "Planejamento" | "Em desenvolvimento" | "Concluído";

/** Conteúdo que aparece quando o cartão do projeto é aberto. */
export interface ProjectDetails {
  /** Para quem foi feito, com quem e por quê (uma ou duas frases). */
  context?: string;
  /** O problema que o projeto resolve. */
  problem: string;
  /** Como o projeto responde a esse problema. */
  solution: string;
  /** O que existe dentro do projeto. */
  highlights: string[];
  /** O que o projeto exigiu / conceitos aplicados. */
  applied?: string[];
  /** Sua parte no projeto. Preencha só com o que VOCÊ fez; aparece como "Minha parte". */
  role?: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  categories: ProjectCategory[];
  categoryLabel: string;
  technologies: string[];
  status: ProjectStatus;
  featured: boolean;
  coverImage?: string;
  githubUrl?: string;
  demoUrl?: string;
  /** Se existir, o cartão vira expansível. */
  details?: ProjectDetails;
}

export type Proficiency = "Em aprendizado" | "Básico" | "Intermediário" | "Avançado";
export interface SkillGroup {
  category: string;
  skills: { name: string; level?: Proficiency }[];
}

export interface Experience {
  period: string;
  title: string;
  organization: string;
  description: string;
  highlights?: string[];
  technologies?: string[];
}

export interface Education {
  title: string;
  institution: string;
  /** Ex.: "dez. 2025" ou "em andamento". */
  period: string;
}

export interface Certification {
  title: string;
  institution?: string;
  date?: string;
  workload?: string;
  url?: string;
}

export interface Profile {
  name: string;
  headline: string;
  /** Frases que a máquina de escrever alterna depois do nome na abertura. */
  roles: string[];
  role: string;
  tags: string[];
  available: boolean;
  links: { github?: string; linkedin?: string; email?: string; resume?: string };
  education: string;
  location: string;
  goal: string;
  /** Frase curta do selo "Aberto: ..." do rodapé. */
  availability: string;
  version: string;
}
