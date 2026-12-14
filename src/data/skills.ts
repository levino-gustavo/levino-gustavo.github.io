import type { SkillGroup } from "@/types/portfolio";

// Só o que está no currículo ou foi usado nos projetos. "level" só onde o currículo declara o nível.
export const skills: SkillGroup[] = [
  {
    category: "Web",
    skills: [{ name: "HTML5" }, { name: "CSS3" }, { name: "JavaScript" }, { name: "Interfaces responsivas" }],
  },
  {
    category: "Ferramentas",
    skills: [
      { name: "GitHub" }, { name: "Supabase" }, { name: "Trello" }, { name: "Microsoft Office" }, { name: "Excel" },
      { name: "RPA", level: "Básico" }, { name: "Ferramentas de IA" },
    ],
  },
  {
    category: "Métodos e idiomas",
    skills: [{ name: "Metodologia DMAIC" }, { name: "Integração com APIs" }, { name: "Banco de dados" }, { name: "Inglês", level: "Intermediário" }],
  },
  {
    category: "Comportamentais",
    skills: [
      { name: "Comunicação" }, { name: "Trabalho em equipe" }, { name: "Análise crítica" }, { name: "Proatividade" },
      { name: "Adaptabilidade" }, { name: "Resiliência" }, { name: "Vontade de aprender" },
    ],
  },
];
