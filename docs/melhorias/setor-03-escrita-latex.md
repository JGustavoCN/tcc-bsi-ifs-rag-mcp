# Setor 3 — Dossiê Mestre e Roteiro em Etapas de Escrita, Siglas, LaTeX e Pré-Textuais

> **Escopo:** Consolidação integral e 100% rastreável de todos os alertas sobre **qualidade técnica de LaTeX, higiene de siglas, redundâncias estruturais/estilo de escrita, metadados da banca, elementos pré-textuais e conformidade ABNT/compilação**, cruzando PaperOrchestra, `academic-research-skills` (ARS), [CHECKLIST_DEFESA.md](file:///c:/Projetos/latex/project-tcc/CHECKLIST_DEFESA.md) e varredura direta no código-fonte.
>
> **Última auditoria-base:** 04/12/2026 | **Base auditada:** [main.tex](file:///c:/Projetos/latex/project-tcc/src/main.tex), [metadados.tex](file:///c:/Projetos/latex/project-tcc/src/metadados.tex), [pre-textuais.tex](file:///c:/Projetos/latex/project-tcc/src/pre-textuais.tex) e os 6 capítulos em [src/capitulos/](file:///c:/Projetos/latex/project-tcc/src/capitulos).

---

## 0. Protocolo Obrigatório de Execução (Para o Autor e Qualquer IA)

Este documento segue o mesmo protocolo rígido dos [Setor 1 (Referências)](file:///c:/Projetos/latex/project-tcc/docs/melhorias/setor-01-referencias.md) e [Setor 2 (Dados e Estatística)](file:///c:/Projetos/latex/project-tcc/docs/melhorias/setor-02-dados-estatistica.md). **Nenhuma IA ou colaborador deve aplicar várias etapas de uma vez ou editar `src/` sem aprovação prévia.**

Para executar qualquer etapa `3.X`, siga obrigatoriamente os 6 passos abaixo:

1. **Ler a seção da Etapa `3.X`** e conferir a indexação na [Matriz Completa (Seção 3)](#3-matriz-completa-e-indexada-dos-9-achados-esc-01-a-esc-09).
2. **Explicar primeiro ao autor** em linguagem clara: (a) quais itens `ESC-XX` serão tratados, (b) de qual auditoria cada alerta veio, (c) quais arquivos/linhas exatas serão modificados e (d) qual o efeito esperado no PDF final.
3. **Criar um `/plan` dedicado exclusivamente à Etapa `3.X`** (com trechos exatos antes/depois) e **aguardar aprovação explícita** antes de modificar qualquer arquivo em `src/`.
4. **Executar apenas o escopo aprovado** daquela etapa.
5. **Rodar a verificação obrigatória da etapa** (scripts da [Seção 5](#5-manual-de-verificação-multi-ferramenta-como-auditar-após-cada-etapa) + `.\make.bat check --floats`).
6. **Atualizar este arquivo:** marcar `[ ]` → `[x]` na tabela de progresso e na etapa concluída, anotando data e evidência de verificação.

---

## 1. Índice Mestre de Fontes de Auditoria (Rastreabilidade)

| Código | Frente / Ferramenta | Artefato de Origem | O Que Auditou neste Setor |
| :---: | :--- | :--- | :--- |
| **`PO-1`** | PaperOrchestra (Plano & Guia de Defesa) | [plano_melhorias_tcc_consolidado.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/plano_melhorias_tcc_consolidado.md)<br>[guia_defesa_e_evolucao_nota.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/guia_defesa_e_evolucao_nota.md) | Label `\label{sec:limitações_eticas}` com cedilha/acento, `metadados.tex` (banca/data), `pre-textuais.tex` (comentados) e repetições de *signposting* entre Caps. 1, 3 e 4. |
| **`PO-2`** | PaperOrchestra (Rubricas & Revisor Rigoroso) | [avaliacao_banca_paper_orchestra.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/avaliacao_banca_paper_orchestra.md)<br>[banca_questions_expanded.json](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_results/banca_questions_expanded.json) | Checklist pré-defesa (`L100–104`) + crítica do revisor rigoroso sobre texto inflado/repetições estruturais (`banca_questions_expanded.json:L52`). |
| **`ARS-1`** | `academic-research-skills` (`writing_quality_check`) | [relatorio_auditoria_ars_tcc.md](file:///c:/Users/joseg/.gemini/antigravity/brain/e7b51fc6-ecf4-48a9-903a-3c19dc8a1649/relatorio_auditoria_ars_tcc.md)<br>[check_acronyms.py](file:///c:/Projetos/repo-stars/academic-research-skills/scripts/check_acronyms.py)<br>[tortured_phrase_screening.py](file:///c:/Projetos/repo-stars/academic-research-skills/scripts/tortured_phrase_screening.py) | **Ponto forte confirmado:** zero clichês de IA (*holístico*, *sinergia*, *disruptivo*). **Alertas:** redefinições repetidas de siglas, expansão de siglas raras, redundância §2.1 vs. §2.5, conectivos repetidos, parágrafos-ponte espelhados e citações de manuais metodológicos no Cap. 4. |
| **`TPL-IFS`** | Checklist Oficial do Template TCC IFS | [CHECKLIST_DEFESA.md](file:///c:/Projetos/latex/project-tcc/CHECKLIST_DEFESA.md) | Regras de compilação limpa (`make.bat check --floats`), 0 `Overfull \hbox`, 0 *Float Drift*, diferenciação Quadros vs. Tabelas, Ficha Catalográfica e entrega institucional (IN 06/2024). |
| **`AUD-LOCAL`** | Varredura Direta em Python no LaTeX (04/12/2026) | [main.tex](file:///c:/Projetos/latex/project-tcc/src/main.tex), [metadados.tex](file:///c:/Projetos/latex/project-tcc/src/metadados.tex), [pre-textuais.tex](file:///c:/Projetos/latex/project-tcc/src/pre-textuais.tex), [src/capitulos/](file:///c:/Projetos/latex/project-tcc/src/capitulos) | Mapeamento linha-a-linha de todos os labels não-ASCII (exatamente 2 ocorrências), contagem exata de todas as redefinições de siglas, identificação das 4 siglas faltantes na Lista de Siglas (`main.tex`), contagem exata dos conectivos repetidos e das 4 citações metodológicas no Cap. 4. |

---

## 2. Painel de Progresso das Etapas do Setor 3

| Status | Etapa | Foco Principal | Itens (`ESC-XX`) | Impacto / Prioridade | Esforço Est. |
| :---: | :--- | :--- | :--- | :--- | :---: |
| `[x]` | **Etapa 3.1** | Correção técnica obrigatória de LaTeX (label não-ASCII) | `ESC-01` | **OBRIGATÓRIO** (segurança de compilação/refs) | ~5 min |
| `[x]` | **Etapa 3.2** | Higiene de siglas e atualização da Lista de Siglas (`main.tex`) | `ESC-04`, `ESC-05` | **MÉDIO** (consistência ABNT + fluidez de leitura) | ~20 min |
| `[x]` | **Etapa 3.3** | Enxugamento de estilo, redundâncias e citações metodológicas artificiais no Cap. 4 | `ESC-06`, `ESC-07`, `ESC-08` | **OPCIONAL / ALTO GANHO** (eleva Clareza/Apresentação) | ~35 min |
| `[x]` | **Etapa 3.4** | Preenchimento final de `metadados.tex` e `pre-textuais.tex` (pré-entrega) | `ESC-02`, `ESC-03` | **OBRIGATÓRIO PRÉ-ENTREGA** (banca, data e pré-textuais preenchidos) | ~15 min |
| `[ ]` | **Etapa 3.5** | Auditoria final de compilação, ABNT/IBGE, floats e *diff* visual | `ESC-09` | **OBRIGATÓRIO PRÉ-ENTREGA** (0 erros, 0 avisos, 0 *overfull*) | ~15 min |

---

## 3. Matriz Completa e Indexada dos 9 Achados (`ESC-01` a `ESC-09`)

| ID | Problema / Alerta | Arquivos e Linhas Exatas | Indexação das Fontes | Diagnóstico Confirmado (`AUD-LOCAL`) | Etapa |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **ESC-01** | **Label com acento e cedilha (`sec:limitações_eticas`)** | [03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L59) (`\ref`)<br>[03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L1108) (`\label`) | `PO-1:L37`<br>`PO-2:L104`<br>`AUD-LOCAL` | **CONFIRMADO (único label não-ASCII em todo o TCC):** trocar ambos para `sec:limitacoes_eticas`. | **3.1** |
| **ESC-02** | **Nomes da banca e data de aprovação em branco** | [metadados.tex](file:///c:/Projetos/latex/project-tcc/src/metadados.tex#L31-L35) | `PO-1:L38`<br>`PO-2:L101`<br>`TPL-IFS:L25,L57` | **CONFIRMADO:** `\dataaprovacao` tem traços em branco; `\bancaum` e `\bancadois` estão como `Membro Titular 1/2 da Banca (a definir)`. Preencher assim que a coordenação confirmar a banca. | **3.4** |
| **ESC-03** | **Dedicatória, Agradecimentos e Epígrafe comentados** | [pre-textuais.tex](file:///c:/Projetos/latex/project-tcc/src/pre-textuais.tex#L1-L32) | `PO-1:L39`<br>`PO-2:L102`<br>`AUD-LOCAL` | **CONFIRMADO:** os 3 blocos estão marcados com `(Adiado para TCC II)`. Definir antes da versão final se ficam comentados (elementos opcionais na ABNT NBR 14724) ou se serão redigidos. *(Resumo e Abstract em `L37–58` estão completos — lembrar apenas de sincronizar caso algum número mude no Setor 2!)* | **3.4** |
| **ESC-04** | **Redefinições repetidas de siglas ao longo dos capítulos** | [01-introducao.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/01-introducao.tex): `MCP` (3x: `L70, L152, L192`)<br>[02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): `RAG` (5x: `L8, L21, L43, L46, L110`), `MCP` (4x: `L8, L43, L71, L75`), `LLM` (2x: `L8, L29`), `PLN` (2x: `L17, L114`), `SIGAA` (2x: `L19, L112`), `ROD` (`L25` antes de `L114`)<br>[04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex): `HITL` (6x: `L155, L493, L731, L794, L820, L842`), `MCP` (2x: `L14, L239`), `JWT` (2x: `L69, L297`), `CSP` (2x: `L445, L748`), `ROD` (2x: `L29, L607`) | `ARS-1:L84`<br>`AUD-LOCAL` | **CONFIRMADO:** manter a expansão por extenso apenas na **primeira ocorrência no corpo textual** (Cap. 1, ou início do capítulo apenas se desejado como convenção consciente) e remover redefinições redundantes dentro do mesmo capítulo (especialmente `RAG` 5x no Cap. 2 e `HITL` 6x no Cap. 4). | **3.2** |
| **ESC-05** | **Siglas sem expansão local e lacunas na Lista de Siglas oficial** | [main.tex](file:///c:/Projetos/latex/project-tcc/src/main.tex#L53-L99) (Lista de Siglas)<br>[02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex#L114-L120) (`NLTK`, `FAISS`)<br>[03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L231) (`SEP-1865`)<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L73) (`RPD`) | `ARS-1:L84`<br>`TPL-IFS:L27`<br>`AUD-LOCAL` | **NUANCE AUDITADA:** `WCAG`, `ARIA`, `BPMN`, `TCD`, `TDP`, `TFC`, `CSP`, `HITL`, `JWT`, `SIGAA`, `SUAP`, `ROD` **já estão** na Lista de Siglas de `main.tex:L53–99`! Faltam adicionar em ordem alfabética na Lista de Siglas (e expandir na 1ª ocorrência): **`FAISS`**, **`NLTK`**, **`RPD`** e **`SEP-1865`** (além de conferir a nota de `TCD`/`TDP`/`TFC` na `tab:trabalhos_relacionados`). | **3.2** |
| **ESC-06** | **Redundância estrutural entre §2.1 e §2.5 (Trabalhos Correlatos)** | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex) (§2.1 `L15–25` vs. §2.5 `L110–146`) | `ARS-1:L85` | **CONFIRMADO:** os mesmos trabalhos de assistentes em IFEs são descritos em §2.1 e resumidos novamente em §2.5. Manter §2.1 enxuta e panorâmica (evolução histórica de gerações) e concentrar a análise crítica/comparativa individual na §2.5. | **3.3** |
| **ESC-07** | **Repetições de *signposting*, parágrafos-ponte espelhados e conectivos repetidos** | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex): *"Em conjunto"* (4x: `L15, L21, L33, L85`), *"De forma complementar"* (2x: `L15, L62`), *"De forma convergente"* (2x: `L60, L85`) + finais de seção espelhados<br>[01-introducao.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/01-introducao.tex), [03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex), [04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex) (aberturas/fechamentos repetitivos) | `PO-1:L66`<br>`PO-2 (banca_questions_expanded:L52)`<br>`ARS-1:L85`<br>`AUD-LOCAL` | **CONFIRMADO:** variar os conectivos repetidos no Cap. 2 e enxugar parágrafos redundantes de transição que repetem a mesma lista de escopo/delimitações nos Caps. 1, 3 e 4 (sem perder clareza estrutural). | **3.3** |
| **ESC-08** | **Citações artificiais de manuais metodológicos no Cap. 4 (Engenharia)** | [04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L17), [L19](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L19), [L347](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L347), [L383](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L383) | `ARS-1:L85`<br>`AUD-LOCAL` | **CONFIRMADO:** `severino2017` (`L17`, `L347`) e `lakatos2003` (`L19`, `L383`) são citados no capítulo de Engenharia de Software para justificar organização de seções ou argumentação por oposição. Remover essas 4 ocorrências deixa a prosa técnica mais madura (ambas continuam bem citadas no Cap. 3). | **3.3** |
| **ESC-09** | **Auditoria de compilação final, ABNT/IBGE, floats e Ficha Catalográfica** | [main.tex](file:///c:/Projetos/latex/project-tcc/src/main.tex#L32), [L45–47](file:///c:/Projetos/latex/project-tcc/src/main.tex#L45-L47)<br>[CHECKLIST_DEFESA.md](file:///c:/Projetos/latex/project-tcc/CHECKLIST_DEFESA.md#L11-L35) | `TPL-IFS:L11-35,L58-62` | **VERIFICAÇÃO FINAL:** compilar via `.\make.bat all` + `.\make.bat check --floats` buscando `0 Erros`, `0 Avisos`, `0 Overfull \hbox` e `0 Float Drift`; confirmar se há `\begin{quadro}` ou apenas `\begin{table}` (`\listofquadros*` comentado em `main.tex:L45-47`); após defesa, inserir `src/figuras/ficha-catalografica.pdf`. | **3.5** |

---

## 4. Roteiro Detalhado em 5 Etapas

### Etapa 3.1 — Correção Técnica de Label Não-ASCII

- **Status:** `[x] Concluída` (`sec:limitacoes_eticas` em `03-metodologia.tex:L59,L1120`)
- **Itens cobertos:** `ESC-01`
- **O que explicar ao usuário antes do `/plan`:**
  - Alteração cirúrgica de apenas 2 linhas em [03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex):
    - `L59`: `Seção~\ref{sec:limitações_eticas}` → `Seção~\ref{sec:limitacoes_eticas}`
    - `L1108`: `\label{sec:limitações_eticas}` → `\label{sec:limitacoes_eticas}`
  - Evita problemas de codificação em compiladores LaTeX, `hyperref` e ferramentas de *diff* (`latexdiff`).
- **Verificação obrigatória:** rodar o verificador de labels não-ASCII (Seção 5.1) confirmando **0 ocorrências** e compilar sem `Reference undefined`.

---

### Etapa 3.2 — Higiene de Siglas e Atualização da Lista de Siglas (`main.tex`)

- **Status:** `[x] Concluída` (`main.tex` com 68 siglas + higiene nos Caps. 1, 2, 3, 4 e 6)
- **Itens cobertos:** `ESC-04`, `ESC-05`
- **O que explicar ao usuário antes do `/plan`:**
  1. **Atualizar a Lista de Siglas oficial** em [main.tex:L53–99](file:///c:/Projetos/latex/project-tcc/src/main.tex#L53-L99) inserindo em ordem alfabética as 4 siglas faltantes usadas no texto:
     - `FAISS` — *Facebook AI Similarity Search*
     - `NLTK` — *Natural Language Toolkit*
     - `RPD` — *Requests Per Day* (Requisições por Dia)
     - `SEP-1865` — *Specification Enhancement Proposal 1865* (Extensão MCP Apps)
  2. **Expandir na 1ª ocorrência local** `NLTK` (`02-referencial.tex:L114`), `FAISS` (`02-referencial.tex:L120`) e `SEP-1865` (`03-metodologia.tex:L231`), além de confirmar legenda/nota de `TCD`/`TDP`/`TFC` na `tab:trabalhos_relacionados`.
  3. **Remover redefinições redundantes dentro do mesmo capítulo:** especialmente `RAG` (5x → 1x no Cap. 2), `MCP` (3x no Cap. 1; 4x → 1x no Cap. 2; 2x no Cap. 4), `HITL` (6x → 1x no Cap. 4), `LLM`/`PLN`/`SIGAA` no Cap. 2, `JWT`/`CSP`/`ROD` no Cap. 4, e a definição tardia de `ROD` em `02-referencial.tex:L114` após já ter sido usada em `L25`.
- **Verificação obrigatória:** rodar o script de contagem de siglas da Seção 5.1 e o `check_acronyms.py` do ARS (Seção 5.2).

---

### Etapa 3.3 — Polimento de Estilo, Redundâncias e Citações Artificiais no Cap. 4

- **Status:** `[x] Concluída` *(absorvida integralmente na revisão linear Caps. 1–6)*
- **Itens cobertos:** `ESC-06`, `ESC-07`, `ESC-08`
- **O que explicar ao usuário antes do `/plan`:**
  1. **Cap. 4 (`ESC-08`):** remover as 4 citações artificiais de `severino2017` (`L17`, `L347`) e `lakatos2003` (`L19`, `L383`) em [04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex), mantendo o texto fluído e direto.
  2. **Cap. 2 (`ESC-06` + `ESC-07`):**
     - Variar os conectivos repetidos (*"Em conjunto"* 4x, *"De forma complementar"* 2x, *"De forma convergente"* 2x) e aliviar os parágrafos-ponte idênticos no fechamento de cada seção.
     - Tornar §2.1 mais concisa ao citar os trabalhos correlatos para evitar duplicar o detalhamento da §2.5.
  3. **Caps. 1, 3 e 4 (`ESC-07`):** cortar repetições de escopo/delimitações em parágrafos de transição longos, sem remover nenhum conteúdo técnico ou metodológico.
- **Cuidado especial:** preservar integralmente a qualidade de prosa limpa já elogiada pelo ARS (**0 clichês de IA**).
- **Verificação obrigatória:** checar via `tortured_phrase_screening.py` (ARS) e conferir redução de redundâncias via diff textual.

---

### Etapa 3.4 — Pré-Textuais e Metadados Finais (Antes da Entrega Oficial)

- **Status:** `[x] Concluída` (`metadados.tex` e `pre-textuais.tex` atualizados; revisões pessoais opcionais de Dedicatória/Agradecimentos/Epígrafe liberadas ao autor)
- **Itens cobertos:** `ESC-02`, `ESC-03`
- **O que explicar ao usuário antes do `/plan`:**
  1. Preencher em [metadados.tex:L31–35](file:///c:/Projetos/latex/project-tcc/src/metadados.tex#L31-L35): nomes completos dos avaliadores (`\bancaum`, `\bancadois` e respectivas instituições) e, após a defesa, a `\dataaprovacao` oficial.
  2. Definir em [pre-textuais.tex:L1–32](file:///c:/Projetos/latex/project-tcc/src/pre-textuais.tex#L1-L32): redigir e descomentar Dedicatória, Agradecimentos e Epígrafe (ou confirmar que permanecerão omitidos).
  3. **Sincronia pós-Setor 2:** revisar o **Resumo** (`L37–44`) e o **Abstract** (`L49–58`) de [pre-textuais.tex](file:///c:/Projetos/latex/project-tcc/src/pre-textuais.tex) para acrescentar 1 frase curta com a significância estatística ($p < 0{,}001$) após a conclusão da Etapa 2.2.

---

### Etapa 3.5 — Auditoria Final de Compilação, ABNT/IBGE e Floats

- **Status:** `[ ] Pendente (Executar após fechar Setores 1, 2 e 3.1–3.4)`
- **Itens cobertos:** `ESC-09`
- **O que fazer no `/plan` da Etapa 3.5:**
  - Compilar tudo do zero (`.\make.bat all`), executar `.\make.bat check --floats`, confirmar `Total de Erros: 0`, `Total de Avisos: 0`, `0 Overfull \hbox` e `0 Float Drift`, revisar a diferenciação ABNT/IBGE (Quadros vs. Tabelas, confirmando `\listofquadros*` em `main.tex:L45-47`) e gerar `.\make.bat diff --html` para revisão visual rápida pelo orientador.

---

## 5. Manual de Verificação Multi-Ferramenta (Como Auditar Após Cada Etapa)

### 5.1 Script Local — Auditoria de Labels Não-ASCII e Redefinições de Siglas
```powershell
python -c "import re,glob; src=r'c:\Projetos\latex\project-tcc\src'; files=sorted(glob.glob(src+r'\capitulos\*.tex')); non_ascii=[(f.split('\\')[-1],i,m.group(0)) for f in files for i,l in enumerate(open(f,encoding='utf-8').read().splitlines(),1) for m in re.finditer(r'\\(?:label|ref)\{([^}]+)\}',l) if any(ord(c)>127 for c in m.group(1))]; print('Labels nao-ASCII:',non_ascii); [print(f.split('\\')[-1],ac,[i for i,l in enumerate(open(f,encoding='utf-8').read().splitlines(),1) if not l.lstrip().startswith('%') and re.search(rf'\({ac}s?\)',l)]) for f in files for ac in ('RAG','MCP','LLM','HITL','ROD') if sum(1 for l in open(f,encoding='utf-8').read().splitlines() if not l.lstrip().startswith('%') and re.search(rf'\({ac}s?\)',l))>1]"
```

### 5.2 Scripts Determinísticos do `academic-research-skills` (ARS)
Localizados em [c:\Projetos\repo-stars\academic-research-skills\scripts](file:///c:/Projetos/repo-stars/academic-research-skills/scripts):
- **[check_acronyms.py](file:///c:/Projetos/repo-stars/academic-research-skills/scripts/check_acronyms.py):** verifica consistência de siglas no texto extraído do LaTeX/PDF.
- **[tortured_phrase_screening.py](file:///c:/Projetos/repo-stars/academic-research-skills/scripts/tortured_phrase_screening.py):** confirma que edições de estilo mantiveram **0 frases sintéticas/artificiais**.

### 5.3 Validação Oficial do Template TCC IFS (`make.bat`)
```powershell
cd c:\Projetos\latex\project-tcc
.\make.bat all
.\make.bat check --floats
```
- **Critério de aprovação:** `Total de Erros: 0`, `Total de Avisos: 0`, zero `Overfull \hbox`, zero *Float Drift* e zero citações `[?]` / `??`.

### 5.4 PaperOrchestra — Comparação Final de Apresentação e Clareza
```powershell
cd c:\Projetos\repo-stars\paper-orchestra
.venv\Scripts\python.exe -u run_tcc_autoraters.py --pdf "c:\Projetos\latex\project-tcc\src\build\main.pdf" --compare_pdf "previews\pdfs\manuscript.pdf"
```

---

## 6. Registro de Execução (Log de Auditoria do Setor 3)

| Data | Etapa | Responsável (Humano / IA) | Resumo das Alterações | Evidência de Verificação |
| :--- | :---: | :--- | :--- | :--- |
| 04/12/2026 | Setup | Antigravity | Criação do dossiê mestre rastreável do Setor 3 (0 alterações em `src/`). | Varredura completa de labels, siglas (`main.tex` + 6 capítulos), conectivos e citações no Cap. 4. |
| 06/12/2026 | 3.1 | Antigravity | **ESC-01:** substituído o único rótulo não-ASCII do repositório (`sec:limitações_eticas` → `sec:limitacoes_eticas`) em `03-metodologia.tex:L59` e `L1120`. | Varredura Python em `src\**\*.tex` (`Labels nao-ASCII: []`); `\newlabel{sec:limitacoes_eticas}` verificado em `src/build/main.aux`; `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `0` `Overfull \hbox`, `missingReferences: []`, `114` págs). |
| 08/12/2026 | 3.3 | Antigravity | **ESC-06, ESC-07, ESC-08:** absorvidos na redução linear dos Capítulos 1 a 6 (`96` → `71` páginas textuais), eliminando duplicação §2.1 vs. §2.5, 4 citações artificiais no Cap. 4 e parágrafos densos/conectivos repetidos. | `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` avisos). |
| 08/12/2026 | 3.2 | Antigravity | **ESC-04, ESC-05:** Lista de Siglas em `main.tex` atualizada de `45` para `68` itens em ordem alfabética; expandidas 1ªs ocorrências (`NLTK`, `RAGAS`, `FAISS`, `SEP-1865`, `WCAG`, `JWT`, `RPM`, `ANOVA`, `ABNT`, `OAuth`) e removidas redefinições repetidas nos Caps. 1, 2, 3, 4 e 6. | Varredura Python (`68` listadas, `sorted: True`, `0` órfãs, `0` redefinições repetidas); `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` avisos, `89` págs totais / `71` textuais). |
| 08/12/2026 | 3.4 | Antigravity | **ESC-02, ESC-03:** preenchidos orientador (`Prof. Me. Diego Armando de Oliveira Meneses`), banca (`Prof. Dr. Juno Vitorino Saraiva` e `Prof. Me. José Solenir Lima Figuerêdo`) e data da defesa (`07 de janeiro de 2027`) em `metadados.tex`; incluídos rascunhos de Dedicatória, Agradecimentos e Epígrafe e sincronizada significância estatística (Friedman $p < 0{,}001$ e Wilcoxon-Holm $p_{\text{Holm}} \le 0{,}0251$) no Resumo (`371` palavras) e Abstract (`332` palavras) em `pre-textuais.tex`. | `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` avisos, `92` págs totais / `71` textuais) + inspeção visual via `.\make.bat preview` (`page-002.png` a `page-008.png`). |
| — | 3.5 | *Aguardando `/plan`* | — | — |
