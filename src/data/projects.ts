import type { Project } from "@/types/portfolio";

/*
 * Textos de "problema", "solução" e "o que tem dentro" foram escritos a partir do currículo e do que cada
 * site faz hoje (abertos e conferidos). Releia e ajuste com a SUA voz. Em especial:
 *  - `details.role` ("Minha parte") já está preenchido com o que você informou;
 *  - confira os links githubUrl: foram deduzidos do endereço do site (usuario.github.io/Repo).
 */
export const projects: Project[] = [
  {
    slug: "soundbpm",
    title: "SoundBPM",
    shortDescription: "Diário e catálogo de álbuns para avaliar a música que você ouve, faixa por faixa, e conversar sobre ela com outros ouvintes.",
    categories: ["Web"],
    categoryLabel: "Projeto web, em parceria",
    technologies: ["HTML5", "CSS3", "JavaScript", "Supabase", "API do Spotify", "API do iTunes"],
    status: "Em desenvolvimento",
    featured: true,
    demoUrl: "https://hdiezfacens.github.io/Soundbpm/",
    githubUrl: "https://github.com/hdiezfacens/Soundbpm",
    details: {
      context: "Projeto desenvolvido em parceria com Henry Diez Moreno, com GitHub para versionar o código e Trello para organizar as tarefas.",
      problem:
        "Quem ouve música tem opinião sobre cada disco e cada faixa, mas essa opinião se perde: os apps de streaming tocam a música e não guardam o que você achou dela. Faltava um lugar simples para registrar o que foi ouvido, dar nota com critério e trocar ideia com quem gosta das mesmas coisas.",
      solution:
        "O SoundBPM junta um catálogo de álbuns e um diário pessoal. Dá para avaliar o disco inteiro ou faixa por faixa (a nota final sai da média), escrever resenhas e montar uma fila de desejos. Em volta disso vem a comunidade: perfis, amigos, ranking com XP e conquistas, e um diário global com curtidas e comentários.",
      highlights: [
        "Catálogo de álbuns com dados vindos do Spotify e do iTunes",
        "Notas de 0,5 a 5 estrelas, para o disco inteiro ou faixa por faixa, com a média calculada sozinha",
        "Diário de resenhas, favoritos e fila de desejos, com um botão “Surpreenda-me” que sorteia o próximo álbum",
        "Perfis personalizáveis (foto, banner e biografia), amigos e pedidos de amizade",
        "Ranking com XP, classificações de Ouvinte a Lenda, conquistas e sequência de login",
        "Diário global, curtidas, comentários e reviews em vídeo",
        "Criador de vídeo vertical para TikTok e Reels, com disco de vinil animado e prévia da música",
        "Login por e-mail ou conta Google; autenticação, banco de dados e arquivos no Supabase",
      ],
      applied: [
        "Integrar duas fontes externas (Spotify e iTunes) em um catálogo só",
        "Autenticação de usuários, perfis e banco de dados",
        "Desenvolvimento web responsivo",
        "Versionamento com GitHub e gestão de tarefas com Trello, em equipe",
      ],
      role: "Auxiliei na programação do site.",
    },
  },
  {
    slug: "portfolio-leandro",
    title: "Portfólio profissional para Designer",
    shortDescription: "Site de portfólio para um designer em início de carreira mostrar seus trabalhos, baixar o currículo e receber contato. Design do Leandro, programação minha.",
    categories: ["Web"],
    categoryLabel: "Projeto web, para outra pessoa",
    technologies: ["HTML", "CSS", "JavaScript", "GitHub", "GitHub Pages"],
    status: "Concluído",
    featured: true,
    demoUrl: "https://leandro026.github.io/PortFolio-/",
    githubUrl: "https://github.com/leandro026/PortFolio-",
    details: {
      context: "Feito para Leandro Pelegrini, estudante de Design na Uniso (Sorocaba), que trabalha com identidade visual, ilustração, design editorial e imagens para e-commerce. O design é dele; a programação do site é minha.",
      problem:
        "Um designer em começo de carreira precisa que o trabalho fale por ele. Sem um lugar próprio, os projetos ficam espalhados entre redes sociais e arquivos soltos, e quem quer contratar não encontra rápido o que ele faz nem como falar com ele.",
      solution:
        "Um site leve que organiza tudo em seções (início, projetos, sobre, experiência e contato): trabalhos em destaque, currículo e revista editorial para baixar, e contato direto por e-mail e WhatsApp. O código fica versionado no GitHub e o site é publicado no GitHub Pages.",
      highlights: [
        "Navegação por seções, com menu que se adapta ao celular",
        "Galeria para explorar cada trabalho de perto",
        "Tema claro e escuro",
        "Currículo e revista em PDF para baixar",
        "Seção de serviços (e-commerce, identidade visual, ilustração) com chamada para contato",
        "Link “Pular para o conteúdo”, para quem navega pelo teclado",
        "Imagem e descrição de pré-visualização quando o link é compartilhado",
      ],
      applied: [
        "Transformar um design pronto, feito por outra pessoa, em um site funcional",
        "HTML, CSS e JavaScript responsivos",
        "Código versionado no GitHub e publicação no GitHub Pages",
      ],
      role: "Programei o site a partir do design feito pelo Leandro.",
    },
  },
  {
    slug: "tcc-site-ti",
    title: "Site do TCC do curso técnico em TI",
    shortDescription: "Site em HTML e CSS feito em equipe de quatro pessoas como projeto de conclusão do curso técnico em Tecnologia da Informação.",
    categories: ["Acadêmicos", "Web"],
    categoryLabel: "Projeto acadêmico",
    technologies: ["HTML", "CSS"],
    status: "Concluído",
    featured: false,
  },
  {
    slug: "tcc-aeroporto",
    title: "Transformação do aeroporto de Sorocaba",
    shortDescription: "TCC do curso técnico em Logística: estudo para transformar o aeroporto Bertram Luiz Leupolz em um porto de carga e transporte.",
    categories: ["Acadêmicos"],
    categoryLabel: "Projeto acadêmico, Logística",
    technologies: ["Logística", "Estudo de viabilidade"],
    status: "Planejamento",
    featured: false,
    details: {
      problem:
        "O Aeroporto Bertram Luiz Leupolz, em Sorocaba, hoje serve apenas para manutenção de aeronaves, enquanto os aeroportos vizinhos concentram o transporte e ficam sobrecarregados.",
      solution:
        "A proposta estudou dar outra função à infraestrutura que já existe: transformar o aeroporto em um porto de carga e transporte, para aliviar a pressão sobre os vizinhos.",
      highlights: [
        "Fase inicial do projeto: definição do conceito e da proposta",
        "Reaproveitamento de uma infraestrutura existente, em vez de construir outra",
      ],
    },
  },
];
