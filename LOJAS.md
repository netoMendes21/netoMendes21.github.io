# Lojas de bikes — como criar e personalizar

Cada loja é **uma pasta** dentro de `src/lojas/`. O nome da pasta vira a rota do site:

| Pasta                   | Endereço                                                |
| ----------------------- | ------------------------------------------------------- |
| `src/lojas/zebike/`     | `https://portifolio-neto-mendes.vercel.app/zebike/`     |
| `src/lojas/lmbike/`     | `https://portifolio-neto-mendes.vercel.app/lmbike/`     |
| `src/lojas/eletrobike/` | `https://portifolio-neto-mendes.vercel.app/eletrobike/` |

- A rota aceita maiúsculas e minúsculas (`/ZeBike` também abre a Zé Bike).
- Use nomes **sem espaço e sem acento** na pasta (ex.: `BikeCenterNiteroi`).
- Pastas que começam com `_` são ignoradas (bom para rascunho).
- A loja é **independente** do portfólio: tem título, favicon, fontes, cores e
  sacola próprios. Nada do portfólio (tema, header, CSS) aparece nela.

## Estrutura de uma loja

```
src/lojas/_Pliko/
├── config.ts        ← TUDO da loja: nome, cores, modelos, preços, textos
├── bikes/           ← uma imagem por modelo (o que aparece no carrossel)
│   ├── air.webp
│   ├── one.webp
│   ├── blue.webp
│   ├── sand.webp
│   └── dusk.webp
└── rodas/           ← miniaturas da aba "Rodas" do configurador
    ├── cinco-raios.webp
    ├── classica.webp
    ├── aero.webp
    └── mag.webp
```

O motor (carrossel, cápsula, configurador, sacola, animações) fica em
`src/loja/` e é o mesmo para todas as lojas. Os campos do `config.ts` estão
documentados em `src/loja/types.ts`.

## Loja em catálogo (Zé Bike, EletroBike, LM Bike…)

A `_Pliko` tem configurador e sacola. As lojas reais são **catálogos**: têm
`catalog` no `config.ts`, ficha técnica e contato pelo WhatsApp. Para criar uma,
copie a pasta mais parecida:

| `showcase`          | Como é                                                   | Copie de     |
| ------------------- | -------------------------------------------------------- | ------------ |
| `"simple"` (padrão) | carrossel parado com botão de ficha técnica              | nenhuma hoje |
| `"gallery"`         | carrossel com setas nas laterais e galeria abaixo        | `lmbike`     |
| `"rolling"`         | bikes que chegam rodando, menu fixo por seções e galeria | `eletrobike` |

- **`config.ts`**: use as funções de `src/loja/catalogConfig.ts` para o que é
  igual em toda loja: `storeAddress` (endereço e mapa), `storeWhatsapp`,
  `catalogCopy` (rótulos e "Sobre") e `colorOptions` (cores de um modelo).
- **`theme.css`**: só as cores e o que for exclusivo da loja. O layout comum está
  em `src/loja/styles/` (`catalog.css` lista as variáveis que o tema define).
- **Visual `"sport"`** (`look: "sport"` com `showcase: "rolling"`): é o molde da
  EletroBike e das lojas de prospecção. O `theme.css` dessas lojas só define cores e
  o tamanho da logo; a lista de variáveis está em `src/loja/styles/look-sport.css`.
- **Acervo de bikes** (`src/lojas/_acervo/bikes.ts`): fotos, fichas e rodas já
  medidas. A loja escolhe pelo nome: `models: stockBikes(["gti-preta", "oggi-oliva"])`.
  Para trocar uma bike, troque o nome na lista; para criar uma, acrescente ao acervo.
  A ficha avisa que a montagem é ilustrativa; com `{ confirmed: true }` o aviso some
  (use quando a foto for da própria loja).
- **Modo escuro**: aparece quando o `config.ts` tem `darkStage`.
- Nome e cores da tela de carregamento saem do `config.ts` sozinhos; não é
  preciso mexer no `index.html`.

## Trocando as bikes por imagens reais

**Caminho:** `src/lojas/<NomeDaLoja>/bikes/<modelo>.webp`

Se você salvar a imagem nova **com o mesmo nome** (ex.: substituir
`src/lojas/_Pliko/bikes/air.webp`), não precisa mexer em código nenhum.
Para usar PNG, troque a extensão no `import` correspondente do `config.ts`.

### Especificação da imagem

- **Fundo transparente** (PNG ou WebP com transparência).
- **Vista lateral perfeita**, bike **virada para a direita**.
- Proporção **~1,48 : 1** — recomendado **1480 × 1000 px**.
- Bike ocupando a largura toda (margem de ~1–2% nas laterais).
- **Rodas encostando na borda de baixo** da imagem (a sombra de chão é
  desenhada pelo site; não coloque sombra na imagem).
- Todas as bikes da loja no **mesmo enquadramento e escala**, para o
  carrossel ficar alinhado.
- Peso: até ~150 KB por bike (WebP qualidade 85–90 fica ótimo).

Rodas do configurador (`rodas/`): imagem **quadrada** (512 × 512 px), fundo
transparente, roda de frente, centralizada.

### Rodas que giram (Zé Bike e EletroBike)

