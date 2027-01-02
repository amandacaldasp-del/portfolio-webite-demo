# Diário de bordo — Portfólio v2

Uma entrada por dia de trabalho, da mais recente para a mais antiga. Prints e relatórios completos ficam na pasta local do projeto (Portfolio-V2).

---

## Diário de bordo — 01/01/2027 (sexta) · Go-live antecipado e cards no Safari

- **O que mudou:** a v2 ficou pronta para o domínio oficial cinco dias antes do plano, num PR para a `main`. A Amanda decidiu lançar com o essencial; my shelf e português entram depois.
- **Cards vazios no Safari:** as ilustrações do selected work sumiam no Safari do computador. A conta que ajusta o desenho à largura do card dava um resultado errado nele, e o desenho ficava com 4 px. A conta foi corrigida sem mudar nada no Chrome.
- **Quem achou:** a Amanda, abrindo o ambiente de teste no Safari.
- **Endereços antigos:** as quatro páginas internas da v1 agora levam às páginas novas. O link da home não muda.
- **Documentos internos:** o `_config.yml` impede que o GitHub Pages publique `CLAUDE.md`, `DEVLOG.md` e `docs/` no domínio.
- **Favicon com nome novo:** quem já visitou a v1 veria o ícone antigo guardado no navegador.
- **Conferido:** todas as páginas no motor do Safari (WebKit do macOS) e no Chrome, em 390 e 1440 px. Falta leitor de tela.
- **Alternativa descartada:** fazer o merge direto da `v2` na `main`. Os links antigos dariam 404, e os documentos internos iriam para o domínio.

---

## Diário de bordo — 01/01/2027 (sexta) · Imagens do Festival que não apareciam

- **O que mudou:** três imagens do case do Festival (programação completa, painel de filtros novo e filtro antigo de gênero) não apareciam em tela retina. Os arquivos AVIF foram regravados.
- **Por quê:** o conversor do macOS grava imagens altas em blocos. Com altura ímpar, o Chrome baixa o arquivo, mas não consegue desenhá-lo, e como não há erro, o JPG de reserva não entra.
- **Como passou:** o teste anterior só confirmava que o arquivo tinha carregado. Agora ele também confere se a imagem é desenhada, nas quatro páginas, com densidade de tela 1, 2 e 3.
- **Quem achou:** a Amanda, conferindo o case no ambiente de teste.

---

## Diário de bordo — 01/01/2027 (sexta) · Gerenciamento: página de erro própria

Entrada da sessão de gerenciamento, para o histórico de decisões.

### Decisões

| Tema | Decisão |
| --- | --- |
| Página de erro | A v2 tem uma página 404 própria, com o gato assustado (`404.html`). O Cloudflare a serve para qualquer endereço que não existe, e o GitHub Pages faz o mesmo com `404.html` depois do go-live |

### Por quê

A v1 não tinha página de erro própria. Um link quebrado ou digitado errado caía no 404 padrão do GitHub, sem nome, sem identidade e sem caminho de volta; a auditoria de 07/12 já tinha apontado isso. Na v2, quem erra o endereço continua dentro do portfólio e tem por onde seguir. A lição para o artigo: a página de erro é a primeira impressão de quem chega por um link velho.

---

## Diário de bordo — 01/01/2027 (sexta) · Os três cases e a página 404 em código

- **O que mudou:** as páginas "coming soon" deram lugar aos cases completos de Content Ops, Content Discovery e Festival, em desktop e mobile. O site ganhou uma página 404, com um gato que se assusta quando a página abre.
- **Por quê:** o handoff de 01/01 fechou o mobile dos cases e o desenho da 404. O content freeze é em 03/01 e o go-live, em 06/01.
- **Canvas acima do handoff:** o handoff descreve uma barra de seções presa no topo do celular e figuras de ponta a ponta. O canvas, editado depois, desligou a barra e manteve as margens. O código segue o canvas.
- **Diferenças em relação ao canvas:** os cards do guia de conteúdo perderam a borda azul no topo, e os rótulos do estudo de naming perderam a caixa alta espaçada, porque as duas coisas estão na lista do que é proibido. Os cinzas claros viraram `#666666`, por contraste. Os breakpoints 700 e 900 viraram 768 e 1024.
- **Alternativa descartada:** usar prints das telas da Caju. As figuras são HTML e CSS, então o texto fica nítido, é lido por leitor de tela e se reorganiza no celular. Só as telas do Festival são imagens.
- **Conferido no Chrome:** sete larguras, de 320 a 1440 px, sem rolagem lateral; contraste AA no texto em HTML; teclado no desktop; movimento reduzido na 404; no máximo 272 KB por página. Falta Lighthouse, Safari e leitor de tela.
- **Textos aprovados pela Amanda:** no Festival, só "~40%" (a tabela e o texto diziam "40–50%"); em Content Discovery, "lost or stolen" no lugar de "theft or loss"; em Content Ops, a legenda do Borô sem "Left / Right", que não fazia sentido com as imagens empilhadas no celular. O canvas ainda tem os textos antigos.
- **Para o vídeo e o artigo:** o susto do gato na 404 e a mesma figura no desktop e no celular.

---

## Diário de bordo — 30/12/2026 (quarta) · Espaços do mobile e texto do footer

