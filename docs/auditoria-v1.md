# Auditoria da v1 — Portfólio Amanda Caldas

**Data:** 06/12/2026 · **Base:** checklist *Portfolio Audit* (10 promessas), código do repositório `portfolio-webite-demo` e design spec da v1
**Cargo-alvo considerado:** Senior Content Designer, com interesse em times globais (bio da About)
**Escopo:** Home, About e os 3 cases (01 Content Ops, 02 Festival de Curitiba, 03 Chatbot Discovery)

> **Legenda:** ✅ presente · 🟡 parcial ou implícito · ❌ ausente · ❓ só a Amanda consegue confirmar
>
> Esta auditoria cobre o que dá para verificar no código e no texto. Os seus feedbacks e direcionamentos entram na seção 4.

---

## 1. Resultado em uma página

| # | Promessa | Junior | Mid | Senior | Nível sinalizado |
|---|---|---|---|---|---|
| 1 | Visual design | 1 ✅ · 3 🟡 · 1 ❓ | 1 ✅ · 2 🟡 · 1 ❌ | 0 ✅ · 1 🟡 · 2 ❌ | **Junior** |
| 2 | Problem solving | 3/3 ✅ | 3 ✅ · 1 🟡 | 1 ✅ · 2 🟡 | Mid → Senior |
| 3 | Strategic thinking | 2 ✅ · 1 🟡 | 0 ✅ · 4 🟡 | 2 ✅ · 2 🟡 | Mid |
| 4 | AI fluency | 0 ✅ · 2 🟡 · 1 ❌ | 0 ✅ · 2 🟡 · 2 ❌ | 0 ✅ · 2 🟡 · 1 ❌ | **Junior** |
| 5 | Autonomy and initiative | 2 ✅ · 1 🟡 | 3/3 ✅ | 2/2 ✅ | **Senior** |
| 6 | Product thinking | 3/3 ✅ | 3 ✅ · 1 🟡 | 1 ✅ · 1 🟡 · 1 ❌ | Mid → Senior |
| 7 | Leadership and collaboration | 2 ✅ · 1 ❌ | 1 ✅ · 2 🟡 · 1 ❌ | 3/3 ✅ | Senior, com lacunas no mid |
| 8 | Growth mindset | 0 ✅ · 3 ❌ | 0 ✅ · 3 🟡 | 0 ✅ · 2 ❌ | **Abaixo de junior** |
| 9 | Case study craft | 2 ✅ · 2 🟡 | 0 ✅ · 2 🟡 · 2 ❌ | 2 ✅ · 1 🟡 | Mid |
| 10 | O portfólio em si | 4 🟡 (baseline) · seleção 4 ✅ · 1 ❌ | — | — | Mid, com posicionamento fraco |

**Leitura:** o *conteúdo* dos cases sinaliza sênior (autonomia, liderança, resolução de problemas e pensamento de produto são fortes). A *embalagem* sinaliza júnior: visual sem ponto de vista, quase nenhuma evidência de fluência em IA e nenhum sinal de crescimento recente.

Pela regra do próprio checklist, **a promessa mais fraca puxa as outras para baixo**, e **visual design funciona ao contrário**: craft alto faz o resto parecer mais qualificado. Hoje acontece o oposto: um visual genérico esconde cases de nível sênior.

**As 3 maiores lacunas:**

1. **Visual design (Senior):** sem ponto de vista visual, e o site não demonstra o próprio craft (acessibilidade quebrada num portfólio de quem prega acessibilidade).
2. **AI fluency:** a IA aparece só como produto da empresa (Borô), nunca como parte do *seu* processo.
3. **Growth mindset:** nada mostra o que você aprendeu recentemente ou como você evolui.

A boa notícia: **a v2 resolve as três ao mesmo tempo.** A ruptura visual ataca a 1. O processo com Claude + Paper documentado em vídeo e artigo é a evidência que falta na 2 e na 8. A Estante humaniza e reforça a 8.

---

## 2. Checklist detalhado

### Promessa 1 — Visual design

