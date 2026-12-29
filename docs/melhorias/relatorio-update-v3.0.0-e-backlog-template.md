# Relatório de Caso Real (`v2.5.0 → v3.0.0`) e Backlog de Evolução (`v3.1.0`) — `template-tcc-ifs-latex`

> **Finalidade:** Documentar a experiência real da IA ao executar a skill `template_updater` sobre o TCC `project-tcc` (`v2.5.0 → v3.0.0`) e especificar o backlog de correções de bugs, melhorias de UX e novas funcionalidades (`v3.1.0`) a serem implementadas no repositório oficial **`template-tcc-ifs-latex`** e depois trazidas de volta via `make update`.  
> **Data:** 29 de dezembro de 2026  
> **Regra de origem:** Nenhum arquivo da Zona 1 foi alterado localmente neste projeto; todas as correções abaixo pertencem ao repositório geral do template.

---

## 1. Links de Handoff IA → IA (Caso Real de Atualização)

Para que outra IA atuando no repositório `template-tcc-ifs-latex` inspecione a conversa completa, os outputs das ferramentas e todas as decisões tomadas com o autor:

- **Conversa no Antigravity:** [Caso Real: Atualização Template v2.5.0 → v3.0.0 no project-tcc](conversation://a2c1e7bf-d079-4f89-b420-1e262321364e)
- **Logs locais da sessão (leitura direta por outra IA):**
  - Compacto: `C:\Users\joseg\.gemini\antigravity\brain\a2c1e7bf-d079-4f89-b420-1e262321364e\.system_generated\logs\transcript.jsonl`
  - Completo: `C:\Users\joseg\.gemini\antigravity\brain\a2c1e7bf-d079-4f89-b420-1e262321364e\.system_generated\logs\transcript_full.jsonl`
- **Contexto do teste real:**
  - Repositório alvo: `c:\Projetos\latex\project-tcc`
  - Transição: `2.5.0` → `3.0.0` (histórico Git independente, `hasSharedHistory: false`)
  - Branch original: `feat/slides-defesa` (mantida intacta)
  - Branch isolada criada: `chore/template-update-v3.0.0`
  - Tag de backup pré-update: `backup/pre-update-20261229-142051`
  - Escopo aplicado: Zona 1 completa (28 atualizações, 37 criações, 13 inalterados, 4 entradas anexadas ao `.gitignore`, incluindo `src/config.tex`) + Migração assistida da Zona 2 (`src/metadados.tex`, `src/main.tex`, `src/pre-textuais/*`, `slides/apresentacao.tex`, `docs/banca/banca.json`, `AGENTS.md`, `GEMINI.md`, `.vscode/settings.json`, `src/README.md`, `README.md`).

---

## 2. Relato de Experiência da IA ao Executar `.agents/skills/template_updater/SKILL.md`

### 2.1. O que funcionou com excelência (manter)
- **Segurança da arquitetura em 3 Zonas (`template-manifest.json`):** tolerância a `onlyBootstrapDirty: true` (3 arquivos legítimos de bootstrap), criação automática de tag `backup/pre-update-*`, isolamento em branch `--branch` e validação `sacredIntact: true` com **zero perda autoral** (6 capítulos, 24.284 palavras textuais, 32 flutuadores, 42 referências e pasta `resources/` preservados integralmente).
- **Comparativo real de impacto (`configImpactComparison`):** compilação automática antes/depois de `src/config.tex` retornou `93 → 93 páginas` (`deltaPages: 0`), `32 → 32 flutuadores` (`floatsShifted: []`), `Underfull \vbox: 0 → 0`, `Overfull \vbox: 0 → 0`, `Overfull \hbox: 3 → 3` e recomendação `KEEP`.
- **Retrocompatibilidade e detecção inteligente em `check.js` e `build_portal.js`:** `acronymsAudit` detectou automaticamente `src/main.tex` antes da migração e passou a ler `src/pre-textuais/siglas.tex` logo após a modularização da Zona 2, sem exigir intervenção manual.
- **Auditoria bibliográfica online (`check_refs.js --strict`):** validou as 42 referências com suporte a CrossRef/OpenAlex/DataCite/arXiv + BDTD e Oasisbr do IBICT (`0` retratadas, `0` `DOI_MISMATCH`, `0` `DOI_NOT_FOUND`, `0` `METADATA_DRIFT`, `9 VERIFIED`, `5 VERIFIED_BY_TITLE`, `8 PREPRINT_WARNING`, `20 UNVERIFIABLE`, `exitCode: 0`).
- **Auditoria de slides (`check_slides.js --strict`):** validou o vínculo `\carregarmetadadostcc{../src/metadados.tex}` com `usesSharedMetadata: true`, `divergences: []`, `0` erros de compilação e diagnóstico exato dos 6 slides sem `\slidefonte{...}`.
- **Paridade pós-update:** ao rodar `node scripts/update_template.js --dry-run --no-fetch --json` após toda a migração, o resultado confirmou `localVersion: "3.0.0"`, `upToDate: true`, `toUpdate: []`, `toCreate: []` e `gitignoreToAppend: []` (86/115 arquivos de `upstream/main` idênticos byte a byte; 68/68 da Zona 1 idênticos).

### 2.2. Nota operacional sobre Sandbox Windows (Antigravity)
- No Windows, dentro do sandbox padrão do Antigravity:
  1. `git tag` falha com `Permission denied` ao tentar criar `.git/refs/tags/backup/pre-update-*.lock`.
  2. Binários do MiKTeX (`pdflatex`, `latexmk`, `biber`, `kpsewhich`, `pdftotext`, `pdftoppm`, `pdfcrop`) retornam `exitCode: 3221226505` (fazendo inclusive o `doctor.js` relatar pacotes como ausentes quando rodado em sandbox).
  3. `check_refs.js` exige rede para consultar bases externas.
- **Recomendação para `.agents/skills/template_updater/SKILL.md`:** incluir uma nota curta orientando agentes no Windows a executar `--sync-infra --branch --verify`, `doctor.js` (para checagem real do MiKTeX), `make build`/`slides`/`portal` e `check_refs.js` fora do sandbox quando esses bloqueios ocorrerem.

---

## 3. Backlog de Correções de Bugs e UX (`v3.0.x` / `v3.1.0`)

### `[BUG-01]` `scripts/banca.js` (linha ~250) — Perda de `\...scholar` e metadados de defesa no `banca init`
- **Problema observado:** ao executar `node scripts/banca.js init`, o script gravou `links: { lattes, orcid, scholar: '', homepage: '' }`, descartando `\bancadoisscholar{https://scholar.google.com/citations?user=3IyLRdkAAAAJ}` já preenchido em `src/metadados.tex`. Também deixou `defesa.data`, `defesa.horario` e `defesa.local` vazios.
- **Solução técnica proposta:**
  - Extrair `${prefix}scholar` (e `${prefix}site`/`homepage`, se suportado) de `src/metadados.tex` durante o `init`.
  - Extrair os metadados da defesa (`\defesastatus`, `\localdefesa`, e os novos `\datadefesa`, `\horariodefesa`, `\modalidadedefesa`, `\linkdefesa`, `\notadefesa` da `[FEAT-01]`) para o bloco `"defesa"` do `banca.json`.
  - Espelhar esses campos bidirecionalmente no subcomando `sync`.

### `[BUG-02]` `scripts/build_portal.js` (linhas ~528, ~530–531 e ~1907–1911) — Falso badge `"Aprovado:"` e `localDefesa` ignorado no HTML
- **Problema observado:**
  - Na linha `1907`, `if (meta.dataAprovacao)` tem precedência sobre `meta.defesaStatus`: se o aluno preenche a data da defesa em `\dataaprovacao` sem `\underline`, o Portal Web força o badge `"Aprovado: <data>"` mesmo quando `\defesastatus` é `Agendada`.
  - Na linha `528`, `meta.localDefesa` é extraído de `src/metadados.tex`, mas **nunca** é renderizado em nenhuma função HTML do Portal.
- **Solução técnica proposta:**
  - Tratar `defesaStatus` como fonte primária de estado (`Em elaboração` | `Agendada` | `Aprovado`). Só exibir o rótulo `"Aprovado"` quando `defesaStatus` indicar aprovação (ex.: `/aprovad/i`) ou estiver vazio com `dataAprovacao` preenchida sem `\underline`.
  - Renderizar `localDefesa` (e os demais dados de sessão da `[FEAT-01]`) no cabeçalho/cartão da defesa do Portal Web.

### `[UX-01]` `scripts/banca.js` (linhas ~186–188) — Esqueletos duplicados em `docs/banca/`
- **Problema observado:** o projeto já possuía dossiês completos em `docs/banca/` nomeados por docente (`orientador-diego-armando-de-oliveira-meneses.md`, `avaliador-01-juno-vitorino-saraiva.md`, `avaliador-02-jose-solenir-lima-figueredo.md`). Ao rodar `banca init`, o script criou esqueletos vazios paralelos (`orientador.md`, `banca1.md`, `banca2.md`).
- **Solução técnica proposta:**
  - Antes de criar `${fileId}.md`, inspecionar arquivos `.md` existentes em `docs/banca/` (exceto `README.md`) buscando correspondência por nome/papel.
  - Associar o caminho existente em campo opcional `"dossie"` no `banca.json` e **não** gerar esqueleto duplicado a menos que `--force` seja passado.

### `[UX-02]` `scripts/update_template.js` (linha ~510) — Falso alerta `OPTIONAL` de `declaracao-ia`
- **Problema observado:** o TCC já adota a **própria recomendação padrão** da `v3.0.0` (Declaração de Uso de IA no final de `src/capitulos/03-metodologia.tex`, citando `\cite{brasil2026cne1}` / Resolução CNE/CP nº 1/2026). Mesmo assim, `--dry-run` continua emitindo aviso `OPTIONAL` sugerindo `src/pre-textuais/declaracao-ia.tex`, pois só checa `src/main.tex` e a existência do arquivo pré-textual.
- **Solução técnica proposta:** antes de emitir o finding, verificar também ocorrências de `brasil2026cne1` ou menção à `Resolução CNE/CP nº 1/2026` / `Declaração de Uso de IA` em `src/capitulos/*.tex`.

### `[UX-03]` `scripts/update_template.js` — Cobertura completa de `assistedFindings` e detecção de duplicidades/legados
- **Problema observado:** durante a auditoria manual pós-update, foram encontrados 5 pontos que o `update_template.js` ainda não sinalizou em `assistedFindings`:
  1. Ausência de `"**/public/**"` em `latex-workshop.latex.watch.files.ignore` no `.vscode/settings.json`.
  2. `src/README.md` desatualizado e com acentuação corrompida (mojibake).
  3. Script legado `scripts/verify_abnt.js` ainda presente após adoção de `scripts/check.js`.
  4. Duplicação silenciosa entre `resources/guias/guia-*.md` (projetos antigos) e os 10 arquivos criados via `createIfMissing` em `docs/guias/`.
  5. Arquivo morto `src/pre-textuais.tex` remanescente após o usuário modularizar para `src/pre-textuais/*.tex` em `src/main.tex`.
- **Solução técnica proposta:** adicionar verificações não destrutivas em `assistedFindings` para cada um desses 5 itens, sempre com recomendação clara e nunca apagando arquivos sem consentimento.

### `[UX-04]` `template-manifest.json` — Incluir `slides/README.md`
- **Problema observado:** `slides/README.md` existe em `upstream/main`, mas ficou ausente de `zones.infra` e `zones.createIfMissing`, sendo o único arquivo documental útil não entregue no update.
- **Solução técnica proposta:** adicionar `"slides/README.md"` em `zones.infra.paths` (ou `zones.createIfMissing.paths`).

### `[UX-05]` Relatório Final Contextual Pós-Update ("O que revisar agora no seu TCC") em `update_template.js` + `template_updater/SKILL.md`
- **Problema observado:** após um update bem-sucedido, o usuário precisa saber com clareza o que **ele** deve revisar/preencher a seguir (sem ser bombardeado por ruído se já tiver tudo pronto).
- **Solução técnica proposta:** emitir um bloco curto e dinâmico ao final do `--sync-infra` / `--verify` (e espelhado no Passo 4 do `SKILL.md`), **somente** para pendências reais detectadas:
  - Campos vazios ou placeholders (`\underline`, `\localdefesa{}`, `\autororcid{}`, `\linkartefato` comentado) em `src/metadados.tex`, sugerindo editar ou rodar `/setup_tcc`.
  - Divergência de ano/data entre `\data` / `\dataaprovacao` em `src/metadados.tex` e `\date` em `slides/apresentacao.tex`.
  - Estado da banca: se `docs/banca/banca.json` não existir ou tiver `publicacoesChave: []`, exibir o fluxo curto: `make banca init` → `make banca fetch` → *(opcional)* `import-lattes` → `make banca sync`.
  - Oferta de limpeza de `src/pre-textuais.tex` legado após modularização validada.
  - Omitir integralmente o bloco caso nenhuma pendência seja detectada.

---

## 4. Backlog de Novas Funcionalidades (`v3.1.0`) — Defesa, Nota, Sala Virtual/Presencial e Kit de Compartilhamento Social

### `[FEAT-01]` Novos Metadados da Defesa e Nota Final
**Arquivos-alvo:** `src/metadados.tex`, `src/config.tex`, `slides/tema-ifs.sty`, `scripts/banca.js`.

- **Novas macros em `src/metadados.tex`:**
  ```latex
  \datadefesa{07 de janeiro de 2027}        % Data por extenso ou DD/MM/AAAA
  \horariodefesa{20h}                         % Horário (ex.: 20h, 19h30)
  \modalidadedefesa{Online}                   % Online | Presencial | Híbrida
  \localdefesa{Google Meet}                   % Já existente: ex. Google Meet ou Auditório Campus Lagarto -- Sala 04
  \linkdefesa{https://meet.google.com/...}    % Opcional: URL https:// da sala (Online/Híbrida)
  \notadefesa{}                               % Opcional: ex. 9,8 ou 10,0 (exibida apenas com \defesastatus{Aprovado})
  ```
- **Suporte seguro no LaTeX:**
  - `src/config.tex`: registrar no-ops/armazenadores seguros para todas as novas macros (preservando retrocompatibilidade total com projetos sem essas linhas).
  - `slides/tema-ifs.sty`: em `\carregarmetadadostcc`, consumir as novas macros e permitir compor `\date` automaticamente a partir de `\datadefesa` + `\horariodefesa` quando o autor não sobrescrever `\date` manualmente nos slides.
- **Schema expandido em `docs/banca/banca.json`:**
  ```json
  "defesa": {
    "status": "Agendada",
    "data": "2027-01-07",
    "horario": "20:00",
    "modalidade": "Online",
    "local": "Google Meet",
    "link": "https://meet.google.com/fyp-iidv-xpr",
    "nota": ""
  }
  ```

### `[FEAT-02]` Banner e Cartão de Defesa/Aprovação no Portal Web 2.0
**Arquivos-alvo:** `scripts/build_portal.js`, `web/template.html`.

Comportamento dinâmico guiado por `\defesastatus`:
- **`Em elaboração`:** exibe fase (`TCC 1` / `TCC 2`) e status discreto, sem mostrar campos de sala/nota vazios.
- **`Agendada`:** exibe cartão/banner de destaque com **Data**, **Horário**, **Modalidade** (`Online`, `Presencial` ou `Híbrida`), **Local/Sala** e botão CTA **"Acessar Sala da Defesa (Meet) ↗"** (apenas quando `\linkdefesa` for URL `https://` válida).
- **`Aprovado`:** exibe badge de aprovação, data efetiva da defesa/aprovação e **Nota da Defesa** em destaque visual elegante (quando `\notadefesa` estiver preenchida), ocultando automaticamente o CTA da sala ao vivo.

### `[FEAT-03]` Kit de Compartilhamento Social da Defesa / Aprovação (PNG + Textos Copiar & Colar)
**Arquivos-alvo:** `scripts/build_share_card.js` (novo, invocado por `make portal` / `scripts/build_portal.js`), `web/template.html`.

1. **Geração automática de imagens PNG (zero dependências pesadas — SVG/HTML renderizado via PyMuPDF ou Playwright já existente no ambiente):**
   - `public/convite-defesa-feed.png` (`1200×630` — ideal para **LinkedIn**, preview de link no **WhatsApp** e Open Graph opcional durante `Agendada`).
   - `public/convite-defesa-story.png` (`1080×1920` — ideal para **Status do WhatsApp** e **Instagram Stories**).
   - **Dois layouts automáticos conforme `\defesastatus`:**
     - **Modo Convite (`Agendada`):** identidade visual do IFS, selo `"CONVITE • DEFESA DE TCC"`, título do trabalho, autor, orientador, banca examinadora, bloco de destaque com **Data, Horário, Modalidade e Local/Sala** (ex.: link curto do Meet se Online/Híbrida ou Campus/Auditório/Sala se Presencial) e QR Code opcional apontando para a sala virtual ou para o Portal Web.
     - **Modo Aprovação (`Aprovado`):** identidade visual do IFS, selo `"TCC APROVADO"`, título, autor, orientador, banca examinadora, selo opcional de destaque **`Nota: <notadefesa>`** (quando preenchida) e chamada/QR Code para leitura da monografia, slides e artefatos no Portal Web.
2. **Central "Compartilhar" no Portal Web (`web/template.html`) + arquivo `public/kits-compartilhamento.md`:**
   - Botão/modal **"Compartilhar Defesa"** no Portal Web contendo:
     - Pré-visualização das imagens `Feed (1200×630)` e `Story/Status (1080×1920)` com botões de download direto.
     - Suporte a `navigator.share` em dispositivos móveis (quando disponível).
     - **3 caixas com botão "Copiar texto" (1 clique)** geradas automaticamente para os modos `Agendada` e `Aprovado`:
       1. **WhatsApp (grupos e contatos):** mensagem convidativa (ou de celebração pós-defesa) com título, data, horário, modalidade, local/sala ou link clicável do Meet + link do Portal Web.
       2. **Status do WhatsApp / Instagram Stories:** legenda curta de 2–3 linhas para acompanhar o PNG vertical `1080×1920`.
       3. **LinkedIn (publicação profissional/acadêmica):** texto estruturado com contextualização do problema, síntese do método e principais resultados (extraídos de `src/pre-textuais/resumo.tex`), créditos ao orientador e à banca, nota final (se `Aprovado` + `\notadefesa`), links dos artefatos/Portal Web e hashtags.

---

## 5. Resumo Priorizado de Execução no `template-tcc-ifs-latex`

| Prioridade | ID | Escopo | Impacto |
| :---: | :---: | :--- | :--- |
| P0 | `BUG-01` | `scripts/banca.js` | Corrige perda de `\...scholar` e metadados de defesa no `init`/`sync` |
| P0 | `BUG-02` | `scripts/build_portal.js` | Corrige falso badge `"Aprovado:"` e passa a renderizar `localDefesa` |
| P1 | `FEAT-01` | `metadados.tex` + `config.tex` + `tema-ifs.sty` + `banca.js` | Adiciona `\datadefesa`, `\horariodefesa`, `\modalidadedefesa`, `\linkdefesa`, `\notadefesa` |
| P1 | `FEAT-02` | `build_portal.js` + `web/template.html` | Cartão/banner dinâmico da defesa (Meet/Presencial) e nota de aprovação |
| P1 | `FEAT-03` | `build_share_card.js` + `build_portal.js` + `web/template.html` | PNGs `1200×630` e `1080×1920` + textos copiar/colar (WhatsApp, Status, LinkedIn) |
| P2 | `UX-01` | `scripts/banca.js` | Evita criar esqueletos `.md` duplicados quando já há dossiês na pasta |
| P2 | `UX-02` | `scripts/update_template.js` | Elimina falso alerta `OPTIONAL` de `declaracao-ia` quando já está na Metodologia |
| P2 | `UX-03` | `scripts/update_template.js` | Amplia `assistedFindings` (`.vscode/settings.json`, `src/README.md`, `verify_abnt.js`, `resources/guias/`, `pre-textuais.tex`) |
| P2 | `UX-04` | `template-manifest.json` | Inclui `slides/README.md` na sincronização |
| P2 | `UX-05` | `scripts/update_template.js` + `template_updater/SKILL.md` | Relatório final contextual ("O que revisar agora no seu TCC") + nota de sandbox Windows |
