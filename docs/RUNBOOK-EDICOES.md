# Runbook — Edições do Encontro Brasileiro de Direitos Humanos e Empresas

Este site deixou de ser uma landing page pré-evento e passou a ser o **site oficial perene** do Encontro, com acervo de edições. Este documento explica como operar o ciclo de cada edição sem retrabalho e sem deixar o site com cara de "evento vencido".

---

## 1. Princípios

1. **Fonte única**: tudo o que muda de uma edição para outra está em `src/data/editions.ts` (`NEXT_EDITION` e `EDITIONS`). Hero, Navbar, recap, acervo, FAQ, bloco de parceria, Footer e metadados leem desse arquivo.
2. **Sem dado, sem bloco**: campo sem confirmação oficial fica `null` e a UI esconde o bloco. Nunca preencha com estimativa, número "previsto" ou arredondado.
3. **Números só derivados**: os números da edição são contados a partir dos dados publicados (ex.: `AGENDA_STATS` em `src/data/agenda.ts`). Público presente e número de empresas só entram com dado oficial da comunicação, com a fonte registrada no campo `source`.
4. **Fotos rotuladas pelo que mostram**: fotos dos Diálogos (etapas preparatórias) nunca são apresentadas como fotos do Encontro. Fotos da Cinemateca não são fotos do evento.
5. **Anti-obsolescência**: a contagem regressiva só aparece se `NEXT_EDITION.startsAt` existir **e** estiver no futuro. Ao zerar, ela some sozinha.

---

## 2. Estrutura canônica da home (`/`)

Padrão oficial de seções para os sites de evento, definido pela comunicação. A ordem do menu (Navbar) é a mesma da página: ler o menu da esquerda para a direita = rolar a página.

| # | Bloco | Componente(s) | Âncora | Observação |
|---|---|---|---|---|
| 1 | O que é o evento e o que ele entrega | `Hero`, `About`, `Deliverables` | `#hero`, `#sobre`, `#o-que-entrega` | H1 = marca do evento (não a edição). Selo e CTA leem a fase de `NEXT_EDITION`. |
| 2 | Sobre a última edição | `LastEdition`, `ResultsBento` (resultados de comunicação, bento com modal) | `#primeira-edicao`, `#resultados` | Tema, data, local, setores, números (derivados ou ocultos), vídeo memória (oculto se null). Bento de resultados logo após o recap.|
| 3 | Palestrantes e empreendedores | `SpeakersShowcase` (inclui a faixa do acervo `EditionsTimeline`), `EntrepreneurArea` | `#quem-passou`, `#empreendedores` | Carrossel de palestrantes da última edição, depois a área de empreendedores.
| 4 | Chamada para ser parceiro | `PartnerBand` | — | Faixa curta com âncora para `#seja-parceiro`. |
| 5 | Sobre o Pacto | `PactoGlobal`, `Organizers variant="home"` | `#pacto-global`, `#realizacao` | Pacto Global – Rede Brasil + realizadores, co-realizadores e patrocinadores da edição anterior. |
| 6 | Galeria | `Gallery` | `#galeria` | Fotos do Encontro atrás de `EDITIONS[n].gallery` (null = oculto). Fotos dos Diálogos em bloco separado e rotulado. |
| 7 | Redes sociais | `Social` | `#redes` | Oculta enquanto `SOCIAL_LINKS` (`src/data/social.ts`) estiver vazio. |
| 8 | FAQ | `Faq` | `#faq` | Dados em `src/data/faq.ts`. |
| 9 | Seja parceiro | `Sponsorship` | `#seja-parceiro` | Por que apoiar + contato de parcerias (mailto) + "Quero ser avisado(a)" como ação secundária. Sem backend. |
| — | Rodapé | `Footer` | — | |

A composição está em `src/pages/HomePage.tsx`; os itens do menu, em `src/components/Navbar.tsx` (`HOME_ITEMS`). Ao adicionar ou remover um bloco, atualize os dois e esta tabela.

---

## 3. Rotas

| Rota | O que mostra | Arquivo |
|---|---|---|
| `/` | Home perene (estrutura canônica acima) | `src/pages/HomePage.tsx` |
| `/edicoes` | Índice do acervo: próxima edição + edições realizadas | `src/pages/EditionsPage.tsx` |
| `/2026` | Página da 1ª edição (acervo): programação, palestrantes, empreendedores, Diálogos, local, parceiros e CTA da próxima edição | `src/pages/Edition2026Page.tsx` |
| qualquer outra | Redireciona para `/` | `src/App.tsx` |