- **Linha do topo do hero:** "Open to full-time roles and freelance projects" virou "Remote • Based in Brazil", com a bandeira do Brasil, no desktop e no mobile. A bandeira é um SVG: o emoji foi descartado porque o Windows mostra as letras "BR" no lugar. A disponibilidade continua no footer.
- **Texto do footer:** "remote" virou "Based in Brazil (remote)", em todas as páginas com footer. O "overlapping US hours" continua depois do ponto.
- **O que mudou:** no mobile, o espaço entre o letreiro e "selected work" foi de 128 para 64 px, e o espaço entre os links do footer e "built with Claude Code" foi de 128 para 48 px. Os espaços antes de "about" e de "let's work together" também foram para 64 px. A partir de 768 px, nada muda.
- **Por quê:** a Amanda achou esses vazios grandes demais no celular. Eles usavam a mesma medida do desktop.
- **Alternativa descartada:** mexer só em "selected work" e no fim do footer, como na primeira versão. As outras seções ficariam com o dobro do espaço.

---

## Diário de bordo — 30/12/2026 (quarta) · Primeiro lançamento no ambiente de teste

**Fase:** semana 4. A home v2 está no ar no ambiente de teste (`portfolio-v2.amandacaldas-p.workers.dev`, protegido por Access). O site atual segue intacto em `amandacaldas-p.com.br`.

Entrada da sessão de gerenciamento. O código do dia está nas duas entradas abaixo, escritas pela sessão de código.

### O que fizemos

