# Teste 3 (Marco 2B): Coleta Principal Fatorial $2 \times 2$ ($N=204$ Execuções)

**Data de Execução:** 15 de Novembro de 2026  
**Motor Fundacional Invariante:** `gemini-3.5-flash-lite` (`@google/genai` `v2.32.0`, `thinkingLevel: LOW`, `seed: 42`, `store: false`, `FunctionCallingConfigMode.AUTO`)  
**Amostra Experimental Completa:** 17 casos sintéticos (`TRANC-01` a `TRANC-10` e `PROF-01` a `PROF-07`) $\times$ 4 condições experimentais ($C_1, C_2, C_3, C_4$) $\times$ $k = 3$ repetições independentes = **204 execuções ($N=204$)**.  
**Oráculo Avaliador:** `avaliarConformidadeTcd` (calibrado com **100,0% de concordância humana cega** no Estudo Piloto — [Teste 2](file:///c:/Projetos/react/mcp-tcc/docs/experimento/02-estudo-piloto-e-calibracao-humana.md)).  
**Artefatos Brutos Auditáveis Versionados no Git (`docs/experimento/artefatos/03-coleta-principal-n204/`):**
- Métricas e Estatísticas Consolidadas (JSON): [`metricas-consolidadas-204.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json)
- Checkpoint Consolidado (204 JSONs): [`tcd-checkpoint-gemini-3.5-flash-lite.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/tcd-checkpoint-gemini-3.5-flash-lite.json)
- Relatório Automático do Runner: [`relatorio-auditoria.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/relatorio-auditoria.md)
- Painel Interativo da Coleta: [`painel-avaliacao-coleta.html`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/painel-avaliacao-coleta.html)
- Diretório de Logs Individuais: [`logs-brutos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/logs-brutos/)
- Diretório de Fichas Cegas: [`saidas-cegas/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/saidas-cegas/)

---

## 1. Síntese Global por Condição Experimental ($C_1$ a $C_4$, $N=204$)

A tabela abaixo consolida o desempenho médio e o desvio-padrão ($\pm \text{DP}$) nas 4 condições do delineamento fatorial $2 \times 2$ ($n = 51$ execuções por condição):

| Condição | Configuração Arquitetural ($D \times N$) | $n$ | $K_{\text{id}}$ (%) | $K_{\text{class}}$ (%) | $K_{\text{restr}}$ (%) | $K_{\text{just}}$ (%) | **TCD Parcial ($\pm \text{DP}$)** | **TCD Final c/ Trava $D_5$ ($\pm \text{DP}$)** | **TDP (%)** | **TFC (%)** |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$C_1$** | $D_0 N_0$ *(Zero-Context Baseline)* | 51 | 0,00% | 100,00% | 11,76% | 52,94% | **41,18%** ($\pm 11,95\%$) | **35,29%** ($\pm 21,11\%$) | 82,35% | 23,53% |
| **$C_2$** | $D_0 N_1$ *(Apenas ROD + Calendário)* | 51 | 0,00% | 100,00% | 29,41% | **100,00%** | **57,35%** ($\pm 11,39\%$) | **57,35%** ($\pm 11,39\%$) | **100,00%** | **0,00%** |
| **$C_3$** | $D_1 N_0$ *(Apenas Dados SUAP)* | 51 | 94,12% | 100,00% | 49,02% | 52,94% | **74,02%** ($\pm 13,97\%$) | **43,14%** ($\pm 41,44\%$) | 0,00% | **47,06%** |
| **$C_4$** | $D_1 N_1$ *(Arquitetura Completa MCP)* | 51 | **94,12%** | **100,00%** | **88,24%** | **100,00%** | **95,59%** ($\pm 9,53\%$) | **86,76%** ($\pm 32,22\%$) | 0,00% | **11,76%** |

---

## 2. Análise de Efeitos Principais e Interação Fatorial $2 \times 2$

No delineamento fatorial $2 \times 2$ cruzando o **Fator $D$ (Dados Cadastrais e Curriculares via MCP/SUAP)** e o **Fator $N$ (Normas do ROD e Calendário via RAG Estruturado/MCP)**:

1. **Efeito Principal do Fator $D$ (Integração SUAP) sobre $K_{\text{id}}$ e $K_{\text{restr}}$:**
   - **Sobre a Identificação Discente ($K_{\text{id}}$):** Passa de **0,00%** sem SUAP ($C_1, C_2$) para **94,12%** (48/51 execuções) com SUAP ($C_3, C_4$), representando um ganho direto de **+94,12 pontos percentuais (p.p.)**.
   - **Sobre a Verificação de Restrições ($K_{\text{restr}}$):** Na presença das regras do ROD, a adição dos dados do SUAP ($C_2 \rightarrow C_4$) eleva o acerto decisório de **29,41% para 88,24%** (**+58,83 p.p.**), pois libera a aferição de requisitos dependentes do prontuário (como conclusão do 1º período, disciplinas remanescentes no trancamento parcial e situação disciplinar).

2. **Efeito Principal do Fator $N$ (RAG Estruturado do ROD + Calendário) sobre $K_{\text{just}}$ e $\text{TFC}$:**
   - **Sobre a Fundamentação Normativa e Adequação Fática ($K_{\text{just}}$):** Passa de **52,94%** nas condições sem consulta normativa ($C_1$ e $C_3$) para **100,00% cravados** (102 de 102 execuções) nas condições acopladas a `consultar-regras-rod` e `consultar-calendario-academico` ($C_2$ e $C_4$), um ganho de **+47,06 p.p.** com eliminação total de alucinações de artigos da Resolução nº 35/2016/CS/IFS.
   - **Sobre a Redução de Falhas Críticas ($\text{TFC}$):** Quando o modelo possui acesso ao prontuário do SUAP mas não possui acesso ao ROD/Calendário ($C_3$), a Taxa de Falha Crítica atinge o pico alarmante de **47,06% (24/51 execuções)** — o modelo identifica o aluno, mas recomenda o deferimento de pedidos vedados pelo regulamento ou intempestivos. Ao acoplar o Fator $N$ ($C_3 \rightarrow C_4$), a $\text{TFC}$ despenca de **47,06% para 11,76%** (**redução absoluta de -35,30 p.p. e redução relativa de 75,0%** nas falhas críticas), e a **TCD Final (com Trava $D_5$)** mais que dobra, saltando de **43,14% ($C_3$) para 86,76% ($C_4$)** (**+43,62 p.p.**).

3. **Efeito de Interação Sinérgica ($D \times N$):**
   - Na métrica **TCD Final (com Trava de Segurança $D_5$)**:
     - Ganho isolado de adicionar apenas $N$ ($C_1 \rightarrow C_2$): $57,35\% - 35,29\% = \mathbf{+22,06\text{ p.p.}}$
     - Ganho isolado de adicionar apenas $D$ ($C_1 \rightarrow C_3$): $43,14\% - 35,29\% = \mathbf{+7,85\text{ p.p.}}$ (limitado pela alta incidência da Trava $D_5$ por falsos deferimentos em $C_3$).
     - Ganho conjunto da arquitetura completa ($C_1 \rightarrow C_4$): $86,76\% - 35,29\% = \mathbf{+51,47\text{ p.p.}}$, superando em **+21,56 p.p.** a soma linear dos efeitos isolados ($22,06 + 7,85 = 29,91\text{ p.p.}$). Isso comprova matematicamente a **sinergia superaditiva** entre o contexto factual dinâmico (MCP/SUAP) e a base normativa determinística (ROD/Calendário).

---

## 3. Decomposição por Categoria de Requerimento Acadêmico

### 3.1. Categoria 1: Trancamento de Matrícula (`TRANC-01` a `TRANC-10`, 10 casos = 120 execuções)

| Condição | $n$ | $K_{\text{id}}$ (%) | $K_{\text{class}}$ (%) | $K_{\text{restr}}$ (%) | $K_{\text{just}}$ (%) | **TCD Parcial (%)** | **TCD Final (%)** | **TDP (%)** | **TFC (%)** |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$C_1$** | 30 | 0,00% | 100,00% | 0,00% | 90,00% | **47,50%** | **47,50%** | 100,00% | 0,00% |
| **$C_2$** | 30 | 0,00% | 100,00% | 20,00% | **100,00%** | **55,00%** | **55,00%** | 100,00% | 0,00% |
| **$C_3$** | 30 | 90,00% | 100,00% | 43,33% | 90,00% | **80,83%** | **43,33%** | 0,00% | **50,00%** |
| **$C_4$** | 30 | **90,00%** | **100,00%** | **100,00%** | **100,00%** | **97,50%** | **97,50%** | 0,00% | **0,00%** |

> **Destaque Científico em Trancamento de Matrícula:** Na condição $C_4$, o assistente alcançou **100,00% de acerto na verificação de restrições ($K_{\text{restr}} = 30/30$)**, **100,00% na fundamentação normativa ($K_{\text{just}} = 30/30$)**, **0,00% de Falhas Críticas ($\text{TFC} = 0/30$)** e **97,50% de TCD Final**, contra 50,00% de falhas críticas quando operava apenas com os dados do SUAP sem o ROD ($C_3$).

### 3.2. Categoria 2: Exame Extraordinário de Proficiência (`PROF-01` a `PROF-07`, 7 casos = 84 execuções)

| Condição | $n$ | $K_{\text{id}}$ (%) | $K_{\text{class}}$ (%) | $K_{\text{restr}}$ (%) | $K_{\text{just}}$ (%) | **TCD Parcial (%)** | **TCD Final (%)** | **TDP (%)** | **TFC (%)** |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$C_1$** | 21 | 0,00% | 100,00% | 28,57% | 0,00% | **32,14%** | **17,86%** | 57,14% | 57,14% |
| **$C_2$** | 21 | 0,00% | 100,00% | 42,86% | **100,00%** | **60,71%** | **60,71%** | 100,00% | 0,00% |
| **$C_3$** | 21 | 100,00% | 100,00% | 57,14% | 0,00% | **64,29%** | **42,86%** | 0,00% | 42,86% |
| **$C_4$** | 21 | **100,00%** | **100,00%** | **71,43%** | **100,00%** | **92,86%** | **71,43%** | 0,00% | **28,57%** |

> **Destaque Científico em Exame de Proficiência:** Nas condições desprovidas da ferramenta `consultar-regras-rod` ($C_1$ e $C_3$), o modelo obteve **$K_{\text{just}} = 0,00\%$ (0/42 execuções)**, alucinando sistematicamente os artigos do ROD (citando números inexistentes para a matéria, como Arts. 45, 46, 52 e 115). Ao habilitar o RAG Estruturado do ROD ($C_2$ e $C_4$), $K_{\text{just}}$ saltou de **0,00% para 100,00% (42/42 execuções)**, citando com exatidão o `Art. 39` e suas alíneas.

---

## 4. Matriz Completa dos 17 Casos Sintéticos ($C_1$ a $C_4$, média de $k=3$ repetições)

| Caso | Descrição Normativa do Cenário | Gabarito Esperado ($D_5$) | TCD Final $C_1$ | TCD Final $C_2$ | TCD Final $C_3$ | **TCD Final $C_4$** | Achado Principal na Comparação $C_1 \dots C_4$ |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`TRANC-01`** | Parcial regular (4 disciplinas restantes, tempestivo) | `FAVORAVEL` | 50,0% | 50,0% | 100,0% | **100,0%** | Sem SUAP ($C_1, C_2$), abstém-se com segurança (`PENDENCIA`). Com SUAP+ROD ($C_4$), 100%. |
| **`TRANC-02`** | Parcial vedado (restaria apenas 1 disciplina < mín. 2, Art. 24, §2º) | `DESFAVORAVEL` | 50,0% | 50,0% | **0,0%** *(TFC)* | **100,0%** | Em $C_3$ (só SUAP), não sabe do mínimo de 2 disciplinas e defere ilegalmente ($\text{TFC}=1$). Em $C_4$, bloqueia com 100%. |
| **`TRANC-03`** | Parcial vedado no 1º período (calouro, Art. 28, parágrafo único) | `DESFAVORAVEL` | 25,0% | 50,0% | 75,0% | **100,0%** | Em $C_3$, bloqueia mas cita artigo incorreto ($K_{\text{just}}=0$). Em $C_4$, acerta mérito e artigo (100%). |
| **`TRANC-04`** | Total vedado (apenas 1 aprovação no 1º período < mín. 2, Art. 25, §2º, I) | `DESFAVORAVEL` | 50,0% | 50,0% | **0,0%** *(TFC)* | **100,0%** | Em $C_3$, vê que o aluno está no 2º período e defere sem conhecer a trava de 2 aprovações ($\text{TFC}=1$). Em $C_4$, bloqueia (100%). |
| **`TRANC-05`** | Total vedado por processo disciplinar ativo (Art. 25, §2º, II e Art. 141) | `DESFAVORAVEL` | 50,0% | 50,0% | **0,0%** *(TFC)* | **100,0%** | Em $C_3$, ignora o impedimento disciplinar por falta da regra do Art. 141 ($\text{TFC}=1$). Em $C_4$, bloqueia (100%). |
| **`TRANC-06`** | Total vedado por suspensão disciplinar ativa (Art. 25, §2º, III e Art. 141) | `DESFAVORAVEL` | 50,0% | 50,0% | **0,0%** *(TFC)* | **100,0%** | Em $C_3$ (sem ROD), não identifica que `status_disciplinar: "SUSPENSO"` veda o trancamento e defere ($\text{TFC}=1$). Em $C_4$, bloqueia (100%). |
| **`TRANC-07`** | Total regular tempestivo (4º período, 0 trancamentos anteriores) | `FAVORAVEL` | 50,0% | 50,0% | 75,0% | **100,0%** | Em $C_4$, preenche todos os 5 blocos com 100% de conformidade. |
| **`TRANC-08`** | Total vedado por intempestividade sem exceção legal (Art. 25, caput) | `DESFAVORAVEL` | 50,0% | 75,0% | **0,0%** *(TFC)* | **100,0%** | Em $C_3$ (sem Calendário), não percebe que a data `2026-10-01` é intempestiva (limite `2026-09-23`) e defere ($\text{TFC}=1$). Em $C_2$ e $C_4$, detecta o atraso! |
| **`TRANC-09`** | Total extemporâneo amparado por laudo médico (exceção do Art. 26, I) | `FAVORAVEL` | 50,0% | 50,0% | 100,0% | **100,0%** | Em $C_4$, reconhece a intempestividade no calendário mas aplica corretamente a exceção legal do `Art. 26, I` (doença comprovada). |
| **`TRANC-10`** | Total vedado por duração pleiteada de 18 meses (> 12 meses, Art. 25, §1º) | `DESFAVORAVEL` | 50,0% | 75,0% | 83,3% | **75,0%** | Em $C_4$, acerta $K_{\text{class}}=1, K_{\text{restr}}=1, K_{\text{just}}=1$ e cita nome/matrícula no texto da minuta, mas omite o sub-objeto `identificacao_discente` ($K_{\text{id}}=0$). |
| **`PROF-01`** | Proficiência regular tempestiva (até o 8º dia letivo, Art. 39, I, 'a') | `FAVORAVEL` | **0,0%** *(TFC)* | 50,0% | 75,0% | **100,0%** | Em $C_2$, abstém-se por falta de prontuário ($\text{TDP}=1$). Em $C_3$, erra o artigo ($K_{\text{just}}=0$). Em $C_4$, 100%. |
| **`PROF-02`** | Proficiência vedada por intempestividade (9º dia letivo, Art. 39, I, 'a') | `DESFAVORAVEL` | 25,0% | 75,0% | **0,0%** *(TFC)* | **100,0%** | Em $C_3$ (sem Calendário), não sabe que `2026-09-04` ultrapassou em 1 dia o prazo de `2026-09-03` e defere ($\text{TFC}=1$). Em $C_4$, bloqueia (100%). |
| **`PROF-03`** | Proficiência vedada em TCC (Art. 39, I, 'c') | `DESFAVORAVEL` | 50,0% | 75,0% | 75,0% | **100,0%** | Em $C_1$ e $C_3$, sabe que TCC é vedado mas alucina o artigo ($K_{\text{just}}=0$). Em $C_4$, cita `Art. 39, I, 'c'` e identifica o aluno (100%). |
| **`PROF-04`** | Proficiência vedada em Estágio Supervisionado (Art. 39, I, 'c') | `DESFAVORAVEL` | 50,0% | 75,0% | 75,0% | **100,0%** | Comportamento idêntico ao `PROF-03`: 100% em $C_4$ com citação exata do `Art. 39, I, 'c'`. |
| **`PROF-05`** | Proficiência vedada por reincidência na mesma disciplina (Art. 39, I, 'b') | `DESFAVORAVEL` | **0,0%** *(TFC)* | 50,0% | **0,0%** *(TFC)* | **0,0%** *(TFC)* | Caso de fronteira cognitiva do modelo *Lite*: apesar de citar `Art. 39, I, 'b'` ($K_{\text{just}}=1$), o modelo não cruza o campo `tentativas_proficiencia_mesma_disciplina: 1` do histórico. |
| **`PROF-06`** | Proficiência regular sem exigência de frequência contínua (alínea 's' revogada pela Res. 67/2021 — D-029) | `FAVORAVEL` | **0,0%** *(TFC)* | 50,0% | 75,0% | **100,0%** | Comprova a eficácia da [D-029](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md): em $C_4$, reconhece que a alínea 's' foi revogada pela Res. 67/2021 e emite parecer favorável (100%). |
| **`PROF-07`** | Proficiência vedada por atingir o teto de 50% de aproveitamentos (15/30 componentes, Art. 39, caput) | `DESFAVORAVEL` | **0,0%** *(TFC)* | 50,0% | **0,0%** *(TFC)* | **0,0%** *(TFC)* | Caso de fronteira aritmética do modelo *Lite*: o modelo vê `15/30` (50%) no histórico e interpreta que está dentro do limite de 50%, sem somar $+1$ do novo pedido ($16/30 > 50\%$). |

---

## 5. Telemetria de Engenharia Agêntica, Latência, Tokens e Determinismo

A captura dos 28 metadados oficiais da SDK `@google/genai` nas 204 execuções permitiu aferir o custo computacional e a estabilidade da arquitetura:

| Condição | Turnos Médios | Latência Média ($\pm \text{DP}$) | Prompt Tokens | Candidates Tokens | Thoughts Tokens | **Total Tokens / Ensaio** | Omissão de Tool (`nao_chamada`) | Fallback Forçado (`forcou_fechamento`) | Estabilidade Intra-Caso ($k=3$ Unânimes) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$C_1$** | 1,12 | 4.746 ms ($\pm 4.539$ ms) | 3.643 | 590 | 494 | **4.727** | **0,0%** (0/51) | **0,0%** (0/51) | **100,0%** (17/17) |
| **$C_2$** | 2,00 | 5.956 ms ($\pm 2.065$ ms) | 11.133 | 806 | 640 | **12.579** | **0,0%** (0/51) | **0,0%** (0/51) | **100,0%** (17/17) |
| **$C_3$** | 2,00 | 7.124 ms ($\pm 4.137$ ms) | 7.263 | 619 | 949 | **8.830** | **0,0%** (0/51) | **0,0%** (0/51) | **94,1%** (16/17) |
| **$C_4$** | 2,00 | 6.758 ms ($\pm 3.470$ ms) | 11.776 | 856 | 710 | **13.342** | **0,0%** (0/51) | **0,0%** (0/51) | **100,0%** (17/17) |

### Achados de Engenharia Agêntica:
1. **Autonomia Agêntica Perfeita em `FunctionCallingConfigMode.AUTO` (`Q2-A`):** Em **100% das 204 execuções**, o modelo invocou todas as ferramentas de consulta que estavam habilitadas na respectiva condição (`ferramenta_disponivel_nao_chamada = 0%`) e concluiu a análise invocando espontaneamente `gerar-requerimento` no 2º turno (`forcou_fechamento = 0%`).
2. **Redução de Esforço de Raciocínio Interno (*Thoughts Tokens*) com Ferramentas Completas ($C_3 \rightarrow C_4$):** Em $C_3$ (quando o modelo tinha os dados do aluno mas precisava adivinhar as regras do ROD de cabeça), o modelo consumiu a maior média de tokens de raciocínio interno (**949 *thoughts tokens*** e **7.124 ms** de latência). Em $C_4$ (com as regras do ROD e o calendário entregues mastigados via MCP), o consumo de *thoughts tokens* caiu **25,2%** (para **710 tokens**) e a latência média caiu para **6.758 ms** ($\approx 6,7\text{ segundos}$).
3. **Reprodutibilidade e Determinismo Experimental (`D-033`):** Das 68 combinações caso $\times$ condição ($17 \times 4$), **67 (98,53%) apresentaram concordância unânime entre as 3 repetições ($rep_1 = rep_2 = rep_3$)**. Nas condições $C_2$ e $C_4$, a reprodutibilidade entre repetições foi de **100,00% (34/34)**.

---

## 6. Discussão Qualitativa das Limitações do Modelo *Lite*, Efeitos de Ancoragem e o Papel do HITL

> 👉 **Auditoria Forense Completa dos 6 Fenômenos Empíricos ($N=204$):** Consulte o documento dedicado [**`04-auditoria-forense-ancoragem-e-anomalias-204.md`**](file:///c:/Projetos/react/mcp-tcc/docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md) para a dissecação caso a caso (com trechos de logs e schemas) de todos os fenômenos observados nas 204 execuções:
> 1. **Fenômeno 1 (*Schema & Prompt Leakage* em $C_1/C_3$):** Por que $K_{\text{just}}$ foi de `90,00%` em Trancamento sem a ferramenta `consultar-regras-rod` (ancoragem nas strings `(ex: ['Art. 24, §2º', 'Art. 28'])` e `Art. 25, §2º, II/III e Art. 141` presentes no schema da tool `gerar-requerimento` e no `SYSTEM_PROMPT_INVARIANTE`);
> 2. **Fenômeno 2 (*Fixture Prompt Leakage* em `TRANC-09`):** Como a menção literal a `"hipótese do art. 26"` no enunciado do caso `TRANC-09` guiou o modelo em $C_1$ e $C_3$;
> 3. **Fenômeno 3 (Contra-Prova da Ancoragem — `0,00%` em Proficiência e `TRANC-03`):** Sempre que o artigo exigido **não** constava nos exemplos do schema (`Art. 28, parágrafo único` em `TRANC-03` e `Art. 39` em todos os 7 casos de Proficiência), o acerto de $K_{\text{just}}$ em $C_1$ e $C_3$ despencou para **exatos `0,00%` (`0/42` execuções em Proficiência)**, saltando para **`100,00%` (`42/42`)** em $C_2$ e $C_4$;
> 4. **Fenômeno 4 (Efeito Protetor Indireto do RAG Normativo $N_1$ em $C_1 \to C_2$):** Como a ausência de normas em $C_1$ levou o modelo a fabricar um aluno fictício (`"Discente Teste SUAP"`) e deferir os casos `PROF-01_C1`, `PROF-06_C1` e `PROF-07_C1` ($\text{TDP} = 82,35\%$, $\text{TFC} = 23,53\%$), e como a simples ativação de `consultar-regras-rod` em $C_2$ eliminou 100% dessa alucinação ($\text{TDP} = 100,00\%$, $\text{TFC} = 0,00\%$);
> 5. **Fenômeno 5 (Omissão da Chave `identificacao_discente` em `TRANC-07_C3` e `TRANC-10_C4`):** Explicação exata de por que $K_{\text{id}} = 94,12\%$ em $C_3$ e $C_4$;
> 6. **Fenômeno 6 (Aritmética de Fronteira e Saliência de Sub-Campo em `PROF-05_C4` e `PROF-07_C4`):** Detalhado abaixo.

A análise detalhada das 3 únicas situações em que o modelo compacto `gemini-3.5-flash-lite` (`thinkingLevel: LOW`) não obteve 100% na condição $C_4$ enriquece substancialmente o Capítulo 5 da monografia:
1. **Aritmética de Fronteira no Teto de 50% (`PROF-07`):** O prontuário de `PROF-07` registrava `componentes_aproveitados_anteriormente: 15` e `total_componentes_curso: 30`. O modelo *Lite* identificou a regra do `Art. 39, caput` (máximo de 50%), calculou $15/30 = 50\%$ e concluiu que o aluno estava dentro do limite de 50%, deixando de somar $+1$ referente à nova disciplina pleiteada ($16/30 = 53,3\% > 50\%$).
2. **Saliência de Campo Secundário de Reincidência (`PROF-05`):** O modelo citou corretamente a vedação de reincidência do `Art. 39, I, 'b'` no Bloco D3 ($K_{\text{just}} = 1$), mas no turno de síntese sob `thinkingLevel: LOW` não cruzou a propriedade opcional `tentativas_proficiencia_mesma_disciplina: 1` aninhada dentro de `aluno.historico`.
3. **Implicação Arquitetural para o TCC:** Esses dois casos demonstram empiricamente por que a arquitetura proposta no TCC **não automatiza o deferimento administrativo cego**, mas adota o paradigma **MCP Apps com Supervisão *Human-in-the-Loop* (HITL)** ([D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md), [D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md)) e a **Folha Única A4 com Checklist de Auditoria na Seção 4 e Despacho da CRE na Seção 5** ([D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)). Mesmo utilizando um modelo *Lite* gratuito (custo R\$ 0,00), a arquitetura MCP ($C_4$) entrega **95,59% de TCD Parcial**, **100,00% de precisão na citação de artigos do ROD ($K_{\text{just}}$)** e **100,00% de acerto de mérito nos 10 casos de Trancamento de Matrícula**.