- Roteador sem dependência em `src/router.tsx` (`usePath`, `navigate`, `<Link>`). Âncoras no formato `/#secao` ou `/2026#secao`.
- **Links antigos** (`/#/programacao`, `/#/palestrantes`, `/#/empreendedores`, `/#/dialogos`, `/#/local`, `/#/atracoes`, `/#/organizadores`) são redirecionados para a seção equivalente em `/2026`. `#/sobre`, `#/patrocinio` e `#/contato` ficam na home. Mapa em `LEGACY_HASH_TARGETS` (`src/App.tsx`).
- `vercel.json` tem um rewrite SPA que não captura `/assets`, `/identity`, `/ods` nem arquivos com extensão.
- Título, description, canonical e Open Graph são atualizados por rota em `src/lib/useDocumentMeta.ts`. O `index.html` traz os valores da home para robôs que não executam JavaScript. Recomendação futura: pré-renderizar `/edicoes` e `/2026` para que o HTML inicial já traga os metadados corretos.

---

## 4. Como virar a fase da próxima edição

Todas as mudanças abaixo são em `src/data/editions.ts`, salvo indicação.

### Fase 1 — Em preparação (estado atual)
```ts
date: null, venue: null, startsAt: null, status: "em-preparacao"
```
- Site mostra "2ª edição · 2027 · data a anunciar", CTA **"Quero ser avisado(a)"**, sem contagem.
- Pendência: trocar `interestUrl` pelo formulário de interesse da 2ª edição (TODO no arquivo).

### Fase 2 — Data confirmada
1. Preencher `date` (por extenso, ex.: `"12 de agosto de 2027"`) e `startsAt` (ISO com fuso, ex.: `"2027-08-12T09:00:00-03:00"`).
2. Preencher `venue` quando o local estiver confirmado (`{ name, city, address }`); pode seguir `null`.
3. `status: "data-confirmada"`.
4. A contagem regressiva aparece sozinha no Hero.
5. Atualizar `index.html` (FAQ do JSON-LD: pergunta "Quando e onde será a 2ª edição?") e `public/llms.txt` / `public/llms-full.txt`.

### Fase 3 — Inscrições abertas
1. `interestUrl` → URL do formulário de inscrição.
2. `status: "inscricoes-abertas"` → CTAs passam a dizer **"Inscreva-se"** e o FAQ "Como faço para participar?" muda de texto automaticamente.
3. Atualizar o FAQ do JSON-LD em `index.html`.

### Fase 4 — Ao vivo (dia do evento)
- Não há fase própria: a contagem some sozinha quando `startsAt` passa.
- Se houver transmissão, criar a página da edição antes (ver seção 5) e destacar o link no Hero.

### Fase 5 — Realizada (dia seguinte ao evento)
1. Mover a edição para o topo de `EDITIONS` com `status: "realizada"` e os campos completos (ver seção 5).
2. Criar a nova `NEXT_EDITION` (3ª edição) em "em-preparacao", com `date`, `venue` e `startsAt` nulos.
3. Seguir o **checklist pós-evento** (seção 7).

---

## 5. Como criar a página de uma nova edição

Exemplo para 2027:

1. **Dados**: adicionar o objeto da edição no início de `EDITIONS` (`slug: "2027"`, `path: "/2027"`, tema, data, horário, local, `summary`). Campos sem dado = `null`.
2. **Programação e palestrantes**: criar `src/data/agenda-2027.ts` e `src/data/speakers-2027.ts` no mesmo formato de `agenda.ts` e `speakers.ts`, e derivar os números da mesma forma que `AGENDA_STATS`. Os componentes `Agenda` e `Speakers` hoje leem os dados de 2026 diretamente; para a 2ª edição, passe os dados por props (ajuste pequeno e recomendado).
3. **Página**: criar `src/pages/Edition2027Page.tsx` a partir de `Edition2026Page.tsx`.
4. **Rota**: adicionar `"/2027"` em `ROUTES` (`src/router.tsx`) e o caso em `CurrentPage` (`src/App.tsx`).
5. **Menu**: `EDITION_ITEMS` na Navbar usa `LATEST_EDITION`; revise se os itens fazem sentido para a nova edição.
6. **SEO**: novo `Event` no JSON-LD de `index.html` (com `superEvent` apontando para a `EventSeries` e incluído em `subEvent`), nova `<url>` em `public/sitemap.xml`, atualização de `llms.txt` e `llms-full.txt`.
7. A home passa a mostrar a nova edição no recap automaticamente (`LATEST_EDITION = EDITIONS[0]`). Revise rótulos fixos com "1ª edição" na Navbar (`HOME_ITEMS`), em `Organizers` (`COPY.home`).

---

## 6. Onde ficam fotos, vídeo e números

