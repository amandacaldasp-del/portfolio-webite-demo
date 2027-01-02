# Especificação — home v2 no ambiente de teste

> **Documento histórico (30/12/2026).** As decisões em vigor estão no `CLAUDE.md`; onde este texto discordar dele, vale o `CLAUDE.md`.

Escrita em 30/12/2026 pela sessão de gerenciamento. Leia junto com o `CLAUDE.md`, que tem as regras de branch, as constraints do design system e a identidade visual.

## O que entra nesta subida

- **Só a home**, em desktop e mobile, em inglês.
- **Três páginas "em breve"** para os cases, nos endereços definitivos.
- Fica para depois: my shelf, as páginas de case, a versão em português e as páginas writing e resume.

## Referência de design

Canvas no Claude Design: https://claude.ai/artifact/VKUJ8aYBtUEGu2bHP2quxn (slug `e5541779-b12a-4d28-ad19-cbb004fd8e43`), página "Alta fidelidade".

- **Home desktop 1440:** quadro "home · desktop 1440 · oficial desde 26/12" (`HomeAboutColunas-j6t2.dc.html`).
- **Home mobile 390:** quadro "home · mobile 390" (`HomeMobile.dc.html`). Está fechado, apesar de o título ainda dizer "em construção".
- Os dois quadros montam o componente `HomeTeste.dc.html` com `about-colunas`, `work-estatico` e `ticker-novo` ligados. Ele importa:
  - `GatoHero`: o nome com o gato;
  - `WorkCards`: com `estatico`, `cartas="brancas"`, `sem-gato` e `escala="nova"`. Selected work é estático, sem carrossel;
  - `About`: em colunas, com experiência;
  - `ExperienceSection`;
  - o ticker "experience and award";
  - `Footer`: com `gato="novo"`, `uma-coluna` e `escala="nova"`.
- Leia cada componente com `read_file` antes de codar. Eles já são HTML, CSS e JavaScript, e o comportamento deve ser portado, não redesenhado. Os valores de cor e tipo estão no [documento de identidade](https://claude.ai/artifact/J3eJNcW9Pe8jGNtd4QJKB4).
- As fotos do sobre mim estão como blobs no canvas (`/_blob/...`). Exporte-as do canvas; se não der, peça os arquivos à Amanda.

## Estrutura de endereços

```
/                      home (EN)
/case-1/index.html     em breve
/case-2/index.html     em breve
/case-3/index.html     em breve
/pt/                   reservado para a versão em português (nada nesta subida)
/css/tokens.css        todos os tokens (cor, tipo, espaço, motion, breakpoints)
/css/…                 demais folhas
/js/…                  scripts dos componentes
/assets/img/, /assets/fonts/
```

- **Nomes genéricos de case** (`case-1`, `case-2`, `case-3`), decididos pela Amanda para poder trocar o conteúdo sem mudar o endereço. A ordem segue os cards da home: o primeiro card leva a `/case-1/`, e assim por diante.
- **Página "em breve":** header e footer da home, `h1` "coming soon" com uma linha curta e um link de volta para a home. Usa os mesmos componentes e tokens.
- **Português depois, em `/pt/`, com os mesmos caminhos** (`/pt/case-1/`). O Umami separa os acessos de cada idioma pelo caminho.
- Os arquivos da v1 que estão na branch `v2` (`About.html`, `Case-*.html`, `styles.css`, `lang.js` e o `index.html` antigo) saem. A v1 continua intacta na `main`. O `CNAME` fica.

## Idioma

- Toda página com `<html lang="en">`.
- O switch en/pt fica no header, no fim do menu, com o atributo `hidden`. Ele é um link (`<a href="/pt/">`) para a página equivalente no outro idioma, com o visual do switch da identidade, e não um botão que troca o texto na mesma página.
- Nada de classes `.en` / `.pt` nem `lang.js` na v2.

## Menu

Só entram no menu links que levam a uma página que existe. Os outros ficam no código, com o atributo `hidden`, como o switch:

- **work:** visível, leva a `#work` na home.
- **resume:** visível, abre o PDF do currículo (o mesmo link do footer).
- **my shelf e writing:** com `hidden` até as páginas existirem. Para ligar, basta tirar o atributo, sem mexer no layout.

Os links escondidos já apontam para os endereços definitivos (`/my-shelf/` e `/writing/`).

## Umami

O script fica em todas as páginas, com a tag da versão:

```html
<script defer src="https://cloud.umami.is/script.js"
  data-website-id="2cceb785-7c5a-4430-b3f3-7381e4cdf70a"
  data-domains="amandacaldas-p.com.br"
  data-tag="v2"></script>
```

- `data-domains` faz o preview não contar visitas. O tracking só aparece depois do go-live.
- Eventos com `data-umami-event`, no mesmo padrão da v1: `case_card_click` (com `data-umami-event-case="case-1"` etc.), `copy_email_click`, `resume_click`, `linkedin_click`.

## Cloudflare

- Worker `portfolio-v2`, production branch `v2`, com builds para outras branches ligados. O endereço de teste é `portfolio-v2.amandacaldas-p.workers.dev`, protegido por Access. Cada branch `v2/<bloco>` ganha seu próprio preview.
- Crie um `wrangler.jsonc` na raiz para servir o site estático:

```jsonc
{
  "name": "portfolio-v2",
  "compatibility_date": "2026-12-30",
  "assets": { "directory": "./" }
}
```

- Crie também um `.assetsignore` na raiz, para que os documentos de trabalho não sejam servidos: `docs/`, `*.md`, `wrangler.jsonc`, `.git`, `.github`.
- Confira no primeiro preview se o build passou e se `/case-1/` abre.

## Decisões que já valem

- **Motion:** porte as animações como estão no canvas. O que passa de 500 ms (o gato do hero e as ilustrações dos cards) fica registrado no styleguide como exceção de ilustração, até a Amanda decidir se encurta. Tudo respeita `prefers-reduced-motion`.
- **Fontes:** sirva Bowlby One SC, Familjen Grotesk e Archivo dos próprios arquivos (woff2 em `/assets/fonts/`, as três são OFL). Use só os pesos que a home usa.
- **Sem JavaScript:** a home é legível sem JS. Os estados finais (o gato dormindo, o nome azul) estão no HTML.

## Como entregar

1. Branch `v2/home`, saindo de `v2`. Nunca `main`.
2. Commits pequenos, por bloco: tokens → componentes globais → seções da home → páginas "em breve" → Cloudflare.
3. Antes do PR, confira a home em 320, 390, 768, 1024 e 1440 px; com reduced motion; sem JavaScript; e no Lighthouse (desempenho e acessibilidade).
4. PR para `v2`, bem descrito, porque cada PR é um parágrafo do artigo de lançamento.
5. No fim da sessão, escreva a entrada do dia no `DEVLOG.md`.
