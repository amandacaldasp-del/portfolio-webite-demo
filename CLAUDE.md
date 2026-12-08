# Portfólio Amanda Caldas — instruções para o Claude

Portfólio de Amanda Caldas, Senior Content Designer. A v1 está no ar em amandacaldas-p.com.br (GitHub Pages, branch `main`). A v2 está em construção na branch `v2` e vai ao ar em **06/01/2027**.

- Plano e tarefas: [Plano de lançamento — Portfólio v2](https://claude.ai/artifact/TWHuMQJYQusjJkXNJ4arCe)
- Diário de bordo: `DEVLOG.md` e `docs/`

## Regras de branch (não negociáveis)

- **Nunca faça push para `main`.** A `main` serve a v1, que a Amanda usa em candidaturas. Ela só recebe a v2 no go-live, por PR aprovado pela Amanda.
- Todo trabalho da v2 sai de `v2` em branches curtas `v2/<bloco>` e volta por PR para `v2`.
- Exceção única: o script de analytics da v1 entra na `main` por PR próprio, revisado pela Amanda.
- Preview: Cloudflare (projeto `portfolio-v2`), protegido por Cloudflare Access. Cada push numa branch fora da `main` gera um preview.

## Stack

- HTML + CSS estático, sem framework e sem etapa de build. `lang.js` troca o idioma.
- EN é o idioma principal; PT é opção. Os dois ficam no HTML com as classes `.en` e `.pt`.
- Público: recrutadores e gerentes de design de agências que contratam na LATAM para empresas dos EUA (fintech e software).

## Constraints do design system

1. Nenhuma cor, espaço, duração ou breakpoint fora de `css/tokens.css`. Componentes usam tokens semânticos (`--color-action`), não primitivos.
2. Contraste mínimo WCAG 2.2 AA: 4.5:1 para texto, 3:1 para texto grande e UI.
3. Foco sempre visível, com um único estilo de `:focus-visible`.
4. Toda string `.en` tem par `.pt`; `title`, `aria-label` e `alt` também mudam com o idioma.
5. Motion anima só `transform` e `opacity`, fica abaixo de 500 ms em UI e respeita `prefers-reduced-motion`.
6. Toda imagem tem `width`/`height`, `loading="lazy"` (exceto acima da dobra) e `srcset`. Meta de peso: nenhum case acima de 1 MB.
7. Site estático: o conteúdo é legível sem JavaScript.
8. Links dentro de texto corrido são sublinhados.
9. Um `h1` por página, dentro de `<main>`, sem saltos na hierarquia de títulos.
10. Alvos de toque com no mínimo 24 × 24 px (44 px no mobile).
11. Breakpoints: só 480 / 768 / 1024.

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

- **Hero:** o nome é o título (decidido em 08/12, referência sharpisingh.com) e a primeira frase logo abaixo carrega o posicionamento, sem precisar de rolagem; nada de foto antes disso. Trabalho visível na primeira rolagem. Sem localização no hero. O CTA principal leva aos cases.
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
- **Números confirmados:** tickets do Festival ~40% (não ~50%); Méliuz = Founding Content Designer; Black Friday Hurb 2022 = 31% de receita contra meta de 22%; revisão de conteúdo na Caju de 5 para 2 dias = templates padronizados (não o Borô).
- **Posicionamento:** "Senior Content Designer. I'm the person fintech and software teams call when their content needs a system…" (frase logo abaixo do nome; precisa ser entendida em 5 segundos). Nunca usar a estrutura "transformo A em B". "Untangle" fica como metáfora do método e do visual Método: Find the knot · Pull one thread · Weave it in. Detalhes na aba Posicionamento do plano.

## Rotina de cada sessão

- No fim da sessão, acrescente uma entrada em `DEVLOG.md`: o que mudou, por quê, alternativas descartadas, momento-chave e material para o vídeo e o artigo.
- Descreva bem os PRs: cada PR é um parágrafo do artigo de lançamento.
