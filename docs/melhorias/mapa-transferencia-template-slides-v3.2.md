# Mapa de Transferência — Fluxo de Slides, Notas e Auditoria (`v3.2.0`)

> **Destinatário:** agente de IA (ou mantenedor) operando no repositório oficial **`template-tcc-ifs-latex`**.
> **Origem:** `c:\Projetos\latex\project-tcc` (commit base: `b4831f5`, branch atual com alterações ainda não comitadas).
> **Data de geração:** `2026-12-31`
> **Escopo:** portar **somente** a infraestrutura genérica do fluxo de slides (`normal` + `secondscreen` + `intercalado`), painel parametrizável `\ifsnota*`, auditoria multi-variante (`check_slides.js` + `preview_page.js`), pasta versionável `slides/resources/`, CI/CD, tasks do VS Code, skills e documentação — **sem** trazer dados ou ativos específicos do TCC MCP-IFS.

---

## 1. Resumo Executivo das Evoluções (`v3.1.0` → `v3.2.0`)

1. **Saídas separadas e autocontidas em `slides/build/`:**
   - `slides/build/apresentacao/apresentacao.pdf` (16:9 sem notas + mídias de `slides/resources/`)
   - `slides/build/notas/apresentacao-notas.pdf` (`secondscreen` 32:9 padrão ou `intercalado` 16:9 + mídias de `slides/resources/` + `.notes-mode`)
   - `slides/build/roteiro-fala.md` (raiz de `slides/build/`, comum às duas versões)
2. **Eliminação de arquivo temporário versionável (`slides/_notas_entry.tex`):**
   - `Makefile` e `make.bat` passaram a usar `latexmk -usepretex="\def\ifscomnotas{1}\def\ifsnotamodo{...}"` diretamente sobre `slides/apresentacao.tex`.
   - Correção crítica no `Makefile` para Windows: variável `NOOP` (`ver >nul` no Windows / `true` no Linux/Mac), substituindo `|| true` e sintaxe POSIX.
   - Controle de troca de modo via `slides/build/notas/.notes-mode` + flag `-g` automática ao alternar entre `secondscreen` e `intercalado`.
3. **Pasta versionável `slides/resources/`:**
   - Fora de `slides/build/` (que é ignorada no Git). Durante `slides`, `slides-notas` e `slides-all`, o build copia automaticamente `*.mp4`, `*.webm`, `*.mkv` e `*.mov` para ambas as pastas de build (mantendo `run:<arquivo>` e `\movie` funcionando em qualquer leitor / pendrive).
4. **Tema `slides/tema-ifs.sty` (`v3.2`):**
   - Macro `\ifsnota[Tempo | Origem]{palavras}{tela}{complemento}{não esquecer}{transição}` (5 camadas estruturadas em badges + caixas + bullets `\item`).
   - Macro `\ifsencerramentonota{...}` (evita página extra fantasma em `secondscreen`).
   - **Painel de controle parametrizável `\ifsnota*`** (15 `\newlength` + 4 macros de fonte) sobrescrevível no preâmbulo de `apresentacao.tex` sem editar o `.sty`, corrigindo o título colado e o espaço excessivo após a linha divisória em `note page`.
   - Referências ABNT em **1 única página** com 2 colunas equilibradas (`\ifsconfigbibcompacta` + `\ifsprintbibcolunas`).
   - Selos e vídeo genéricos: `\ifsbadgebar[rótulo]{badges}` e `\ifsvideobotoes[rótulo opcional]{run_target}{web_url}` (padrão `Abrir vídeo local`).
   - Ajustes WCAG e `DESIGN.md`: `frametitle` (`0.30cm` / `3pt` / `0.15cm`), `subitem` (`IFSVerdeMedio`), `\ifssectionframe` (`IFSVerdeProfundo`), ocultação da linha divisória quando `\beamer@frametitle` está vazio e rótulo `Referências` em `note page`.
