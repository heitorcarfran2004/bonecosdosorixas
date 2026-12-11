# LP: Bonecos dos Orixás · Papercraft Pequenos do Axé

Montada em 08/12/2026 pelo Webdesigner. Briefing: `entregaveis/bonecos-orixas/BRIEFING.md`.

- **Estrutura e ritmo:** os da página das Máscaras 3D, que é a validada (`funis/mascaraspapercraft-br`).
- **Identidade e copy:** as dos Gibis Pequenos do Axé (`funis/orixas-kids`): mesma marca, paleta, fontes e tom.
- **Mecânica** (preço num lugar só, botões com UTM, back redirect index → `promo.html`, carrossel): vem dos Gibis.
- **Rodar local:** `node servidor.cjs` → http://localhost:4254
- **Conferir:** `node conferir.cjs` e `node conferir.cjs promo.html`
- **Publicar:** ainda NÃO. É a primeira publicação: só com o ok do Heitor.

## Ordem das seções
1. Faixa de urgência ("Oportunidade única · válida até hoje, <data>")
2. Hero: "12 Bonecos dos Orixás para montar e brincar" + sub (PDF, imprime, recorta, monta; colorido e P&B) + 3 fotos reais + botão
3. Dor, vinda dos Gibis (08/12): "Se você é de axé · Sempre sentiu falta de algo infantil da nossa religião?" (reclamação nº 1 dos comentários)
4. Veja na prática: celular com o vídeo/cena (lugar do Gerador) + 4 passos (imprime, pinta, recorta e monta, brinca)
5. "Pra você que tem criança de axé em casa": 7 personas + imagem da avatar (lugar do Gerador)
6. Benefícios (4 cartões com foto, como nas Máscaras)
7. A coleção: os 12 bonecos montados (fotos reais), nome, iorubá e título do itã + botão
8. Quebra de objeção visual: "Colorido ou pra colorir: vem os dois" (molde colorido × P&B) + impressora, papel, tesoura e cola
9. O que você recebe: lista + carrossel dos moldes reais (colorido e P&B alternados)
10. Depoimentos: **escondida** (`hidden`) até ter print real
11. Bônus (3)
12. Planos no formato dos Gibis (Básico em cima, Completo em destaque) + selos + garantia. Sem pop-up.
13. FAQ (12 perguntas)
14. Final com botão + rodapé

O order bump (Gibis) e o upsell (30 bonecos) **não aparecem** na página.

## Oferta (definida pelo Heitor em 08/12, igual aos Gibis)
Preços no topo do `index.html` e do `promo.html`:

| Plano | O que tem | Preço | Checkout |
|---|---|---|---|
| Básico | 12 bonecos, colorido + P&B, sem bônus | R$ 17,90, "de R$ 47" | `TROCAR-CHECKOUT-BASICO` |
| Completo | 12 bonecos, colorido + P&B + 3 bônus | R$ 27,90, "de R$ 67" | `TROCAR-CHECKOUT-COMPLETO` |
| Saída (`promo.html`) | 12 bonecos, colorido + P&B | R$ 9,90, "de R$ 17,90" | `TROCAR-CHECKOUT-SAIDA` |

**Bônus do Completo (08/12), nesta ordem:**
1. **Bobbie Goods dos Orixás**: +200 desenhos para colorir no estilo Bobbie Goods. Âncora R$ 19,90. O Heitor liberou o nome. Capa: `img/bonus/bobbie-goods.webp` (3:4), que vem do Gerador. O `<img>` já aponta para ela.
2. **Caderno de Atividades**. Âncora R$ 12,90.
3. **Certificado Pequeno do Axé**. Âncora R$ 9,90.

As capas novas dos bônus 2 e 3, sem "Gibis", vão sobrescrever `img/bonus/atividades.webp` e `certificado.webp`. As âncoras dos bônus estão escritas à mão nos cartões.

