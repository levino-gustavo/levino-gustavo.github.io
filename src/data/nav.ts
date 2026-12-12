export const navItems = [
  { id: "abertura", label: "Início", metaphor: "Abertura", line: "" },
  { id: "sobre", label: "Sobre mim", metaphor: "Quem está atrás do balcão", line: "Quem prepara o café por aqui: um pouco sobre mim." },
  { id: "projetos", label: "Projetos", metaphor: "O cardápio", line: "O que já saiu da cozinha: os projetos que desenvolvi." },
  { id: "competencias", label: "Competências", metaphor: "Os ingredientes", line: "O que uso para preparar cada projeto: minhas competências técnicas." },
  { id: "trajetoria", label: "Formação e trajetória", metaphor: "O caderno de anotações", line: "Onde anoto o que aprendi, por onde passei e o que vem a seguir." },
  { id: "pessoal", label: "Pessoal", metaphor: "Fora do balcão", line: "Quando o avental sai: animais, momentos e interesses." },
  { id: "contato", label: "Contato", metaphor: "A mesa para conversar", line: "Puxe uma cadeira: aqui estão os meios para falar comigo." },
] as const;
export type SectionId = (typeof navItems)[number]["id"];