5. **Auditoria multi-variante (`scripts/check_slides.js` e `scripts/preview_page.js`):**
   - Alvos `--normal`, `--notas`, `--secondscreen`, `--intercalado`, `--all`, `--strict`, `--json`, `--no-build`, `--roteiro`.
   - Detecção de mudanças via MD5 (`.fdb_latexmk`, com normalização CRLF→LF no Windows), conferência de `.bbl` MD5, `.run.xml`, `.nav`, `Missing character`, `PDF_EDGE_OVERFLOW` e `PDF_CROSS_PANE_OVERFLOW` (via `pdftotext -bbox-layout` ou PyMuPDF), sincronia de vídeos `run:` e `nextActions`.
   - `preview_page.js` com `--slides`, `--slides-notas`, `--slides-secondscreen`, `--slides-intercalado`, `--issues`, `--sample` e renderização por faixas contíguas no `pdftoppm`.

---

## 2. Inventário Completo do `git status` e Classificação de Portabilidade

### 🟢 Copiar Integralmente (Zona 1 — 100% genéricos, zero conteúdo do TCC)

| Arquivo | Tipo | Resumo do que mudou |
| :--- | :---: | :--- |
| `slides/tema-ifs.sty` | `M` | `v3.2`: painel `\ifsnota*`, `\ifsnota`, `\ifsencerramentonota`, `\ifsconfigbibcompacta`, `\ifsprintbibcolunas`, `\ifsbadgebar`, `\ifsvideobotoes` genérico, botões em `\scriptsize`, `frametitle` `DESIGN.md`, WCAG AA/AAA, `note page` corrigida. |
| `scripts/check_slides.js` | `M` | Auditor completo multi-variante (MD5 `.fdb_latexmk`, `.nav`, `.bbl`, `.run.xml`, geometria 16:9 e 32:9, parser `\ifsnota`/`\ifsencerramentonota`, roteiro em 5 camadas, sincronia genérica de vídeos). |
| `scripts/preview_page.js` | `M` | Suporte a `--slides`, `--slides-notas`, `--slides-secondscreen`, `--slides-intercalado`, `--issues`, `--sample`, validação de modo divergente e faixas contíguas `pdftoppm`. |
| `scripts/lib/pdf_geometry.js` | `M` | Exportação adicional de `parsePopplerBboxXml`, `extractWithPoppler` e `extractWithPyMuPDF`. |
| `scripts/build_portal.js` | `M` | Prioriza `slides/build/apresentacao/apresentacao.pdf` e `.log` com fallback para o caminho legado. |
| `scripts/update_template.js` | `M` | Fallback de `gitignoreAppend` inclui `slides/_notas_entry.tex`; `sacredDirs` inclui `slides/resources`. |
| `Makefile` | `M` | `NOOP` compatível com Windows, `-usepretex`, `.notes-mode`, `slides-notas`, `slides-all` (5 passos), limpeza explícita de auxiliares residuais (`.bbl/.nav/.snm` etc.) e cópia genérica de `*.mp4/*.webm/*.mkv/*.mov` de `slides/resources/`. |
| `make.bat` | `M` | Mesmos recursos do `Makefile`, incluindo `.\make.bat slides-all [secondscreen\|intercalado] --strict` e `.\make.bat slides-notas [secondscreen\|intercalado]`. |
| `.github/workflows/build-latex.yml` | `M` | Compila slides com `-outdir=build/apresentacao`, exclui `slides/_notas_entry.tex` do ZIP do Overleaf e copia `slides/build/apresentacao/apresentacao.pdf` (fallback legado) para `public/apresentacao.pdf`. |
| `.devcontainer/Dockerfile` | `M` | Adiciona `texlive-pictures` explícito para garantir `tikz` e `pgfpages` (`secondscreen`) em Devcontainers/Codespaces. |
| `scripts/doctor.js` | `M` | Passa a verificar `pgfpages.sty` e `multicol.sty` junto de `beamer.cls` na matriz de capacidades de slides. |
| `.gitignore` | `M` | Adiciona `slides/_notas_entry.tex` logo abaixo de `slides/build/`. |
| `.vscode/tasks.json` | `M` | Renomeia build sem notas e adiciona tasks `Build Slides com Notas — Secondscreen (slides-notas)` e `Auditar Todos os Slides — Estrito (slides-check --all --strict)`. |
| `DESIGN.md` | `M` | Sincroniza medidas oficiais de `note page`, painel `\ifsnota*`, novas macros Beamer (`\ifsbadgebar`, `\ifsvideobotoes[rótulo]`, `\ifsconfigbibcompacta`, `\ifsprintbibcolunas`, `\ifsnota`, `\ifsencerramentonota`) e 9 arquétipos. |
| `slides/README.md` | `M` | Nova árvore (`resources/`, `build/roteiro-fala.md`, `build/apresentacao/`, `build/notas/`), tabela completa de comandos, macros prontas e seção de ajuste rápido `\ifsnota*`. |
| `CHECKLIST_DEFESA.md` | `M` | Atualiza comandos para `slides-all --strict`, `slides-check --all --strict` e `\ifsnota`/`\ifsencerramentonota`. |
| `README.tcc-example.md` | `M` | Atualiza comandos de slides (`slides-all --strict`, `slides-notas`, `slides-check --all --strict`) e rodapé para `v3.2`. |
| `.agents/skills/slide_deck_workflow/SKILL.md` | `M` | Regra Tela Enxuta ≠ Fala Rica, checklist obrigatório em `src/capitulos/`, `\ifsnota` em 5 camadas, painel `\ifsnota*`, vídeo multi-leitor em `slides/resources/`, comandos multi-variante e aviso `--no-build` antes de `slides-clean`. |
| `.agents/skills/slide_deck_workflow/references/catalogo-layouts-slides.md` | `M` | 9 arquétipos, contrato `\ifsnota`, assinatura opcional `\ifsvideobotoes[rótulo]` e mini-tabela do painel `\ifsnota*`. |
| `.agents/skills/makefile_usage/SKILL.md` | `M` | Inclui `slides-notas`, flags de `slides-check` e `preview`, e pipeline de 5 passos em `slides-all`. |
| `.agents/skills/entrega_tcc/SKILL.md` | `M` | Alinha Fase 1 e Fase 2 para `slides-all --strict` / `slides-check --all --strict` e `\ifsnota`. |
| `.agents/skills/template_updater/SKILL.md` | `M` | Documenta `slides/_notas_entry.tex` no `.gitignore`, `slides/resources/README.md` em `createIfMissing` e `slides/resources/` preservada na Zona 3. |

