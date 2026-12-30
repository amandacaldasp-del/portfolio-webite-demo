# Portfólio Amanda Caldas — instruções para o Claude

Portfólio de Amanda Caldas, Senior Content Designer. A v1 está no ar em amandacaldas-p.com.br (GitHub Pages, branch `main`). A v2 está em construção na branch `v2` e vai ao ar em **06/01/2027**.

- Plano e tarefas: [Plano de lançamento — Portfólio v2](https://claude.ai/artifact/TWHuMQJYQusjJkXNJ4arCe)
- Diário de bordo: `DEVLOG.md` e `docs/`
- Wireframes: [canvas no Claude Design](https://claude.ai/artifact/VKUJ8aYBtUEGu2bHP2quxn) e o arquivo do Figma "Portfólio v2 — wireframes da home" (fileKey `3HKKwOdiU2L8i3Rc1BXhrv`)
- Passagem para a sessão de design: `docs/passagem-design.md`
- Especificação do código da home: `docs/spec-home-v2.md`

## Duas sessões, dois papéis (desde 21/12)

- **Sessão de gerenciamento:** board, prazos, status, `DEVLOG.md`. Não mexe no canvas nem no Figma.
- **Sessão de design:** canvas, Figma e, depois, o código da home e dos cases. Começa lendo `docs/passagem-design.md`. No fim de cada sessão, escreve a entrada do dia no `DEVLOG.md`; a sessão de gerenciamento lê o DEVLOG e atualiza o board.

## Regras de branch (não negociáveis)

- **Nunca faça push para `main`.** A `main` serve a v1, que a Amanda usa em candidaturas. Ela só recebe a v2 no go-live, por PR aprovado pela Amanda.
- Todo trabalho da v2 sai de `v2` em branches curtas `v2/<bloco>` e volta por PR para `v2`.
- Exceção única: o script de analytics da v1 entra na `main` por PR próprio, revisado pela Amanda.
- Preview: Cloudflare (projeto `portfolio-v2`), protegido por Cloudflare Access. Cada push numa branch fora da `main` gera um preview.

## Stack

- HTML + CSS estático, sem framework e sem etapa de build. Servido pelo Cloudflare (Worker `portfolio-v2`, production branch `v2`) até o go-live.
- EN é o idioma principal, na raiz (`/`). PT vem depois, em `/pt/`, com os mesmos caminhos. Cada idioma é uma página própria; o switch é um link entre as duas.
- Cases em endereços genéricos: `/case-1/`, `/case-2/`, `/case-3/`.
- Umami com `data-tag="v2"` na v2.
- Público: recrutadores e gerentes de design de agências que contratam na LATAM para empresas dos EUA (fintech e software).

## Constraints do design system

1. Nenhuma cor, espaço, duração ou breakpoint fora de `css/tokens.css`. Componentes usam tokens semânticos (`--color-action`), não primitivos.
2. Contraste mínimo WCAG 2.2 AA: 4.5:1 para texto, 3:1 para texto grande e UI.
3. Foco sempre visível, com um único estilo de `:focus-visible`.
4. Toda página EN terá um par em `/pt/` quando o português entrar; `title`, `aria-label` e `alt` também são traduzidos.
5. Motion anima só `transform` e `opacity`, fica abaixo de 500 ms em UI e respeita `prefers-reduced-motion`.
6. Toda imagem tem `width`/`height`, `loading="lazy"` (exceto acima da dobra) e `srcset`. Meta de peso: nenhum case acima de 1 MB.
7. Site estático: o conteúdo é legível sem JavaScript.
8. Links dentro de texto corrido são sublinhados.
9. Um `h1` por página, dentro de `<main>`, sem saltos na hierarquia de títulos.
10. Alvos de toque com no mínimo 24 × 24 px (44 px no mobile).
11. Breakpoints: só 480 / 768 / 1024.

## Identidade visual (home fechada em 21/12)

Referência completa (tabelas de cor, tipo, layout e motion): [documento de identidade](https://claude.ai/artifact/J3eJNcW9Pe8jGNtd4QJKB4). Home de referência: quadro "home · desktop 1440" no canvas.

- **Cor (paleta "clean, só azul"):** ink `#111111` · paper `#ffffff` · muted `#666666` (itens inativos do menu) · azul `#036BB3` (nome, botão principal com texto branco, moldura da foto, ilustrações dos cards) · cinza claro `#E6E6E6` (só decorativo, janela dos cards). O azul `#3536d9` e o rosa `#f7a8cf` saíram da home.
- **Fontes:** Bowlby One SC só no nome · Familjen Grotesk no menu, nos títulos e nos botões · Archivo no corpo. Hanken Grotesk e Inter não entram no código.
- **Nome:** "amanda caldas" em Bowlby One SC 112 px, azul. No HTML o texto fica em minúsculas; a fonte desenha em caixa alta.
- **Gatos:** no hero, o gato corre, pousa no nome e dorme ao fim dele como ponto final (toca uma vez, cerca de 10 s; com reduced motion, último quadro direto). Também há um gato ao lado de "selected work" e um no footer.
- **Header:** "amanda caldas" em texto à esquerda; menu com o item atual em ink e os outros em muted; switch en/pt no fim, depois de "resume".
- **Switch en/pt:** trilho em ink 80 × 44 px, bolinha branca de 36 px com o idioma dentro. Desliza com `transform` em 280 ms, com leve quique (`cubic-bezier(0.34, 1.3, 0.64, 1)`); com reduced motion, troca sem animar. `role="switch"` com rótulo "português".
- **Home:** header e hero → selected work (carrossel de 3 cards) → sobre mim (foto com moldura de rabisco azul) → footer branco com "hire me for a project" e o botão "copy email". What i bring e a quote ficaram fora.
- **Em aberto:** as animações acima de 500 ms (gato do hero, deslize do carrossel de 1,4 s, ilustrações de 1 s) viram exceção documentada ou são encurtadas; versão 390 px.

### Componente pronto

Usa só tokens; tem os estados default, hover, `focus-visible`, active e disabled (quando houver); funciona de 320 a 1440 px; passa nas regras de acessibilidade; foi testado com a string mais longa entre EN e PT; tem os limites de conteúdo documentados e um exemplo no styleguide (`design-system.html`).

## Proibido (sinais de IA genérica e de template)

- Uma palavra do título trocando de fonte ou de cor de destaque.
- Eyebrow de caixa alta espaçada (com ou sem traço) acima do título.
- Numeração decorativa "01 / 02" sem função.
- Borda colorida em um lado só de um card.
- Ponto pulsante antes de um rótulo.
- Emoji no papel de ícone.
- Bebas Neue ou Instrument Serif.
- Paleta bege e laranja.
- Frases-fórmula ("3 insights, 3 solutions") e métricas sem porquê.

## Conteúdo

- **Hero:** o nome é o título (decidido em 08/12, referência sharpisingh.com) e a primeira frase logo abaixo carrega o posicionamento, sem precisar de rolagem; nada de foto antes disso. Trabalho visível na primeira rolagem. Sem localização no hero. Desde 14/12 o hero não tem CTAs; a ordem é: "Open to full-time roles and freelance projects" → nome → "senior content designer" → parágrafo de posicionamento.
- **Template único de case:**
  1. Resumo de 90 s (resultado, papel, prazo, status, 3 números, teaser visual).
  2. Contexto e problema.
  3. Impacto de negócio.
  4. Hipóteses e restrições.
  5. 2–3 insights.
  6. Abordagem e trade-offs.
  7. Solução final.
  8. Aprendizados.
  9. Próximos passos.
- **Minúsculas:** nome, títulos, menu, botões e rótulos em minúsculas (voz da marca). Corpo de texto com maiúsculas normais e nomes próprios intactos. Menu: work · my shelf · writing · resume.
- **Visuais:** uma ideia por visual. Números fora do texto corrido. Sem prints de workshop.
- **Cases:** em 21/12 só o Festival está pronto; a Amanda vai reescrever os outros.
- **Números confirmados:** tickets do Festival ~40% (não ~50%); Méliuz = Founding Content Designer; Black Friday Hurb 2022 = 31% de receita contra meta de 22%; revisão de conteúdo na Caju de 5 para 2 dias = templates padronizados (não o Borô).
- **Posicionamento:** o parágrafo do hero em uso desde 14/12 é "A systems thinker drawn to design operations, building content that scales for people and AI. I've built the content design practice from scratch twice, and 7 years in Brazilian fintech made me fluent in finance." Ele precisa ser entendido em 5 segundos. A versão anterior ("I'm the person fintech and software teams call when their content needs a system…") fica como referência na aba Posicionamento. Nunca usar a estrutura "transformo A em B". "Untangle" fica como metáfora do método e do visual Método: Find the knot · Pull one thread · Weave it in. Detalhes na aba Posicionamento do plano.

## Rotina de cada sessão

- No fim da sessão, acrescente uma entrada em `DEVLOG.md`: o que mudou, por quê, alternativas descartadas, momento-chave e material para o vídeo e o artigo.
- Descreva bem os PRs: cada PR é um parágrafo do artigo de lançamento.
