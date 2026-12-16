# Alvarenga Eucalipto Tratado — código do projeto

Projeto **TanStack Start** (React 19 + Vite 8 + Tailwind CSS v4).

## Como rodar

```sh
npm ci
npm run dev     # abre em http://localhost:8080
npm run build   # build de produção
```

## Estrutura

- `src/routes/__root.tsx` — layout raiz, fontes e metadados globais
- `src/routes/index.tsx` — página principal (Hero, Postes e Moirões, Pinus Tratado, notas, rodapé)
- `src/components/site/` — header, hero, cards de produto, carrinho e rodapé
- `src/data/produtos.ts` — medidas, bitolas e preços; link do WhatsApp (`https://w.app/hwz5qn`)
- `src/styles.css` — paleta, tipografia e utilitários visuais
- `src/assets/images/` — fotos locais importadas pelo catálogo e processadas pelo Vite

## Contato

Todos os botões de contato e finalização de pedido apontam para
`https://w.app/hwz5qn` (definido em `src/data/produtos.ts`).