### 🔵 Portar Adaptando / Trechos Pontuais (NÃO sobrescrever inteiro!)

| Arquivo | Como portar para o `template-tcc-ifs-latex` |
| :--- | :--- |
| `slides/resources/README.md` (`??`) | Criar no template **removendo** a menção específica ao `demo.mp4` (~4 MB) e ao `Slide 7` (use o texto genérico da Seção 3.2 abaixo). |
| `README.md` (`M`) | Portar **apenas** a linha `slides/resources/` na árvore de diretórios e as 4 linhas atualizadas da tabela de comandos de slides (preservar texto institucional do template). |
| `AGENTS.md` (`M`) | Portar **apenas** as 3 linhas atualizadas da tabela de comandos de slides (`slides`, `slides-notas`, `slides-all`, `slides-check --all --strict`, `slides-roteiro`). |
| `GEMINI.md` (`M`) | Portar **apenas** a linha de comando de slides (`make slides-all ARGS="--strict"` / `make slides-notas` / `make slides-check ARGS="--all --strict"`). |
| `slides/apresentacao.tex` *(no template)* | **NÃO copiar** o `slides/apresentacao.tex` de `project-tcc`. Atualizar manualmente o exemplo do template oficial conforme Seção 3.3 abaixo. |

### 🔴 NÃO Portar (exclusivos do TCC MCP-IFS)

| Arquivo | Motivo |
| :--- | :--- |
| `slides/apresentacao.tex` (`M`) | Conteúdo autoral da defesa MCP-IFS. |
| `slides/resources/demo.mp4` (`??`, ~4,17 MB) | Vídeo de demonstração do protótipo MCP-IFS. |
| `docs/melhorias/mapa-transferencia-template-slides-v3.2.md` | Documento operacional de transferência (pode ficar fora da release do template). |

---

## 3. Instruções Específicas para o Agente no `template-tcc-ifs-latex`

### 3.1 Atualizar `template-manifest.json` (se existir no template oficial)

- Elevar versão para `3.2.0`.
- Garantir na **Zona 1** todos os 22 arquivos 🟢 da tabela acima.
- Adicionar em `zones.gitignoreAppend.entries`: `"slides/_notas_entry.tex"`.
- Adicionar em `createIfMissing`: `"slides/resources/README.md"`.
- Adicionar em `sacredDirs` (Zona 3): `"slides/resources"` (jamais sobrescrever mídias do aluno em upgrades futuros).
- Verificar se há contagem de arquivos/hashes no manifest e regenerá-la após copiar.