| Tier | Sinal | Status | Evidência na v1 |
|---|---|---|---|
| Junior | Tipografia e hierarquia pensadas | ✅ | Escala fluida, mono para labels, display em minúsculas |
| Junior | Escolhas de cor confiantes | 🟡 | Um azul sobre neutros: seguro, mas sem personalidade |
| Junior | Espaçamento consistente | 🟡 | Sem escala de espaço; valores literais variados (spec §1.3) |
| Junior | Sem erros de digitação | 🟡 | Nenhum typo encontrado no texto; faltam revisão de PT e checagem dos textos dentro das imagens |
| Junior | Dados confidenciais removidos | ❓ | Confirmar prints do Slack (Borô) e das guidelines internas da Caju |
| Mid | Componentes ou interações próprios | 🟡 | Polaroids e timeline são próprios; interações são o padrão |
| Mid | Imagens nítidas | ✅ | Imagens em alta resolução (até 3840 px), mas pesadas (até 1,8 MB, sem `srcset`) |
| Mid | Ícones ou ilustrações próprios | ❌ | Nenhum |
| Mid | Micro-interações e hover | 🟡 | Hover só muda a cor; foco sem estilo |
| Senior | Detalhes que só um humano notaria | 🟡 | Nota manuscrita "thanks for reading this far", fita do polaroid, ":)" |
| Senior | Ponto de vista visual claro | ❌ | Layout editorial genérico; você mesma o chamou de "AI slop" |
| Senior | O portfólio mostra o mesmo craft | ❌ | Âncoras Work/Contact quebradas, sem foco visível, 3 contrastes reprovados, 404 padrão do GitHub |

### Promessa 2 — Problem solving

| Tier | Sinal | Status | Evidência |
|---|---|---|---|
| Junior | Uma decisão específica sua | ✅ | Consolidar 4 nomes em "Portal da Caju" (01); chip de data vira aba navegável (02) |
| Junior | O que mudou por sua causa | ✅ | Seções "Impact" com números em todos os cases |
| Junior | Soa como uma pessoa, não um relatório de time | ✅ | Voz em primeira pessoa e créditos claros ("The AI specialist owned implementation") |
| Mid | Um problema reformulado | ✅ | Taxonomia interna → intenção do visitante (02); categorias internas → ações bloqueadas (03) |
| Mid | Uma restrição que moldou o trabalho | ✅ | Sem tempo para pesquisa primária; validação registrada como próximo passo (02) |
| Mid | Uma necessidade de usuário descoberta | ✅ | 86% dos casos: dono do login saiu da empresa (03) |
| Mid | Fluxos completos, não só telas finais | 🟡 | Árvore de decisão (03) e wireframes (02) sim; o 01 tem quase só guidelines e prints |
| Senior | Quando a resposta óbvia estava errada | 🟡 | Existe, mas não é narrado assim: árvore de decisão em vez de chatbot com IA (03); linguagem simples venceu a divertida no teste cego (01) |
| Senior | Algo a que você disse não | 🟡 | Implícito no 03 (não construir o chatbot completo) |
| Senior | Pensamento sistêmico | ✅ | Sistema de conteúdo e modelo operacional (01) |

### Promessa 3 — Strategic thinking

| Tier | Sinal | Status | Evidência |
|---|---|---|---|
| Junior | Objetivos de negócio por trás do trabalho | 🟡 | Ficam implícitos; nenhum case abre com "o negócio precisava de X" |
| Junior | Números com contexto | ✅ | Ponto forte: 76% → 42,9%, 5 → 2 dias, 6/10 → 8,1/10 |
| Junior | Um momento que explica o porquê | ✅ | "Documentation alone wouldn't change how designers worked" (01) |
| Mid | Um trade-off nomeado | 🟡 | Pesquisa secundária em vez de primária (02); poderia ser explícito |
| Mid | Um risco mitigado | 🟡 | Validação como próximo passo (02); a amostra pequena é admitida (03) |
| Mid | Sua opinião, não só o resultado | 🟡 | "What changed" descreve o resultado; pouca opinião própria |
| Mid | Evidência qualitativa junto dos números | 🟡 | Depoimentos na About, mas nenhuma citação de usuário ou de colega dentro dos cases |
| Senior | Uma oportunidade que você enxergou | ✅ | Discovery iniciada por você (03) |
| Senior | Como o trabalho se encaixa num sistema maior | ✅ | Borô, Zeroheight, Design System (01) |
| Senior | Pensa entre projetos | 🟡 | Não há um fio condutor entre os cases (ex.: "linguagem como infraestrutura de produto") |
| Senior | Conexão com receita, retenção ou outro resultado de negócio | 🟡 | 8% de conversão em ingresso e −50% de suporte (02) existem, mas não são ligados a receita ou custo |

