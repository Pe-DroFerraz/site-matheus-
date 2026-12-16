import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/components/site/cart";
import { CartDrawer } from "@/components/site/cart-drawer";
import { Hero } from "@/components/site/hero";
import { PinusCard, PosteCard } from "@/components/site/product-cards";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ENDERECO, HERO_IMG, produtos, produtosPinus } from "@/data/produtos";

const TITLE = "Alvarenga Eucalipto Tratado — Postes, Moirões e Pinus em Itamonte MG";
const DESC =
  "Postes e moirões de eucalipto tratado em autoclave e pinus tratado (assoalho, deck e costaneira) em Itamonte, MG. Monte seu pedido e finalize direto no WhatsApp.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preload", as: "image", href: HERO_IMG, fetchPriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Alvarenga Eucalipto Tratado",
          description: DESC,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rodovia Inspetor Jonas Pezzo Costa, Estiva, 2784",
            addressLocality: "Itamonte",
            addressRegion: "MG",
            addressCountry: "BR",
          },
          areaServed: "Itamonte, MG",
          makesOffer: [
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "Postes e moirões de eucalipto tratado" } },
            { "@type": "Offer", itemOffered: { "@type": "Product", name: "Pinus tratado — assoalho, deck e costaneira" } },
          ],
        }),
      },
    ],
  }),
});

function SectionTitle({ id, title, sub }: { id: string; title: string; sub: string }) {
  return (
    <div className="mb-7 scroll-mt-24" id={id}>
      <h2 className="flex items-center gap-4 font-display text-[clamp(1.3rem,3vw,1.75rem)] font-extrabold">
        <span className="min-w-0">{title}</span>
        <span
          aria-hidden="true"
          className="h-0.5 flex-1 bg-[repeating-linear-gradient(90deg,var(--wood-dark)_0_8px,transparent_8px_14px)] opacity-60"
        />
      </h2>
      <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-wood-dark">{sub}</p>
    </div>
  );
}

function Index() {
  return (
    <CartProvider>
      <SiteHeader />
      <Hero />
      <div aria-hidden="true" className="plank h-3.5" />

      <main className="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:px-6 sm:pt-14">
        <section aria-labelledby="postes" className="mb-14">
          <SectionTitle
            id="postes"
            title="Postes e Moirões"
            sub="Escolha o comprimento, o diâmetro e a quantidade, e adicione ao carrinho."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {produtos.map((p, i) => (
              <PosteCard key={p.id} produto={p} index={i} />
            ))}
          </div>
        </section>

        <section aria-labelledby="pinus" className="mb-12">
          <SectionTitle
            id="pinus"
            title="Pinus Tratado"
            sub="Assoalho, deck e costaneira — R$ 75,00 o metro."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {produtosPinus.map((p, i) => (
              <PinusCard key={p.id} produto={p} index={i} />
            ))}
          </div>
        </section>
      </main>

      <div className="mx-auto mb-12 grid max-w-6xl gap-3 px-4 sm:px-6">
        <p className="rounded-2xl border border-note-border bg-note px-5 py-4 text-[13.5px] leading-relaxed text-wood-dark shadow-[var(--shadow-soft)]">
          <strong className="font-semibold text-ink">Nota para o Alvarenga:</strong> o item
          marcado como "confirmar" (dentro de Postes e Moirões) veio de uma tabela com a bitola
          (comprimento em metros) pouco legível na foto — os valores de 16 a 30 de diâmetro
          estavam soltos logo abaixo do bloco de 7M. Me confirme o comprimento certo (7M, 9M,
          etc.) e eu ajusto o rótulo no código.
        </p>
        <p className="rounded-2xl border border-note-border bg-note px-5 py-4 text-[13.5px] leading-relaxed text-wood-dark shadow-[var(--shadow-soft)]">
          <strong className="font-semibold text-ink">Sobre o carrinho e o WhatsApp:</strong> como
          o link é um link fixo de QR code, ele nem sempre aceita mensagem pré-preenchida na URL.
          O pedido completo é copiado automaticamente para a área de transferência ao finalizar —
          então, se o texto não vier preenchido, é só colar (Ctrl+V) na conversa que abrir.
        </p>
        <p className="sr-only">{ENDERECO}</p>
      </div>

      <SiteFooter />
      <CartDrawer />
    </CartProvider>
  );
}
