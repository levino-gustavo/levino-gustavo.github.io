/**
 * Mural da seção "Pessoal" (quadro de pedidos do café). Tudo que está entre [colchetes] é texto provisório:
 * troque pelo seu (e não invente nada que não seja verdade). Para uma foto de verdade, ponha o arquivo em
 * public/mural/ e preencha `imageSrc` (ex.: "/mural/gato.webp") e `alt` (descrição curta para leitores de tela).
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

export interface OrderTicket {
  number: string;
  table: string;
  groups: { title: string; items: string[] }[];
}

export const personalBoard: {
  polaroids: Polaroid[];
  ticket: OrderTicket;
  secret: { hint: string; reveal: string };
} = {
  polaroids: [
    { id: "animais", icon: "paw", title: "Animais", caption: "[Nome do seu bichinho]", tilt: -2.5, pin: "accent" },
    { id: "fotos", icon: "camera", title: "Fotos", caption: "[Uma foto descontraída]", tilt: 2, pin: "sage" },
    { id: "interesses", icon: "sparkles", title: "Interesses", caption: "[Algo que você gosta de fazer]", tilt: 1.5, pin: "primary" },
  ],
  ticket: {
    number: "001",
    table: "Gustavo, sem o avental",
    groups: [
      { title: "Sempre no meu pedido", items: ["[Curiosidade 1]", "[Curiosidade 2]", "[Curiosidade 3]"] },
      { title: "Quando saio do balcão", items: ["[Curiosidade 4]", "[Curiosidade 5]"] },
    ],
  },
  secret: { hint: "Pedido especial: segure para revelar", reveal: "[Uma curiosidade que quase ninguém sabe]" },
};