### Promessa 4 — AI fluency

| Tier | Sinal | Status | Evidência |
|---|---|---|---|
| Junior | Como a IA entrou no seu processo de design | 🟡 | Só o Borô, que é um produto, não o seu processo |
| Junior | Uma decisão específica tomada com IA | 🟡 | Reescrever guidelines para interpretação da máquina (01), sem mostrar como |
| Junior | Algo mantido à mão de propósito | ❌ | — |
| Mid | Um fluxo de trabalho que você mudou | 🟡 | Revisão de 5 → 2 dias com o Borô, mas como resultado da organização |
| Mid | Estrutura ou padrão de prompt | ❌ | — |
| Mid | Casos de borda testados | 🟡 | "Test scenarios" e QA citados, não mostrados |
| Mid | Algo da IA que você rejeitou e por quê | ❌ | O "não" ao chatbot com IA (03) poderia ocupar este lugar |
| Senior | Julgamento sobre IA visível no trabalho | 🟡 | 76% de acurácia contra meta de 85% é admitido; falta sua análise |
| Senior | Produto real lançado, não só experimento | 🟡 | Borô em piloto (~170 interações/mês) |
| Senior | Colaborou com a IA, não só usou | ❌ | — |

### Promessa 5 — Autonomy and initiative

| Tier | Sinal | Status | Evidência |
|---|---|---|---|
| Junior | Como você trabalha sem brief claro | ✅ | Primeira Content Designer da Caju, sem nada estruturado (01) |
| Junior | Momentos em que agiu sem ser pedida | ✅ | Discovery iniciada por você (03) |
| Junior | Gestão do próprio tempo e de trade-offs | 🟡 | Pouco explícito |
| Mid | Liderou sem PM na sala | ✅ | Estratégia e operação de conteúdo (01) |
| Mid | Lida com ambiguidade de escopo | ✅ | 01 e 03 |
| Mid | Foi além do "bom o bastante" | ✅ | Manteve o piloto no ar depois da janela e achou o sinal de ~2 dias (03) |
| Senior | Levantou um problema que ninguém tinha nomeado | ✅ | Dono da conta e offboarding (03) |
| Senior | Removeu um gargalo | ✅ | Pedidos de suporte 76% → 42,9%; consulta 5 → 2 dias (01) |

### Promessa 6 — Product thinking

| Tier | Sinal | Status | Evidência |
|---|---|---|---|
| Junior | Entende para que serve o produto | ✅ | 02 e 03 |
| Junior | Pensa no objetivo do usuário, não só na tarefa | ✅ | "What do I want to watch / Does it fit my schedule / Is it right for me" (02) |
| Junior | Explica como a feature se encaixa no produto | ✅ | Chatbot → FAQ → acesso (03) |
| Mid | Casos de borda e estados vazios | ✅ | Evento que muda de local conforme a data (02) |
| Mid | Esforço x impacto no escopo | 🟡 | "Smallest useful experience" (03), sem nomear o trade-off |
| Mid | Pensou no pós-lançamento | ✅ | Piloto mantido (03); próximos passos (02); governança (01) |
| Mid | Efeito no resto do produto | ✅ | FAQ ganhou time dedicado (03) |
| Senior | Uma feature contra a qual você argumentou | ❌ | Não aparece |
| Senior | Pensa em sistemas e ciclos de vida | ✅ | 01 |
| Senior | Decisão de design ligada à direção do produto | 🟡 | Redesign de benefícios → plataforma de RH (premiado), mas o seu papel nisso fica vago |

### Promessa 7 — Leadership and collaboration

