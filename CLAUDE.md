# Portfólio Amanda Caldas — instruções para o Claude

Portfólio de Amanda Caldas, Senior Content Designer. A v2 está no ambiente de teste desde 30/12/2026 e entra em amandacaldas-p.com.br (GitHub Pages, branch `main`) com o merge do PR de go-live, aberto em **01/01/2027**. O plano original era 06/01; a Amanda antecipou, e o que falta entra em versões seguintes.

**Este arquivo é a fonte da verdade.** A hierarquia é esta:

1. **Este arquivo**, para regras e decisões.
2. **O código**, para os valores exatos: `css/tokens.css` e `design-system.html`.
3. **O [design system no Claude Design](https://claude.ai/artifact/LwmEVdD1KtfpRkNNgEdDvA)**, de onde os tokens saíram. Uma mudança de valor entra nos dois no mesmo dia.

Se outro documento discordar (passagem de design, especificação, documento de identidade, canvas), vale esta ordem. Quem mudar uma decisão atualiza este arquivo no mesmo PR.

- Plano e tarefas: [Plano de lançamento — Portfólio v2](https://claude.ai/artifact/TWHuMQJYQusjJkXNJ4arCe)
- Diário de bordo: `DEVLOG.md`
- Design: [canvas no Claude Design](https://claude.ai/artifact/VKUJ8aYBtUEGu2bHP2quxn), página "Alta fidelidade"
- Styleguide em código: `design-system.html` (fora do índice de busca)
- Histórico, que não é mais referência: `docs/passagem-design.md`, `docs/spec-home-v2.md`, o [documento de identidade](https://claude.ai/artifact/J3eJNcW9Pe8jGNtd4QJKB4) e o arquivo do Figma

## Três sessões, três papéis

- **Gerenciamento:** board, prazos, status, `DEVLOG.md`. Não mexe no canvas, no Figma nem no código do site.
- **Design:** canvas e Figma.
- **Código:** o site, a partir do canvas e deste arquivo. Começa sempre numa conversa nova, para gastar menos tokens.
- Toda sessão escreve a entrada do dia no `DEVLOG.md` antes de encerrar.

## Branches e ambientes

- **Nunca faça push para `main`.** A `main` é o site no ar, que a Amanda usa em candidaturas. Ela só recebe mudanças por PR aprovado pela Amanda, depois de conferidas na `v2`.
- Todo trabalho da v2 sai de `v2` em branches curtas `v2-<bloco>` e volta por PR para `v2`. O nome leva hífen porque o GitHub não aceita `v2/<bloco>` enquanto existir a branch `v2`.
- Exceção única: o analytics da v1 entra na `main` por PR próprio, revisado pela Amanda.
- **Ambiente de teste:** Worker `portfolio-v2` no Cloudflare, production branch `v2`, em `portfolio-v2.amandacaldas-p.workers.dev`, protegido por Cloudflare Access. Cada branch `v2-<bloco>` ganha um preview próprio. A configuração está em `wrangler.jsonc`; o que não vai para o site está em `.assetsignore`. No domínio oficial, quem faz esse papel é o `_config.yml`: um documento de trabalho novo entra nos dois.

## Stack e estrutura

- HTML, CSS e JavaScript estáticos, sem framework e sem etapa de build. Scripts em módulos (`js/`), folhas em `css/` (`tokens`, `base`, `components`, `home`, `illustrations`, `case`, `case-figures`, `404`, `styleguide`).
- Fontes servidas pelo próprio site, em woff2 (`assets/fonts/`). Imagens em AVIF, com JPG de reserva (`assets/img/`).
- Público: recrutadores e gerentes de design de agências que contratam na LATAM para empresas dos EUA (fintech e software). Cerca de 30% do tráfego vem do celular.

### Endereços

| Endereço | O que é hoje |
| --- | --- |
| `/` | Home em inglês |
| `/case-1/`, `/case-2/`, `/case-3/` | Os três cases, em inglês: Content Ops, Content Discovery e Festival. Os nomes são genéricos de propósito: o conteúdo pode mudar sem mudar o endereço. A ordem segue os cards da home |
| `/pt/` | Página "em breve" em português. É um teste curto: os cliques no switch (`lang_pt_click`) e as visitas a `/pt/` dizem se vale localizar o site |
| `404.html` | Página de "não encontrado", com o gato assustado. O Cloudflare a serve por `not_found_handling` no `wrangler.jsonc`; o GitHub Pages, por estar na raiz |
| `/About.html`, `/Case-Content-Ops.html`, `/Case-Chatbot-Discovery.html`, `/Case-Event-Ecosystem.html` | Endereços da v1. Só redirecionam para a página nova; não apagar, porque há links antigos por aí |
| `/my-shelf/` | Reservado; o link já está no menu, com `hidden` |

- **Idiomas:** inglês na raiz e português em `/pt/`, com os mesmos caminhos quando existir (`/pt/case-1/`). Cada idioma é uma página própria, com `lang` próprio. O switch é um link para a página equivalente no outro idioma, não um botão.
- **Menu:** só aparecem links que levam a uma página que existe. Hoje: work · about · resume (o PDF no Google Drive). "my shelf" está no código com `hidden`; para ligar, basta tirar o atributo.

### Umami

- O mesmo site do Umami recebe as duas versões, separadas por tag:
  - a v1 tem `data-tag="v1"` desde 30/12, às 10h09;
  - a v2 tem `data-tag="v2"`;
  - as visitas sem tag são da v1, de antes dessa data.
- `data-domains="amandacaldas-p.com.br"`: o ambiente de teste não conta visitas.
- Eventos: `case_card_click` (com `case`), `copy_email_click`, `resume_click` (com `location`), `linkedin_click`, `lang_pt_click`.

## Constraints do design system

1. Nenhuma cor, espaço, raio, sombra, duração ou breakpoint fora de `css/tokens.css`. Componentes usam tokens semânticos (`--color-action`), não primitivos. As cores `--art-*` só existem dentro das ilustrações dos cards.
2. Contraste mínimo WCAG 2.2 AA: 4.5:1 para texto, 3:1 para texto grande e UI.
3. Foco sempre visível, com um único estilo de `:focus-visible` (anel de 3 px, afastado 4 px).
4. Quando o português entrar, toda página EN ganha um par em `/pt/`; `title`, `aria-label` e `alt` também são traduzidos.
5. Motion de interface anima só `transform` e `opacity` e fica abaixo de 500 ms. As exceções de ilustração estão nos tokens e em `design-system.html` e ficam como estão (decisão de 30/12): o gato do hero, as fotos do about, o gato e o letreiro do mobile, as ilustrações dos cards, que também animam cor e `clip-path`, e o susto do gato da 404 (760 ms, 01/01). Tudo para com `prefers-reduced-motion`.
6. **Sem botão de pausa nos movimentos contínuos** (decisão da Amanda, 30/12). O letreiro para no hover; no celular, só o card do centro da tela anima a ilustração; quem pede menos movimento no sistema não vê nenhuma animação.
7. Toda imagem tem `width`/`height`, `loading="lazy"` (exceto acima da dobra) e `srcset`. Meta de peso: nenhuma página acima de 1 MB. AVIF sempre com largura e altura pares: com altura ímpar, o conversor do macOS gera arquivos que o Chrome não desenha.
8. Site estático: o conteúdo é legível sem JavaScript, e o estado final das animações (o gato dormindo, o nome azul) está no HTML.
9. Links dentro de texto corrido são sublinhados.
10. Um `h1` por página, dentro de `<main>`, sem saltos na hierarquia de títulos.
11. Alvos de toque com no mínimo 24 × 24 px (44 px no mobile).
12. Breakpoints: só 480 / 768 / 1024 px. O CSS é escrito do mobile para o desktop.
13. Lighthouse em 100 nas quatro categorias, no mobile e no desktop (marca de 30/12). Um PR que baixe a nota explica por quê.

### Componente pronto

Usa só tokens; tem os estados default, hover, `focus-visible`, active e disabled (quando houver); funciona de 320 a 1440 px; passa nas regras de acessibilidade; tem os limites de conteúdo documentados e um exemplo em `design-system.html`.

## Identidade visual

Os valores exatos estão em `css/tokens.css`.

- **Cor:**
  - ink `#111111`;
  - paper `#ffffff`;
  - muted `#666666`, no texto secundário e nos itens inativos;
  - azul `#036BB3`, no nome, no botão principal (com texto branco) e no ponto da linha de localização;
  - cinza claro `#E6E6E6`, nas janelas dos cards, só decorativo;
  - ink a 20%, na borda dos cards.
- **Fontes:** Bowlby One SC só no nome (400). Familjen Grotesk no menu, nos títulos (600) e nos botões (500). Archivo no texto (400). Inter só no miolo das páginas de case (400 a 700).
- **Escala, do mobile para o desktop (a partir de 768 px):**

| Elemento | Mobile | Desktop |
| --- | --- | --- |
| Nome | até 60 px | até 112 px |
| Títulos de seção | 32/40 | 48/56 |
| "senior content designer" | 18/24 | 32/40 |
| Texto do hero e disponibilidade | 17/26 | 24/40 e 24/32 |
| Botão | 48 px de altura | 64 × 252 px |

- **Sombras:** só nas fotos do about e nos cards (`--shadow-photo`, `--shadow-card`).
- **Gatos:**
  - **Desktop:** o gato do hero corre, pousa no nome e dorme ao fim dele como ponto final, e as letras passam de ink para azul. Toca uma vez, quando a página abre.
  - **Mobile:** o gato do hero não corre. Ele dorme depois de "senior content designer", respira e às vezes abre um olho; um toque nele também abre o olho.
  - **Footer:** um gato espia por baixo.
- **Switch en/pt:** trilho em ink, com a bolinha branca e o idioma dentro (80 × 44 px no desktop, 60 × 32 px no mobile). Leva a `/pt/`.

## Home

1. **Header.** "amanda caldas" à esquerda (só no desktop), o menu e o switch. No mobile, os links e o switch dividem uma linha, sem menu ☰.
2. **Hero, centralizado.**
   - A localização, com um ponto azul parado: "Remote • Based in Brazil" e a bandeira do Brasil (decisão da Amanda, 30/12). A disponibilidade fica só no footer.
   - O nome (`h1`), com o gato.
   - "senior content designer".
   - Uma frase: "A systems thinker drawn to design operations, building content that scales for people and AI."
   - Sem CTA e sem foto.
3. **Letreiro:** "Part of an iF Design Award winning team · Founding content designer twice". Corre em loop no mobile e fica parado a partir de 768 px.
4. **Selected work.** Três cards estáticos, cada um com uma ilustração animada em HTML e CSS, um título e uma frase com o resultado. Os cards levam a `/case-1/` (content ops, Caju), `/case-2/` (chatbot, Caju) e `/case-3/` (Festival de Curitiba).
5. **About.**
   - Quatro parágrafos e a lista de experiência.
   - Fotos: cinco no desktop; no mobile, três em leque.
6. **Footer.**
   - "let's work together", a disponibilidade e "Based in Brazil (remote) • overlapping US hours".
   - O botão "copy email" e os links linkedin, resume e substack.
   - "built with Claude Code" e "back to top".

## Páginas de case

- **Estrutura:** título, resumo e ficha (role, client, timeline, team); depois tl;dr com três números e as seções. No fim, o link para o próximo case: Festival → Content Ops → Content Discovery → Festival.
- **Desktop (a partir de 1024 px):** menu lateral fixo, que marca a seção atual. Texto em Inter 20/34, coluna de 680 px, figuras de 884 px.
- **Mobile:** sem menu de seções (o canvas de 01/01 desligou a barra presa no topo); só o link "all work". Texto em Inter 18/30. As figuras mantêm margem e cantos arredondados, e as tabelas viram blocos.
- **Figuras:** estáticas, em painel cinza; o "after" do Festival é preto. Os números sobre a figura remetem à lista logo abaixo. Telas em português remontadas em inglês levam a nota na legenda.

## Proibido (sinais de IA genérica e de template)

- Uma palavra do título trocando de fonte ou de cor de destaque.
- Eyebrow de caixa alta espaçada (com ou sem traço) acima do título.
- Numeração decorativa "01 / 02" sem função.
- Borda colorida em um lado só de um card.
- Ponto pulsante antes de um rótulo. O ponto azul do hero é parado.
- Emoji no papel de ícone. A bandeira do Brasil no hero é um SVG, porque o Windows não desenha emojis de bandeira.
- Bebas Neue ou Instrument Serif.
- Paleta bege e laranja.
- Frases-fórmula ("3 insights, 3 solutions") e métricas sem porquê.

## Conteúdo

- **Voz:** nome, títulos, menu, botões e rótulos em minúsculas. Corpo de texto com maiúsculas normais e nomes próprios intactos. A única caixa alta é a do letreiro.
- **Hero:** o nome é o título (referência sharpisingh.com), e a frase logo abaixo carrega o posicionamento, sem precisar de rolagem. O trabalho aparece na primeira rolagem.
- **Posicionamento:** a frase do hero precisa ser entendida em 5 segundos. Nunca usar a estrutura "transformo A em B". "Untangle" fica como metáfora do método (find the knot · pull one thread · weave it in). Detalhes na aba Posicionamento do plano.
- **Cases:** os três estão escritos e em alta fidelidade no canvas: Festival (26/12), Content Ops (28/12) e Content Discovery (29/12). Estão em código desde 01/01/2027. O texto sai do canvas; quem mudar um lado muda o outro.
- **Visuais:** uma ideia por visual. Números fora do texto corrido. Sem prints de workshop.
- **Números confirmados:**
  - Festival: ~40% menos chamados ligados a compra (não ~50%).
  - Méliuz: Founding Content Designer.
  - Hurb: 31% de receita na Black Friday de 2022, contra uma meta de 22%.
  - Caju: revisão de conteúdo de 5 para 2 dias (cerca de 60%), com templates padronizados (não o Borô); 40 product designers treinados.
  - Chatbot: 2.943 entradas analisadas.

## Rotina de cada sessão

- No fim da sessão, acrescente uma entrada em `DEVLOG.md`: o que mudou, por quê, alternativas descartadas, momento-chave e material para o vídeo e o artigo.
- Descreva bem os PRs: cada PR é um parágrafo do artigo de lançamento.
- Se uma decisão mudar, atualize este arquivo no mesmo PR.
