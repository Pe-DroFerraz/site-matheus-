import hero from "@/assets/images/hero.jpg";
import posteA from "@/assets/images/poste-a.jpg";
import posteB from "@/assets/images/poste-b.jpg";
import posteC from "@/assets/images/poste-c.jpg";
import posteD from "@/assets/images/poste-d.jpg";
import pinus from "@/assets/images/pinus.jpg";

export const WHATSAPP_LINK = "https://w.app/hwz5qn";
export const HERO_IMG = hero;
export const ENDERECO =
  "Rodovia Inspetor Jonas Pezzo Costa, Estiva, 2784 — Itamonte, MG";

export type Medida = { r: string; v: number };
export type Poste = {
  id: string;
  tamanho: string;
  alerta?: boolean;
  foto: string;
  medidas: Medida[];
};

export const produtos: Poste[] = [
  {
    id: "150",
    tamanho: "1,50 M",
    foto: posteA,
    medidas: [
      { r: "04 a 06", v: 3.7 },
      { r: "06 a 08", v: 5.5 },
    ],
  },
  {
    id: "220",
    tamanho: "2,20 M",
    foto: posteA,
    medidas: [
      { r: "04 a 06", v: 5.5 },
      { r: "06 a 08", v: 10.35 },
      { r: "08 a 10", v: 13.35 },
      { r: "10 a 12", v: 16.7 },
      { r: "12 a 14", v: 20.15 },
    ],
  },
  {
    id: "250",
    tamanho: "2,50 M",
    foto: posteB,
    medidas: [
      { r: "06 a 08", v: 15.25 },
      { r: "08 a 10", v: 16.55 },
      { r: "10 a 12", v: 24.15 },
      { r: "12 a 14", v: 31.0 },
      { r: "14 a 16", v: 40.65 },
      { r: "18 a 20", v: 75.6 },
    ],
  },
  {
    id: "3m",
    tamanho: "3 M",
    foto: posteA,
    medidas: [
      { r: "06 a 08", v: 16.55 },
      { r: "08 a 10", v: 29.95 },
      { r: "10 a 12", v: 40.65 },
      { r: "12 a 14", v: 48.3 },
      { r: "14 a 16", v: 63.5 },
      { r: "16 a 18", v: 72.4 },
      { r: "18 a 20", v: 88.9 },
      { r: "20 a 22", v: 108.0 },
      { r: "22 a 24", v: 120.7 },
      { r: "24 a 26", v: 152.4 },
      { r: "26 a 28", v: 203.2 },
    ],
  },
  {
    id: "4m",
    tamanho: "4 M",
    foto: posteA,
    medidas: [
      { r: "06 a 08", v: 24.15 },
      { r: "08 a 10", v: 38.1 },
      { r: "10 a 12", v: 53.35 },
      { r: "12 a 14", v: 70.0 },
      { r: "14 a 16", v: 76.2 },
      { r: "16 a 18", v: 101.6 },
      { r: "18 a 20", v: 118.2 },
      { r: "20 a 22", v: 140.0 },
      { r: "22 a 24", v: 178.0 },
      { r: "24 a 26", v: 200.0 },
      { r: "27 a 30", v: 241.3 },
    ],
  },
  {
    id: "5m",
    tamanho: "5 M",
    foto: posteC,
    medidas: [
      { r: "06 a 08", v: 24.0 },
      { r: "08 a 10", v: 48.3 },
      { r: "10 a 12", v: 67.35 },
      { r: "12 a 14", v: 81.3 },
      { r: "14 a 16", v: 92.75 },
      { r: "16 a 18", v: 120.7 },
      { r: "18 a 20", v: 157.4 },
      { r: "20 a 22", v: 190.5 },
      { r: "22 a 24", v: 228.6 },
      { r: "24 a 26", v: 355.6 },
    ],
  },
  {
    id: "6m",
    tamanho: "6 M",
    foto: posteA,
    medidas: [
      { r: "08 a 10", v: 57.15 },
      { r: "10 a 12", v: 78.75 },
      { r: "12 a 14", v: 101.6 },
      { r: "14 a 16", v: 127.0 },
      { r: "16 a 18", v: 177.8 },
      { r: "18 a 20", v: 228.6 },
      { r: "20 a 22", v: 254.0 },
      { r: "22 a 24", v: 317.5 },
      { r: "24 a 30", v: 362.0 },
    ],
  },
  {
    id: "7m",
    tamanho: "7 M",
    foto: posteD,
    medidas: [
      { r: "08 a 10", v: 91.45 },
      { r: "10 a 12", v: 109.3 },
      { r: "12 a 14", v: 133.4 },
      { r: "14 a 16", v: 165.1 },
      { r: "16 a 18", v: 203.2 },
      { r: "18 a 20", v: 254.0 },
      { r: "20 a 22", v: 304.8 },
      { r: "22 a 24", v: 381.0 },
    ],
  },
  {
    id: "7m-b",
    tamanho: "7 M — bitola grossa (confirmar)",
    alerta: true,
    foto: posteA,
    medidas: [
      { r: "16 a 18", v: 266.7 },
      { r: "18 a 20", v: 406.7 },
      { r: "20 a 22", v: 444.5 },
      { r: "22 a 24", v: 571.5 },
      { r: "24 a 30", v: 762.0 },
    ],
  },
  {
    id: "8m",
    tamanho: "8 M",
    foto: posteA,
    medidas: [
      { r: "10 a 12", v: 127.0 },
      { r: "12 a 14", v: 190.5 },
      { r: "14 a 16", v: 228.6 },
    ],
  },
];

export type ProdutoPinus = {
  id: string;
  nome: string;
  foto: string;
  preco: number;
};

export const produtosPinus: ProdutoPinus[] = [
  {
    id: "assoalho-pinus",
    nome: "Assoalho de Pinus Tratado",
    foto: pinus,
    preco: 75.0,
  },
  { id: "deck-pinus", nome: "Deck de Pinus Tratado", foto: pinus, preco: 75.0 },
  {
    id: "costaneira-pinus",
    nome: "Costaneira de Pinus Tratado",
    foto: pinus,
    preco: 75.0,
  },
];

export function formatarPreco(v: number) {
  return v.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}