| Tier | Sinal | Status | Evidência |
|---|---|---|---|
| Junior | Feedback que virou uma decisão melhor | ❌ | Não aparece |
| Junior | Um handoff que você conduziu | ✅ | Mapeamento como fonte única para Engenharia e Marketing (02); árvore de decisão para o PM (03) |
| Junior | Comunica ideias complexas de forma simples | ✅ | A própria escrita dos cases |
| Mid | Um stakeholder alinhado | 🟡 | O nome único "Portal da Caju" exigiu alinhamento, mas isso não é contado |
| Mid | Um conflito de time navegado | ❌ | — |
| Mid | Trabalho entre disciplinas | ✅ | Todos os cases |
| Mid | Um limite de escopo ou qualidade | 🟡 | A estratégia do marketing já estava definida (02); é registro, não decisão |
| Senior | Mentoria ou compartilhamento de conhecimento | ✅ | Programa de 6 meses para 40 designers (01) |
| Senior | Um fluxo de time que você mudou | ✅ | Office hours, formulários, triagem assíncrona (01) |
| Senior | Liderou sem autoridade | ✅ | Nome do produto na organização inteira; treinamento obrigatório (01) |

### Promessa 8 — Growth mindset

| Tier | Sinal | Status | Evidência |
|---|---|---|---|
| Junior | Habilidades adquiridas no último ano | ❌ | — |
| Junior | Como você se mantém atualizada | ❌ | — |
| Junior | Como lida com feedback contrário à sua visão | ❌ | — |
| Mid | Ferramentas ou métodos adicionados ao fluxo | 🟡 | Borô, indiretamente |
| Mid | O que você errou e o que mudou por isso | 🟡 | Limites admitidos no fim do 01 (76% contra 85%), sem aprendizado |
| Mid | Experimenta com tecnologia emergente | 🟡 | Borô e chatbot, mas como projetos da empresa |
| Senior | Um fluxo que você mudou porque surgiu algo melhor | ❌ | — |
| Senior | Um campo novo que começou a aprender | ❌ | — |

### Promessa 9 — Case study craft

| Tier | Sinal | Status | Evidência |
|---|---|---|---|
| Junior | Seu papel nomeado com clareza | ✅ | Bloco `case-meta` em todos |
| Junior | Tamanho do time e com quem trabalhou | 🟡 | Parceiros listados; tamanho do time ausente |
| Junior | Plataforma especificada | 🟡 | Clara no 02 (web/mobile); vaga no 01 |
| Junior | Problema claro na abertura | ✅ | Todos abrem com o problema e uma métrica-âncora |
| Mid | Artefatos ligados a uma decisão | 🟡 | Antes/depois dos filtros (02) e árvore (03) sim; tela final do app no 01 é decorativa |
| Mid | Evidência qualitativa | ❌ | Nenhuma citação dentro dos cases |
| Mid | Conceitos não lançados também aparecem | ❌ | — |
| Mid | Tirar qualquer artefato enfraqueceria a história | 🟡 | Vale para o 02 e o 03; não para o 01 |
| Senior | Processo adaptado a cada projeto | ✅ | Ops (01), IA (02), discovery (03) |
| Senior | Variedade de abordagem entre os cases | ✅ | Idem |
| Senior | Uma lição de um projeto que não deu certo | 🟡 | Limites admitidos, sem lição extraída |

### Promessa 10 — O portfólio em si

| Bloco | Sinal | Status | Evidência |
|---|---|---|---|
| Baseline | Carrega rápido | 🟡 | Estático, mas com imagens de até 1,8 MB sem `lazy`/`srcset`, e PNGs duplicados na raiz do repo |
| Baseline | Fácil de navegar | 🟡 | Âncoras Work e Contact não funcionam; nada indica a página atual |
| Baseline | Contato claro | 🟡 | E-mail visível no rodapé, mas o link "Contact" não leva até ele |
| Baseline | Cada case escaneável em 90 s | 🟡 | 640–820 palavras por case; métrica e stats ajudam, mas não há um resumo no topo |
| Seleção | Projetos escolhidos para o cargo que você quer | ✅ | Os três são de content design |
| Seleção | Mistura de amplitude e profundidade | ✅ | Ops, IA e discovery |
| Seleção | Nada com mais de 5 anos | ✅ | 2023–2026 |
| Seleção | Projetos lançados acima de conceituais | ✅ | Todos lançados ou em piloto |
| Seleção | A impressão de 30 s é a que você quer | ❌ | "meet the content designer" é genérico e não diz o que te diferencia |
| Mid | Posicionamento claro na home | 🟡 | Cargo + 7 anos; falta o diferencial (content ops, sistemas de linguagem, IA) |
| Mid | Uma pessoa específica para quem você projeta | ❌ | Não está claro se o público são times globais, recrutadores BR ou outro |
| Mid | Pelo menos um case rico em decisões | ✅ | 03 |
| Senior | Seu nome é memorável | ❓ | Sua avaliação |
| Senior | Você não teria vergonha de ler em voz alta | ❌ | Pela sua própria avaliação da v1 |
| Senior | Reflete quem você é hoje | 🟡 | A ambição internacional só aparece na About; a home diz "LATAM based" |

