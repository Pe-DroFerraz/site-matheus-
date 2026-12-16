import { useId, useState } from "react";
import { Plus, Ruler } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { formatarPreco, type Poste, type ProdutoPinus } from "@/data/produtos";
import { useCart } from "./cart";

const cardBase =
  "group relative flex flex-col rounded-2xl border border-wood-dark/12 bg-card p-4 shadow-[var(--shadow-soft)] transition-[transform,box-shadow] duration-300 [transition-timing-function:var(--ease-soft)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] sm:p-5";

const fieldBase =
  "min-h-11 w-full rounded-xl border border-input bg-paper px-3 text-[15px] text-foreground transition-colors hover:border-wood focus:border-wood";

const labelBase =
  "font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-wood-dark";

const addBtn =
  "mt-auto inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[image:var(--gradient-wood)] px-4 text-[15px] font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]";

function Foto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mb-4 aspect-4/3 w-full overflow-hidden rounded-xl bg-bg-deep">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="size-full object-cover transition-transform duration-500 [transition-timing-function:var(--ease-soft)] group-hover:scale-[1.06]"
      />
    </div>
  );
}

export function PosteCard({ produto, index }: { produto: Poste; index: number }) {
  const reveal = useReveal<HTMLElement>(Math.min(index, 6) * 60);
  const { adicionar } = useCart();
  const uid = useId();
  const [medidaIdx, setMedidaIdx] = useState(0);
  const [qtd, setQtd] = useState(1);
  const medida = produto.medidas[medidaIdx] ?? produto.medidas[0]!;

  return (
    <article
      ref={reveal.ref}
      style={reveal.style}
      className={`${cardBase} ${reveal.className}`}
    >
      <span
        className={`mb-3 inline-flex w-fit items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-primary-foreground ${
          produto.alerta ? "bg-wood-dark" : "bg-stamp"
        }`}
      >
        <Ruler className="size-3.5" aria-hidden="true" />
        {produto.tamanho}
      </span>

      <Foto src={produto.foto} alt={`Poste de eucalipto tratado de ${produto.tamanho}`} />

      <div className="mb-3 flex flex-col gap-1.5">
        <label className={labelBase} htmlFor={`sel-${uid}`}>
          Diâmetro (cm)
        </label>
        <select
          id={`sel-${uid}`}
          className={fieldBase}
          value={medidaIdx}
          onChange={(e) => setMedidaIdx(Number(e.target.value))}
        >
          {produto.medidas.map((m, i) => (
            <option key={m.r} value={i}>
              {m.r}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3 flex flex-col gap-1.5">
        <label className={labelBase} htmlFor={`qtd-${uid}`}>
          Quantidade (peças)
        </label>
        <input
          id={`qtd-${uid}`}
          type="number"
          min={1}
          step={1}
          inputMode="numeric"
          className={fieldBase}
          value={qtd}
          onChange={(e) => setQtd(Math.max(1, parseInt(e.target.value) || 1))}
        />
      </div>

      <p className="mb-4 flex flex-wrap items-baseline gap-x-2 font-mono text-[26px] font-semibold leading-none text-leaf">
        <span>R$ {formatarPreco(medida.v)}</span>
        <span className="font-sans text-[13px] font-medium text-wood-dark">/ unidade</span>
      </p>

      <button
        type="button"
        className={addBtn}
        onClick={() =>
          adicionar({
            key: `${produto.id}-${medidaIdx}`,
            nome: `Poste ${produto.tamanho}`,
            detalhe: `Ø ${medida.r} cm`,
            precoUnit: medida.v,
            qtd,
            unidade: "un",
          })
        }
      >
        <Plus className="size-4.5" aria-hidden="true" />
        Adicionar ao carrinho
      </button>
    </article>
  );
}

export function PinusCard({
  produto,
  index,
}: {
  produto: ProdutoPinus;
  index: number;
}) {
  const reveal = useReveal<HTMLElement>(Math.min(index, 6) * 60);
  const { adicionar } = useCart();
  const uid = useId();
  const [qtd, setQtd] = useState(1);

  return (
    <article
      ref={reveal.ref}
      style={reveal.style}
      className={`${cardBase} ${reveal.className}`}
    >
      <span className="mb-3 inline-flex w-fit items-center rounded-lg bg-leaf px-3 py-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-primary-foreground">
        R$ {formatarPreco(produto.preco)} / metro
      </span>

      <Foto src={produto.foto} alt={produto.nome} />

      <h3 className="mb-3 text-[17px] font-bold leading-snug text-ink">{produto.nome}</h3>

      <div className="mb-3 flex flex-col gap-1.5">
        <label className={labelBase} htmlFor={`qtd-${uid}`}>
          Quantidade (metros)
        </label>
        <input
          id={`qtd-${uid}`}
          type="number"
          min={1}
          step={1}
          inputMode="numeric"
          className={fieldBase}
          value={qtd}
          onChange={(e) => setQtd(Math.max(1, parseInt(e.target.value) || 1))}
        />
      </div>

      <p className="mb-4 flex flex-wrap items-baseline gap-x-2 font-mono text-[26px] font-semibold leading-none text-leaf">
        <span>R$ {formatarPreco(produto.preco)}</span>
        <span className="font-sans text-[13px] font-medium text-wood-dark">/ metro</span>
      </p>

      <button
        type="button"
        className={addBtn}
        onClick={() =>
          adicionar({
            key: produto.id,
            nome: produto.nome,
            detalhe: "Pinus tratado",
            precoUnit: produto.preco,
            qtd,
            unidade: "m",
          })
        }
      >
        <Plus className="size-4.5" aria-hidden="true" />
        Adicionar ao carrinho
      </button>
    </article>
  );
}