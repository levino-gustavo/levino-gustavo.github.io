export type ProjectCategory = "Web" | "Software" | "Inteligência Artificial" | "Dados" | "Acadêmicos" | "Outros";
export type ProjectStatus = "Planejamento" | "Em desenvolvimento" | "Concluído";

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
  technologies?: string[];
}

export interface Certification {
  title: string;
  institution: string;
  date?: string;
  workload?: string;
  url?: string;
}

export interface Profile {
  name: string;
  role: string;
  tags: string[];
  available: boolean;
  links: { github?: string; linkedin?: string; email?: string; resume?: string };
  education: string;
  location: string;
  goal: string;
  version: string;
}