### 3.2 Conteúdo genérico sugerido para `slides/resources/README.md`

```markdown
# Ativos da Apresentação (`slides/resources/`)

Esta pasta reúne **ativos exclusivos dos slides** que precisam ser versionados fora de `slides/build/` (ignorada pelo Git).

- Vídeos locais (`*.mp4`, `*.webm`, `*.mkv`, `*.mov`) colocados aqui são copiados automaticamente para `slides/build/apresentacao/` e `slides/build/notas/` durante `make slides`, `make slides-notas` e `make slides-all`, permitindo uso de `run:<arquivo>` e `\movie[externalviewer]{...}{<arquivo>}` na mesma pasta do PDF.
- Imagens usadas apenas na apresentação também podem ficar aqui (inclua `{resources/}` em `\graphicspath` no `slides/apresentacao.tex`).

> **Dica de versionamento:** mantenha vídeos e mídias bem abaixo de 50 MB (o GitHub bloqueia *pushes* acima de 100 MB). Gravações brutas grandes devem ficar em `cache/` (ignorado no Git).
```

### 3.3 Demonstrações recomendadas no `slides/apresentacao.tex` de exemplo do template

Sem quebrar o exemplo existente, adicione/atualize:
- `{resources/}` no `\graphicspath{...}`
- `\ifsconfigbibcompacta` após `\usepackage[...]{biblatex}`
- Frame `Referências Bibliográficas` usando `\ifsprintbibcolunas` imediatamente **antes** do encerramento
- Exemplo de `\ifsnota[Tempo: 60s | Origem: Cap. X]{kw1; kw2}{Onde apontar}{\item Detalhe 1. \item Detalhe 2.}{Ressalva}{Frase-ponte}` nos frames
- `\ifsencerramentonota{\ifsnota[...]{...}{...}{...}{...}{...}}` antes de `\ifsslideencerramento[...]`
- Comentário opcional no preâmbulo mostrando 2–3 `\setlength{\ifsnota...}` comentados para descoberta rápida do painel de controle das notas
- Exemplo comentado (ou ativo) de `\ifsbadgebar` e `\ifsvideobotoes`

---

## 4. Checklist de Validação Pós-Sincronização (Executar no `template-tcc-ifs-latex`)

```bash
# 1. Sintaxe dos scripts JS
node -c scripts/check_slides.js && node -c scripts/preview_page.js && node -c scripts/update_template.js && node -c scripts/build_portal.js && node -c scripts/lib/pdf_geometry.js

# 2. Compilação e auditoria completa (Windows PowerShell)
.\make.bat slides-notas intercalado
.\make.bat slides-check --intercalado --strict --no-build
.\make.bat slides-all --strict
make slides-notas
make slides-clean

# 3. Inspeção visual (secondscreen + intercalado)
.\make.bat preview 1,2 --slides-secondscreen --dpi=120
.\make.bat preview 1-4 --slides-intercalado --dpi=120
```

**Critérios de aceite antes de criar tag/release `v3.2.0` no template:**
- [ ] `slides-check --all --strict` retorna `exit 0` (`normal: APROVADO` e `notas: APROVADO`), `0` estouros geométricos (`PDF_EDGE_OVERFLOW` / `PDF_CROSS_PANE_OVERFLOW`).
- [ ] `slides-check --intercalado --strict --no-build` retorna `exit 0`.
- [ ] `make slides-notas` e `make slides-clean` funcionam no Windows PowerShell sem erro `'true' não é reconhecido` e sem criar `slides/_notas_entry.tex`.
- [ ] `slides/build/roteiro-fala.md` é gerado na raiz de `slides/build/`, e `slides/build/apresentacao/` + `slides/build/notas/` ficam limpos (sem `.aux/.bbl/.nav/.snm/.log`).
- [ ] Nenhuma referência hardcoded a `demo.mp4`, `SIPAC`, `MCP-IFS`, `Slide 7` ou dados do TCC de origem existe nos arquivos da Zona 1.
- [ ] `node scripts/update_template.js --dry-run --json` valida corretamente contra um projeto consumidor de teste (preservando `slides/resources/` na Zona 3).
