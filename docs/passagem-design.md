# Passagem para a sessão de design — Portfólio v2

> **Documento histórico (30/12/2026).** As decisões em vigor estão no `CLAUDE.md`; onde este texto discordar dele, vale o `CLAUDE.md`.

Escrito em 21/12/2026 pela sessão de gerenciamento. **Atualização do fim do dia 21/12:** a home foi fechada no canvas (paleta "clean, só azul", azul `#036BB3`). A identidade final está no `CLAUDE.md` e no [documento de identidade](https://claude.ai/artifact/J3eJNcW9Pe8jGNtd4QJKB4); onde este arquivo falar em `#3536d9`, rosa, what i bring ou quote, vale o documento. Próximo passo: tokens, template de case e home em 390 px.

 Leia antes de mexer no canvas, no Figma ou no código. As regras gerais (branches, constraints do design system, proibidos, conteúdo, identidade) estão no `CLAUDE.md` e valem aqui.

## O papel desta sessão

Desenhar e construir a home e os cases: canvas, Figma e, depois, o código na branch `v2/home`. O board, os prazos e o status ficam com a sessão de gerenciamento. No fim de cada sessão, escreva a entrada do dia no `DEVLOG.md` (o que mudou, por quê, o que foi descartado, momento-chave, material para o vídeo e o artigo).

## Prazos que importam

| Data | Marco |
| --- | --- |
| Hoje, 21/12 | Fechar a home (meta da Amanda para o dia) |
| Qua 23/12 | Design freeze da home e do template de case |
| Dom 27/12 | Corte dos cases novos |
| Dom 03/01 | Content freeze |
| Qua 06/01 | Go-live da v2 |

Estamos cerca de uma semana atrasados: o marco "home v2 no preview" era 18/12, e nada foi codado ainda (tokens, componentes globais, home).

## Como a Amanda gosta de trabalhar

- **Bloco por bloco.** Uma seção de cada vez, com aprovação antes da próxima.
- **Um quadro de opções por seção alterada**, colocado no canvas junto dos outros ("faça isso para todas que a gente for mexendo").
- **Abra as referências antes de desenhar.** Quando ela manda links ou docs, leia e meça antes de propor. Uma vez desenhei só pela descrição e ela perguntou por que não abri.
- **Mostre a mudança de verdade.** Se ela disser "ficou igual ao anterior", a mudança foi tímida demais.
- **Não use as skills de grill** (grill-me, grilling) com ela: ela pediu para parar.
- Ela edita o canvas à mão e com o Claude da própria página. Sempre releia os arquivos antes de publicar.

## Onde o trabalho está

### Canvas no Claude Design

- Link: https://claude.ai/artifact/VKUJ8aYBtUEGu2bHP2quxn (slug `e5541779-b12a-4d28-ad19-cbb004fd8e43`).
- Quadros em `project/`:
  - `Main` — home desktop 1440, interativa. Importa o nome com `<dc-import name="HeroName" cat-color loop>`.
  - `HeroName` — nome + gato (feito pela Amanda e pelo Claude da página). Cor do gato e loop ajustáveis no Tweaks.
  - `CatFace`, `CatIconDemo` — estudos do gato feitos pela Amanda.
  - `Mobile` — home 390 antiga.
  - `Motion` — storyboard antigo do motion.
  - `HeaderB` — ainda com o seletor de idioma antigo.
  - `Work2`, `Work3` — selected work em 2 e 3 colunas.
  - `BringA`, `BringB` — what i bring em 3 scrolls e junto.
  - `Quote`, `Contact` — seções aprovadas no wireframe.
  - `CaseFestival` — wireframe do case: coluna de texto 600 px (17/28), título 28 px, menu lateral fixo de 220 px com âncoras, tl;dr com 3 números (~40%, 8.1/10, 630k+), visuais de 860 px.
- A Amanda apagou `HeaderA` e `HeaderC`.
- Como publicar: `list_files` → `read_file` de cada arquivo que vai mudar → `publish_files` com `mode: "patch"` e `base_version` atual. Um 409 quer dizer que há edição dela que seria perdida: releia, não force.

### Figma

- Arquivo "Portfólio v2 — wireframes da home", fileKey `3HKKwOdiU2L8i3Rc1BXhrv`.
- Frame **"header opção C" (`15:85`)** é a fonte da verdade do header e do hero: nav `22:93`, linha do nome com o gato `23:86`, switch `22:119`.
- Frame do case Festival `8:78` (artigo `8:119`, aside `8:87`), ocupando o case inteiro.
- Componentes: button/primary `2:3`, button/secondary `2:5`, button/copy email `2:7`, tag `2:12`, nav `2:14`, case card `2:162` (variantes 2 e 3 colunas).
- Armadilhas da API: `resize()` fixa o tamanho, então reponha `layoutSizingVertical = "HUG"` depois; filhos de instância não redimensionam (use variante); `scrollBehavior` não é editável por plugin; para escalar grupos, exporte em SVG e recrie com `createNodeFromSvg`.

### Paper

Arquivo `01M99KETER1NCEF6ZKTH16TSX4`. O limite semanal do MCP estoura com frequência; por isso os wireframes foram para o Figma.

## Decisões fechadas

- Identidade e header: ver a seção "Identidade visual" do `CLAUDE.md`.
- Quote: linhas em volta, P&B, centralizada, menor.
- Contact: botão "copy email" em pílula com ícone; botões e links centralizados; os links abaixo do título, e abaixo da descrição só o CTA.
- Case: tl;dr primeiro, cabeçalho limpo com "last updated", menu lateral de âncoras (que mudam por case), texto + ícone em vez de pílulas, primeira tela sem excesso de visuais, tipografia calma.

## Decisões em aberto (são da Amanda)

1. **Selected work com um case só.** Hoje só o Festival está pronto. Sugestão levada a ela: o Festival em card grande ao lado do card vazio "will your company be my next case?"; 2 colunas quando chegarem os outros. Ainda sem resposta.
2. **What i bring:** 3 scrolls (`BringA`) ou junto (`BringB`). Sugestão: junto. Ainda sem resposta.
3. Quando o gato anima e como fica parado com reduced motion.
4. Cinza `#6b6b6b` nos itens do menu.
5. Festival: ~40% ou 40–50% (está no board como tarefa da Amanda).

## Próximos passos, nesta ordem

1. Levar o header C do Figma para `Main` no canvas: menu com o switch no fim, disponibilidade acima do nome, nome azul com o gato como ponto final, parágrafo novo, sem CTAs. Atualizar `HeaderB` ou marcá-lo como antigo.
2. Resolver com a Amanda as decisões 1 e 2 e aplicar em `Main`.
3. Alta fidelidade da home, seção por seção, com as fontes finais.
4. Depois do freeze: `css/tokens.css`, componentes globais e a home codada em `v2/home`, com PR para `v2`.

## Referências

- Hero: sharpisingh.com (nome como título).
- Switch: https://www.cosmos.so/e/1096759144 (é de modo claro e escuro; aqui virou en/pt).
- Case: abstract.systems/stack, sharpisingh (wikipedia e qmentis), richarddu (inpress), bhavyamittal (sleep-onset), karthikdesigns (open-your-eyes), matsiutsia (payout-automation).
- Pasta local da Amanda: `Desktop/coisinhas do claudio/Processo de trabalho - portfolio/` (auditoria, baseline, diário, arquivo da v1, posicionamento).