## Cuidados de copy
- **Frase da história:** o PDF traz só o **título** do itã de cada orixá, não a história.
  - A página diz "Cada boneco com a sua ferramenta e o nome da sua história". Não promete a história completa.
  - A frase fica em `data-frase-historia` (2 lugares, marcados com o comentário `FRASE-HISTORIA`).
  - Se o Heitor puser um cartãozinho com a historinha em cada boneco, é só trocar ali.
- **Versão P&B:** a imagem da página é uma **prévia feita por contorno** (`img/moldes-pb`). A versão P&B de verdade o Heitor vai fazer e entregar.

## Falta
- [x] **Checkouts** (11/12, Cadastrador): Básico https://pay.wiapy.com/XQLW4ij2VZx, Completo https://pay.wiapy.com/PW2TS_oMCYT, saída https://pay.wiapy.com/AegtmVcfJR. Ids em `entregaveis/checkout-bonecos-orixas/wiapy/estado.json`.
- [ ] **Rastreio:**
  - `TROCAR-UTMIFY-ID` (index e promo). O repasse de UTMs já está ligado.
  - `TROCAR-PIXEL-META`. Pela regra da casa, o pixel vai na **Cashflow**, então este fica vazio.
  - ~~`TROCAR-CASHFLOW`~~ FEITO 11/12: script da dupla "Bonecos dos Orixás" (o=97757ce8-...) no `<head>` da index e da promo.
  - `TROCAR-UTMIFY-ID` fica como nos Gibis (só o `utms/latest.js`; a venda vai para a UTMify pela integração da Wiapy).
- [ ] **Imagens do Gerador** (lugares tracejados com etiqueta; o `conferir.cjs` lista):

  | Código | Onde | O que é |
  |---|---|---|
  | ~~`TROCAR-IMG-cena-mae-filho`~~ FEITO 08/12 (img/cenas) | Veja na prática (celular, 9:16) | Mãe negra montando um boneco com o filho na mesa da sala. Pode virar o vídeo `TROCAR-VIDEO-montagem` |
  | ~~`TROCAR-IMG-avatar-mae`~~ FEITO 08/12 (img/cenas) | Pra você que (4:5) | Mãe de axé negra segurando o boneco de Oxum montado |
  | ~~`TROCAR-IMG-cena-contando`~~ FEITO 08/12 (img/cenas) | Benefício "Aprende brincando" (4:3) | Mãe contando a história, filho com o Ogum montado |
  | ~~`TROCAR-IMG-cena-recortando`~~ FEITO 08/12 (img/cenas) | Benefício "Longe da tela" (4:3) | Mãos de criança negra recortando o molde, lápis ao lado |
  | ~~`TROCAR-IMG-cena-estante`~~ FEITO 08/12 (img/cenas) | Benefício "Enfeita o quarto" (4:3) | Bonecos enfileirados na estante do quarto |
  | `img/bonus/bobbie-goods.webp` | Bônus 1 (3:4, mostrado em 4:3 pelo topo) | Capa do Bobbie Goods dos Orixás. O arquivo ainda não existe; o `conferir.cjs` acusa até chegar |
  | `img/bonus/atividades.webp` e `certificado.webp` | Bônus 2 e 3 | Capas novas, sem "Gibis", por cima das atuais |
  | `TROCAR-IMG-depoimentos` | Depoimentos (escondida) | Prints reais de clientes, nada inventado |

  Para trocar, ponha um `<img>` no lugar da `div.ph`, com a mesma proporção.
- [ ] **Depoimentos:** tirar o `hidden` da seção quando houver print real.
- [ ] **og:image** é a foto do boneco de Oxum (`img/bonecos/oxum.webp`). O ideal é um `img/og.jpg` de 1200×630.

## Imagens reais já na pasta
- `img/bonecos/*.webp`: os 12 renders dos bonecos montados (720×960), de `Downloads/PaperCraft Pequenos do Axé/Imagens Bonecos`.
- `img/moldes/*.webp`: as 12 páginas do `Pequenos-do-Axe-Papercraft.pdf` (pdftoppm 150 dpi, 1200 px).
- `img/moldes-pb/*.webp`: prévia P&B por contorno (pdftoppm 220 dpi + `edgedetect`/`negate` no ffmpeg). Só para a página.
