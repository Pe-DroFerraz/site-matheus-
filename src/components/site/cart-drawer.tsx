import * as Dialog from "@radix-ui/react-dialog";
import { MessageCircle, ShoppingCart, Trash2, X } from "lucide-react";
import { formatarPreco } from "@/data/produtos";
import { abrirWhatsApp, useCart } from "./cart";

export function CartDrawer() {
  const { itens, aberto, total, quantidade, mensagem, remover, abrir, fechar } = useCart();

  return (
    <Dialog.Root open={aberto} onOpenChange={(open) => (open ? abrir() : fechar())}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={`Abrir carrinho (${quantidade} itens)`}
          className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-2xl bg-[image:var(--gradient-wood)] text-primary-foreground shadow-[var(--shadow-lift)] transition-transform duration-200 hover:-translate-y-1 active:translate-y-0"
        >
          <ShoppingCart className="size-6" aria-hidden="true" />
          {quantidade > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid min-w-6 place-items-center rounded-full bg-stamp px-1.5 py-0.5 font-mono text-[12px] font-semibold text-primary-foreground">
              {quantidade}
            </span>
          )}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed right-0 top-0 z-50 flex h-dvh w-[min(420px,92vw)] flex-col bg-paper shadow-[-16px_0_40px_-20px_oklch(0_0_0/45%)] motion-safe:animate-in motion-safe:slide-in-from-right"
        >
          <header className="flex items-center justify-between gap-3 bg-ink px-5 py-4 text-paper">
            <Dialog.Title className="font-display text-lg font-extrabold">Seu pedido</Dialog.Title>
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar carrinho"
              className="grid size-11 place-items-center rounded-xl transition-colors hover:bg-paper/12"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-5 py-3">
            {itens.length === 0 ? (
              <p className="px-2 py-12 text-center text-sm text-wood-dark">
                Seu carrinho está vazio.
                <br />
                Escolha uma medida no catálogo para começar.
              </p>
            ) : (
              <ul className="flex flex-col">
                {itens.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-start justify-between gap-3 border-b border-dashed border-wood-dark/25 py-4"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[14.5px] font-semibold">{item.nome}</p>
                      <p className="font-mono text-[12.5px] text-wood-dark">
                        {item.detalhe} • {item.qtd} {item.unidade} x R${" "}
                        {formatarPreco(item.precoUnit)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="whitespace-nowrap font-mono text-[14.5px] font-semibold text-leaf">
                        R$ {formatarPreco(item.precoUnit * item.qtd)}
                      </span>
                      <button
                        type="button"
                        onClick={() => remover(item.key)}
                        aria-label={`Remover ${item.nome}`}
                        className="grid size-9 place-items-center rounded-lg text-stamp transition-colors hover:bg-stamp/10"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <footer className="border-t border-wood-dark/25 bg-bg-deep px-5 pb-6 pt-4">
            <div className="mb-3 flex items-center justify-between font-mono text-[19px] font-semibold">
              <span>Total</span>
              <span>R$ {formatarPreco(total)}</span>
            </div>
            {itens.length > 0 && (
              <details className="mb-3 text-sm">
                <summary className="cursor-pointer">Conferir e copiar pedido</summary>
                <textarea
                  aria-label="Resumo do pedido"
                  readOnly
                  rows={4}
                  value={mensagem}
                  onFocus={(event) => event.currentTarget.select()}
                  className="mt-2 w-full rounded-lg bg-paper p-2"
                />
              </details>
            )}
            <button
              type="button"
              disabled={itens.length === 0}
              onClick={() => abrirWhatsApp(mensagem)}
              className="disabled:cursor-not-allowed disabled:opacity-50 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[image:var(--gradient-zap)] px-4 text-[15px] font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Finalizar pedido no WhatsApp
            </button>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