Com `showcase: "rolling"` no `config.ts`, as bikes andam e as rodas giram, usando a mesma foto. Para isso cada
cor do modelo (na Zé Bike, em `src/lojas/zebike/bike-colors.ts`) tem `photoFrame.wheels`, com a roda
traseira e a dianteira no formato `[centroX, centroY, raioX, raioY]`, em
frações da largura (X) e da altura (Y) da foto. Ao cadastrar uma cor nova, meça
esses valores em um editor de imagem. Sem `wheels` a foto funciona igual, só
não gira as rodas. Se houver bagageiro na frente do
pneu traseiro, informe o trecho em `photoFrame.rearRack` (exemplo: GTI da EletroBike);
se o garfo dianteiro for mais em pé que o comum, use `photoFrame.fork` (exemplo: South Hunter do acervo). As animações da loja ficam em `src/lojas/zebike/motion.css`.

### Produtos da distribuidora (Zé Bike)

Os produtos da ISAPA ficam em `src/lojas/zebike/isapa.ts`, separados por categoria, e
as fotos em `src/lojas/zebike/isapa/<código>.webp`. O código é o do catálogo da ISAPA e vai
junto na mensagem do WhatsApp. Para trocar um produto, troque a linha e a foto.

### Prompt para o gerador de imagem

> Fotografia de produto de estúdio de uma bicicleta urbana elétrica
> **[descreva o modelo: quadro rebaixado, cesta dianteira, pneus com faixa bege…]**,
> cor do quadro **[cor]**, rodas **[cor/estilo]**. Vista lateral perfeita em
> perfil de 90 graus, bicicleta virada para a direita, inteira dentro do
> quadro, centralizada, fundo branco liso e uniforme, sem sombra no chão, sem
> pessoas, sem texto, iluminação suave de estúdio, realista, alta resolução,
> proporção 3:2.

Depois de gerar:

1. Remova o fundo (remove.bg, Canva, Photoshop…) e exporte em PNG/WebP transparente.
2. Recorte para 1480 × 1000 px com as rodas encostando embaixo.
3. Salve em `src/lojas/<NomeDaLoja>/bikes/` com o nome do modelo.

Dica: gere todas as cores da mesma bike **na mesma conversa** do gerador
("agora a mesma bike, mesmo ângulo, quadro verde") para manter o enquadramento.

## Criando uma loja nova com 1 prompt

Cole o prompt abaixo no Claude Code (na pasta deste projeto), preencha os
campos e envie. Logo, imagens e cores podem ser trocados depois.

```text
Crie uma nova loja de bikes neste projeto seguindo o LOJAS.md.

Pasta/rota da loja (sem espaço nem acento): BikeCenter
Nome exibido: Bike Center
Frase curta (tagline): Bicicletas urbanas em Niterói
Logo: só texto   (ou: caminho de um arquivo PNG/SVG)
Favicon: automático   (ou: caminho de um arquivo)
Palavra da linha (aparece antes do modelo no título gigante): Urban
Cenário: fundo #f4f1ec, texto #1a1a1a
Fontes do Google Fonts: sans "Manrope", serif itálica "Fraunces"
WhatsApp para fechar pedidos (DDI+DDD+número): 5521999999999
Moeda: BRL

Modelos (nome · preço · cor principal):
- Lisboa · 3490 · verde-musgo #4b6b4f
- Porto · 3790 · terracota #b5563c
- Sintra · 2990 · creme #e9dfc9

Peças do configurador: mantenha as mesmas da Pliko
Texto do "Sobre": A Bike Center monta bikes urbanas sob medida desde 2015.

Regras:
- Copie src/lojas/_Pliko para src/lojas/<pasta> e edite só o config.ts.
- Gere a paleta de cada modelo a partir da cor principal (regras no LOJAS.md).
- Enquanto eu não mandar as imagens reais, use as bikes da Pliko como
  provisórias, renomeando os arquivos para o nome de cada modelo.
- Rode `npm run build`, abra /<pasta> no navegador e confira desktop e celular.
- Não faça commit.
```

### Regras da paleta (para cada modelo)

A partir da **cor principal** do modelo:

| Campo       | Para que serve                      | Como gerar                                                                         |
| ----------- | ----------------------------------- | ---------------------------------------------------------------------------------- |
| `surface`   | cápsula/painel atrás da bike        | a própria cor principal                                                            |
| `surfaceHi` | letra-marca d'água na cápsula       | principal ~8% mais clara (ou mais escura se clara)                                 |
| `button`    | botão "+"                           | principal ~25% mais clara (ou bem escura se clara)                                 |
| `tint`      | opção selecionada e brilho do fundo | principal misturada ~85% com branco                                                |
| `onSurface` | texto sobre a cápsula               | quase branco se `surface` for escura; quase preto se for clara (contraste ≥ 4,5:1) |
| `accent`    | botão "Voltar" e aba ativa          | principal escurecida ~10% (precisa contrastar com o fundo do cenário)              |

## Rodando e publicando

```powershell
npm install
npm run dev
```

Abra `http://localhost:5173/` (portfólio) ou `http://localhost:5173/NomeDaLoja`.

A Vercel publica sozinha a cada push na `main`. Antes do push, rode `npm run build`
para conferir se está tudo certo.

O build gera `dist/<NomeDaLoja>/index.html` para cada loja, já com o título e
a descrição da loja (a prévia do link no WhatsApp mostra o nome certo), e um
`404.html` que garante que qualquer rota abra o site.
