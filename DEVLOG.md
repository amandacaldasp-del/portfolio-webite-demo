# Diário de bordo — Portfólio v2

Uma entrada por dia de trabalho, da mais recente para a mais antiga. Prints e relatórios completos ficam na pasta local do projeto (Portfolio-V2).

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
