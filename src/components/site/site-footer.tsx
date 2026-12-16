import { MapPin, MessageCircle, TreePine } from "lucide-react";
import { ENDERECO } from "@/data/produtos";
import { abrirWhatsApp } from "./cart";

export function SiteFooter() {
  return (
    <footer id="contato" className="mt-6 bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr] md:items-start md:py-14">
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[image:var(--gradient-wood)]">
              <TreePine className="size-5" aria-hidden="true" />
            </span>
            <h2 className="min-w-0 font-display text-lg font-extrabold tracking-[0.04em] sm:text-xl">
              ALVARENGA EUCALIPTO TRATADO
            </h2>
          </div>
          <p className="mt-4 flex items-start gap-2 font-mono text-[13px] leading-relaxed text-cream">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span className="min-w-0">{ENDERECO}</span>
          </p>
        </div>

        <div className="md:justify-self-end">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-cream">
            Fale com a gente
          </p>
          <button
            type="button"
            onClick={() => abrirWhatsApp()}
            className="inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-xl bg-[image:var(--gradient-zap)] px-6 text-[15px] font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Falar no WhatsApp
          </button>
        </div>
      </div>

      <div className="border-t border-paper/12">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-[12px] tracking-[0.03em] text-cream sm:px-6">
          Site criado e desenvolvido por Pedro Estevão Ferraz
        </p>
      </div>
    </footer>
  );
}