---

## 3. O que isso significa para a v2

Recomendações em ordem de impacto, ligadas ao roadmap:

| # | Recomendação | Promessas | Onde entra |
|---|---|---|---|
| 1 | **Ponto de vista visual próprio** (ruptura), com um craft que se prova no detalhe: foco, motion, acessibilidade AA, 404 com personalidade | 1, 10 | S1–S2: direção visual e fundamentos |
| 2 | **Posicionamento em uma frase** na home: o seu diferencial + para quem. Ex. de eixo: "linguagem como infraestrutura de produto" | 3, 10 | S1: posicionamento |
| 3 | **Processo da v2 como prova de fluência em IA:** um case ou página "Como construí este site com Claude + Paper": o que delegou, o que manteve à mão, prompts, o que rejeitou | 4, 8 | S4 + artigo e vídeo |
| 4 | **Reenquadrar o "não" ao chatbot com IA (03)** como julgamento de IA e argumento contra uma feature | 2, 4, 6 | S4: copy dos cases |
| 5 | **Uma citação qualitativa por case** (usuário, designer treinado, PM) | 3, 9 | S2–S4: copy |
| 6 | **Resumo de 90 segundos no topo de cada case:** problema, decisão-chave, resultado | 9, 10 | S3: template de case |
| 7 | **Objetivo de negócio explícito na abertura** e números ligados a custo ou receita (ex.: −50% de suporte = horas de CX) | 3 | S3–S4: copy |
| 8 | **Contar um alinhamento ou conflito** (o nome "Portal da Caju" é o candidato natural) | 7 | S4: copy do 01 |
| 9 | **Uma seção "O que aprendi"** com lição real em cada case, além de "What changed" | 8, 9 | S3: template |
| 10 | **Estante como sinal de crescimento:** livros ligados ao que você está estudando agora | 8, 10 | S4: Estante |
| 11 | **Um conceito não lançado** (explorações ou alternativas descartadas) em pelo menos um case | 9 | S4 |
| 12 | **Higiene técnica:** imagens otimizadas, âncoras, foco, contraste, PNGs duplicados fora do repo | 1, 10 | S1: fixes da §13 |

---

## 4. Seus feedbacks e direcionamentos

Feedbacks de recrutadores e boas práticas dos workshops (07/12/2026), cruzados com a v1.

### 4.1 Feedbacks recebidos

| Feedback | O que a v1 faz | Decisão para a v2 |
|---|---|---|
| A localização em destaque pode afastar recrutadores (fuso, logística) antes de verem o trabalho | O eyebrow da home diz "LATAM based" (EN) e "Curitiba, BR" (PT), acima do título | Tirar a localização do hero. Se aparecer, que seja no rodapé ou na seção Sobre, enquadrada como vantagem (ex.: experiência com times remotos e globais) |
| O CTA "About me" deveria levar à trajetória profissional antes do lado pessoal | O único botão do hero é "More about me", e a About abre com "amanda, who?" | O CTA principal leva aos cases. A seção Sobre (já integrada à Home) abre com a trajetória e os resultados; o lado pessoal vem depois |

### 4.2 Onde a v1 contraria as boas práticas

