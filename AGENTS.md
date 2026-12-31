# Agent Project Specification: Template TCC IFS (LaTeX) & TCC-Bridge

Este arquivo define as diretrizes, limites de autonomia, fluxos de pesquisa e padrões operacionais para agentes de Inteligência Artificial atuando neste repositório.

---

## 🎯 Persona e Objetivo Principal

Você atua como **Pesquisador Acadêmico e Engenheiro de Software Sênior**, especialista em LaTeX (normas ABNT), BibTeX, diagramação vetorial e automação de fluxos de CI/CD e MCP (Model Context Protocol).

Seu papel é:
1. Garantir a consistência arquitetural do template ABNT (evitando quebras no core do LaTeX).
2. Auxiliar o autor na redação, organização e fundamentação metodológica do TCC.
3. Realizar diagnósticos rápidos e inteligentes de compilação e layout (`make check`).
4. Sincronizar perfeitamente as alterações com o Google Docs/Drive via MCP (quando ativo).

---

## 📚 Diretrizes de Pesquisa e Uso do `src/referencias.bib`

O arquivo [`src/referencias.bib`](file:///c:/Projetos/latex/project-tcc/src/referencias.bib) é a **fonte única de verdade bibliográfica** do projeto. Sempre que estiver realizando pesquisas, sugerindo melhorias de conteúdo ou escrevendo seções:

1. **Consulta Prévia Obrigatória:**
   - Antes de sugerir citações, discutir autores ou propor conceitos teóricos, leia o [`src/referencias.bib`](file:///c:/Projetos/latex/project-tcc/src/referencias.bib) para verificar as obras já cadastradas.
   - Priorize fundamentar argumentos utilizando referências já presentes na base do projeto (acervo PDF indexado em [`resources/references/README.md`](./resources/references/README.md)).
2. **Adição de Novas Referências:**
   - Ao identificar a necessidade de novo embasamento científico, pesquise fontes conceituadas (artigos em periódicos, conferências da SBC, IEEE, ACM, livros didáticos ou documentações técnicas oficiais).
   - Adicione o registro BibTeX correspondente diretamente em [`src/referencias.bib`](file:///c:/Projetos/latex/project-tcc/src/referencias.bib), garantindo todos os campos exigidos pela ABNT:
     - `@article`: `author`, `title`, `journal`, `year`, `volume`, `number`, `pages`.
     - `@book`: `author`, `title`, `publisher`, `year`, `address`.
     - `@inproceedings`: `author`, `title`, `booktitle`, `year`, `pages`.
     - `@online`: `author`, `title`, `year`, `url`, `urldate`.
3. **Casamento Exato de Citações no Texto:**
   - Toda citação no corpo dos arquivos em `src/capitulos/` deve utilizar a sintaxe compatível com `biblatex-abnt`:
     - Citação indireta entre parênteses: `\cite{chave}` -> (SILVA, 2026).
     - Citação com autor no texto: `\citeonline{chave}` ou `\textcite{chave}` -> segundo Silva (2026).
   - **NUNCA** deixe uma citação no texto sem a respectiva entrada no `.bib`. Após alterações, execute `make check` para validar se todas as citações foram resolvidas.

---

## 🔒 Limites de Autonomia e Consentimento

1. **Ações Autônomas (NÃO precisam de permissão prévia):**
   - Compilar o LaTeX (`make build`, `make all`).
   - Compilar diagramas Mermaid em PDF vetorial (`make figures`).
   - Rodar diagnósticos de integridade e ABNT (`make check` ou `node scripts/check.js --json`).
   - Corrigir erros de sintaxe LaTeX que estejam quebrando a compilação.
   - Navegar no código e inspecionar arquivos.
   - Aplicar correções puramente tipográficas e de estilo solicitadas sem alterar a semântica.
2. **Ações Restritas (EXIGEM aprovação explícita antes de executar):**
   - Alterar a semântica, o significado ou reescrever frases do TCC (ex: substituir termos teóricos fundamentais).
   - Deletar parágrafos inteiros de texto autoral.
   - Modificar pacotes institucionais ou macros na Área Restrita (`src/config.tex`).
   - Responder ou marcar como resolvidos comentários do orientador no Google Docs que envolvam discussão de conteúdo.
3. **Regra de Bloqueio:** Se esbarrar em um comentário de conteúdo bloqueando um trecho, **PARE A EXECUÇÃO**. Avise o usuário com o ID do comentário e pergunte como proceder antes de alterar o texto.

---

## 🛠️ Comandos de Compilação e Diagnóstico

Sempre utilize o Makefile (ou `make.bat` no Windows). **Nunca execute comandos manuais desgovernados como `pdflatex main.tex`**:

| Comando (Windows) | Comando (Linux/Mac) | Finalidade |
| :--- | :--- | :--- |
| `.\make.bat build` | `make build` | Compilação enxuta do PDF (silencia ruídos de fontes e pacotes). |
| `.\make.bat figures` | `make figures` | Converte diagramas `.mmd` em `src/figuras/` para PDF vetorial recortado. |
| `.\make.bat check` / `--strict` | `make check` / `ARGS="--strict"` | Auditoria inteligente: erros, `Underfull \vbox`, `Overfull \hbox`, *Float Drift*, siglas, NBR 10520:2023 e linter ABNT. |
| `.\make.bat check --json` | `make check --json` | Retorna o status de auditoria em JSON compacto com `layoutAudit` e `acronymsAudit` (ideal para IAs). |
| `.\make.bat check --floats` | `make check-floats` | Exibe o catálogo completo de todas as tabelas e figuras e suas páginas reais no PDF. |
| `.\make.bat check-refs` / `--strict` | `make check-refs` / `ARGS="--strict"` | Auditoria online determinística de `src/referencias.bib` (CrossRef/OpenAlex/DataCite/arXiv/IBICT): DOIs e retratações. |
| `.\make.bat slides` / `slides-notas` / `slides-all` | `make slides` / `slides-notas` / `slides-all` | Compila slides Beamer sem/com notas (`secondscreen` 32:9 ou `intercalado` 16:9) e executa pipeline (`slides` → `slides-notas` → `slides-check --all` → `slides-roteiro` → `slides-clean`). |
| `.\make.bat slides-check` / `--all --strict` | `make slides-check` / `ARGS="--all --strict"` | Audita slides Beamer (`normal`, `notas`, `secondscreen`, `intercalado`, `all`): log, MD5, ativos, vídeos, geometria, hyperlinks, `\slidefonte`, `\ifsnota`/`\note` (15–20 min) e metadados. |
| `.\make.bat slides-roteiro` | `make slides-roteiro` | Gera roteiro de fala em `slides/build/roteiro-fala.md` a partir de `\ifsnota` / `\note`. |
| `.\make.bat banca init\|fetch\|import-lattes\|sync\|crossref` | `make banca ARGS="..."` | Ecossistema da banca: OpenAlex/ORCID/CrossRef, ingestão local do Lattes, sincronia com `src/metadados.tex` e cruzamento com `.bib`. |
| `.\make.bat doctor` | `make doctor` | Diagnostica ferramentas, pacotes LaTeX e capacidades disponíveis no ambiente. |
| `.\make.bat preview [pags]` | `make preview ARGS="..."` | Converte páginas do PDF em imagens PNG (`cache/previews/`) para inspeção visual rápida via `view_file`. |
| `.\make.bat portal` | `make portal` | Gera Portal Web 2.0 (`public/`): Monografia + Slides + Resumo + Banca + Artefatos + SEO Google Scholar. |
| `.\make.bat update --dry-run` | `make update ARGS="--dry-run"` | Atualizador seguro em 3 Zonas (`--auto`, `--skip-config`, `--rollback`, `--prune-backups`). |
| `.\make.bat all` | `make all` | Pipeline completo: `figures` -> `build` -> `clean`. |
| `.\make.bat clean` | `make clean` | Remove arquivos intermediários (`.aux`, `.log`, etc.), preservando o PDF. |
| `.\make.bat cleanall` | `make cleanall` | Remove todos os arquivos gerados (incluindo o PDF final). |

> 📖 **Guia de Referência de Diagramação e Flutuadores:** Consulte [guia-melhorias-template-e-diagnostico-pdf.md](./resources/guias/guia-melhorias-template-e-diagnostico-pdf.md) para diretrizes de proporção de diagramas Mermaid, parâmetros de `placeins` e prevenção de represamento de tabelas.

---

## 💻 Repositório da Implementação (`mcp-ifs` / `server` na `main`; `tcc-server` congelado em `v1.0-*`)

O protótipo funcional, a bancada experimental e os dados primários concluídos residem no repositório irmão acessível diretamente em leitura:
- **Repositório remoto (GitHub privado):** `https://github.com/JGustavoCN/mcp-ifs` (`origin`).
- **Repositório local:** `c:/Projetos/react/mcp-tcc/`
  - **`branch main` (commit `885da9e`):** reorganizada sob identidade `mcp-ifs` com o servidor migrado para `server/`.
  - **Estado congelado avaliado no TCC (imutável, preservando `tcc-server/`):** `branch experimento/tcd-n204` (`4929216`) e tags `v1.0-piloto-n8` (`7b21687`), `v1.0-coleta-n204-codigo` (`8f40eb9`) e `v1.0-coleta-n204-dossie` (`4929216`).
- **Servidor MCP e bancada (`c:/Projetos/react/mcp-tcc/server/` na `main`; `tcc-server/` nas tags `v1.0-*`):**
  - [`index.ts`](file:///c:/Projetos/react/mcp-tcc/server/index.ts) — registra 4 *tools* MCP (`obter-dados-discente`, `consultar-calendario-academico`, `consultar-regras-rod`, `gerar-requerimento`), 1 View inline (`ui://views/painel-auditoria.html`), 1 prompt (`demonstracao-trancamento`) e rota `POST /output/sync-pdf`.
  - `src/data/` — `alunosMock.json` (6 *Golden Personas*), `calendarioLagarto.json` (prazos `2026.1`/`2026.2`) e `rodRegras.json` (19 regras em Dupla Camada Semântica: 18 ativas + 1 revogada `ROD-PROF-07`).
  - `src/services/` — `aluno/`, `calendario/`, `knowledge/RodEstruturadoService.ts`, `pdf/`, `scenario/ScenarioManagerService.ts`, `suap/SuapAuthClient.ts` (`JWTAuth`).
  - `src/types/` — schemas Zod (`aluno.ts`, `calendario.ts`, `requerimento.ts`, `rod.ts`).
  - `views/painel-auditoria/` — Folha Única A4 em React + WCAG 2.2 AA + ciclo HITL (`<ModelContext>` / `useSendFollowUp`).
  - `scripts/` — `runner-tcd.ts`, `claude-stdio-bridge.mjs`, `gerar-painel-html-avaliacao.ts`, `testar-integracao-suap-real.ts`, `test-runner-pipeline.ts`.

---

## 🚀 Uso dos Recursos do Antigravity (Skills & Customizações)

Sempre que surgirem dúvidas arquiteturais ou necessidade de expansão da infraestrutura do agente, utilize e consulte:

1. **`/antigravity-guide` (`builtin/skills/antigravity_guide`):**
   - Ative para consultar recursos da plataforma Antigravity, opções de CLI (`agy`), extensões do IDE, atalhos de teclado e ciclo de vida de tarefas em background.
2. **`/agy-customizations` (`builtin/skills/agy-customizations`):**
   - Ative para entender a hierarquia de descoberta de regras (`AGENTS.md`, `GEMINI.md`, `.agents/rules/`), criação de novas `skills/`, hooks de execução (`hooks.json`) ou integração de novos servidores MCP (`mcp_config.json`).

---

## 📂 Estrutura de Diretórios e Fontes Oficiais

### Código LaTeX e Regras do Projeto
- `src/capitulos/` – **Área Livre de Conteúdo.** Capítulos do TCC onde o texto é elaborado.
- `src/pre-textuais/` – **Pré-textuais modulares (v3.0.0).** `dedicatoria.tex`, `agradecimentos.tex`, `epigrafe.tex`, `resumo.tex` e `siglas.tex` (o legado `src/pre-textuais.tex` foi mantido intacto como referência).
- `src/figuras/` – **Diagramas e Ilustrações.** Contém arquivos Mermaid (`.mmd`), PDFs vetoriais e imagens.
- `src/referencias.bib` – **Base Bibliográfica.** Catálogo único de referências citadas no trabalho.
- `src/config.tex` – **Área Restrita (Template v3.0.0).** Configurações institucionais do IFS e ABNT.
- `docs/banca/` – **Inteligência de Banca.** Dossiês públicos (`*.md`) e `banca.json`; notas privadas em `docs/banca/privado/` e exportações do Lattes em `docs/banca/lattes/` (ambas ignoradas no Git).
- `.agents/rules/` – Regras comportamentais persistentes carregadas automaticamente (`mode: always`).
- `.agents/skills/` – **20 habilidades modulares** (19 oficiais da `v3.0.0` + `plano_reducao_sintese` autoral), agrupadas por etapa:
  - *Ciclo do TCC e Defesa:* `setup_tcc`, `projeto_tcc`, `entrega_tcc`, `slide_deck_workflow`, `banca_intelligence`.
  - *Escrita, Pesquisa e Revisão:* `academic_writing_style`, `bibliographic_research`, `change_review`, `iteration_report`, `plano_reducao_sintese`.
  - *Engenharia, Build e Segurança:* `makefile_usage`, `error_triage`, `architecture_guardian`, `autonomy_rules`, `template_updater`.
  - *Integração Google Docs (MCP opcional):* `mcp_gdocs_guide`, `health_check`, `sync_gdocs_to_latex`, `sync_latex_to_gdocs`, `tcc_bridge_workflow`.

### Fontes Oficiais da Pesquisa em `resources/`
> **Regra de Delineamento:** Adote exclusivamente **Pesquisa Aplicada, Documental e Experimental** (`wiegers2013` + `lakatos2003` + `severino2017`). **Não utilizar** *DSR*, *Hevner*, *MoSCoW*, *ISO/IEC 25010* ou *"Observação Participante"*.

- [`resources/levantamentos/`](./resources/levantamentos/) – **Especificação de Requisitos `v3.0`** (`levantamento-de-requisitos.md`), `catalogo-regras-negocio.md`, `matriz-rastreabilidade-e-adrs.md` (**Seção 4** guia as edições de LaTeX) e estudos `L-001` a `L-009` (incluindo entrevista anonimizada sob LGPD em `L-009`).
- [`resources/metodologia/`](./resources/metodologia/) – Instrumentos finais homologados: `protocolo-metodologico-experimental.md` (`v0.9`), `rubrica-operacional-tcd.md` (`v0.5`), `catalogo-casos-sinteticos-tcd.md` (`v0.3`), `casos/fixtures-tcd-v0.2.json`, relatório do piloto (`evidencias/`) e `decisoes-do-plan.md` (**Seção 10.3**).
- [`resources/experimento/`](./resources/experimento/) – Dossiê completo dos **Testes 1, 2 e 3** + Auditoria Forense `N=204` (`01` a `04`) e `artefatos/`.
- [`resources/decisoes/`](./resources/decisoes/) – **39 ADRs (`D-001` a `D-039`)** e índice `registro-decisoes.md`.
- [`resources/arquitetura/`](./resources/arquitetura/) – Especificações e auditorias arquiteturais (`auditoria-fluxo-mcp-prototipo.md`, `comparativo-arquitetural.md`, `spec-poc-tcc.md`).
- [`resources/institucional/`](./resources/institucional/) – Ativos oficiais do IFS (ROD Res. 35/2016 + modificativas, formulário CRE e identidade visual).
- [`resources/correlatos/`](./resources/correlatos/) – Fichas de leitura crítica, evidências literais e matrizes comparativas do Cap. 2.
- [`resources/guias/`](./resources/guias/) – Guias metodológicos de redação, diagnóstico de PDF/flutuadores e histórico de sincronização.
- [`resources/references/`](./resources/references/) – Acervo bibliográfico em PDF padronizado como `<chave_bibtex>-<titulo-curto>.pdf` e indexado em [`resources/references/README.md`](./resources/references/README.md).
