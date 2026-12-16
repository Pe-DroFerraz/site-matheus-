import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { WHATSAPP_LINK, formatarPreco } from "@/data/produtos";

export type CartItem = {
  key: string;
  nome: string;
  detalhe: string;
  precoUnit: number;
  qtd: number;
  unidade: string;
};

type CartCtx = {
  itens: CartItem[];
  aberto: boolean;
  total: number;
  quantidade: number;
  mensagem: string;
  adicionar: (item: CartItem) => void;
  remover: (key: string) => void;
  abrir: () => void;
  fechar: () => void;
};

const Ctx = createContext<CartCtx | null>(null);

export function montarMensagemPedido(itens: CartItem[]) {
  if (itens.length === 0) return "Olá! Gostaria de fazer um pedido.";
  let texto = "Olá! Gostaria de fazer o seguinte pedido:\n\n";
  for (const item of itens) {
    texto += `• ${item.nome} (${item.detalhe}) — ${item.qtd} ${item.unidade} x R$ ${formatarPreco(
      item.precoUnit,
    )} = R$ ${formatarPreco(item.precoUnit * item.qtd)}\n`;
  }
  texto += `\nTotal: R$ ${formatarPreco(
    itens.reduce((s, i) => s + i.precoUnit * i.qtd, 0),
  )}`;
  return texto;
}

export function abrirWhatsApp(mensagem?: string) {
  if (mensagem && typeof navigator !== "undefined" && navigator.clipboard) {
    navigator.clipboard.writeText(mensagem).catch(() => {});
  }
  window.open(WHATSAPP_LINK, "_blank", "noopener");
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<CartItem[]>([]);
  const [aberto, setAberto] = useState(false);

  const value = useMemo<CartCtx>(() => {
    const total = itens.reduce((s, i) => s + i.precoUnit * i.qtd, 0);
    return {
      itens,
      aberto,
      total,
      quantidade: itens.reduce((s, i) => s + i.qtd, 0),
      mensagem: montarMensagemPedido(itens),
      adicionar: (item) => {
        setItens((prev) => {
          const existe = prev.find((i) => i.key === item.key);
          return existe
            ? prev.map((i) =>
                i.key === item.key ? { ...i, qtd: i.qtd + item.qtd } : i,
              )
            : [...prev, item];
        });
        setAberto(true);
      },
      remover: (key) => setItens((prev) => prev.filter((i) => i.key !== key)),
      abrir: () => setAberto(true),
      fechar: () => setAberto(false),
    };
  }, [itens, aberto]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart precisa estar dentro de CartProvider");
  return ctx;
}