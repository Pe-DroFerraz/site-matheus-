import { useEffect, useState } from "react";
import { Menu, MessageCircle, ShoppingCart, TreePine, X } from "lucide-react";
import { useCart, abrirWhatsApp } from "./cart";

const links = [
  { href: "#postes", label: "Postes e Moirões" },
  { href: "#pinus", label: "Pinus Tratado" },
  { href: "#contato", label: "Contato" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const { quantidade, abrir } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-wood-dark/20 bg-paper/90 shadow-[var(--shadow-soft)] backdrop-blur-md"
          : "border-b border-transparent bg-paper/60 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6">
        <a
          href="#topo"
          className="flex min-w-0 items-center gap-2.5 transition-opacity hover:opacity-80"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-wood)] text-paper shadow-[var(--shadow-soft)]">
            <TreePine className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-[15px] font-extrabold tracking-tight sm:text-base">
              ALVARENGA
            </span>
            <span className="block truncate font-mono text-[10px] uppercase tracking-[0.18em] text-wood-dark sm:text-[11px]">
              Eucalipto Tratado
            </span>
          </span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav aria-label="Navegação principal" className="hidden lg:flex lg:items-center lg:gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-wood-dark transition-colors hover:bg-wood/10 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => abrirWhatsApp()}
            className="hidden min-h-11 items-center gap-2 rounded-xl bg-[image:var(--gradient-zap)] px-4 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:inline-flex"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Falar no WhatsApp
          </button>

          <button
            type="button"
            onClick={abrir}
            aria-label={`Abrir carrinho (${quantidade} itens)`}
            className="relative grid size-11 place-items-center rounded-xl border border-wood-dark/25 bg-paper text-wood-dark transition-colors hover:bg-wood/10"
          >
            <ShoppingCart className="size-5" aria-hidden="true" />
            {quantidade > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-stamp px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary-foreground">
                {quantidade}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuAberto((v) => !v)}
            aria-expanded={menuAberto}
            aria-controls="menu-mobile"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            className="grid size-11 place-items-center rounded-xl border border-wood-dark/25 bg-paper text-wood-dark transition-colors hover:bg-wood/10 lg:hidden"
          >
            {menuAberto ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="menu-mobile"
        hidden={!menuAberto}
        className="overflow-hidden border-t border-wood-dark/15 bg-paper/95 backdrop-blur-md lg:hidden"
      >
        <nav aria-label="Navegação mobile" className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuAberto(false)}
              className="rounded-xl px-3 py-3 text-sm font-semibold text-wood-dark transition-colors hover:bg-wood/10 hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuAberto(false);
              abrirWhatsApp();
            }}
            className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[image:var(--gradient-zap)] px-4 text-sm font-semibold text-primary-foreground sm:hidden"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Falar no WhatsApp
          </button>
        </nav>
      </div>
    </header>
  );
}