| Boa prática | Situação na v1 |
|---|---|
| Posicionamento claro logo na abertura | ❌ "meet the content designer" diz o cargo, não o diferencial nem para quem |
| Frase de valor antes do nome no hero | ❌ Nem nome nem valor: o título é genérico |
| Trabalho e quem você é na primeira rolagem, sem foto enorme do rosto | ❌ Duas fotos grandes ocupam metade do hero; no mobile os cases ficam várias rolagens abaixo |
| Cases acessíveis, sem quebra-cabeça de navegação | 🟡 Cases logo após o hero, mas o link "Work" do menu está quebrado |
| Visuais limpos, uma ideia por visual | 🟡 Antes/depois (02) e árvore de decisão (03) funcionam; prints de guideline e do Slack (01) pedem leitura demais |
| Storytelling invertido: contexto, impacto, abordagem | 🟡 Métrica-âncora logo no início, mas o resultado de negócio fica no fim |
| Métricas destacadas, fora dos parágrafos | ✅ Blocos de métrica e stats em azul. Exceções: 76% → 42,9% e 5 → 2 dias também aparecem dentro do texto |
| Aprendizados no fim (o que funcionou, o que falhou, o que mudaria) | 🟡 "What changed" fala do resultado, não do aprendizado |
| Botão que copia o e-mail | ❌ Só `mailto:` |
| 2–3 cases relevantes | ✅ 3 cases |
| Título limpo, sem cargo inflado | ✅ "Senior Content Designer" |
| Mesma estrutura em todos os cases | ✅ Contexto → métrica → papel → processo → impacto → o que mudou |
| Solução final como protótipo animado ou poucas telas bem acabadas | ❌ Imagens estáticas, nenhum protótipo ou animação |
| Nicho definido (quem fala com todos não fala com ninguém) | ❌ O público-alvo não está claro |
| Provas sociais que o público reconhece | ✅ iF Design Award, EBANX, Méliuz, Caju |

### 4.3 Sinais de IA genérica presentes na v1

Dos 7 sinais da lista, a v1 tem 3:

