# Alvarenga Eucalipto Tratado

Catálogo para orçamento de postes, moirões e pinus tratado em Itamonte, MG. O cliente seleciona bitola e quantidade, confere o valor por item e prepara uma mensagem para o WhatsApp.

## Executar localmente

Use Node.js 22.12 ou superior e npm. Na raiz do projeto, execute

```sh
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite. Para validar a entrega, execute

```sh
npm run build
npx tsc --noEmit
npm run preview
```

O TanStack Start gera o cliente e o servidor. O projeto usa React 19, TypeScript, Vite 8 e Tailwind CSS 4. As seis fotografias fazem parte do build.

## Como conferir um orçamento

1. Escolha um poste de 1,50 m com bitola 04 a 06 e adicione duas peças.
2. Confira o subtotal de R$ 7,40 na tabela atual. Adicione outra peça da mesma medida e confira a quantidade agrupada.
3. Adicione uma segunda medida e remova a primeira. Confira se o total considera apenas a medida restante.
4. A finalização tenta copiar o resumo e abre o WhatsApp. Cole e confira o pedido antes de enviar. A cópia depende da permissão do navegador.

O carrinho fica em memória durante a visita. Preços, endereço e destino de contato estão em [produtos.ts](src/data/produtos.ts). Consulte o [guia de manutenção](COMO-USAR.md) para localizar cada componente.
