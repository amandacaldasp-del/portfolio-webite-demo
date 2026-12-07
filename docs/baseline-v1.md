# Baseline da v1 — o "antes"

**Data:** 07/12/2026 · **Fonte:** código do repositório (`main`), servido localmente · **Ferramenta:** Lighthouse 13.7 (linha de comando), Chrome headless

## Notas do Lighthouse

| Página | Mobile: desempenho | Desktop: desempenho | Acessibilidade | Boas práticas | SEO | LCP mobile | Peso total |
|---|---|---|---|---|---|---|---|
| Home | 90 | 100 | 94 | 100 | 100 | 3,5 s | 634 KiB |
| About | 98 | 100 | 98 | 100 | 100 | 2,2 s | 211 KiB |
| Case 01 · Content Ops | 100 | 100 | 93 | 100 | 100 | 1,5 s | **3.037 KiB** |
| Case 02 · Festival | 100 | 100 | 94 | 100 | 100 | 1,5 s | **2.180 KiB** |
| Case 03 · Chatbot | 99 | 100 | 94 | 100 | 100 | 1,6 s | 777 KiB |

CLS (deslocamento de layout) foi 0 em todas as páginas.

**Leia com cuidado:** o ambiente daqui bloqueia o Google Fonts, então as fontes não foram baixadas durante a medição, e o servidor local não tem a latência do GitHub Pages. **As notas de desempenho estão otimistas.** Para desempenho, a referência é o PageSpeed Insights no site no ar. Acessibilidade, boas práticas e SEO não dependem disso.

## O que pesa

- **Imagens:** os cases 01 e 02 passam de 2 MB. O Lighthouse estima até 2,9 MB de economia no Case 01 com formato moderno (WebP/AVIF) e tamanhos responsivos. Nenhuma imagem tem `width`/`height`.
- **Bloqueio de renderização:** cerca de 0,6–0,8 s por página, vindo das fontes e do CSS.
- **Acessibilidade:** dois problemas em todas as páginas:
  - Falta o landmark `<main>`.
  - Contraste insuficiente: `.meta-label` e `.mapping .from` nos cases (3,44:1), figcaptions (4,28:1), número dos cards na home (3,95:1) e "Previous" desabilitado (1,64:1, este isento por ser inativo).
- O Lighthouse não pega o que a spec já apontou: âncoras Work e Contact quebradas, nenhum estilo de foco e 404 padrão do GitHub.

## Primeira impressão (medida nos prints)

| Largura | Onde aparece o primeiro case | Leitura |
|---|---|---|
| 1440 px | A 678 px do topo, cortado na dobra | O trabalho aparece pela metade na primeira tela |
| 390 px | Depois de cerca de 1,1 tela | **Nenhum trabalho na primeira tela do celular**, só título, CTA e fotos |

## Arquivos

- `baseline-v1-prints.zip`: 20 prints (5 páginas × 390 e 1440 px × dobra e página inteira), com as fontes reais.
- `baseline-v1-lighthouse.zip`: os 10 relatórios do Lighthouse em HTML, para abrir no navegador.

## Metas para a v2

| Métrica | v1 | Meta v2 |
|---|---|---|
| Acessibilidade (Lighthouse) | 93–98 | 100 em todas as páginas |
| Peso máximo de um case | 3.037 KiB | < 1.000 KiB |
| LCP mobile da home | 3,5 s (otimista) | < 2,5 s no PageSpeed Insights |
| Trabalho na primeira tela do celular | Não | Sim |
| Contrastes reprovados | 4 combinações | 0 |