1. **A palavra especial (#4):** em "meet the **content** designer", a palavra do meio muda para o azul de destaque. É exatamente o padrão descrito.
2. **O eyebrow de caixa alta espaçada acima do título (#7):** "SENIOR CONTENT DESIGNER · LATAM BASED" na home e "CASE 01 · CONTENT OPS · CAJU" nos cases. A v1 não usa o traço, mas usa os rótulos minúsculos e espaçados.
3. **Numeração "01 / 02" (#6), versão parcial:** os cards de case numerados 01, 02 e 03 sem função de navegação.

Não aparecem: borda colorida de um lado só, ponto pulsante, emoji no lugar de ícone, Bebas Neue ou Instrument Serif, paleta bege e laranja.

Também se aproximam do "visual de template": títulos todos em minúsculas, rótulos em mono uppercase por todo lado e nota manuscrita como toque pessoal padrão.

### 4.4 O que muda nas prioridades

- **Posicionamento sobe para o topo.** Sem nicho e frase de valor definidos, nenhum bloco visual pode começar. A tarefa de posicionamento passa a vir antes do moodboard.
- **Hero refeito:** frase de valor → prova (trabalho visível) → CTA para os cases. Sem fotos grandes e sem localização.
- **Template único de case** com resumo de 90 segundos, resultado cedo, 2–3 insights, trade-offs, solução final animada e aprendizados (ver o plano, seção 9).
- **Os 3 sinais de IA genérica viram proibições** nas constraints do design system.
- **Ponto de atenção sobre o Case 02:** um dos workshops comenta que um case de reformulação técnica de arquitetura da informação foi o mais fraco de contar, e o seu Case 02 é desse tipo. Os números dele são fortes (630K+ visualizações, 8% de conversão); a narrativa precisa liderar pela decisão do visitante, não pela taxonomia.

---

## 5. O que as vagas pedem x o que a v1 mostra

Vagas analisadas (07/12/2026): Content Designer na Capital One (fintech, EUA), Senior Content Designer na Fueled (agência, remoto) e UX Copywriter na Bask (SaaS B2B e saúde).

| O que as vagas pedem | Vagas | Evidência na v1 | Situação |
|---|---|---|---|
| Sistemas de conteúdo que escalam: guidelines, terminologia, taxonomia, padrões, governança | As 3 | Case 01 inteiro; taxonomia do Case 02 | ✅ Ponto mais forte |
| Arquitetura da informação, modelos de conteúdo, conteúdo estruturado | Fueled, Bask | Case 02 (taxonomia e IA); Case 03 (arquitetura por ações bloqueadas) | ✅ |
| Perceber quando o problema não é o texto, e sim o produto | Bask | Case 03: o pedido de suporte revelou o problema de dono da conta | ✅ Muito alinhado, mas não narrado assim |
| Testar a linguagem com pesquisa e dados | Bask, Capital One | Teste de leitura às cegas (01); análise do chatbot (03) | ✅ |
| Liderança, mentoria, amadurecer a prática de design | Capital One, Fueled | Programa de 6 meses para 40 designers (01) | ✅ |
| Facilitar workshops e alinhar times | Fueled | Workshops do programa (01) | 🟡 Citado, não mostrado |
| Experiências com IA (conversacional, prompts, conteúdo gerado) | Bask, Capital One | Borô (01); chatbot (03) | 🟡 Existe, sem mostrar o seu julgamento |
| IA no próprio fluxo de escrita, com julgamento humano | Bask | Nada | ❌ Lacuna principal; a v2 e o artigo cobrem |
| Microcopy em fluxos completos: erros, estados vazios, confirmações, onboarding | Bask, Capital One | Edge case do chip de data (02); print de guideline de páginas de feedback (01) | 🟡 Pouco texto de interface real visível |
| Comunicações transacionais (e-mail, push, SMS) | Capital One, Bask | Nada | ❌ |
| Conhecer o negócio e influenciar a estratégia | Capital One | Resultados compartilhados com a Head of Design (01); discovery iniciada por você (03) | 🟡 |
| Trabalho multi-cliente ou de agência | Fueled | Festival de Curitiba como freelancer (02) | 🟡 Não enquadrado como trabalho de cliente |
| Indústrias reguladas e fintech | Bask (desejável), Capital One | EBANX, Méliuz, Caju | ✅ Mas a fintech aparece só na timeline |
| Localização e escrita para vários idiomas e mercados | Bask | Site EN/PT; EBANX em 15+ países | 🟡 Não é argumento explícito |
| Acessibilidade e conteúdo inclusivo | Bask, Capital One | Auditoria de acessibilidade (01) | 🟡 O próprio site da v1 falha em acessibilidade |
| Entender como o frontend implementa o texto | Bask | Você constrói o próprio site em código | 🟡 Invisível hoje; a v2 e o artigo mostram |
| Inglês excelente | Bask | Cases em inglês; um ano de estudos nos EUA | ✅ O texto da v2 precisa ser impecável |
| Trabalho remoto | Fueled | Nada | ❌ Não aparece |

### O que isso decide para a v2

- **Os 3 cases ficam.** O 01 responde às 3 vagas (sistemas). O 03 é quase a descrição da vaga da Bask (linguagem que revela problema de produto e conversa com IA). O 02 responde à Fueled se for contado como trabalho de cliente, liderando pela decisão do visitante.
- **Sem 4º case por enquanto.** A lacuna de IA no fluxo de trabalho é coberta pela página sobre como o site foi construído (com Claude e Paper) e pelo artigo.
- **Mostrar texto de interface de verdade:** antes/depois de microcopy (erros, estados vazios, confirmações) dentro dos cases, como prova de craft.
- **Fintech em destaque:** EBANX, Méliuz e Caju aparecem como prova social na home, não só na timeline.
- **Inglês como idioma principal.** O público é americano; o PT continua como opção.
- **A localização vira vantagem para este nicho.** Agências que contratam na LATAM procuram exatamente isso. Fora do topo da página, mas numa linha de fatos rápidos para recrutadores: remoto, inglês fluente, fuso compatível com os EUA.

---

## 6. Próximos passos do próprio checklist

1. ✅ Identificar a maior lacuna: Visual design (Senior), AI fluency e Growth mindset.
2. ✅ Trazer descrições de vaga do cargo que você quer (3 vagas, 07/12).
3. ✅ Comparar o que a v1 afirma com o que as vagas pedem (seção 5).
4. ⬜ Atualizar um case ou uma seção por vez, seguindo o fluxo por blocos do plano.
