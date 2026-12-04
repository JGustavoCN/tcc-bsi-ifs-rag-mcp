# Setor 1 — Dossiê Mestre e Roteiro em Etapas das Referências Bibliográficas

> **Escopo:** Consolidação integral e 100% rastreável de todos os alertas bibliográficos levantados sobre o TCC (*Influência da Recuperação de Informações Normativas e Acadêmicas na Conformidade Documental de Requerimentos Gerados por Inteligência Artificial*), cruzando PaperOrchestra, plugin *Scientific Literature*, `academic-research-skills` (ARS) e auditoria direta no código-fonte LaTeX/BibTeX.
>
> **Última auditoria-base:** 03/12/2026 | **Base auditada:** [referencias.bib](file:///c:/Projetos/latex/project-tcc/src/referencias.bib) (55 entradas: **42 citadas** + **13 órfãs**) e capítulos em [src/capitulos/](file:///c:/Projetos/latex/project-tcc/src/capitulos).

---

## 0. Protocolo Obrigatório de Execução (Para o Autor e Qualquer IA)

Este documento foi estruturado para execução **estritamente em etapas** (`Etapa 1.1` até `Etapa 1.6`). **Nenhuma IA ou colaborador deve aplicar várias etapas de uma vez ou editar `src/` sem aprovação prévia.**

Para executar qualquer etapa `1.X`, siga obrigatoriamente os 6 passos abaixo:

1. **Ler a seção da Etapa `1.X`** e conferir a indexação na [Matriz Completa (Seção 3)](#3-matriz-completa-e-indexada-dos-19-achados-ref-01-a-ref-19).
2. **Explicar primeiro ao autor** em linguagem clara: (a) quais itens `REF-XX` serão tratados, (b) de qual auditoria cada alerta veio, (c) quais arquivos e linhas exatas serão alterados e (d) quais efeitos colaterais esperar no PDF compilado.
3. **Criar um `/plan` dedicado exclusivamente à Etapa `1.X`** (com diffs/blocos BibTeX exatos e critérios de verificação) e **aguardar aprovação explícita** antes de modificar qualquer arquivo em `src/`.
4. **Executar apenas o escopo aprovado** daquela etapa.
5. **Rodar a verificação obrigatória da etapa** (usando a combinação indicada na [Seção 5](#5-manual-de-verificação-multi-ferramenta-como-auditar-após-cada-etapa): plugin *Scientific Literature*, scripts ARS, compilação LaTeX e/ou PaperOrchestra).
6. **Atualizar este arquivo:** marcar `[ ]` → `[x]` na tabela de progresso e na etapa concluída, anotando data e resultado da verificação.

---

## 1. Índice Mestre de Fontes de Auditoria (Rastreabilidade)

Cada alerta listado neste documento referencia um ou mais códigos abaixo (`PO-1`, `PO-2`, `SL-1`, `ARS-1`, `AUD-LOCAL`) acompanhados da linha ou ID exato no artefato de origem.

| Código | Frente / Ferramenta | Artefato de Origem | O Que Auditou | Ponto Cego Detectado no Cruzamento |
| :---: | :--- | :--- | :--- | :--- |
| **`PO-1`** | PaperOrchestra (Plano & Guia de Defesa) | [plano_melhorias_tcc_consolidado.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/plano_melhorias_tcc_consolidado.md)<br>[guia_defesa_e_evolucao_nota.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/guia_defesa_e_evolucao_nota.md) | Síntese dos 5 erros de metadados, 7 upgrades de preprints, chave `huang2025knowledge` e lacunas da Seção 2.5. | Não detectou os 3 `arXiv` IDs incorretos (`huang2025knowledge`, `soliman2025tabular`, `hou2026mcp`). |
| **`PO-2`** | PaperOrchestra (Rubricas & Autoraters) | [avaliacao_banca_paper_orchestra.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/avaliacao_banca_paper_orchestra.md)<br>[lit_review_quality.json](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_results/lit_review_quality.json)<br>[agent_review.json](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_results/agent_review.json) | Notas `LitReviewQuality` (**71/100** manual anti-inflação; **86/100** autorater) e `AgentReview` (**7/10** manual; **8/10** autorater); penalidade de −5 pts por excesso de TCCs/preprints. | Estimou ~16 órfãs (contagem exata no código é **13**). |
| **`SL-1`** | Plugin *Scientific Literature* (`citation-checker`) | [citations_audit_viewer.html](file:///c:/Projetos/repo-stars/paper-orchestra/previews/citations_audit_viewer.html)<br>[previews/pdfs/](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs) (18 PDFs + `manuscript.pdf`) | 42 referências citadas no PDF (**29 `CORRECT`**, **13 `MINOR_INCONSISTENCY`**) e 263 afirmações (**61 `SUPPORTED`**, **29 `INCONCLUSIVE`**, **173 `NO_FULLTEXT`**, **0 contraditas**). | Auditou apenas o PDF (não viu as 13 órfãs como `hou2026mcp`) e marcou `ref-32` (`soliman2025tabular`) como `CORRECT` sem notar que o `arXiv:2412.04424` era *Florence-VL*. |
| **`ARS-1`** | `academic-research-skills` (v3.24.5) | [relatorio_auditoria_ars_tcc.md](file:///c:/Users/joseg/.gemini/antigravity/brain/e7b51fc6-ecf4-48a9-903a-3c19dc8a1649/relatorio_auditoria_ars_tcc.md)<br>[scripts/](file:///c:/Projetos/repo-stars/academic-research-skills/scripts) | Stage 2.5 Mode 2 (`citation-check`) sobre as 55 entradas do `.bib` + `domain_reviewer`: pegou os **3 `arXiv` IDs trocados**, 4 erros estruturais BibTeX, RAGAS sem `\cite` em `02-referencial:L118` e lacunas conceituais no Cap. 2. | Não pegou o autor fantasma de `singh2025agentic`, páginas erradas de `jeong2024adaptiverag`, ano de `souza2024suap`, divergência de `welter2023auxilio` nem os 7 upgrades de preprints. |
| **`AUD-LOCAL`** | Auditoria Direta + Busca Web (03/12/2026) | [referencias.bib](file:///c:/Projetos/latex/project-tcc/src/referencias.bib) + todos os `.tex` em [src/capitulos/](file:///c:/Projetos/latex/project-tcc/src/capitulos) | Contagem exata das 42 citadas / 13 órfãs, mapeamento linha-a-linha em todos os `.tex`, extração do JSON de `SL-1` e confirmação web de todos os arXiv IDs, DOIs (ACM TOIS/TOSEM, EACL, NAACL, AACL, Frontiers, ICLR), UFRN e IFC. | `welter2023auxilio` (`ref-37`) e URL exata do OpenReview de `soliman2025tabular` dependem de conferência final na Etapa 1.1/1.2. |

---

## 2. Painel de Progresso das Etapas do Setor 1

| Status | Etapa | Foco Principal | Itens (`REF-XX`) | Impacto / Prioridade | Esforço Est. |
| :---: | :--- | :--- | :--- | :--- | :---: |
| `[x]` | **Etapa 1.1** | Erros críticos de identificadores (`arXiv` trocados e chaves quebradas) | `REF-01`, `REF-02`, `REF-03` | **CRÍTICO** (elimina *DOI/arXiv mismatch*) | ~15 min |
| `[x]` | **Etapa 1.2** | Correção de metadados objetivos citados + citação faltante | `REF-04` a `REF-10` | **CRÍTICO** (erros de autor, páginas, ano e ABNT) | ~20 min |
| `[x]` | **Etapa 1.3** | Upgrade de 7 preprints arXiv para publicações revisadas por pares | `REF-01`, `REF-10` a `REF-15` | **ALTO** (+8 a +12 pts em `LitReviewQuality`) | ~20 min |
| `[x]` | **Etapa 1.4** | Higienização das 13 referências órfãs e erros estruturais BibTeX | `REF-16` (+ decisão `REF-03`) | **MÉDIO** (`.bib` limpo, 0 erros estruturais) | ~10 min |
| `[x]` | **Etapa 1.5** | Auditoria das 29 afirmações `INCONCLUSIVE` nos 18 PDFs locais | `REF-17` | **MÉDIO** (garantia factual pré-banca) | ~25 min |
| `[x]` | **Etapa 1.6** | *(Escopo Enxuto)* Síntese avaliativa `RAGAS` vs. oráculos normativos na Seção 2.5 *(demais acréscimos dispensados)* | `REF-19` | **CONCLUÍDA** (preserva recorte e concisão) | ~5 min |

---

## 3. Matriz Completa e Indexada dos 19 Achados (`REF-01` a `REF-19`)

| ID | Chave `.bib` (Linhas) | Viewer `SL-1` (PDF Local) | Ocorrências Exatas nos `.tex` | Indexação das Fontes | Diagnóstico Confirmado | Etapa |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **REF-01** | `huang2025knowledge`<br>([L252–257](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L252-L257)) | `ref-7` (`MINOR`)<br>*(sem PDF local)* | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L52`, `L60`, `L66`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L713` | `ARS-1:L52`<br>`PO-1:L36,L46`<br>`PO-2:L78`<br>`SL-1:ref-7`<br>`AUD-LOCAL` | **3 problemas acumulados:** (1) `arXiv:2501.11425` pertence a *Agent-R* (Siyu Yuan et al.); o preprint real é `arXiv:2503.10677`; (2) não há autor "Huang" (1º autor é *Mingyue Cheng* → renomear chave para `cheng2025knowledge`); (3) já publicado na **ACM TOIS (2026)**, DOI `10.1145/3833415`. | **1.1 + 1.3** |
| **REF-02** | `soliman2025tabular`<br>([L259–264](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L259-L264)) | `ref-32` (`CORRECT`*)<br>[ref-32.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-32.pdf) | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L60`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L714` | `ARS-1:L53`<br>`AUD-LOCAL` | `arXiv:2412.04424` pertence a *Florence-VL* (Jiuhai Chen et al.). O survey de Hassan Soliman & Iryna Gurevych está no **OpenReview** (ELLIS Workshop / RLGMSD). Também remover `\hspace{0pt}` do título. *(Ponto cego de `SL-1`.)* | **1.1** |
| **REF-03** | `hou2026mcp`<br>([L492–497](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L492-L497)) | *(órfã — fora do PDF)* | `0` ocorrências | `ARS-1:L51,L63,L77`<br>`PO-2:L76`<br>`AUD-LOCAL` | `arXiv:2603.02456` é paper de economia do MIT (Josephine Auer) e `year = {2026}` está errado. O paper real de Xinyi Hou et al. é **`arXiv:2503.23278`** (**março de 2025**), chave recomendada `hou2025mcp`. Decidir: corrigir para usar na Etapa 1.6 ou remover na Etapa 1.4. | **1.1 / 1.4 / 1.6** |
| **REF-04** | `singh2025agentic`<br>([L245–250](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L245-L250)) | `ref-31` (`MINOR`)<br>[ref-31.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-31.pdf) | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L62`, `L89`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L719` | `PO-1:L29`<br>`SL-1:ref-31`<br>`AUD-LOCAL` | `Kevin Zhu` **não é autor** do `arXiv:2501.09136`. Lista oficial confirmada: `Aditi Singh and Abul Ehtesham and Saket Kumar and Tala Talaei Khoei and Athanasios V. Vasilakos`. | **1.2** |
| **REF-05** | `jeong2024adaptiverag`<br>([L280–286](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L280-L286)) | `ref-16` (`MINOR`)<br>[ref-16.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-16.pdf) | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L58`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L719` | `PO-1:L30`<br>`SL-1:ref-16`<br>`AUD-LOCAL` | Intervalo de páginas `7015--7030` está errado (corresponde a outro artigo). Registro NAACL 2024 (`2024.naacl-long.389`, DOI `10.18653/v1/2024.naacl-long.389`) usa **`7036--7050`** (confirmar cabeçalho na ACL Anthology / PDF). | **1.2** |
| **REF-06** | `lakatos2003`<br>([L96–103](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L96-L103)) | `ref-19` (`MINOR`)<br>*(sem PDF local)* | **16 ocorrências:**<br>[03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex): `L70`, `L74`, `L87`, `L104`, `L202`, `L419`, `L488`, `L698`, `L983`, `L1056`, `L1114`<br>[04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex): `L19`, `L383`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L444`, `L673`, `L780` | `PO-1:L31`<br>`SL-1:ref-19`<br>`ARS-1:L62` | Mistura `Nome Sobrenome` com `Sobrenome, Nome` (`Eva Maria Lakatos and Marconi, Marina de Andrade`) e inverte a ordem da 5ª ed. (2003). Padrão ABNT oficial da ficha catalográfica: `Marina de Andrade Marconi and Eva Maria Lakatos` (`MARCONI; LAKATOS, 2003`). | **1.2** |
| **REF-07** | `souza2024suap`<br>([L326–335](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L326-L335)) | `ref-33` (`MINOR`)<br>*(sem PDF local)* | [01-introducao.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/01-introducao.tex): `L30`<br>[02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L23`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L698` | `PO-1:L32`<br>`SL-1:ref-33`<br>`AUD-LOCAL` | Dissertação defendida e publicada na UFRN em **fevereiro de 2025** (não 2024). Alterar `year = {2025}` (e opcionalmente renomear chave `souza2024suap` → `souza2025suap` nos 3 arquivos `.tex`). | **1.2** |
| **REF-08** | `welter2023auxilio`<br>([L347–357](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L347-L357)) | `ref-37` (`MINOR`)<br>[ref-37.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-37.pdf) | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L23` | `PO-1:L33`<br>`SL-1:ref-37`<br>`AUD-LOCAL` | Citada como MICTI `2023`, mas OpenAlex (`W7220572180`) indexa como *Anais da FICE — Campus Camboriú* (`2024`). **Conferir cabeçalho de [ref-37.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-37.pdf) e do PDF original usado pelo autor.** Também padronizar formato de `Varela, Daniel de Andrade`. | **1.2** |
| **REF-09** | `gao2024rag`<br>([L230–235](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L230-L235)) | `ref-11` (`MINOR`)<br>[ref-11.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-11.pdf) | **9 ocorrências:**<br>[02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L50`, `L52`, `L54`, `L56`, `L58`, `L64`, `L66`, `L89`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L715` | `SL-1:ref-11`<br>`AUD-LOCAL` | `arXiv:2312.10997` foi submetido em dez/2023 (v1) e revisado em mar/2024 (v5). O `year = {2024}` é aceitável pela revisão, mas adicionar `note = {Vers{\~a}o 5 (27 mar. 2024); submiss{\~a}o inicial dez. 2023}` elimina qualquer ambiguidade com OpenAlex (`2023`). | **1.2** |
| **REF-10** | `es2023ragas`<br>([L237–243](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L237-L243)) | `ref-8` (`MINOR`)<br>[ref-8.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-8.pdf) | [03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex): `L799`<br>*(Falta em [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L118`)* | `ARS-1:L63`<br>`PO-1:L50`<br>`SL-1:ref-8`<br>`AUD-LOCAL` | **(1)** RAGAS é citado nominalmente em `02-referencial.tex:L118` sem `\cite{es2023ragas}`; **(2)** fazer upgrade do preprint 2023 (`arXiv:2309.15217`) para **EACL 2024 System Demonstrations**, pp. `150--158`, DOI `10.18653/v1/2024.eacl-demo.16`. | **1.2 + 1.3** |
| **REF-11** | `hasan2026smelly`<br>([L386–392](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L386-L392)) | `ref-12` (`MINOR`)<br>[ref-12.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-12.pdf) | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L83`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L727`, `L729` | `PO-1:L47`<br>`SL-1:ref-12`<br>`AUD-LOCAL` | Upgrade de preprint (`arXiv:2602.14878`) para publicação revisada por pares: **ACM Transactions on Software Engineering and Methodology (TOSEM)**, 2026, DOI `10.1145/3858625`. | **1.3** |
| **REF-12** | `taraghi2026faults`<br>([L394–400](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L394-L400)) | `ref-34` (`MINOR`)<br>[ref-34.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-34.pdf) | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L83`, `L85`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L728` | `PO-1:L48`<br>`SL-1:ref-34`<br>`AUD-LOCAL` | Upgrade de preprint (`arXiv:2603.05637`) para publicação revisada por pares: **ACM Transactions on Software Engineering and Methodology (TOSEM)**, 2026, DOI `10.1145/3850159`. | **1.3** |
| **REF-13** | `wu2025mcpmark`<br>([L438–444](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L438-L444)) | `ref-39` (`MINOR`)<br>[ref-39.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-39.pdf) | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L85`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L741` | `PO-1:L49`<br>`SL-1:ref-39`<br>`AUD-LOCAL` | Upgrade de preprint 2025 (`arXiv:2509.24002`) para conferência revisada por pares: **ICLR 2026** (*International Conference on Learning Representations*). | **1.3** |
| **REF-14** | `yan2024crag`<br>([L273–278](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L273-L278)) | `ref-40` (`MINOR`)<br>[ref-40.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-40.pdf) | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L54`, `L58`<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex): `L719` | `PO-1:L51`<br>`SL-1:ref-40`<br>`AUD-LOCAL` | Upgrade de preprint 2024 (`arXiv:2401.15884`) para **Findings of the Association for Computational Linguistics: IJCNLP-AACL 2026**, pp. `2991--3003`, DOI `10.18653/2026.findings-aacl.151`. | **1.3** |
| **REF-15** | `zhao2023llm`<br>([L308–313](file:///c:/Projetos/latex/project-tcc/src/referencias.bib#L308-L313)) | `ref-41` (`MINOR`)<br>[ref-41.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-41.pdf) | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `L33` | `PO-1:L52`<br>`SL-1:ref-41`<br>`AUD-LOCAL` | Upgrade de preprint 2023 (`arXiv:2303.18223`) para **Frontiers of Computer Science** (2026), vol. `20`, nº `12`, art. `2012627`, DOI `10.1007/s11704-026-60308-3`, atualizando também a lista completa de coautores da versão final publicada. | **1.3** |
| **REF-16** | **13 entradas órfãs** em `referencias.bib` (ver tabela na Etapa 1.4) | *(não entram no PDF)* | `0` ocorrências | `AUD-LOCAL`<br>`ARS-1:L58-63`<br>`PO-1:L55`<br>`PO-2:L76,L79` | 13 entradas não citadas no texto (incluindo os 4 erros estruturais pegos pelo ARS: `clegg1994` `@inproceedings` sem `booktitle`, duplicata `russell2022` vs `russell2013ia`, `iso29148` sem código no título e `patil2023gorilla` chave 2023/ano 2024). | **1.4** |
| **REF-17** | **29 afirmações `INCONCLUSIVE`** (em 14 referências) | Aba *Afirmações* de `SL-1` (14 refs) | Distribuídas nos Caps. 2, 3 e 5 | `PO-1:L54`<br>`SL-1` | 0 afirmações contraditas; 61 `SUPPORTED`; 29 `INCONCLUSIVE` (maioria paráfrases gerais ou efeito do PDF errado em `ref-32`). Lista completa na Etapa 1.5. | **1.5** |
| **REF-18** | Lacunas conceituais no Cap. 2 (`errico2025security`, `hou2025mcp`, *Automation Bias*, `barr2015oracle`) | *(parcialmente órfãs / novas)* | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex) | `ARS-1:L77-79` | Faltam no Cap. 2: (1) 1 parágrafo de segurança em MCP (*tool poisoning*, *indirect prompt injection*) citando `errico2025security` e `hou2025mcp`; (2) 1 parágrafo de *Automation Bias* / HITL (ex.: Parasuraman & Riley, 1997); (3) articular `barr2015oracle` também no Cap. 2. | **1.6 (Opcional)** |
| **REF-19** | Concentração em TCCs/preprints na Seção 2.5 (*compliance* regulatório + contraste com RAGAS) | *(novas)* | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex) (Seção 2.5) | `PO-1:L61`<br>`PO-2:L85,L93,L107`<br>`lit_review_quality.json:L45,L48` | Incluir 1–2 artigos internacionais revisados por pares sobre *regulatory/legal compliance* com LLMs/RAG na Seção 2.5 e explicitar em 1 parágrafo o contraste entre `TCD`/`TDP`/`TFC` e frameworks automatizados como RAGAS. | **1.6 (Opcional)** |

---

## 4. Roteiro Detalhado em 6 Etapas

### Etapa 1.1 — Erros Críticos de Identificadores (`arXiv` trocados e chaves quebradas)

- **Status:** `[x] Concluída (03/12/2026)` — *(Nota: `\hspace{0pt}` foi mantido no título de `soliman2025tabular` porque a remoção causou `Overfull \hbox` de `6.33pt` na p. 112; com ele, `make.bat check` zerou erros e warnings.)*
- **Itens cobertos:** `REF-01` (`huang2025knowledge`), `REF-02` (`soliman2025tabular`), `REF-03` (`hou2026mcp`)
- **O que explicar ao usuário antes do `/plan`:**
  - Estes são os **erros silenciosos mais graves** ("DOI/arXiv mismatch"): dois artigos **citados no texto** (`huang2025knowledge` e `soliman2025tabular`) apontam para `arXiv` IDs de papers completamente diferentes (*Agent-R* e *Florence-VL*), e uma referência órfã (`hou2026mcp`) aponta para um paper de economia do MIT.
  - Em `huang2025knowledge`, vamos renomear a chave para `cheng2025knowledge` (1º autor real: *Mingyue Cheng*) e atualizar todas as 4 citações nos `.tex` (`02-referencial.tex:L52,L60,L66` e `05-resultados.tex:L713`). *(Já pode receber diretamente o DOI da ACM TOIS 2026 ou deixar o upgrade para a Etapa 1.3 — explicitar na proposta do `/plan`.)*
  - Em `soliman2025tabular`, vamos localizar a URL exata do OpenReview (ELLIS Workshop / RLGMSD), substituir o `arXiv:2412.04424` errado e remover `\hspace{0pt}` do título.
  - Em `hou2026mcp`, perguntar/confirmar se será corrigida para `hou2025mcp` (`arXiv:2503.23278`, 2025) visando a Etapa 1.6 ou marcada para exclusão na Etapa 1.4.
- **Arquivos a tocar no `/plan` da Etapa 1.1:**
  - [referencias.bib](file:///c:/Projetos/latex/project-tcc/src/referencias.bib) (`L252–264`, `L492–497`)
  - [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex) (`L52`, `L60`, `L66`)
  - [05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex) (`L713`)
- **Verificação obrigatória da etapa:**
  - Conferir os IDs com `arxiv_client.py` / `crossref_client.py` (ARS) e busca web.
  - Confirmar 0 ocorrências restantes de `huang2025knowledge`, `2501.11425`, `2412.04424`, `2603.02456` em `src/`.
  - Compilar LaTeX/BibTeX sem *warnings* de citação indefinida (`??`).

---

### Etapa 1.2 — Correção de Metadados Objetivos Citados no Texto + Citação Faltante

- **Status:** `[x] Concluída` (`03/12/2026`), `REF-05` (`jeong2024adaptiverag`), `REF-06` (`lakatos2003`), `REF-07` (`souza2024suap`), `REF-08` (`welter2023auxilio`), `REF-09` (`gao2024rag`), `REF-10` (citação faltante em `02-referencial.tex:L118`)
- **O que explicar ao usuário antes do `/plan`:**
  - `singh2025agentic` (`L245–250`): remover autor incorreto `Kevin Zhu` e listar os 5 autores reais (`Aditi Singh and Abul Ehtesham and Saket Kumar and Tala Talaei Khoei and Athanasios V. Vasilakos`).
  - `jeong2024adaptiverag` (`L280–286`): corrigir `pages = {7015--7030}` → `pages = {7036--7050}` e adicionar `doi = {10.18653/v1/2024.naacl-long.389}` (conferir antes na página oficial da ACL Anthology).
  - `lakatos2003` (`L96–103`): corrigir `author` para `Marina de Andrade Marconi and Eva Maria Lakatos`. **Efeito colateral explícito:** todas as **16 citações** no TCC (`03-metodologia` ×11, `04-desenvolvimento` ×2, `05-resultados` ×3) passarão a exibir *"Marconi e Lakatos (2003)"* / `(MARCONI; LAKATOS, 2003)` — padrão oficial da 5ª edição na ABNT.
  - `souza2024suap` (`L326–335`): atualizar `year = {2024}` → `year = {2025}` (defesa/publicação UFRN em fev/2025). Decidir no `/plan` se mantém a chave `souza2024suap` ou renomeia para `souza2025suap` em `01-introducao:L30`, `02-referencial:L23` e `05-resultados:L698`.
  - `welter2023auxilio` (`L347–357`): inspecionar [ref-37.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-37.pdf) e confirmar com o autor o PDF original (MICTI 2023 vs. FICE 2024) + normalizar `Varela, Daniel de Andrade` → `Daniel de Andrade Varela`.
  - `gao2024rag` (`L230–235`): manter `year = {2024}` e incluir `note` indicando a versão revisada de 2024 (v5) do preprint submetido inicialmente em dez/2023 (`arXiv:2312.10997`).
  - `es2023ragas`: inserir `\cite{es2023ragas}` na menção ao framework RAGAS em [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex#L118).
- **Verificação obrigatória da etapa:**
  - Conferir `jeong2024adaptiverag` e `singh2025agentic` via `crossref_client.py` / `arxiv_client.py` (ARS).
  - Recompilar `main.pdf` e checar visualmente as citações `(MARCONI; LAKATOS, 2003)`, `SOUZA (2025)` e a referência de `welter2023auxilio`.

---

### Etapa 1.3 — Upgrade dos 7 Preprints arXiv para Publicações Revisadas por Pares

- **Status:** `[x] Concluída` (`03/12/2026`)
- **Itens cobertos:** `REF-01` (`cheng2026knowledge`), `REF-10` (`es2024ragas`), `REF-11` (`hasan2026smelly`), `REF-12` (`taraghi2026faults`), `REF-13` (`wu2026mcpmark`), `REF-14` (`yan2026crag`), `REF-15` (`zhao2026llm`)
- **O que explicar ao usuário antes do `/plan`:**
  - Esta etapa elimina a principal crítica do `LitReviewQuality` (excesso de preprints arXiv na fundamentação), convertendo 7 preprints já aceitos/publicados para seus veículos oficiais revisados por pares, com DOI completo:
    1. `cheng2025knowledge`: `@article`, *ACM Transactions on Information Systems* (TOIS), `2026`, `doi = {10.1145/3833415}`. *(Atenção: mudança de ano `2025` → `2026` no texto!)*
    2. `hasan2026smelly`: `@article`, *ACM Transactions on Software Engineering and Methodology* (TOSEM), `2026`, `doi = {10.1145/3858625}`.
    3. `taraghi2026faults`: `@article`, *ACM Transactions on Software Engineering and Methodology* (TOSEM), `2026`, `doi = {10.1145/3850159}`.
    4. `wu2025mcpmark`: `@inproceedings`, *Proceedings of the International Conference on Learning Representations (ICLR)*, `2026`. *(Atenção: ano `2025` → `2026` no texto!)*
    5. `es2023ragas`: `@inproceedings`, *Proceedings of the 18th Conference of the European Chapter of the Association for Computational Linguistics: System Demonstrations (EACL)*, `2024`, `pages = {150--158}`, `doi = {10.18653/v1/2024.eacl-demo.16}`. *(Atenção: ano `2023` → `2024` no texto!)*
    6. `yan2024crag`: `@inproceedings`, *Findings of the Association for Computational Linguistics: IJCNLP-AACL*, `2026`, `pages = {2991--3003}`, `doi = {10.18653/2026.findings-aacl.151}`. *(Atenção: ano `2024` → `2026` no texto!)*
    7. `zhao2023llm`: `@article`, *Frontiers of Computer Science*, `2026`, `volume = {20}`, `number = {12}`, `pages = {2012627}`, `doi = {10.1007/s11704-026-60308-3}`, com lista de autores atualizada da versão publicada. *(Atenção: ano `2023` → `2026` no texto!)*
  - **Cuidado especial a explicar no `/plan`:** sempre conferir se há alguma frase no texto citando o ano antigo manualmente fora de `\cite` (ex.: *"em 2023"*) e decidir se as chaves BibTeX ficam inalteradas (mais seguro para não quebrar nada) ou se serão renomeadas para refletir os novos anos.
- **Verificação obrigatória da etapa:**
  - Validar todos os 7 DOIs via `crossref_client.py` + `retraction_status.py` (ARS).
  - Recompilar `main.pdf` e checar as 7 entradas na seção *Referências* (formatação ABNT NBR 6023).

---

### Etapa 1.4 — Higienização das 13 Referências Órfãs e Erros Estruturais BibTeX

- **Status:** `[x] Concluída` (`04/12/2026`)
- **Itens cobertos:** `REF-16` (+ decisão final de `REF-03`: todas as 13 órfãs removidas)
- **Tabela completa das 13 órfãs reais em [referencias.bib](file:///c:/Projetos/latex/project-tcc/src/referencias.bib)** (de 55 entradas, 42 são citadas e exatamente estas 13 têm 0 citações):

| # | Chave `.bib` | Linhas | Problema Estrutural Detectado (`ARS-1`) | Recomendação no `/plan` |
| :-: | :--- | :---: | :--- | :--- |
| 1 | `clegg1994` | `L140–146` | `@inproceedings` sem `booktitle` (é `@book`) | **REMOVER** (órfã + erro BibTeX) |
| 2 | `russell2022` | `L463–470` | Duplicata de `russell2013ia` (3ª ed. já citada) | **REMOVER** (ou substituir `russell2013ia` por `russell2022` em `03-metodologia:L696`) |
| 3 | `iso29148` | `L132–138` | Falta código `ISO/IEC/IEEE 29148:2018` no `title` | **REMOVER** (órfã) |
| 4 | `patil2023gorilla` | `L416–421` | Chave `2023`, mas `year = {2024}` | **REMOVER** (órfã) |
| 5 | `qin2023toolllm` | `L423–428` | — | **REMOVER** (órfã) |
| 6 | `sommerville2011` | `L105–112` | — | **REMOVER** (órfã) |
| 7 | `pressman2021` | `L114–121` | — | **REMOVER** (órfã) |
| 8 | `sabaini2025ia` | `L337–345` | — | **REMOVER** (órfã) |
| 9 | `ehtesham2025protocols` | `L402–407` | — | **REMOVER** (órfã) |
| 10 | `errico2025security` | `L409–414` | — | **MANTER** se for fazer Etapa 1.6 (Segurança MCP); caso contrário **REMOVER** |
| 11 | `hou2026mcp` (`hou2025mcp`) | `L492–497` | `arXiv:2603.02456` errado (`REF-03`) | **MANTER (corrigida)** se for fazer Etapa 1.6; caso contrário **REMOVER** |
| 12 | `cohen1960` | `L472–480` | — | **REMOVER** (a menos que faça piloto com 2º avaliador no Setor 2) |
| 13 | `wobbrock2011` | `L482–490` | — | **MANTER** só se for citar ART-ANOVA no Setor 2 (Estatística); caso contrário **REMOVER** |

- **Verificação obrigatória da etapa:**
  - Rodar o verificador Python de órfãs (Seção 5.4) confirmando **0 entradas órfãs** (ou apenas as deliberadamente reservadas para a Etapa 1.6 / Setor 2).

---

### Etapa 1.5 — Auditoria das 29 Afirmações `INCONCLUSIVE`

- **Status:** `[x] Concluída` (`04/12/2026`)
- **Itens cobertos:** `REF-17`
- **Contexto:** Das 263 afirmações checadas pelo plugin *Scientific Literature* (`SL-1`), **0 foram contraditas**, **61 foram `SUPPORTED`** (incluindo todos os números de *Hasan et al.* e *Taraghi et al.*) e **29 ficaram `INCONCLUSIVE`**.
- **Mapa completo das 29 afirmações agrupadas por referência** (para inspeção rápida nos PDFs já baixados em [paper-orchestra/previews/pdfs/](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs)):

| Ref (`SL-1`) | Chave `.bib` | Qtd | IDs das Afirmações (`SL-1`) | PDF Local para Conferência | Resumo do que Verificar |
| :---: | :--- | :-: | :--- | :--- | :--- |
| `ref-27` | `ray2025` | **6** | `C94`, `C96`, `C99`, `C100`, `C106`, `C108` | [ref-27.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-27.pdf) | Transição paramétrica→externa, problema $N \times M \to N + M$, inspiração no LSP, definição de Server e JSON-RPC 2.0. |
| `ref-11` | `gao2024rag` | **4** | `C70`, `C73`, `C74`, `C91` | [ref-11.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-11.pdf) | Limitações do Naive RAG, query rewriting/expansion (pre-retrieval), compressão/reranking (post-retrieval) e limites de contexto externo. |
| `ref-32` | `soliman2025tabular` | **4** | `C84`, `C86`, `C87`, `C252` | [ref-32.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-32.pdf) *(checar se é Florence-VL!)* | Structured Data RAG, chunking destruindo linhas/colunas e preservação de esquema. **Atenção:** provavelmente ficaram `INCONCLUSIVE` por causa do `arXiv` errado (`REF-02`)! |
| `ref-17` | `ji2023hallucination` | **2** | `C60`, `C90` | [ref-17.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-17.pdf) | Dificuldade de atualizar fatos sem recuperação e suficiência de contexto externo. |
| `ref-39` | `wu2025mcpmark` | **2** | `C132`, `C257` | [ref-39.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-39.pdf) | Crescimento rápido de tokens de entrada em cadeias longas de ferramentas e trade-off de expansão de contexto. |
| `ref-22` | `luo2025mcpuniverse` | **2** | `C133`, `C258` | [ref-22.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-22.pdf) | Mesmo par de afirmações sobre crescimento de tokens / expansão de contexto em benchmarks MCP. |
| `ref-3` | `barr2015oracle` | **2** | `C208`, `C259` | [ref-3.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-3.pdf) | Derivação de oráculos de teste a partir de especificações e ancoragem em inspeção humana antes de escalar. |
| `ref-37` | `welter2023auxilio` | **1** | `C47` | [ref-37.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-37.pdf) | Dificuldades dos discentes na organização documental para auxílio estudantil. |
| `ref-20` | `lewis2020` | **1** | `C64` | [ref-20.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-20.pdf) | Desacoplamento entre retenção de dados e pesos paramétricos no RAG. |
| `ref-40` | `yan2024crag` | **1** | `C71` | [ref-40.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-40.pdf) | Limitações do Naive RAG em coleções textuais extensas. |
| `ref-31` | `singh2025agentic` | **1** | `C89` | [ref-31.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-31.pdf) | Tool use / function calling isolado não caracteriza por si só um sistema agêntico. |
| `ref-12` | `hasan2026smelly` | **1** | `C120` | [ref-12.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-12.pdf) | Dependência da eficácia de ferramentas MCP frente à clareza semântica das descrições. |
| `ref-34` | `taraghi2026faults` | **1** | `C121` | [ref-34.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-34.pdf) | Dependência da eficácia frente ao rigor contratual/falhas de ferramentas MCP. |
| `ref-8` | `es2023ragas` | **1** | `C212` | [ref-8.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs/ref-8.pdf) | RAGAS mede fidelidade (*faithfulness*) e relevância textual frente ao trecho recuperado. |

- **Verificação obrigatória da etapa:**
  - Abrir [citations_audit_viewer.html](file:///c:/Projetos/repo-stars/paper-orchestra/previews/citations_audit_viewer.html) → aba **Afirmações** → filtrar por `INCONCLUSIVE`, conferir se alguma frase precisa de ajuste de atribuição (ex.: `C108` sobre JSON-RPC pode citar `jsonrpc2010` junto com `ray2025`; `C84`/`C86`/`C87`/`C252` rechecar contra o PDF real do OpenReview de Soliman & Gurevych) e marcar os checkboxes de revisão.

---

### Etapa 1.6 *(Opcional — Nota Máxima)* — Fechamento de Lacunas Bibliográficas no Cap. 2

- **Status:** `[x] Concluída (escopo enxuto — Opção B)` (`04/12/2026`)
- **Itens cobertos:** `REF-19` *(contraste sintético `es2024ragas` vs. `barr2015oracle` aplicado em `02-referencial.tex:L149`; acréscimos de Segurança MCP, Automation Bias e artigos estrangeiros de compliance dispensados em alinhamento ao orientador)*
- **O que explicar ao usuário antes do `/plan`:**
  - Acrescentar, de forma cirúrgica em [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex) (sem inflar o texto):
    1. **1 parágrafo de Segurança em MCP** (*tool poisoning*, *indirect prompt injection*, isolamento de credenciais), integrando `errico2025security` e `hou2025mcp` (`ARS-1:L77`).
    2. **1 parágrafo sobre *Automation Bias* e HITL** (ex.: Parasuraman & Riley, 1997, *Human Factors*), fundamentando por que a Trava $D_5$ e a Folha Única A4 são indispensáveis (`ARS-1:L78`).
    3. **1–2 artigos internacionais revisados por pares** sobre *regulatory/legal compliance* com LLMs/RAG na Seção 2.5 + **1 parágrafo contrastando** a rubrica `TCD`/`TDP`/`TFC` com frameworks automatizados como RAGAS (`es2023ragas`) e articulando o Problema do Oráculo (`barr2015oracle`) (`PO-1:L61`, `PO-2:L107`, `ARS-1:L79`).
- **Verificação obrigatória da etapa:**
  - Validar todo novo artigo adicionado via plugin *Scientific Literature* (`literature-search-openalex` / `citation-checker`) **antes** de inserir no `.bib` (garantia de 0 alucinação bibliográfica).

---

## 5. Manual de Verificação Multi-Ferramenta (Como Auditar Após Cada Etapa)

Qualquer etapa executada deve ser revalidada usando as ferramentas abaixo já presentes na máquina:

### 5.1 Plugin *Scientific Literature* (Auditoria Completa de Citações e Afirmações)
- **Quando usar:** Ao concluir as Etapas **1.1 + 1.2 + 1.3** (e novamente após a **1.6**, se executada).
- **Como acionar (para a IA):**
  1. Ler e seguir a skill `citation-checker` ([SKILL.md](file:///c:/Users/joseg/.gemini/config/plugins/scientific-literature/skills/citation_checker/SKILL.md)) apontando para o novo `c:\Projetos\latex\project-tcc\src\build\main.pdf` compilado.
  2. Ao concluir, ler e seguir obrigatoriamente a skill `citation-check-viewer` ([SKILL.md](file:///c:/Users/joseg/.gemini/config/plugins/scientific-literature/skills/citation_check_viewer/SKILL.md)) e chamar o MCP `scientific-literature_citations_viewer_mcp::load_audit` para visualizar o resultado atualizado.
  3. **Meta esperada:** zerar as `MINOR_INCONSISTENCY` objetivas (subir de `29/42` para **`42/42 CORRECT`** ou apenas notas intencionais documentadas).
- **Conferência visual rápida (local):** abrir [citations_audit_viewer.html](file:///c:/Projetos/repo-stars/paper-orchestra/previews/citations_audit_viewer.html) no navegador e cruzar com os 18 PDFs em [paper-orchestra/previews/pdfs/](file:///c:/Projetos/repo-stars/paper-orchestra/previews/pdfs).

### 5.2 Scripts Determinísticos do `academic-research-skills` (ARS)
Localizados em [c:\Projetos\repo-stars\academic-research-skills\scripts](file:///c:/Projetos/repo-stars/academic-research-skills/scripts):
- **Validar IDs arXiv:** `arxiv_client.py` (evita qualquer *arXiv mismatch* como `2501.11425`, `2412.04424`, `2603.02456`).
- **Validar DOIs e metadados oficiais:** `crossref_client.py` e `openalex_client.py` (confirmam títulos, páginas, volumes e lista completa de autores dos 7 upgrades da Etapa 1.3).
- **Checar retratações:** `retraction_status.py` (garante que nenhuma referência citada foi retratada).
- **Sinais de integridade bibliográfica:** `bibliographic_integrity_signals.py` e `citation_verification_summary.py`.

### 5.3 PaperOrchestra — Comparação Antes vs. Depois (`LitReviewQuality`)
- **Quando usar:** Ao concluir o Setor 1 (após recompilar `main.pdf`).
- **Comando exato (PowerShell):**
  ```powershell
  cd c:\Projetos\repo-stars\paper-orchestra
  .venv\Scripts\python.exe -u run_tcc_autoraters.py --pdf "c:\Projetos\latex\project-tcc\src\build\main.pdf" --compare_pdf "previews\pdfs\manuscript.pdf"
  ```
- **Meta esperada:** elevar `LitReviewQuality` (baseline manual: `71/100`; autorater: `86/100`) eliminando a penalidade por preprints/erros no `.bib`.

### 5.4 Verificação Local LaTeX + Script de Órfãs e Chaves Quebradas
- **Checagem determinística de órfãs e citações sem entrada no `.bib` (rodar após Etapas 1.1, 1.3 e 1.4):**
  ```powershell
  python -c "import re,glob; src=r'c:\Projetos\latex\project-tcc\src'; keys=re.findall(r'@\w+\{([^,]+),',open(src+r'\referencias.bib',encoding='utf-8').read()); txt=''.join('\n'.join(l for l in open(f,encoding='utf-8').read().splitlines() if not l.lstrip().startswith('%')) for f in glob.glob(src+r'\capitulos\*.tex')+[src+r'\pre-textuais.tex']); cited={k.strip() for m in re.finditer(r'cite\w*\*?(?:\[[^\]]*\])*\{([^}]*)\}',txt) for k in m.group(1).split(',')}; print('Total .bib:',len(keys),'| Citadas:',len(set(keys)&cited),'| Orfas:',[k for k in keys if k not in cited],'| Quebradas:',cited-set(keys))"
  ```
- **Compilação LaTeX/BibTeX:** compilar via `make.bat` em `c:\Projetos\latex\project-tcc` e inspecionar o `.log`/`.blg` para garantir:
  - `0` ocorrências de `Citation '...' undefined` ou `??` no PDF;
  - `0` ocorrências de `Empty booktitle` / `Warning--` críticos no BibTeX/Biber.

---

## 6. Registro de Execução (Log de Auditoria do Setor 1)

| Data | Etapa | Responsável (Humano / IA) | Resumo das Alterações | Evidência de Verificação |
| :--- | :---: | :--- | :--- | :--- |
| 03/12/2026 | Setup | Antigravity | Criação do dossiê mestre rastreável do Setor 1 (0 alterações em `src/`). | Cobertura 100% de `PO-1`, `PO-2`, `SL-1`, `ARS-1` e `AUD-LOCAL`. |
| 03/12/2026 | 1.1 | Antigravity | `huang2025knowledge` → `cheng2025knowledge` (`arXiv:2503.10677`) em `.bib` + 4 citações; `soliman2025tabular` atualizado para OpenReview `AdDU2c4XfP` (ELLIS RLGMSD, preservando `\hspace{0pt}` para evitar *overflow*); `hou2026mcp` → `hou2025mcp` (`arXiv:2503.23278`). | DataCite + OpenReview API2; `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `0` citações indefinidas/quebradas). |
| 03/12/2026 | 1.2 | Antigravity | `singh2025agentic` (removido `Kevin Zhu`, 5 autores reais); `jeong2024adaptiverag` (`pages = 7036--7050`, `booktitle` NAACL completo e `doi`); `lakatos2003` (`Marconi, Marina de Andrade and Eva Maria Lakatos`, 16 citações); `souza2025suap` (`year = 2025`, `type = Relatório Técnico`, 3 citações); `welter2024auxilio` (XV FICE 2024, ISSN `2447-9454`, URL e `Varela, Daniel de Andrade`); `gao2024rag` (`note` v1/v5); inserido `\cite{es2023ragas}` em `02-referencial.tex:L118`. | DataCite + CrossRef + OpenAlex + PDFs locais (`lakatos2003`, `souza2025`, `welter2024`); `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `0` citações quebradas; PDF validado com `(Marconi; Lakatos, 2003)` e `VARELA, Daniel de Andrade`). |
| 03/12/2026 | 1.3 | Antigravity | Upgrade completo dos 7 artigos publicados após conferência dos PDFs de `resources/novos/`: `es2024ragas` (EACL 2024), `cheng2026knowledge` (ACM TOIS 2026), `yan2026crag` (Findings IJCNLP-AACL 2026, reposicionado do bloco Modular RAG para Agentic RAG em `02-referencial.tex:L58-L62`), `zhao2026llm` (Frontiers of Computer Science 2026, 23 autores), `hasan2026smelly` (ACM TOSEM 2026, com correção `pass@1` → `task success rate` em `02-referencial.tex:L83`), `taraghi2026faults` (ACM TOSEM 2026) e `wu2026mcpmark` (ICLR 2026, 15 autores); substituição dos 7 PDFs em `resources/references/` e sincronização de `README.md` e `resources/correlatos/`. | PDFs oficiais conferidos integralmente + CrossRef + OpenAlex (`is_retracted: False`); `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `0` citações quebradas, `0` `pass@1` residual, `0` chaves antigas residuais). |
| 04/12/2026 | 1.4 | Antigravity | Remoção integral das 13 entradas órfãs de `src/referencias.bib` (`sommerville2011`, `pressman2021`, `iso29148`, `clegg1994`, `sabaini2025ia`, `ehtesham2025protocols`, `errico2025security`, `patil2023gorilla`, `qin2023toolllm`, `russell2022`, `cohen1960`, `wobbrock2011`, `hou2025mcp`), zerando erros estruturais e deixando 42/42 entradas citadas; alinhamento dos PDFs e links da Etapa 1.2 (`souza2025suap`, `welter2024auxilio`) e atualização de `resources/references/README.md` + `resources/correlatos/`. | Verificador Python (`Total: 42 \| Citadas: 42 \| Orfas: [] \| Quebradas: set()`, `0` links quebrados nos READMEs); `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings). |
| 04/12/2026 | 1.5 | Antigravity | Auditoria integral das 29 afirmações `INCONCLUSIVE` do `SL-1` contra os PDFs reais atualizados: 10 mantidas como paráfrases válidas / falsos negativos e 19 tratadas em 11 ajustes cirúrgicos (`02-referencial.tex:L23,L54,L56,L60,L75,L77,L79,L83,L85`, `03-metodologia.tex:L696-698,L798-800`, `05-resultados.tex:L738-748`) + correção da citação literal de `soliman2025tabular` em `matriz-fichamento-rag-e-orquestracao.md:L94`. | PDFs locais conferidos (`soliman2025tabular`, `gao2024rag`, `ray2025`, `es2024ragas`, `wu2026mcpmark`, `barr2015oracle`, `welter2024auxilio`); `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `0` `Overfull \hbox`). |
| 04/12/2026 | 1.6 | Antigravity | Inserção cirúrgica da frase-ponte ao final da Seção 2.5 (`02-referencial.tex:L149`) contrastando métricas textuais como `RAGAS` (`es2024ragas`) com oráculos especificados por domínio (`barr2015oracle`); demais acréscimos de `REF-18`/`REF-19` dispensados para preservar recorte e concisão recomendados pelo orientador. | `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `42/42` citações íntegras, `0` órfãs). |
