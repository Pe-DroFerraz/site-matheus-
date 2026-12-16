import { MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { ENDERECO, HERO_IMG } from "@/data/produtos";
import { abrirWhatsApp } from "./cart";

export function Hero() {
  return (
    <section id="topo" className="relative isolate overflow-hidden">
      <img
        src={HERO_IMG}
        alt="Pátio da Alvarenga Eucalipto Tratado com postes e moirões de eucalipto empilhados"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,oklch(0.255_0.021_66.6/55%)_0%,oklch(0.255_0.021_66.6/35%)_45%,oklch(0.255_0.021_66.6/82%)_100%)]"
      />

      <div className="mx-auto flex min-h-[68vw] max-w-6xl flex-col justify-end gap-5 px-4 pb-10 pt-16 sm:min-h-[420px] sm:px-6 sm:pb-14 lg:min-h-[520px]">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-paper/25 bg-paper/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-paper backdrop-blur-sm">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Madeira tratada em autoclave
        </span>

        <h1 className="max-w-2xl font-display text-[clamp(1.9rem,7vw,3.4rem)] font-extrabold leading-[1.05] text-paper drop-shadow-[0_2px_12px_oklch(0_0_0/45%)]">
          Alvarenga Eucalipto Tratado
        </h1>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <p className="flex min-w-0 items-start gap-2 rounded-2xl border border-paper/20 bg-paper/92 px-4 py-2.5 font-mono text-[12.5px] leading-snug text-wood-dark shadow-[var(--shadow-lift)] backdrop-blur-sm sm:text-[13px]">
            <MapPin className="mt-0.5 size-4 shrink-0 text-stamp" aria-hidden="true" />
            <span className="min-w-0">{ENDERECO}</span>
          </p>
          <button
            type="button"
            onClick={() => abrirWhatsApp()}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[image:var(--gradient-zap)] px-6 text-[15px] font-semibold text-primary-foreground shadow-[var(--shadow-lift)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Pedir orçamento
          </button>
        </div>
      </div>
    </section>
  );
}