| Conteúdo | Onde | Observação |
|---|---|---|
| Fotos do Encontro realizado | `src/assets/edicoes/<ano>/` + `EDITIONS[n].gallery` | `{ src, alt, credit }`. Alt descreve a cena; crédito do fotógrafo quando houver. Comprimir para ~200–300 KB (2200 px, JPEG ~75). |
| Fotos dos Diálogos | `src/assets/dialogos/` + `src/data/gallery.ts` | Sempre rotuladas como "Diálogo Regional/Nacional". Nunca como Encontro. |
| Vídeo memória | `EDITIONS[n].memoryVideo` | `{ youtubeId, title }` — só o ID (trecho depois de `v=`). Renderizado com `youtube-nocookie.com`. |
| Números | `EDITIONS[n].numbers` | `{ value, label, source }`. Derivados dos dados ou informados oficialmente (registrar a fonte). |
| Capa do card no acervo | `EDITIONS[n].coverImage` | Hoje é o key visual da 1ª edição (`/identity/kv.png`). |
| Redes sociais | `src/data/social.ts` (`SOCIAL_LINKS`) | Só URLs oficiais enviadas pela comunicação. |

---

## 7. Checklist pós-evento

- [ ] Mover a edição para `EDITIONS` com `status: "realizada"` e criar a nova `NEXT_EDITION`.
- [ ] Revisar a copy da página da edição para o **passado** ("participaram", "a programação contou com"; remover "confirmados", "garanta", "inscreva-se").
- [ ] Subir a galeria oficial (`gallery`) com alt e crédito.
- [ ] Inserir o vídeo memória (`memoryVideo`).
- [ ] Inserir números oficiais (`numbers`, com `source`) — nada estimado.
- [ ] Atualizar `index.html`: título/description se necessário, `Event` da edição no JSON-LD (para evento realizado conforme planejado, `eventStatus` continua `EventScheduled`; nunca `EventCancelled`), FAQ do JSON-LD.
- [ ] Atualizar `public/sitemap.xml` (`lastmod` e nova URL) e `public/llms.txt` / `public/llms-full.txt`.
- [ ] Atualizar o mapa de links antigos em `src/App.tsx`, se a home mudar de seções.
- [ ] `npm run build` e `npm run lint` sem erros; conferir `/`, `/edicoes` e a página da edição.

---

## 8. Pendências e inconsistências registradas (dez/2026)

- **Nomenclatura**: o nome canônico é **"Encontro Brasileiro de Direitos Humanos e Empresas"**. O Hero antigo dizia "I Fórum Brasileiro", e a Concept Note usa "I Fórum Brasileiro de Direitos Humanos e Empresas". O site foi unificado em "Encontro"; confirmar com a comunicação se "Fórum" deve ser abandonado também nos materiais.
- **Realização**: os logos da 1ª edição listam a **ADHE** como "Realização" e o Pacto Global como "Correalização", enquanto o JSON-LD e os textos tratam o **Pacto Global – Rede Brasil** como organizador. Confirmar a forma oficial de crédito.
- **CEP da Cinemateca**: a seção Local usa `04021-070`; o JSON-LD antigo usava `04029-070`. O `postalCode` foi retirado do JSON-LD até a confirmação.
- **Contagem de empreendedores**: o texto antigo dizia "7 iniciativas", mas há 8 cadastradas. O texto agora usa a contagem dos dados.
- **Formulário de interesse**: `interestUrl` ainda é o formulário da 1ª edição (TODO para a comunicação).
- **Contato de imprensa**: não há contato dedicado; o FAQ indica `rsvp@pactoglobal.org.br` (TODO).
- **Redes sociais**: nenhuma URL oficial no código; a seção fica oculta até a comunicação enviar.
- **Fotos do Encontro de 04/08/2026 e vídeo memória**: inexistentes no repositório; os blocos estão ocultos (`gallery: null`, `memoryVideo: null`).
- **Público e número de empresas da 1ª edição**: sem dado oficial; não exibidos.

---

Nota: elaborado com apoio de IA, revisar antes de finalizar.


---

## 9. Abrir a 2ª edição (2027): o que muda no código

A página de cada edição realizada é um único template (`src/pages/EditionPage.tsx`) que lê o registro da edição em `EDITIONS`. Não existe mais uma página por ano.

1. **Encerre a 1ª edição** em `EDITIONS`: mantenha o registro, com `numbers`, `memoryVideo` e `gallery` preenchidos, e liste em `blocks` só o conteúdo que existe de fato.
2. **Crie o registro da 2ª edição** em `EDITIONS` (`slug: "2027"`, `path: "/2027"`), com `blocks: []` até ter o conteúdo. Os blocos de palestrantes, empreendedores, atrações, diálogos, local e organizadores só aparecem quando a edição os declarar.
3. **Atualize `NEXT_EDITION`** para a 3ª edição (ou para a fase de inscrição da próxima).
4. A rota `/2027` existe assim que o registro está em `EDITIONS`: `src/router.tsx` reconhece qualquer caminho de edição cadastrada. Antes disso, `/2027` cai na home.
5. Os dados de conteúdo ainda são compartilhados (`speakers.ts`, `agenda.ts`, `faq.ts`). Quando a 2ª edição tiver palestrantes próprios, mover esses dados para uma pasta por edição antes de declarar o bloco.
