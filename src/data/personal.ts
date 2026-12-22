/**
 * Mural da seção "Pessoal" (quadro de pedidos do café). Texto entre [colchetes] é provisório: troque pelo seu
 * (e não invente nada que não seja verdade). Para uma foto de verdade, ponha o arquivo em public/mural/ e
 * preencha `imageSrc` (ex.: "/mural/gato.webp") e `alt` (descrição curta para leitores de tela).
 */
export type PolaroidIcon = "paw" | "camera" | "sparkles";

export interface Polaroid {
  id: string;
  icon: PolaroidIcon;
  title: string;
  caption: string;
  imageSrc?: string;
  alt?: string;
  /** Inclinação em graus (pequena, para parecer pendurado à mão). */
  tilt: number;
  pin: "accent" | "sage" | "primary";
}

/** Um dos bichinhos: cai no quadro quando você toca na foto "Animais". */
export interface AnimalPhoto {
  id: string;
  name: string;
  /** O "pecado capital" de cada um. */
  title: string;
  imageSrc: string;
  alt: string;
  tilt: number;
}

export interface OrderTicket {
  number: string;
  title: string;
  groups: { title: string; items: string[] }[];
}

export const personalBoard: {
  animals: AnimalPhoto[];
  animalsCaption: string;
  polaroids: Polaroid[];
  ticket: OrderTicket;
  secret: { hint: string; reveal: string };
} = {
  animals: [
    { id: "lolla", name: "Lolla", title: "A paviozinho curto", imageSrc: "/mural/lolla.webp", alt: "Gata cinza rajada deitada ao sol, olhando para a câmera", tilt: -3 },
    { id: "marley", name: "Marley", title: "O falso destemido", imageSrc: "/mural/marley.webp", alt: "Cachorro caramelo rajado olhando para a câmera, com a língua para fora", tilt: 2.5 },
    { id: "milly", name: "Milly", title: "A agente da gula", imageSrc: "/mural/milly.webp", alt: "Cachorra preta de focinho grisalho, deitada e olhando de lado", tilt: 2 },
    { id: "clarice", name: "Clarice", title: "Improba da silva", imageSrc: "/mural/clarice.webp", alt: "Gata branca com manchas pretas e olhos azuis, deitada com a patinha levantada", tilt: -2.5 },
  ],
  animalsCaption: "Os moradores da casa",
  polaroids: [
    { id: "fotos", icon: "camera", title: "Fotos", caption: "[Uma foto descontraída]", tilt: 2, pin: "sage" },
    { id: "interesses", icon: "sparkles", title: "Interesses", caption: "[Algo que você gosta de fazer]", tilt: 1.5, pin: "primary" },
  ],
  ticket: {
    number: "001",
    title: "Padrões da casa",
    groups: [
      { title: "Sempre no meu pedido", items: ["Não pode faltar café..", "...Amigos..", "....E MAIS CAFÉ!!!!!!"] },
      { title: "Quando saio do balcão", items: ["Adoro jogar jogos online com meus amigos✨", "Tenho fascínio por calistenia e café..."] },
    ],
  },
  secret: { hint: "Pedido especial: segure para revelar", reveal: "Eu adoro Jojo Bizarre Adventure's, sendo meu jojo favorito o Josuke Higashikata 😎" },
};
