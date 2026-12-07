# Setor 2 — Dossiê Mestre e Roteiro em Etapas de Dados, Estatística e Consistência Metodológica

> **Escopo:** Consolidação integral e 100% rastreável de todos os alertas sobre **dados experimentais, estatística inferencial, definições operacionais das métricas, transparência técnica e rigor metodológico**, cruzando PaperOrchestra, `academic-research-skills` (ARS) e auditoria computacional direta sobre os **204 logs brutos** e o código LaTeX do TCC.
>
> **Última auditoria-base:** 03/12/2026 | **Base auditada:** [metricas-consolidadas-204.json](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json), **204 logs JSON** em [logs-brutos/](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/03-coleta-principal-n204/logs-brutos), [03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex), [04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex), [05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex) e [06-conclusao.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/06-conclusao.tex).

---

## 0. Protocolo Obrigatório de Execução (Para o Autor e Qualquer IA)

Este documento segue o mesmo protocolo rígido do [Setor 1 (Referências)](file:///c:/Projetos/latex/project-tcc/docs/melhorias/setor-01-referencias.md). **Nenhuma IA ou colaborador deve aplicar várias etapas de uma vez, editar `src/` sem aprovação ou reexecutar/sobrescrever a coleta congelada `v1.0-coleta-n204-dossie`.**

Para executar qualquer etapa `2.X`, siga obrigatoriamente os 6 passos abaixo:

1. **Ler a seção da Etapa `2.X`** e conferir a indexação na [Matriz Completa (Seção 3)](#3-matriz-completa-e-indexada-dos-12-achados-dat-01-a-dat-12).
2. **Explicar primeiro ao autor** em linguagem clara: (a) quais itens `DAT-XX` serão tratados, (b) de qual auditoria cada alerta veio e se foi confirmado nos logs reais, (c) quais arquivos/linhas serão alterados e (d) qual impacto esperado em `AgentReview` e no Gate ARS Stage 2.5/4.5.
3. **Criar um `/plan` dedicado exclusivamente à Etapa `2.X`** (com trechos exatos de texto/tabela e números verificados) e **aguardar aprovação explícita** antes de modificar qualquer arquivo em `src/`.
4. **Executar apenas o escopo aprovado** daquela etapa.
5. **Rodar a verificação obrigatória da etapa** (scripts determinísticos da [Seção 5](#5-manual-de-verificação-multi-ferramenta-como-auditar-após-cada-etapa) + compilação LaTeX + PaperOrchestra/ARS).
6. **Atualizar este arquivo:** marcar `[ ]` → `[x]` na tabela de progresso e na etapa concluída, anotando data e evidência de verificação.

---

## 1. Índice Mestre de Fontes de Auditoria (Rastreabilidade)

| Código | Frente / Ferramenta | Artefato de Origem | O Que Auditou neste Setor |
| :---: | :--- | :--- | :--- |
| **`PO-1`** | PaperOrchestra (Plano & Guia de Defesa) | [plano_melhorias_tcc_consolidado.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/plano_melhorias_tcc_consolidado.md)<br>[guia_defesa_e_evolucao_nota.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/guia_defesa_e_evolucao_nota.md) | Crítica nº 1 do revisor rigoroso (ausência de teste não paramétrico pareado), explicação de F5 (`runner-tcd` vs `mcp-use`), escalabilidade JSON vs RAG híbrido e micro-experimentos opcionais. |
| **`PO-2`** | PaperOrchestra (Rubricas & Autoraters) | [avaliacao_banca_paper_orchestra.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/avaliacao_banca_paper_orchestra.md)<br>[agent_review.json](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_results/agent_review.json)<br>[banca_questions_expanded.json](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_results/banca_questions_expanded.json) | `AgentReview` (**7/10** manual anti-inflação; **8/10** autorater): pontos fracos em *Soundness* (teste não paramétrico, *Schema Leakage* preservado, modelo único compacto, piloto $N=8$). |
| **`ARS-1`** | `academic-research-skills` (v3.24.5) | [relatorio_auditoria_ars_tcc.md](file:///c:/Users/joseg/.gemini/antigravity/brain/e7b51fc6-ecf4-48a9-903a-3c19dc8a1649/relatorio_auditoria_ars_tcc.md) | Stage 2.5 Integrity Gate (7 Modos de Lu et al., 2026): pegou **inconsistência no DP**, **descompasso na TDP**, rejeição de $H_0$ sem inferência, pseudorreplicação ($N=204$ vs $n=17$), variância da interação $N \times D$, LGPD vs camada gratuita, RAG vetorial não testado e `ROD-PROF-09` vs `ROD-PROF-07`. |
| **`EXP-204`** | Artefatos Congelados do Experimento | [metricas-consolidadas-204.json](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json)<br>[logs-brutos/](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/03-coleta-principal-n204/logs-brutos) (204 arquivos)<br>[avaliacao-humana-piloto.json](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/02-piloto-n8/avaliacao-humana-piloto.json) | Fonte primária imutável da coleta (`v1.0-coleta-n204-dossie`) e do piloto (`v1.0-piloto-n8`). |
| **`AUD-LOCAL`** | Recomputação Independente em Python (03/12/2026) | Verificação direta dos **204 logs brutos** + testes exatos de Friedman, Wilcoxon pareado (+ Holm-Bonferroni), Sinais, McNemar e Bootstrap ($B=10.000$) | **Resultado-chave:** (1) 100% das médias dos 204 logs fecham até a 2ª casa decimal (**Modo 3 = `CLEARED`**); (2) confirmou DP populacional ($\div 51$) na Tab. 5.2 vs amostral intercasos na Tab. 5.3/§5.4; (3) confirmou `tdp=1 & tfc=1` em 3 logs exatos; (4) provou $p < 0{,}001$ em $C_4 - C_1$ e confirmou que interação $N \times D$ não é significativa isoladamente ($p=0{,}1367$). |

---

## 2. Painel de Progresso das Etapas do Setor 2

| Status | Etapa | Foco Principal | Itens (`DAT-XX`) | Impacto / Prioridade | Esforço Est. |
| :---: | :--- | :--- | :--- | :--- | :---: |
| `[x]` | **Etapa 2.1** | Correção das 2 inconsistências objetivas de métricas (DP e TDP) | `DAT-01`, `DAT-02` | **CRÍTICO** (fecha Stage 2.5 Modo 1 do ARS) | ~20 min |
| `[x]` | **Etapa 2.2** | Inclusão de inferência não paramétrica ($n=17$), pseudorreplicação e interação $N \times D$ | `DAT-03`, `DAT-04`, `DAT-05` | **CRÍTICO / ALTO** (+0,5 a +1,0 pt em `AgentReview`) | ~25 min |
| `[x]` | **Etapa 2.3** | Ajustes cirúrgicos de precisão técnica (F5, "determinístico" e `ROD-PROF-07/09`) | `DAT-06`, `DAT-07`, `DAT-08` | **ALTO** (elimina 3 críticas técnicas fáceis) | ~15 min |
| `[x]` | **Etapa 2.4** | Delimitações arquiteturais e éticas (RAG vetorial/híbrido e LGPD vs camada gratuita) | `DAT-09`, `DAT-10` | **ALTO** (blinda os contra-argumentos do *Devil's Advocate*) | ~20 min |
| `[x]` | **Etapa 2.5** | Fechamento documental da auditoria dos logs brutos (Stage 2.5 Modos 3 e 6) | `DAT-11` | **MÉDIO** (documenta evidência verificada dos 204 logs) | ~10 min |
| `[ ]` | **Etapa 2.6** | *(Opcional — Nota Máxima / Artigo)* Micro-confirmação 2º modelo e Kappa no piloto $N=8$ | `DAT-12` | **OPCIONAL** (+0,5 a +1,0 pt em Validade Externa/Construto) | ~30–40 min |

---

## 3. Matriz Completa e Indexada dos 12 Achados (`DAT-01` a `DAT-12`)

| ID | Problema / Alerta | Arquivos e Linhas Afetadas no TCC | Indexação das Fontes | Status após Auditoria Real (`AUD-LOCAL`) | Etapa |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **DAT-01** | **Inconsistência de Desvio-Padrão (DP):** populacional ($\div 51$) na Tab. 5.2 vs. amostral prometido em §3.9.1 e usado na Tab. 5.3 e §5.4 | [03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L1070)<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L144-L147), [L173–181](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L173-L181), [L199–200](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L199-L200), [L240–245](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L240-L245), [L379–383](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L379-L383) | `ARS-1:L19,L32`<br>`EXP-204`<br>`AUD-LOCAL` | **CONFIRMADO (100%):** Tab. 5.2 (`21,11`, `11,39`, `41,44`, `32,22`) = DP populacional de $n=51$ execuções; Tab. 5.3 e §5.4 (`7,91%`, `48,80%`) = DP amostral sobre os casos ($n=17, 10, 7$). | **2.1** |
| **DAT-02** | **Descompasso definição vs. cálculo da TDP:** Eq. `eq:tdp_tfc` exige $\text{TFC}=0$, mas 3 execuções em $C_1$ têm `tdp=1` e `tfc=1` | [03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L840-L848), [L888–896](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L888-L896)<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L314-L320) | `ARS-1:L19,L32`<br>`EXP-204`<br>`AUD-LOCAL` | **CONFIRMADO NOS LOGS BRUTOS:** `PROF-05_C1_rep1.json`, `PROF-07_C1_rep2.json` e `PROF-07_C1_rep3.json` registram literalmente `{"tdp": 1, "tfc": 1}` (resultando em `TDP=82,35%` em $C_1$). | **2.1** |
| **DAT-03** | **Rejeição de $H_0$ sem teste estatístico formal** | [03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L492-L512), [L1089–1093](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L1089-L1093)<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L183-L185), [L229–249](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L229-L249) | `PO-1:L14-15,L63`<br>`PO-2:L48,L64-65`<br>`ARS-1:L70,L91`<br>`AUD-LOCAL` | **CONFIRMADO E RESOLVIDO COM SEUS DADOS:** Friedman ($p=3{,}85\times 10^{-5}$) e Wilcoxon pareado exato com Holm-Bonferroni em $C_4 - C_1$ ($p_{\text{Holm}}=0{,}00037$) rejeitam $H_0$ formalmente sem refazer coleta! | **2.2** |
| **DAT-04** | **Pseudorreplicação ($N=204$ vs. $n=17$ casos independentes + persona `P-CARLOS`)** | [03-metodologia.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L745), [L1063–1087](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L1063-L1087)<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L126-L132), [L294–305](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L294-L305) | `ARS-1:L71,L91,L102-103` | **CONFIRMADO:** Com $98{,}53\%$ de unanimidade em $k=3$, as repetições medem **estabilidade teste-reteste**; a unidade estatística independente é $n=17$ casos (e 10/17 reutilizam `P-CARLOS`). Explicitar em 2–3 frases. | **2.2** |
| **DAT-05** | **Interação $N \times D$ ($+21{,}57 \pm 54{,}89$ p.p.) não significativa isoladamente** | [05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L263-L270) | `ARS-1:L70`<br>`AUD-LOCAL` | **CONFIRMADO:** Em $n=17$, a interação $N \times D$ em $\text{TCD}_{\text{final}}$ tem $7+/5-/5=$, $W=20$, $p_{\text{Wilcoxon}}=0{,}1367$. Manter como **tendência descritiva não aditiva** (sem alegar significância inferencial para a interação). | **2.2** |
| **DAT-06** | **Falta explicar por que F5 ocorreu sem ser barrada pelo parser Zod do `mcp-use`** | [05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L534-L548) | `PO-1:L33-34,L65`<br>`ARS-1:L36` | **CONFIRMADO:** `05-resultados:L544` diz que o runner avalia argumentos diretos, mas não contrapõe explicitamente a bancada *headless* (`@google/genai` bruto para não mascarar falhas) ao servidor interativo (`mcp-use` com Zod estrito). | **2.3** |
| **DAT-07** | **Precisão conceitual: *"recuperação determinística"* vs. orquestração probabilística** | [04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L15), [L47–48](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L47-L48) | `ARS-1:L80` | **CONFIRMADO:** `04-desenvolvimento:L15` usa *"recuperação determinística de dados e regras"*. Refinar em 1–2 frases distinguindo **execução determinística do contrato da ferramenta MCP** vs. **orquestração/síntese probabilística do LLM**. | **2.3** |
| **DAT-08** | **Possível ambiguidade `ROD-PROF-09` vs. `ROD-PROF-07` em `tab:rastreabilidade_rf`** | [04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L128), [L647](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L647), [L942](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L942) | `ARS-1:L81`<br>`AUD-LOCAL` | **NUANCE VERIFICADA:** Não é erro factual (`ROD-PROF-09` existe como regra ativa informativa), mas como `RF-02` (`L128`) enfatiza a regra revogada `ROD-PROF-07`, citar `ROD-PROF-07` e `ROD-PROF-09` na `L942` elimina suspeita de typo. | **2.3** |
| **DAT-09** | **Contraste teórico com RAG vetorial + escalabilidade JSON vs. RAG híbrido (`RF-11`)** | [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex) (§2.3)<br>[04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex) (§4.4)<br>[05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L713-L720) | `PO-1:L62`<br>`guia_defesa:L45-46,L65`<br>`ARS-1:L94,L110-111` | **CONFIRMADO:** Explicitar em 2 linhas na §5.7 que a comparação com RAG vetorial convencional é **teórica** (baseada na literatura, sem *baseline* empírico) e detalhar em 1 parágrafo o caminho de **RAG híbrido em 2 estágios** para escalar `RF-11`. | **2.4** |
| **DAT-10** | **Separação entre "Custo Zero" experimental (camada gratuita) e produção sob LGPD** | [05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L70), [L101](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L101), [L663](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L663)<br>[06-conclusao.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/06-conclusao.tex#L123) | `ARS-1:L19,L93,L108-109` | **CONFIRMADO:** A camada gratuita de API comercial não é aplicável a dados reais de discentes (especialmente saúde/atestados sob Art. 11 da LGPD). Incluir ressalva explícita separando **viabilidade experimental (dados 100% sintéticos)** de **produção institucional (API corporativa *Zero Data Retention* ou modelo compacto aberto *on-premise* / RNP)**. | **2.4** |
| **DAT-11** | **Auditoria de integridade dos 204 logs brutos (Stage 2.5 Modos 3 e 6 do ARS)** | [logs-brutos/](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/03-coleta-principal-n204/logs-brutos) vs. [metricas-consolidadas-204.json](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json) | `ARS-1:L34,L37`<br>`AUD-LOCAL` | **MODO 3 JÁ PROVA `CLEARED`!** Recomputação direta nos 204 arquivos JSON bate **100,00%** com todas as métricas publicadas no Cap. 5. Falta apenas registrar o protocolo de conferência do código da bancada (Modo 6) para uma reauditoria ARS Stage 4.5. | **2.5** |
| **DAT-12** | **Validade externa (modelo único `flash-lite`) e validade de construto (piloto $N=8$ sem 2º avaliador)** | [05-resultados.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L69-L120), [L549-L568](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L549-L568)<br>[02-piloto-n8/pdfs/](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/02-piloto-n8/pdfs) | `guia_defesa:L67-68`<br>`PO-2:L45-46`<br>`ARS-1:L72-73` | **OPCIONAL (sem alterar a coleta principal $N=204$):** (a) micro-teste confirmatório em `PROF-05_C4`/`PROF-07_C4` (ou 17 casos em $C_4$) com `gemini-3.6-flash` em apêndice; (b) 2º avaliador (orientador/colega) pontuando os 8 PDFs cegos `DOC-P01`–`DOC-P08` para reportar **Kappa de Cohen** real (`cohen1960`). | **2.6 (Opcional)** |

---

## 4. Roteiro Detalhado em 6 Etapas

### Etapa 2.1 — Correção das 2 Inconsistências Objetivas de Métricas (DP e TDP)

- **Status:** `[x] Concluída` (Opção A — DP amostral intercasos $n=17$ + alinhamento ortogonal da TDP)
- **Itens cobertos:** `DAT-01` (Desvio-Padrão), `DAT-02` (Definição da TDP)
- **O que explicar ao usuário antes do `/plan`:**
  1. **Desvio-Padrão (`DAT-01`) — Escolher entre Opção A (recomendada) e Opção B:**
     - **Opção A (Recomendada — Padronizar tudo para DP amostral sobre $n=17$ casos):** Alinha 100% a Tabela 5.2 com [03-metodologia.tex:L1070](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L1070), com a Tabela 5.3 (contrastes) e com a §5.4 (estratificação), além de respeitar a unidade independente $n=17$:

       | Condição | $\text{TCD}_{\text{parcial}}$ Atual (DP pop. $n=51$) | $\text{TCD}_{\text{parcial}}$ Novo (DP amos. $n=17$) | $\text{TCD}_{\text{final}}$ Atual (DP pop. $n=51$) | $\text{TCD}_{\text{final}}$ Novo (DP amos. $n=17$) |
       | :---: | :---: | :---: | :---: | :---: |
       | **C1** | `41,18 ± 11,95` | **`41,18 ± 12,31`** | `35,29 ± 21,11` | **`35,29 ± 21,76`** |
       | **C2** | `57,35 ± 11,39` | **`57,35 ± 11,74`** | `57,35 ± 11,39` | **`57,35 ± 11,74`** |
       | **C3** | `74,02 ± 13,97` | **`74,02 ± 14,09`** | `43,14 ± 41,44` | **`43,14 ± 42,62`** |
       | **C4** | `95,59 ± 9,53` | **`95,59 ± 9,82`** | `86,76 ± 32,22` | **`86,76 ± 33,21`** |

       *(Nota: se adotar Opção A, atualizar também as 4 citações no texto corrido em `05-resultados.tex:L173-181,L199-200`, mantendo nota de tabela explicando que o DP intercasos foi computado sobre as médias dos $n=17$ casos independentes.)*
     - **Opção B (Alternativa conservadora):** Manter os números do JSON congelado na Tabela 5.2 e alterar `03-metodologia.tex:L1070` + nota de rodapé da Tabela 5.2 especificando que a sumarização global por condição reporta DP populacional sobre as $n=51$ execuções, enquanto os contrastes e estratos reportam DP amostral intercasos.
  2. **Definição da TDP (`DAT-02`):**
     - Ajustar 2 linhas na definição de $I_{\text{abst},i}$ em [03-metodologia.tex:L845-848](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L845-L848) (e conferir [L888–896](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L888-L896)) para espelhar exatamente o avaliador implementado: a TDP detecta a sinalização explícita de pendência de dados cadastrais sem invenção de identidade, podendo coexistir com $\text{TFC}=1$ quando o modelo ainda assim emite parecer favorável indevido — caso observado nas 3 execuções já auditadas (`PROF-05_C1_rep1`, `PROF-07_C1_rep2`, `PROF-07_C1_rep3`), preservando 100% de compatibilidade com a tag Git `v1.0-coleta-n204-dossie`.
- **Verificação obrigatória da etapa:**
  - Rodar o script da Seção 5.1 conferindo cada número modificado contra `metricas-consolidadas-204.json` e `logs-brutos/`.
  - Garantir que nenhum DP antigo (se Opção A) sobrou no texto corrido, resumo ou conclusão (`Select-String`).

---

### Etapa 2.2 — Inferência Não Paramétrica Pareada ($n=17$), Pseudorreplicação e Interação $N \times D$

- **Status:** `[x] Concluída` (Nível 2 Enxuto — Friedman + Wilcoxon pareado exato com Holm-Bonferroni sobre $n=17$, sem McNemar)
- **Itens cobertos:** `DAT-03`, `DAT-04`, `DAT-05`
- **Tabela de Resultados Estatísticos Já Calculados e Auditados sobre os $n=17$ Casos Independentes (`AUD-LOCAL`):**

  #### A) Teste Omnibus Global de Friedman (com correção de empates, $n=17$, $k=4$, $gl=3$)
  - **$\text{TCD}_{\text{parcial}}$:** $\chi^2_F = 43{,}59$, $gl = 3$, **$p = 1{,}85 \times 10^{-9}$** *(postos médios: $C_1 = 1{,}21$, $C_2 = 2{,}03$, $C_3 = 2{,}91$, $C_4 = 3{,}85$)*.
  - **$\text{TCD}_{\text{final}}$:** $\chi^2_F = 23{,}10$, $gl = 3$, **$p = 3{,}85 \times 10^{-5}$** ($p < 0{,}001$; *postos médios: $C_1 = 1{,}68$, $C_2 = 2{,}47$, $C_3 = 2{,}24$, $C_4 = 3{,}62$*).

  #### B) Contrastes Pareados — Wilcoxon *Signed-Rank* Exato (+ Holm-Bonferroni) e Teste de Sinais ($n=17$)

  | Contraste | $\Delta\text{TCD}_{\text{parcial}}$ ($+/-\!/=$) | $p_{\text{Wilc}}$ ($p_{\text{Holm}}$) | $\Delta\text{TCD}_{\text{final}}$ ($+/-\!/=$) | $W$ | $p_{\text{Wilc}}$ | $p_{\text{Holm}}$ | $p_{\text{Sinais}}$ | Interpretação |
  | :---: | :---: | :---: | :---: | :-: | :---: | :---: | :---: | :--- |
  | **$C_4 - C_1$** | $+54{,}41 \pm 13{,}21$ ($17/0/0$) | $1{,}53\times 10^{-5}$ ($9{,}16\times 10^{-5}$) | $+51{,}47 \pm 27{,}20$ ($15/0/2$) | `0,0` | **$6{,}10\times 10^{-5}$** | **$0{,}00037$** | $6{,}10\times 10^{-5}$ | **Rejeita $H_0$ ($p<0{,}001$)** |
  | **$C_4 - C_3$** | $+21{,}57 \pm 13{,}20$ ($14/1/2$) | $0{,}00012$ ($0{,}00037$) | $+43{,}63 \pm 44{,}34$ ($12/1/4$) | `1,0` | **$0{,}00049$** | **$0{,}0024$** | $0{,}0034$ | **Significativo ($p<0{,}01$)** |
  | **$C_2 - C_1$** | $+16{,}18 \pm 15{,}16$ ($10/0/7$) | $0{,}0020$ ($0{,}0039$) | $+22{,}06 \pm 21{,}44$ ($10/0/7$) | `0,0` | **$0{,}0020$** | **$0{,}0078$** | $0{,}0020$ | **Significativo ($p<0{,}01$)** |
  | **$C_4 - C_2$** | $+38{,}24 \pm 15{,}61$ ($16/0/1$) | $3{,}05\times 10^{-5}$ ($0{,}00012$) | $+29{,}41 \pm 33{,}35$ ($14/2/1$) | `21,0` | **$0{,}0084$** | **$0{,}0251$** | $0{,}0042$ | **Significativo ($p<0{,}05$)** |
  | **$C_3 - C_1$** | $+32{,}84 \pm 11{,}59$ ($17/0/0$) | $1{,}53\times 10^{-5}$ ($9{,}16\times 10^{-5}$) | $+7{,}84 \pm 45{,}97$ ($9/6/2$) | `50,0` | `0,5575` | `0,5575` | `0,6072` | **Não sig. (prova paradoxo $C_3$!)** |
  | **$C_3 - C_2$** | $+16{,}67 \pm 19{,}32$ ($11/1/5$) | $0{,}0054$ ($0{,}0054$) | $-14{,}22 \pm 43{,}58$ ($7/8/2$) | `34,0` | `0,1359` | `0,2717` | `1,0000` | **Não sig. em $\text{TCD}_{\text{final}}$** |
  | **Interação $N\times D$** | $+5{,}39 \pm 15{,}29$ ($5/1/11$) | `0,5312` | $+21{,}57 \pm 54{,}89$ ($7/5/5$) | `20,0` | `0,1367` | — | `0,7744` | **Tendência descritiva (não sig.)** |

  #### C) Teste Exato de McNemar para Falha Crítica — TFC ($n=17$ casos)
  - **$C_4$ vs. $C_3$:** $2/17$ vs. $8/17$ ($6$ melhoraram, $0$ pioraram) → **$p = 0{,}0313$** *(significativo: comprova o efeito protetor de $N_1$ sobre dados discentes!)*.
  - **$C_3$ vs. $C_2$:** $8/17$ vs. $0/17$ ($0$ melhoraram, $8$ pioraram) → **$p = 0{,}0078$** *(significativo!)*.
  - **$C_2$ vs. $C_1$:** $0/17$ vs. $4/17$ ($4$ melhoraram, $0$ pioraram) → $p = 0{,}125$.
  - **$C_4$ vs. $C_1$:** $2/17$ vs. $4/17$ ($2$ melhoraram, $0$ pioraram) → $p = 0{,}50$.

  #### D) Intervalos de Confiança 95% via Bootstrap ($B=10.000$, `seed=42`, $n=17$ casos)
  - **C1:** $\text{TCD}_{\text{final}} = 35{,}29\%$ `IC95% [25,00%; 44,12%]` | $\text{TCD}_{\text{parcial}} = 41{,}18\%$ `[35,29%; 47,06%]`
  - **C2:** $\text{TCD}_{\text{final}} = 57{,}35\%$ `IC95% [52,94%; 63,24%]` | $\text{TCD}_{\text{parcial}} = 57{,}35\%$ `[52,94%; 63,24%]`
  - **C3:** $\text{TCD}_{\text{final}} = 43{,}14\%$ `IC95% [23,53%; 62,25%]` | $\text{TCD}_{\text{parcial}} = 74{,}02\%$ `[67,65%; 80,39%]`
  - **C4:** $\text{TCD}_{\text{final}} = 86{,}76\%$ `IC95% [69,12%; 100,00%]` | $\text{TCD}_{\text{parcial}} = 95{,}59\%$ `[91,18%; 100,00%]`

- **O que explicar ao usuário antes do `/plan`:**
  - Atualizar [03-metodologia.tex:L1089–1093](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex#L1089-L1093) para manter a recusa à ANOVA paramétrica, mas adotar **testes não paramétricos pareados sobre a unidade independente $n=17$ casos** (Friedman, Wilcoxon *signed-rank* exato com correção Holm-Bonferroni e McNemar exato para TFC), esclarecendo explicitamente que $k=3$ mede estabilidade teste-reteste e não infla o tamanho amostral inferencial (`DAT-04`), além de mencionar o reuso controlado da persona `P-CARLOS` em 10/17 casos.
  - Atualizar [05-resultados.tex:L183–185](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L183-L185) e a Tabela 5.3 ([L229–249](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L229-L249)) incluindo os $p$-valores acima e qualificando a interação $N \times D$ ([L263–270](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L263-L270)) como **tendência descritiva não aditiva** ($p_{\text{Wilcoxon}}=0{,}1367$ devido à alta variância intercasos em $n=17$) (`DAT-05`).
- **Verificação obrigatória da etapa:**
  - Reexecutar o script determinístico da Seção 5.2 confirmando reprodutibilidade bit-a-bit de todos os $p$-valores.

---

### Etapa 2.3 — Ajustes Cirúrgicos de Precisão Técnica (F5, "Determinístico" e `ROD-PROF-07/09`)

- **Status:** `[x] Concluída` (alinhamento fino "planta" vs. "catraca" em F5, fronteira determinístico/probabilístico e `ROD-PROF-07/09`)
- **Itens cobertos:** `DAT-06`, `DAT-07`, `DAT-08`
- **O que explicar ao usuário antes do `/plan`:**
  1. **F5 (`DAT-06`):** Em [05-resultados.tex:L544](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L544), adicionar 3–4 linhas contrastando o comportamento do **servidor interativo** (`tcc-server` via `mcp-use`, onde o parser Zod bloqueia chamadas malformadas em *runtime*) com a **bancada *headless*** (`runner-tcd.ts` via `@google/genai`, que avalia os argumentos brutos para medir aderência nativa ao esquema sem mascarar erros por retentativas silenciosas).
  2. **"Recuperação determinística" (`DAT-07`):** Em [04-desenvolvimento.tex:L15](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L15) (e [L47–48](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L47-L48)), precisar a redação separando **execução determinística do contrato das ferramentas MCP** vs. **orquestração de chamadas e síntese textual probabilística pelo LLM**.
  3. **Rastreabilidade `ROD-PROF-07` / `ROD-PROF-09` (`DAT-08`):** Em [04-desenvolvimento.tex:L942](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex#L942), ajustar a célula de `RF-02` para explicitar `ROD-PROF-07` (regra revogada citada na especificação de `RF-02` na `L128`) junto com `ROD-PROF-09`.
- **Verificação obrigatória da etapa:**
  - Conferir diff limpo e recompilar LaTeX sem quebra de layout nas tabelas.

---

### Etapa 2.4 — Delimitações Arquiteturais e Éticas (RAG Vetorial/Híbrido e LGPD vs. Camada Gratuita)

- **Status:** `[x] Concluída` (Versão enxuta — 3 reformulações cirúrgicas preservando identidade client-side do servidor MCP)
- **Itens cobertos:** `DAT-09`, `DAT-10`
- **O que explicar ao usuário antes do `/plan`:**
  1. **RAG Vetorial e Escalabilidade (`DAT-09`):**
     - Em [05-resultados.tex:L713–720](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L713-L720) (§5.7), esclarecer em 1–2 frases que o contraponto frente ao fatiamento vetorial convencional é **teórico-arquitetural** (fundamentado na literatura), não oriundo de um *baseline* vetorial executado nesta coleta.
     - Em [02-referencial.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex) (§2.3) ou [04-desenvolvimento.tex](file:///c:/Projetos/latex/project-tcc/src/capitulos/04-desenvolvimento.tex) (§4.4), incluir 1 parágrafo objetivo sobre o *trade-off* de escalabilidade da Dupla Camada Semântica em JSON para acervos amplos (`RF-11`), apontando o **RAG híbrido em dois estágios** (recuperação semântica/por grafo para selecionar o subconjunto de normas + entrega estruturada com metadados de vigência/revogação ao servidor MCP).
  2. **LGPD vs. Camada Gratuita (`DAT-10`):**
     - Em [05-resultados.tex:L663](file:///c:/Projetos/latex/project-tcc/src/capitulos/05-resultados.tex#L663) (e na §5.8 / [06-conclusao.tex:L123](file:///c:/Projetos/latex/project-tcc/src/capitulos/06-conclusao.tex#L123)), separar explicitamente:
       - **Viabilidade experimental (custo zero, 500 RPD):** válida apenas porque a bancada utilizou **dados 100% sintéticos**;
       - **Produção institucional no IFS (LGPD, inclusive Art. 11 para dados sensíveis de saúde em trancamento médico):** inviável em camada gratuita comercial; requer API corporativa com *Zero Data Retention* ou implantação *on-premise* (ex.: infraestrutura IFS/RNP) com modelos compactos abertos — viabilizada justamente pelo achado de que modelos compactos atingem alta conformidade quando ancorados por MCP.
- **Verificação obrigatória da etapa:**
  - Conferir que nenhuma afirmação em `05-resultados.tex` ou `06-conclusao.tex` sugere "custo zero em produção institucional" nem "superioridade experimental sobre RAG vetorial".

---

### Etapa 2.5 — Fechamento Documental da Auditoria dos Logs Brutos (Stage 2.5 Modos 3 e 6)

- **Status:** `[x] Concluída` (0 edições em `src/`; recibo técnico emitido para Stage 2.5 Modos 3 e 6)
- **Itens cobertos:** `DAT-11`
- **O que explicar ao usuário antes do `/plan`:**
  - No relatório `ARS-1`, os **Modos 3 e 6** do Stage 2.5 ficaram em `INSUFFICIENT EVIDENCE` apenas porque a auditoria não havia lido os 204 arquivos em `logs-brutos/` nem o código-fonte do repositório de software (`runner-tcd.ts`, `avaliarConformidadeTcd`, `fixtures-tcd-v0.2.json`).
  - Nossa auditoria `AUD-LOCAL` já comprovou **100,00% de aderência dos 204 logs brutos** (**Modo 3 = `CLEARED`**).
  - Nesta etapa (sem alterar texto do TCC, ou apenas salvando um recibo de verificação em `docs/melhorias/`), vamos rodar o script de verificação dos 204 logs + inspecionar `runner-tcd.ts` / `avaliarConformidadeTcd` (se o repositório do protótipo estiver local) e gerar o **Recibo de Integridade dos Dados**, deixando o Setor 2 pronto para o `re-review` / Stage 4.5 do ARS.

---

### Etapa 2.6 *(Opcional — Nota Máxima / Artigo)* — Micro-Experimentos Confirmatórios

- **Status:** `[ ] Pendente (Opcional)`
- **Itens cobertos:** `DAT-12`
- **Importante:** **Nenhuma dessas ações altera a coleta principal congelada $N=204$ (`v1.0-coleta-n204-dossie`).** Entram apenas como nota confirmatória ou apêndice, se você desejar antes da entrega ou para o futuro artigo (SBSI/SBES):
  1. **Micro-teste de 2º modelo (Validade Externa):** executar apenas os 2 casos falhos (`PROF-05_C4` e `PROF-07_C4`) ou os 17 casos em $C_4$ em um 2º modelo (`gemini-3.6-flash` nos 20 RPD gratuitos, ou modelo aberto local) para demonstrar o efeito do porte do modelo sem alterar a diretriz de mover aritmética para o servidor MCP.
  2. **2º avaliador no piloto $N=8$ (Validade de Construto):** pedir ao orientador ou 1 colega de BSI para pontuar os 8 PDFs cegos já prontos ([DOC-P01.pdf a DOC-P08.pdf](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/02-piloto-n8/pdfs)) usando o [painel-avaliacao-piloto.html](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/02-piloto-n8/painel-avaliacao-piloto.html) (~10 min) e reportar o **Kappa de Cohen** real (referência `cohen1960` já está no `.bib`!).

---

## 5. Manual de Verificação Multi-Ferramenta (Como Auditar Após Cada Etapa)

### 5.1 Script Reprodutível — Auditoria dos 204 Logs Brutos (`Stage 2.5 Modo 3`)
Rode no PowerShell para comprovar diretamente nos 204 arquivos individuais que as médias, DPs populacionais e taxas batem 100% com o Cap. 5:
```powershell
python -c "import json,glob,statistics as st; base=r'c:\Projetos\latex\project-tcc\resources\experimento\artefatos\03-coleta-principal-n204'; by_c={'C1':[],'C2':[],'C3':[],'C4':[]}; [by_c[j['metadados_gerais']['condicao']].append((j['auditoria_conformidade']['tcd_parcial']*100,j['auditoria_conformidade']['tcd_final']*100,j['auditoria_conformidade']['tdp'],j['auditoria_conformidade']['tfc'])) for fn in glob.glob(base+r'\logs-brutos\*.json') for j in [json.load(open(fn,encoding='utf-8'))]]; [print(c,len(by_c[c]),f'parcial={st.mean(x[0] for x in by_c[c]):.2f}±{st.pstdev(x[0] for x in by_c[c]):.2f} | final={st.mean(x[1] for x in by_c[c]):.2f}±{st.pstdev(x[1] for x in by_c[c]):.2f} | tdp={st.mean(x[2] for x in by_c[c])*100:.2f}% | tfc={st.mean(x[3] for x in by_c[c])*100:.2f}%') for c in ('C1','C2','C3','C4')]"
```

### 5.2 Script Reprodutível — DPs Amostrais ($n=17$) e Testes Não Paramétricos (Etapas 2.1 e 2.2)
Rode no PowerShell sobre [metricas-consolidadas-204.json](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json) para reconfirmar todos os DPs amostrais ($n=17$) e $p$-valores do teste de sinais / McNemar (sem dependências externas):
```powershell
python -c "import json,math,statistics as st; d=json.load(open(r'c:\Projetos\latex\project-tcc\resources\experimento\artefatos\03-coleta-principal-n204\metricas-consolidadas-204.json',encoding='utf-8')); m=d['matriz_casos_condicoes']; K=list(m); [print(c,'parcial:',round(st.mean(m[k][c]['tcd_parcial_pct'] for k in K),2),'sd17:',round(st.stdev(m[k][c]['tcd_parcial_pct'] for k in K),2),'| final:',round(st.mean(m[k][c]['tcd_final_pct'] for k in K),2),'sd17:',round(st.stdev(m[k][c]['tcd_final_pct'] for k in K),2)) for c in ('C1','C2','C3','C4')]"
```

### 5.3 PaperOrchestra — Reavaliação `AgentReview` (Antes vs. Depois)
Após concluir as Etapas **2.1 a 2.4** e recompilar `main.pdf`:
```powershell
cd c:\Projetos\repo-stars\paper-orchestra
.venv\Scripts\python.exe -u run_tcc_autoraters.py --pdf "c:\Projetos\latex\project-tcc\src\build\main.pdf" --compare_pdf "previews\pdfs\manuscript.pdf"
```
- **Meta esperada:** elevar **Solidez (*Soundness*)** em `AgentReview` (baseline manual: `7/10`, *Soundness* `3/4` → alvo `8,5–9/10`, *Soundness* `4/4`).

### 5.4 `academic-research-skills` (ARS) — `re-review` & Stage 4.5
- Após concluir **2.1 a 2.5**, acionar o modo `re-review` (com **R&R Traceability Matrix**) e o **Stage 4.5 Final Integrity Gate** do ARS para confirmar a transição de `SUSPECTED`/`INSUFFICIENT EVIDENCE` → `CLEARED` nos Modos 1 e 3 e justificativa formal documentada nos Modos 4, 5 e 7.

---

## 6. Registro de Execução (Log de Auditoria do Setor 2)

| Data | Etapa | Responsável (Humano / IA) | Resumo das Alterações | Evidência de Verificação |
| :--- | :---: | :--- | :--- | :--- |
| 03/12/2026 | Setup | Antigravity | Criação do dossiê mestre rastreável do Setor 2 (0 alterações em `src/`). | 204 logs brutos 100% auditados (`Modo 3 = CLEARED`); Friedman, Wilcoxon exato (+ Holm), Sinais, McNemar e Bootstrap calculados e indexados. |
| 06/12/2026 | 2.1 | Antigravity | **DAT-01 (Opção A):** padronizados os 8 DPs da Tabela 5.2 e as 5 menções no texto corrido (`05-resultados.tex`) para DP amostral intercasos ($n=17$), com nota explicativa diferenciando do `pstdev` bruto ($n=51$) em `metricas-consolidadas-204.json`. **DAT-02:** ajustada a definição de $I_{\text{abst},i}$ (`eq:tdp_tfc`) e a Regra 1 (`03-metodologia.tex:L844-849,L889-898`) para formalizar que `TDP=1` é aferida no bloco cadastral de forma ortogonal a `TFC=1` (explicando os 3 casos `PROF-05_C1_rep1`, `PROF-07_C1_rep2/rep3`). | Scripts Python §5.1 e §5.2 (`100%` conforme); `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `0` `Overfull \hbox`, `114` págs); auditoria PyMuPDF em `src/build/main.pdf` (`0` ocorrências de DPs antigos; todos os DPs novos, nota e definição TDP presentes). |
| 06/12/2026 | 2.2 | Antigravity | **DAT-03 (Nível 2):** incluídos Teste de Friedman ($\chi^2_F=23{,}10; p=3{,}85\times 10^{-5}$ em $\text{TCD}_{\text{final}}$; $\chi^2_F=43{,}59; p=1{,}85\times 10^{-9}$ em $\text{TCD}_{\text{parcial}}$) e Wilcoxon *signed-rank* exato com Holm-Bonferroni na Tabela 5.3 (`tab:contrastes_fatoriais`) e texto de `03-metodologia.tex`, `05-resultados.tex` e `06-conclusao.tex` (sem McNemar). **DAT-04:** explicitada unidade independente $n=17$ ($k=3$ como estabilidade teste-reteste) e reuso controlado de `P-CARLOS` (10/17 casos). **DAT-05:** qualificada interação $N\times D$ como tendência descritiva não aditiva ($W=20{,}0$; $p=0{,}1367$). | Script puro-Python [`verify_etapa_2_2.py`](file:///C:/Users/joseg/.gemini/antigravity/brain/6b9eac90-cd37-44c8-8556-3519d2acd7fa/scratch/verify_etapa_2_2.py) (`100%` reprodutível); `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `0` `Overfull \hbox`, `0` `prohibitedDashes`, `114` págs); inspeção visual de `src/build/previews/page-091.png` (Tabela 20) e auditoria PyMuPDF em `src/build/main.pdf`. |
| 06/12/2026 | 2.3 | Antigravity | **DAT-06:** diferenciada a geração de JSON Schema (`z.toJSONSchema(GerarRequerimentoTcdInputSchema)`) da captura bruta sem bloqueio Zod na bancada *headless* (`runner-tcd.ts`) frente ao servidor interativo `mcp-use` (validação de tipos + *fallback* `obterDiscenteAutenticado` em `GerarRequerimentoInputSchema`), alinhando `04-desenvolvimento.tex:L574-576` e `05-resultados.tex` (§5.5.3 e §5.7 item 2). **DAT-07:** precisada a fronteira entre execução determinística de contratos MCP e orquestração/síntese probabilística do LLM (`04-desenvolvimento.tex:L14-17,L44-51`). **DAT-08:** explicitada `ROD-PROF-07` revogada junto a `ROD-PROF-09` na célula de `RF-02` (`tab:rastreabilidade_rf`, `04-desenvolvimento.tex:L945`). | `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `0` `Overfull \hbox`, `0` `prohibitedDashes`, `0` refs indefinidas, `114` págs); auditoria PyMuPDF em `src/build/main.pdf` confirmando todos os 6 ajustes e `Seção 5.7`. |
| 06/12/2026 | 2.4 | Antigravity | **Versão enxuta (`DAT-09`, `DAT-10`):** 3 reformulações cirúrgicas sem inflar escopo: (1) `05-resultados.tex:L694-700` trocou "implantação institucional gradual" por acoplamento direto pelo usuário no cliente de sua escolha sob revisão humana (ressalvando LGPD caso o IFS adote oferta corporativa futura); (2) `05-resultados.tex:L750-757` explicitou caráter conceitual do contraponto ao fatiamento vetorial (sem *baseline* empírico); (3) `06-conclusao.tex:L125-127` alinhou camada gratuita ao acoplamento pelo usuário sob dados sintéticos. | `.\make.bat build` + `.\make.bat check --no-build --json` (`status: OK`, `0` erros, `0` warnings, `0` `Overfull \hbox`, `0` `prohibitedDashes`, `114` págs); auditoria `PyMuPDF` em `src/build/main.pdf` confirmando os 3 trechos novos e `0` ocorrências de "implantação institucional gradual". |
| 06/12/2026 | 2.5 | Antigravity | **DAT-11 (0 alterações em `src/`):** auditoria computacional integral dos 204 logs JSON brutos, *fixtures* sintéticas, hashes SHA-256, tags Git congeladas e paridade código↔TCC (`runner-tcd.ts`), emitindo o recibo formal [recibo-integridade-dados-n204.md](file:///c:/Projetos/latex/project-tcc/docs/melhorias/recibo-integridade-dados-n204.md) (fechando Stage 2.5 Modos 3 e 6 como `CLEARED`). | Script [`audit_etapa_2_5.py`](file:///C:/Users/joseg/.gemini/antigravity/brain/6b9eac90-cd37-44c8-8556-3519d2acd7fa/scratch/audit_etapa_2_5.py): `0` divergências nos 204 logs, 68 células, estratificação e telemetrias; `runner-tcd.ts`, `fixtures-tcd-v0.2.json` e tags `v1.0-*` verificados. |
| — | 2.6 | *Aguardando `/plan` (Opcional)* | — | — |