- **Escopo da primeira subida:** só a home, em desktop e mobile. My shelf, os três cases e o português ficam para as próximas versões, já com endereço reservado.
- **Estrutura de endereços:** inglês na raiz e português em `/pt/`, com os mesmos caminhos, para o Umami separar os acessos por idioma. Os cases ganharam nomes genéricos (`/case-1/`, `/case-2/`, `/case-3/`), para o conteúdo poder mudar sem mudar o endereço. Por enquanto, os três levam a páginas "em breve".
- **Menu:** só aparecem links que levam a uma página que existe. Os outros ficam no código, escondidos, prontos para ligar.
- **Cloudflare conferido:** o Worker `portfolio-v2` publica a branch `v2` no endereço de teste, gera previews para as outras branches e não usa o domínio oficial.
- **Umami:** o site atual passou a marcar as visitas como `v1` (PR #12, às 10h09). A v2 entra com a tag `v2`. Depois do go-live, as versões se comparam pelo filtro de tag, sem depender da data.
- **Uma terceira sessão, só para o código**, a partir de `docs/spec-home-v2.md`. Ela começa com o contexto limpo e gasta menos tokens do que continuar numa conversa longa. No mesmo dia, ela fez os PRs #13 (home em código), #14 (teclado) e #15 (handoff de design).

### Mobile: uma experiência própria

Cerca de 30% do tráfego do portfólio vem do celular. Por isso, o mobile deixou de ser a versão desktop encolhida:

- **Motion do header:** no celular, o gato não faz a corrida de cerca de 10 s sobre o nome. Ele já aparece dormindo, e um toque nele abre um olho por um instante. A página fica leve e o nome é lido na hora.
- **Hierarquia das fontes:** uma escala própria para o mobile. O nome vai até 60 px (112 px no desktop), os títulos ficam em 32/40 px (48/56 no desktop), e o texto do hero e a disponibilidade em 17/26 px (24/40 e 24/32 no desktop).
- **Fotos menores:** no about, três fotos em leque em vez de cinco.
- **Header e footer enxutos:** o header mostra só os links e o switch numa linha, sem nome e sem menu ☰; o footer tem texto e botão menores.

### Feito entre 23 e 29/12 e não registrado na época

- My shelf aprovada em 24/12.
- Home oficial em 26/12: about em colunas, selected work estático (o carrossel saiu) e a seção de experiência na versão minimalista. Também foram testadas as versões "caminho", "faixa azul" e "design journey".
- Cases em alta fidelidade no canvas: Festival (26/12), Content Ops (28/12) e Content Discovery (29/12).

### Decisões

| Tema | Decisão |
| --- | --- |
| Primeira subida | Só a home, desktop e mobile |
| Endereços | EN na raiz, PT em `/pt/`, cases em `/case-1/` a `/case-3/` |
| Menu | Só links para páginas que existem; os outros escondidos no código |
| Umami | Mesmo site, com tag `v1` no atual e `v2` na nova versão |
| Mobile | Experiência própria: gato parado, escala de fontes própria, menos fotos |
| Sessões | Gerenciamento, design e código, cada uma numa conversa |

### Para revisar

- O `CLAUDE.md` ainda descreve o carrossel, o footer e o menu antigos. A convenção de branches `v2/<bloco>` não funciona no GitHub enquanto existir a branch `v2`; na prática, está em uso `v2-<bloco>`.
- Há imagens da v1 soltas na raiz do repositório (`event-*.png`, `portrait-*.jpg`, `if-design-award.png`). Confirmar se são usadas antes de apagar.

### Fim do dia

- **Lighthouse da home, depois do PR #15:** 100 em desempenho, acessibilidade, boas práticas e SEO, no mobile e no desktop. Na auditoria da v1 (`docs/baseline-v1.md`, 07/12), a home tinha 90 em desempenho no mobile e 94 em acessibilidade. A marca de 100 virou regra no `CLAUDE.md`.
- **Sem botão de pausa nos movimentos contínuos** (letreiro, fotos, gato e ilustrações), por decisão da Amanda. O que existe: o letreiro para no hover, no celular só o card do centro anima, e quem pede menos movimento no sistema não vê animação. Fica registrado que isso não atende ao critério 2.2.2 da WCAG (pausar, parar ou esconder).
- **Português como teste, não como tradução.** O site foi escrito em inglês; uma versão em português exige localizar, não só traduzir, e não cabe no prazo. Por isso, `/pt/` fica como página "em breve", e os cliques no switch e as visitas a essa página dizem se o trabalho vale a pena. O risco é perder um recrutador brasileiro que não lê inglês e desiste ao ver tudo em inglês; por isso, o teste dura pouco tempo.
- **`CLAUDE.md` reescrito** para descrever o que está no ar e ser a única fonte da verdade: três sessões, branches `v2-<bloco>`, ambiente de teste, endereços, Umami, escala mobile, gatos, sombras e a home atual. A passagem de design, a especificação e o documento de identidade viraram histórico.

### Momento-chave

A Amanda redesenhou o mobile a partir de um dado: 30% das visitas vêm do celular. A versão pequena virou uma experiência pensada para quem chega pelo telefone.

### Material para vídeo e artigo

A primeira subida em ambiente de teste com o site atual no ar; a tag do Umami para comparar versões; e o mobile redesenhado a partir dos dados de tráfego.

---

## Diário de bordo — 30/12/2026 (quarta) · Handoff da home aplicado

Alterações do handoff de design de 30/12, na branch `v2-handoff-home`.

### O que mudou

- **Header:** entrou "about". No mobile, o nome e o menu ☰ saíram; os links e o switch dividem uma linha.
- **Idioma:** o switch agora leva a `/pt/`, uma página "em breve" em português. É um link, não um `role="switch"`, porque navega.
- **About:** texto novo em quatro parágrafos. No mobile, três fotos em leque em vez de cinco.
- **Footer no mobile:** disponibilidade em 17/26 px e botão menor.
- **Favicon:** gato do letreiro sobre azul.
- **Contraste e peso:** textos cinza das ilustrações em `#666666`; imagem do Borô de 26 KB para 3 KB.

### Por quê

- O menu ☰ escondia links que só rolam a página.
- A visita a `/pt/` mede se vale a pena traduzir o site.

### Alternativas descartadas

- Corrigir a ordem do foco no menu mobile, feita hoje de manhã, deixou de ser necessário: o menu não existe mais.
- Mostrar "my shelf" já: o link levaria a uma página inexistente. Está no código com `hidden`.

### Para revisar

- Textos da página "em breve", escritos pela sessão de código.
- Os arquivos do favicon citados no handoff não estavam no repositório; foram refeitos pela descrição.
- O `CLAUDE.md` ainda descreve o carrossel, o footer e o menu antigos.

---

## Diário de bordo — 30/12/2026 (quarta) · Home v2 em código

**Fase:** código da home, na branch `v2/home`. Sessão de código, a partir de `docs/spec-home-v2.md`.

### O que mudou

- **Home em HTML, CSS e JS sem build:** header, hero com o gato, ticker, selected work, about, fotos e footer.
- **Tokens em `css/tokens.css`**, com fontes hospedadas no próprio site (três arquivos woff2) e imagens em AVIF e JPG.
- **Três páginas "coming soon"** em `/case-1/`, `/case-2/` e `/case-3/`.
- **`design-system.html`** (noindex) mostra os tokens e componentes em uso.
- **Cloudflare:** `wrangler.jsonc` e `.assetsignore`.
- **Páginas e estilos da v1 removidos desta branch**, como a spec lista. As imagens da v1 em `assets/` ficaram.

### Por quê

| Tema | Decisão |
| --- | --- |
| Gato do hero | Mesma matemática do canvas, em JS puro. Sem JavaScript ou com reduced motion, a página mostra o último quadro |
| Ilustrações dos cards | HTML e CSS em escala, em vez de imagem: ficam nítidas em qualquer largura |
| Menu | "about" está no código com `hidden`, porque a spec só lista links que levam a páginas existentes |

### Alternativas descartadas

- Fotos com largura fixa de 184 px: somadas, passavam da tela em 1024 px. Agora a largura se ajusta.
- Padding pequeno nos links do header e do footer: a área de toque ficava abaixo de 44 px no mobile.

### Conferido

- 320, 390, 768, 1024 e 1440 px, sem rolagem lateral; reduced motion; sem JavaScript; animação do gato; menu mobile; copiar e-mail.
- **Teclado:** home, case 1 e styleguide percorridos só com Tab, Enter, espaço e Esc. Dois ajustes:
  - No menu mobile, o Tab pulava os links e ia para os cards, com o menu aberto. O botão agora vem antes do menu no HTML, e o menu fecha quando o foco sai dele.
  - O anel de foco dos cards ficava cortado no fim da tela. Os cards ganharam uma folga de rolagem.
- **Cloudflare:** build aprovado e home publicada no ambiente de teste.
- **Falta:** Lighthouse.

### Para revisar

- Frase das páginas "coming soon": "I'm still writing this case study." Foi escrita pela sessão de código.
- Cards, fotos e ticker mobile têm movimento contínuo sem botão de pausa (WCAG 2.2.2). O design system só registra a exceção das fotos.
- Nomes das empresas na lista de experiência parecem links, mas não são.
- O GitHub não aceita `v2/home` enquanto existir a branch `v2`. A convenção `v2/<bloco>` do `CLAUDE.md` precisa mudar.

### Momento-chave

Um teste num repositório descartável mostrou o conflito de nomes entre `v2` e `v2/home` antes do primeiro push.

### Material para vídeo e artigo

A corrida do gato pintando o nome de azul, e a comparação entre o canvas e a mesma animação em código.

---

## Diário de bordo — 22/12/2026 (terça) · Página my shelf

**Fase:** semana 3, dia 2. Amanhã, quarta 23/12, é o design freeze.

Registrado pela sessão de gerenciamento a partir do canvas, porque a sessão de design encerrou o dia sem escrever a entrada.

### O que fizemos

- **Página my shelf, desktop 1440 e mobile 390.** Usa o mesmo header da home (agora com "my shelf" como item atual) e o footer branco.
- **Componente "estante".** Os livros aparecem como lombadas de alturas e larguras diferentes, cada uma com as cores e a tipografia da capa real. Ao escolher uma lombada, aparecem a capa, o título, o autor, o gênero e uma nota.
  - No desktop, a seleção abre ao lado da estante; no mobile, abre embaixo do livro, como um acordeão.
  - Cada lombada é um botão (`aria-pressed`), com foco no azul `#036BB3`.
  - As transições ficam em 220 ms e desligam com reduced motion.
- **Os cinco livros:** The Politics of Design (Ruben Pater), If Beale Street Could Talk (James Baldwin), The Shining (Stephen King), I Who Have Never Known Men (Jacqueline Harpman) e The Power of Naming (Igor Pinterich).
- Ajustes pequenos nos quadros Mobile, CaseFestival e Contact.

### Decisões

| Tema | Decisão |
| --- | --- |
| Estante | Lombadas com as cores e a tipografia de cada livro, fora da paleta do site, porque representam objetos reais |
| Tipografia das lombadas | Só Archivo (com largura variável) e Familjen Grotesk, imitando cada capa sem fonte nova |

### Para revisar

- As notas dos cinco livros ainda são placeholders: "[why it's on my shelf…]". Precisam ser escritas pela Amanda.
- A página my shelf não tem `h1` dentro de `<main>` no quadro; o `h1` está dentro da estante. Conferir no código.

### Próximo passo

Quarta, 23/12: design freeze da home, do template de case e da my shelf.

---

## Diário de bordo — 21/12/2026 (segunda) · Home fechada e duas sessões

**Fase:** semana 3, dia 1. Estávamos cerca de uma semana atrasados: o marco "home v2 no preview" (18/12) não aconteceu, e não houve trabalho entre 15 e 20/12.

### O que fizemos

- **Duas sessões.** O trabalho foi dividido em uma sessão de gerenciamento (board, prazos, DEVLOG) e uma sessão de design (canvas, Figma, código). O `CLAUDE.md` ganhou a identidade de 14/12 e a regra das duas sessões, e `docs/passagem-design.md` dá o contexto para a sessão de design.
- **Home fechada em alta fidelidade**, na sessão de design:
  - **Paleta.** Foram testadas cinco: tomate e azul-céu; azul, areia e cinza; fundo areia; fundo areia com topo branco; e "clean, só azul", a escolhida. O azul passou a ser `#036BB3`, e o rosa saiu.
  - **Selected work.** Virou um carrossel de três cards brancos com ilustrações animadas e um gatinho que espia ao lado do título. Ficaram para trás as opções em 2 e 3 colunas, o Festival com um card azul e o Festival em largura total.
  - **Sobre mim.** Foto com moldura de rabisco azul que "ferve".
  - **Footer.** Fundo branco (o rosa e o azul foram testados), com "hire me for a project", o botão "copy email" e um gato que segue o mouse.
  - What i bring e a quote ficaram fora da home.
- **Board:** a validação do hero foi marcada como feita, e a tarefa de cases registra que só o Festival está pronto.
- **Documento de identidade reescrito** a partir da home: tabelas de cor e tipografia, layout, formas, motion e a especificação do header. O `CLAUDE.md` e a passagem seguiram.
- **Limpeza dos componentes:** o azul antigo, o rosa e a Hanken Grotesk saíram dos valores padrão.

### Decisões

| Tema | Decisão |
| --- | --- |
| Paleta | Clean, só azul: ink `#111111`, branco, muted `#666666`, azul `#036BB3`, cinza claro `#E6E6E6` |
| Selected work | Carrossel de três cards, com pausa, anterior e próximo |
| Home | Header e hero → selected work → sobre mim → footer |
| Fora da home | What i bring, a quote da Patti Smith e a crença |
| Processo | Uma sessão para gerenciar e outra para desenhar e codar |

### Para revisar

- As animações acima de 500 ms (gato do hero, carrossel, ilustrações) viram exceção documentada ou são encurtadas.
- Os cases content ops e content discovery estão no carrossel, mas ainda serão reescritos.

### Momento-chave

A pergunta "estamos atrasados?" levou à divisão das sessões. A conversa única tinha ficado tão longa que precisava ser resumida, e cada resumo perdia detalhes de design.

---

## Diário de bordo — 14/12/2026 (segunda) · Header e motion fechados

**Fase:** semana 2, dia 1. Amanhã começam as seções da home em alta fidelidade.

### O que fizemos

- **Header (opção B) fechado.**
  - O nome "amanda caldas" ganhou a fonte Bowlby One SC. O tamanho caiu de 128 para 112 px para caber numa linha, porque a fonte é larga.
  - Abaixo do nome seguem "senior content designer" e a frase de posicionamento.
- **Seletor de idioma.**
  - Entrou um seletor en/pt no topo, ao lado do nome. No fim do dia, ele virou um switch no estilo da referência do Cosmos (que é um switch de modo claro e escuro, adaptado para idioma):
    - trilho em pílula com borda preta;
    - bolinha preta com o idioma atual;
    - o outro idioma aparece no trilho.
  - Ao clicar, a bolinha desliza em 240 ms. Com reduced motion, ela troca sem animar.
  - Para leitor de tela, é um switch com o rótulo "português".
- **Motion do hero fechado.** O nome virou um componente próprio ("HeroName"), com um gato animado que interage com as letras. A cor do gato pode ser ink, azul ou rosa, e o loop é opcional; os dois são ajustáveis no Tweaks.
- **Board:**
  - "direção visual" foi marcada como feita na S1;
  - a tarefa 1 da S2 passou para "fazendo", porque faltam selected work e what i bring;
  - entrou a tarefa 17: seções da home em alta fidelidade.

### Decisões

| Tema | Decisão |
| --- | --- |
| Nome no hero | Bowlby One SC, 112 px, numa linha só |
| Idioma | Switch en/pt no topo, ao lado do nome, no estilo da referência do Cosmos, em preto e branco |
| Motion do hero | Gato animado interagindo com o nome; cor e loop ajustáveis |

### Para revisar

- O documento de identidade ainda descreve o motion como "o fio que entra, embaraça e sai", e a tipografia como só Familjen e Hanken. Precisa refletir o gato e a Bowlby One SC. O `CLAUDE.md` também.
- O quadro "header · opção B" ainda tem o seletor antigo; o switch novo está só no wireframe da home.
- O motion do gato precisa de uma versão parada para reduced motion e de uma regra de quando toca (hover, carga da página ou loop), para seguir a constraint de motion.

### Fim do dia: identidade visual fechada para o site todo

A animação do header e a identidade visual que vale para o site inteiro ficaram fechadas no frame "header opção C" do Figma:

- **Menu.**
  - "amanda caldas" em texto à esquerda. Por um tempo foi testado um gatinho como logo, que saiu.
  - O switch en/pt (trilho preto, bolinha branca com o idioma dentro) fica no fim do menu, depois de "resume".
- **Hero.**
  1. "Open to full-time roles and freelance projects", acima do nome.
  2. "AMANDA CALDAS" em Bowlby One SC azul.
  3. "senior content designer".
  4. O parágrafo novo: "A systems thinker drawn to design operations, building content that scales for people and AI. I've built the content design practice from scratch twice, and 7 years in Brazilian fintech made me fluent in finance."
  5. Os CTAs saíram do hero.
- **Gato como ponto final.** O gato dormindo do motion fica colado ao "S" de CALDAS, apoiado na linha de base, como um ponto final.
- **Tipografia.** Archivo substitui a Hanken Grotesk no corpo. Ficam assim:
  - Bowlby One SC no nome;
  - Familjen Grotesk no menu e nos títulos;
  - Archivo nos textos.

| Tema | Decisão final |
| --- | --- |
| Fontes | Bowlby One SC (nome) · Familjen Grotesk (menu e títulos) · Archivo (corpo) |
| Cor do nome | Azul #3536d9 |
| Motion | O gato que dorme ao fim do nome, como ponto final |
| Hero | Sem CTAs; disponibilidade acima do nome |
| Idioma | Switch no fim do menu |

### Para revisar (atualizado)

- Atualizar o documento de identidade e o `CLAUDE.md` com a identidade final: fontes, gato no lugar do fio como motion e azul no nome.
- Levar as decisões do header C para o wireframe da home no canvas, que ainda está com o hero anterior.
- Definir quando o gato anima e como fica a versão parada (reduced motion).

### Próximo passo

Terça, 15/12: seções da home em alta fidelidade, partindo do header e do motion fechados.

---

## Diário de bordo — 11/12/2026 (sexta) · Wireframes no Figma, página de case e fechamento da S1

**Fase:** fim da semana 1. Próxima sessão: segunda, 14/12.

### O que fizemos hoje

- **Seções da home no Figma.** O limite semanal do Paper MCP estourou de novo, então os sete quadros de seção do canvas viraram wireframes editáveis num arquivo novo do Figma ("Portfólio v2 — wireframes da home"):
  - header B;
  - selected work em 3 e em 2 colunas;
  - what i bring em 3 scrolls e com os tópicos juntos;
  - quote;
  - contato.

  As peças que se repetem viraram componentes: botões, etiqueta, menu e case card com variantes de 2 e 3 colunas.
- **Página de case, primeiro rascunho.** Wireframe do case Festival de Curitiba, no canvas e no Figma, feito com o material da Amanda e a versão em inglês do texto:
  - tl;dr com três números;
  - menu lateral de âncoras;
  - apostas com medidor de certeza;
  - tabela de métricas;
  - cinco placeholders de visual.
- **Revisão pelas referências.** As referências só foram abertas depois que a Amanda perguntou por que não tinham sido (Abstract, Sharpi, Richard Du, Bhavya, Karthik, Matsiutsia). Medindo as páginas, o case foi recalibrado:
  - corpo de 18 para 17 px;
  - coluna de 680 para 600 px;
  - título de 44 para 28 px;
  - meta numa linha corrida de ícone + texto;
  - "last updated" abaixo do título;
  - tracinhos no menu lateral;
  - visuais com proporções fixas.
- **Board atualizado.** As tarefas da S1 tiveram os status revistos e o board ganhou três entregas que não estavam previstas. A aba Tarefas S2 foi criada.

### Decisões da semana (07–11/12)

| Tema | Decisão |
| --- | --- |
| Posicionamento | Nome como título do hero; logo abaixo, "senior content designer" numa linha só e a frase de posicionamento. Método: find the knot · pull one thread · weave it in |
| Imagem-mãe | Um fio que entra, embaraça e sai. O emaranhado nunca fica sozinho, nunca dentro de uma pessoa, e não entram mãos nem personagem |
| Linha | Monolinha vetorial por enquanto; o traço à mão fica para depois |
| Cor | Ink e branco de base. A trama tem muitos fios, todos rosa. O azul é a cor do sublinhado de link (~7,8:1). Rosa escuro #c2185b quando o rosa precisa ser texto (~5,9:1) |
| Tipografia | Familjen Grotesk em títulos, menu e botões; Hanken Grotesk no corpo, por ser mais leve que a Familjen 400 |
| Menu | Padrão da Sharpi: peso regular, item ativo em preto, sem sublinhado. O cinza dos itens inativos ainda está em aberto |
| Seções | Sem linhas separando as seções. Cada seção alterada ganha um quadro de opções próprio no canvas |
| Case | Abre com tl;dr, sem visual na primeira dobra. Menu lateral de âncoras, que mudam por case. Corpo numa coluna estreita; seções diferenciadas por peso, não por tamanho |
| Ferramentas | O Paper fica para referências manuais; os wireframes editáveis da v2 vão para o Figma |

### Alternativas descartadas

- Giz e textura de filtro.
- Lã fotografada.
- Mint no sublinhado do menu (~1,4:1).
- Rosa claro como cor de texto.
- Três fotos em "what i bring" (virou um carrossel com botão de pausa).
- Etiquetas em fonte mono e caixa alta.
- Título grande no case.

### Momento-chave

"Por que não abriu o docs e as refs?" O primeiro rascunho do case foi montado só a partir das descrições, e abrir as páginas mudou a escala inteira da leitura. A lição para o processo: referência visual se mede, não se resume.

### Pendências para a S2

- Escolher as opções da home e fechar as decisões abertas (cinza do menu, cor do nó do motion, paleta e escala).
- Validar o hero com 2–3 pessoas (atrasado).
- Revisar o texto do case Festival: ~40% ou 40–50%, concorrentes, chamados por mil ingressos e legendas.
- Começar o código: tokens, componentes globais e home v2 no preview até sex 18/12.

### Material para o vídeo e o artigo

- Antes e depois do case: a versão "de memória" contra a versão medida nas referências (44 → 28 px no título, 680 → 600 px na coluna).
- A troca de ferramenta no meio do caminho (Paper → Figma) por causa de limite de uso: um bom exemplo de processo real, não idealizado.

---

## Diário de bordo — 08/12/2026 (terça) · Posicionamento, identidade e wireframes

**Fase:** semana 1, tarefas 9 (posicionamento) e 15 (direção visual), adiantadas

### O que fizemos

- **Posicionamento fechado.** A aba Posicionamento do plano foi exportada para `posicionamento.md` e salva na nova pasta local do projeto ("Processo de trabalho - portfolio").
  - Frase do hero: "Senior Content Designer. I'm the person fintech and software teams call when their content needs a system…".
  - Método: Find the knot · Pull one thread · Weave it in.
  - Citação da Patti Smith no fechamento da Home.
- **Critique da primeira proposta visual** (one-pager em giz, Familjen Grotesk, rosa e azul), feito contra o plano e o posicionamento. Principais achados:
  - o giz não conversava com "trama";
  - as capas eram bolas de rabisco paradas, justamente o que a própria proposta proibia;
  - o hero escondia a frase de posicionamento;
  - as minúsculas apagavam nomes próprios;
  - a escala de espaço não fechava.
- **Referências:** 11 imagens de fios, nós e tramas. Ficaram as que mostram o método inteiro (o nó com duas pontas soltas, os fios rosa e azul trançados). Saíram as de nó solto, as de cabeça ou cérebro e as de mãos.
- **Documento de aprovação** "Portfólio v2 — identidade visual e posicionamento", reunindo tese, método, paleta com contrastes, tipografia, motion, a lista do "nunca", estrutura do hero e pendências.
- **Wireframes da home** num canvas do Claude Design:
  - desktop, mobile e storyboard do motion;
  - opções de header (A, trama rosa; B, nome em rosa; C, foto com moldura de fios);
  - selected work em 2 e em 3 colunas;
  - "what i bring" em 3 scrolls e com os 3 tópicos juntos (carrossel);
  - citação com fios em volta;
  - contato com o botão "copy email".

### Decisões e porquês

- **Fio, não giz.** O posicionamento fala em trama. A imagem-mãe virou "um fio que entra, embaraça e sai", porque mostra o método e não só o problema.
- **Monolinha vetorial por enquanto.** O traço à mão pode entrar depois sem mudar o sistema.
- **Paleta:** ink e branco de base.
  - **Trama:** rosa, com muitos fios, como nas referências.
  - **Azul:** cor do sublinhado de link, com ~7,8:1 sobre branco.
  - **Rosa:** nunca carrega informação sozinho sobre branco (~1,8:1). Na opção B, o nome usa um rosa escurecido (#c2185b, ~5,9:1).
- **Motion do hero:** começa no hover do header, com nome e frase sempre visíveis. O estado final já vem no HTML, e com reduced motion nada se mexe.
- **Fonte de corpo:** Hanken Grotesk, mais leve que a Familjen 400.
- **Sem linhas entre seções.**
- **Menu no padrão da Sharpi:** peso regular e item ativo em preto. O cinza dos inativos (#6b6b6b, ~5,3:1) bate com o "nunca: cinza" da identidade e ainda precisa ser decidido.
- **Cada seção que mudar ganha um quadro próprio** no canvas, para comparar opções. O wireframe da home continua mostrando a página inteira.

### Alternativas descartadas

- Giz e textura de filtro: lê como visual genérico de IA.
- Lã fotografada: as referências escolhidas eram monolinha.
- Mint no sublinhado do menu: ~1,4:1 sobre branco.
- Personagem e mãos.
- Emaranhado dentro da cabeça: lê como ansiedade, e o nó está no produto, não na pessoa.
- Três fotos em "what i bring": virou um carrossel com botão de pausa.

### Momento-chave

O critique em rodadas de perguntas (grill) rendeu decisões, mas cansou: "estou sentindo que nos perdemos no propósito da tarefa". A virada foi parar as perguntas, consolidar tudo num documento de aprovação e passar a trabalhar bloco por bloco, direto no canvas, comentário a comentário.

### Pendências

- Escolher o header (A, B ou C), o selected work (2 ou 3 colunas) e o "what i bring" (3 scrolls ou junto).
- Decidir o cinza do menu e repensar o nó do motion agora que o azul é cor de link.
- Atualizar o mobile depois que o desktop for aprovado.
- Confirmar o número do Festival: o plano diz ~40%, e a descrição nova dizia ~50%.
- Validar o hero com 2–3 pessoas do público antes de 13/12.

### Material para o vídeo e o artigo

- Antes e depois do one-pager em giz para a imagem-mãe de fio. É uma boa sequência visual de "o que é genérico e o que é seu".
- A virada de processo, das perguntas para o documento e do documento para os comentários no canvas, como exemplo de trabalhar com IA sem perder o propósito.
- As três opções de header lado a lado, com a foto em preto e branco.

---

## Diário de bordo — 07/12/2026 (segunda) · Kick-off

**Fase:** S1 · Fundação e direção
**Status:** sessão encerrada

### O que fizemos

- **Tarefa 1, auditoria da v1 (feita):**
  - cruzamos o checklist com os feedbacks de recrutadores, com as boas práticas dos workshops e com 3 vagas (Capital One, Fueled, Bask);
  - resultado: o conteúdo dos cases sinaliza sênior; o visual, a fluência em IA e o growth mindset sinalizam júnior;
  - a v1 tem 3 dos 7 sinais de IA genérica: a palavra destacada em azul no título, o eyebrow de caixa alta espaçada e a numeração 01/02/03.
- **Princípios da v2** registrados no plano (seção 9): público e nicho, regras do hero, template único de case e lista do que é proibido.
- **Posicionamento:** a partir do About do LinkedIn, saímos do clichê "complexo → simples" e chegamos aos diferenciais reais:
  - texto como hipótese (formação em Biotecnologia);
  - começar pelos tickets de suporte;
  - restrições primeiro;
  - content design construído do zero duas vezes;
  - resultado de receita na Hurb.
  A frase de valor fica para a tarefa 9.
- **Decisões de conteúdo:** Festival com ~40% (não ~50%); Méliuz como Founding Content Designer; suporte da EBANX fora da timeline; Black Friday da Hurb entra no portfólio.
- **Tarefa 2, baseline da v1 (feita):**
  - Lighthouse nas 5 páginas, em mobile e desktop;
  - 20 prints com as fontes reais;
  - acessibilidade entre 93 e 98; cases de até 3 MB;
  - no celular, nenhum trabalho aparece na primeira tela;
  - metas da v2 definidas.
- Pasta `Portfolio-V2` conectada no Mac da Amanda. Todos os arquivos passam a ser salvos ali.

- **Tarefa 4, teste do Paper (parcial):** com o Paper conectado, começamos a recriar a v1 no arquivo "Portfólio v1 — arquivo", a partir do código:
  - 44 tokens criados com os valores da v1;
  - página Fundamentos: cores (com os contrastes que reprovam) e tipografia;
  - página Componentes: header, toggle, pill, links e case card com estados, polaroids, prêmio, rodapés, case meta, métrica, stats, mapping, listas, case-nav nos 3 estados, timeline e depoimentos. As lacunas da v1 aparecem marcadas em vermelho (foco sem estilo, contraste, alvo do toggle);
  - telas desktop: Home, About e os 3 cases completos.
  - **Bloqueio:** o plano gratuito do Paper bateu o limite semanal de chamadas MCP (volta em 4 dias). Ficaram pendentes as telas mobile (390), a página de fluxos e o ajuste final da prancheta do Case 03.

- **Ferramentas:** sem Paper Pro por enquanto. O Paper vira o lugar das referências, colocadas à mão pela Amanda, e do arquivo da v1. As explorações visuais acontecem nos artefatos Design do Claude.
- **Tarefa 5, preview (feita):** projeto `portfolio-v2` criado na Cloudflare e conectado ao repositório, com preview builds ativos e Cloudflare Access em todo o tráfego (login por e-mail, só a Amanda). O site oficial continua no GitHub Pages.

- **Tarefa 6, setup do GitHub (feita):** GitHub ligado ao Claude e app instalado só no repositório do portfólio. Criados a branch `v2`, 7 labels, 5 milestones (S1–S5) e 10 issues com as tarefas restantes da S1.
- **Tarefa 7 (feita):** `CLAUDE.md` com regras de branch, constraints e princípios; `DEVLOG.md`; `docs/` com auditoria e baseline. Tudo na `v2`.
- **Tarefa 8, analytics na v1 (feita):** comparamos Umami e Plausible e escolhemos o Umami Hobby (gratuito, 100 mil eventos/mês, histórico de 6 meses). PR #11 com o script restrito ao domínio oficial e 6 eventos de clique, aprovado e publicado na `main` pela Amanda. A linha de base de tráfego começa hoje.
- **Prazos atualizados:** posicionamento (Amanda, sozinha) e fixes da §13 para ter 08/12; arquivo da v1 no Paper para sáb 12/12, por causa do limite semanal.

### Decisões e porquês

- **Nada muda na v1 agora**, nem as divergências de número. A v1 fica intocada até o go-live.
- **Os 3 cases ficam, sem um 4º.** As vagas pedem sistemas de conteúdo (01), linguagem que revela problema de produto (03) e trabalho de cliente (02).
- **Inglês é o idioma principal da v2.** O público são agências que contratam na LATAM para empresas americanas.
- **Localização:** sai do hero, mas vira vantagem numa linha de fatos rápidos (remoto entre fusos desde 2020, GMT-3).

### Alternativas descartadas

- Frase de valor "make complex products clear": a Amanda vetou por ser clichê, usado por quase todo designer.
- Corrigir a v1 agora: adiado para manter a v1 estável durante as candidaturas.

### Momento-chave

> "Essa estrutura 'faço coisas complexas ficarem simples' é usada por 99% dos designers."

Foi esse veto que levou ao diferencial real: texto como hipótese.

### Material para o vídeo e o artigo

- Antes: prints da v1 em `02-baseline/prints/` e as notas do Lighthouse.
- A auditoria como ponto de partida da narrativa: "o conteúdo era sênior, a embalagem era júnior".

### Alternativas descartadas (tarde)

- Netlify no lugar da Cloudflare: o sistema de créditos pode pausar o site.
- Plausible no lugar do Umami: custa $9/mês e o teste de 30 dias acaba no lançamento.

### Próximo

- Amanda: posicionamento (tarefa 9), trabalhando sozinha.
- Claude: fixes de alta prioridade da §13 na branch `v2` (tarefa 11).
- Pendentes: exportar os dados do Umami antes de junho de 2027; print do PageSpeed Insights do site no ar, para completar o baseline.

---

## Diário de bordo — 06/12/2026 (domingo)

**Fase:** planejamento, antes do kick-off

### O que fizemos

- Lemos a design spec da v1 e montamos o **Plano de lançamento — Portfólio v2** (doc no Claude): roadmap de 5 semanas, fluxo por blocos (Paper → Claude → GitHub), modelo de brief, base do design system e plano de documentação.
- Fechamos as decisões de escopo:
  - lançar tudo de uma vez em 06/01;
  - ruptura visual com a v1;
  - Sobre integrada à Home;
  - nova página pessoal Estante (livros com mini-review e motion lúdico);
  - vídeo e artigo;
  - diário de bordo diário.
- Criamos a aba Tarefas S1 com 17 tarefas e incluímos métricas de acesso no roadmap. O analytics entra ainda na v1, para termos uma linha de base antes do lançamento.
- Repositório da v1 adicionado à sessão (só leitura) e primeira versão da auditoria pelo checklist das 10 promessas.

### Decisões e porquês

- **Lançamento único, não por blocos:** como a v2 rompe com a v1, lançar aos poucos deixaria o site com duas linguagens visuais por semanas.
- **Analytics antes do redesign:** sem dados da v1, o artigo não teria um antes/depois real.
- **A v1 fica intocada** enquanto serve às candidaturas. Toda a v2 vive numa branch separada e num preview.

### Momento-chave

A pergunta "o acesso de escrita afeta a v1 no ar?" definiu a regra do projeto: nada entra na `main` sem PR aprovado pela Amanda.

### Próximo

Kick-off na segunda (07/12).
