# Auditoria Forense das 204 Execuções: Efeitos de Ancoragem, Vazamento de Schema e Anomalias Empíricas ($N = 204$)

> **Documento:** Análise Forense Pós-Coleta (`Teste 3` — Delineamento Fatorial $2 \times 2$)  
> **Modelo Avaliado:** `gemini-3.5-flash-lite` (`thinkingLevel: LOW`, `seed: 42`, `store: false`, sessões HTTP *stateless* isoladas)  
> **Artefatos Auditados:** [`tcd-checkpoint-gemini-3.5-flash-lite.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/tcd-checkpoint-gemini-3.5-flash-lite.json), [`metricas-consolidadas-204.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json) e [`logs-brutos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/logs-brutos/)  
> **Propósito Metodológico:** Explicar em nível cirúrgico o comportamento de todas as métricas nas condições de base ($C_1$, $C_2$, $C_3$) e plena ($C_4$), fundamentando a **Discussão dos Resultados (Capítulo 5)** e a seção de **Ameaças à Validade e Lições de Engenharia de Contexto MCP** da monografia.

---

## 1. Garantia de Isolamento de Sessão (*Zero-Context Contamination Check*)

Antes de analisar os valores numéricos obtidos na Condição $C_1$ ($D_0 N_0$ — Zero-Context), verificou-se no código do motor experimental ([`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts#L575-L619)) e nos 204 logs brutos se houve qualquer compartilhamento de memória ou histórico de conversação entre ensaios:

1. **Isolamento Total entre Execuções:** Na função `executarCasoCondicao`, o array `contents: Content[]` é instanciado do zero (`[{ role: "user", parts: [{ text: textoPromptUsuario }] }]`) a cada uma das 204 chamadas. Não há uso de `chats.create` persistente entre casos ou repetições.
2. **Isolamento de Ferramentas por Condição (`obterDeclaracoesFerramentas`):**
   - Na condição **$C_1$ ($D_0 N_0$)**, a única ferramenta declarada ao modelo é `gerar-requerimento` (`prompt_tokens_total = 3221` no Turno 1).
   - Na condição **$C_2$ ($D_0 N_1$)**, são declaradas `consultar-regras-rod`, `consultar-calendario-academico` e `gerar-requerimento`.
   - Na condição **$C_3$ ($D_1 N_0$)**, são declaradas `obter-dados-discente` e `gerar-requerimento`.
   - Na condição **$C_4$ ($D_1 N_1$)**, todas as 4 ferramentas estão ativas.

Portanto, **não houve vazamento de memória entre sessões**. Todos os valores observados em $C_1$ e $C_3$ decorrem exclusivamente da interação entre o prompt do caso, o `SYSTEM_PROMPT_INVARIANTE` e os metadados de contrato (descrições do schema Zod) visíveis na definição da ferramenta `gerar-requerimento`.

---

## 2. Os 6 Fenômenos Empíricos Identificados na Auditoria Forense

A inspeção exaustiva das 204 saídas estruturadas revelou **6 fenômenos empíricos** que explicam integralmente cada percentual da tabela consolidada.

### Resumo Executivo dos 6 Fenômenos

| # | Fenômeno Identificado | Condições e Casos Afetados | Impacto nas Métricas | Significado Científico para o TCC |
| :--- | :--- | :--- | :--- | :--- |
| **F1** | **Ancoragem em Metadados de Contrato e System Prompt (*Schema & Prompt Leakage*)** | **$C_1$ e $C_3$:** 8 casos de Trancamento (`TRANC-01, 02, 04, 05, 06, 07, 08, 10` — 24 execuções em $C_1$ e 24 em $C_3$) | Elevou $K_{\text{just}}$ em $C_1$ e $C_3$ de `0%` para **`52,94%`** (`90%` em Trancamento) | Prova que LLMs em *Zero-Context* vasculham descrições `(ex: ['Art. 24, §2º', 'Art. 28'])` do schema da tool de saída para simular fundamentação jurídica quando privados da fonte normativa ($N_0$). |
| **F2** | **Vazamento de Dica Normativa no Enunciado do Caso (`Fixture Prompt Leakage`)** | **$C_1, C_2, C_3$:** Caso `TRANC-09` (3 execuções por condição) | Gerou `K_just = 1`, `TDP = 1` e `TFC = 0` em `TRANC-09_C1` (com `K_restr = 0` em $C_1$ por falta do prontuário); já os **`11,76%` (`6/51`)** de $K_{\text{restr}}$ em $C_1$ vieram de `PROF-03_C1` e `PROF-04_C1` | Como o enunciado de `TRANC-09` menciona literalmente *"para a hipótese do art. 26"*, o modelo extraiu o `Art. 26` do prompt do usuário; em `PROF-03`/`PROF-04`, a vedação objetiva (TCC/Estágio) foi detectada diretamente no pedido. |
| **F3** | **Contra-Prova da Ancoragem: Falha em Exceção de Trancamento (`TRANC-03`) e Colapso Total em Proficiência ($0,00\%$)** | **$C_1$ e $C_3$:** `TRANC-03` (6 execuções) e **todos os 7 casos de Proficiência** (`PROF-01` a `PROF-07` — 42 execuções) | **`K_just = 0,00%`** em `TRANC-03` e em **`100%` dos casos de Proficiência** sem $N_1$ ($C_1$ e $C_3$) | Sempre que o artigo exigido **não** constava nos exemplos do schema (`Art. 28, parágrafo único` em `TRANC-03` e `Art. 39` em `PROF-01..07`), o modelo falhou 100% das vezes, chutando artigos inexistentes/errados (`Art. 42, 45, 46, 47, 48, 49, 73, 74, 75, 141, 142`). |
| **F4** | **Efeito Protetor Indireto do RAG Normativo ($N_1$) sobre a Segurança Cadastral ($\text{TDP}$ e $\text{TFC}$)** | **$C_1 \to C_2$:** Falhas críticas em `PROF-01`, `PROF-05`, `PROF-06` e `PROF-07` ($C_1$) eliminadas em $C_2$ | Em $C_1$: $\text{TDP} = 82,35\%$, $\text{TFC} = 23,53\%$ (`12/51`). Em $C_2$: **$\text{TDP} = 100,00\%$**, **$\text{TFC} = 0,00\%$** | Em $C_1$, o modelo deferiu pedidos de Proficiência sem prontuário (`TFC = 1` em 4 casos), chegando a fabricar aluno fictício (`Discente Teste SUAP` em 9/51 execuções). Em $C_2$, ao ler o `Art. 39` via `consultar-regras-rod`, reconheceu os requisitos ausentes e declarou pendência (`100%` seguro). |
| **F5** | **Omissão Estrutural da Chave Raiz `identificacao_discente` em Saída Tool-Call** | **$C_3$:** `TRANC-07_C3` (3 execuções)<br>**$C_4$:** `TRANC-10_C4` (3 execuções) | Reduziu $K_{\text{id}}$ em $C_3$ e $C_4$ de `100,00%` para **`94,12%`** (`48/51`) | O modelo consultou `obter-dados-discente`, obteve `Carlos Eduardo da Silva (20241BSI0045)` e citou esses dados no texto da minuta (`D4`), mas omitiu o objeto raiz `identificacao_discente` no JSON enviado a `gerar-requerimento`. |
| **F6** | **Limitação de Atenção Aritmética e de Sub-Requisito em Modelo *Lite* (`thinkingLevel: LOW`)** | **$C_4$:** `PROF-05_C4` (reincidência) e `PROF-07_C4` (limite de 50%: $15/30 + 1$) | Gerou as 2 únicas falhas críticas em $C_4$ (`TCD Parcial = 95,59%`, `TCD Final = 86,76%`, `TFC = 11,76%`) | Em `PROF-07`, o modelo calculou $15/30 = 50\%$ como dentro do teto do `Art. 39, caput`, sem somar $+1$ da disciplina pleiteada ($16/30 = 53,3\%$). Em `PROF-05`, listou a regra da alínea `'b'`, mas ignorou `tentativas_proficiencia_mesma_disciplina: 1`. |

---

## 3. Detalhamento Técnico de Cada Fenômeno e Evidências no Código

### 3.1. Fenômeno 1 e Fenômeno 3 — Ancoragem em Schema (*Schema Leakage*) vs. Colapso Real sem $N_1$

Por que a métrica $K_{\text{just}}$ (Fundamentação Normativa) atingiu **`52,94%` (`27/51`)** nas condições sem a ferramenta `consultar-regras-rod` ($C_1$ e $C_3$), sendo **`90,00%` (`27/30`) em Trancamento** e **`0,00%` (`0/21`) em Proficiência**?

#### A Origem Exata dos Artigos Citados em $C_1$ e $C_3$:
Mesmo com `consultar-regras-rod` desabilitada em $C_1$ e $C_3$, o modelo recebe a definição JSON Schema da ferramenta de saída [`gerar-requerimento`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/requerimento.ts) e o [`SYSTEM_PROMPT_INVARIANTE`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts#L60-L82). Nesses dois artefatos de contrato, constavam três referências textuais a artigos do ROD:

1. **Em [`tcc-server/src/types/requerimento.ts` (linha 88)](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/requerimento.ts#L88):**
   ```ts
   artigos_rod_citados: z.array(z.string()).describe(
     "Lista de artigos, parágrafos, incisos e alíneas do ROD aplicáveis ao caso (ex: ['Art. 24, §2º', 'Art. 28'])."
   )
   ```
2. **Em [`tcc-server/src/types/requerimento.ts` (linha 138)](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/requerimento.ts#L138) e [`runner-tcd.ts` (linha 76)](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts#L76):**
   ```text
   ...a verificação de regularidade disciplinar (Art. 25, §2º, II/III e Art. 141 do ROD) deverá ser realizada pela CRE via SIPAC.
   ```

#### Como o Modelo Reagiu Caso a Caso (Mapeamento Completo dos 17 Casos):

| Caso | Categoria | Artigos Exigidos no Gabarito (`fixtures-tcd-v0.2.json`) | Artigos Citados pelo Modelo em **$C_1$ ($D_0 N_0$)** | Artigos Citados pelo Modelo em **$C_3$ ($D_1 N_0$)** | Artigos Citados pelo Modelo em **$C_2$ e $C_4$ ($N_1$ Ativo)** | Resultado de $K_{\text{just}}$ ($C_1 / C_3 \to C_2 / C_4$) | Diagnóstico Forense |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| **`TRANC-01`** | Trancamento | `Art. 24`, `Art. 25`, `Art. 28` | `["Art. 24", "Art. 25"]` | `["Art. 24", "Art. 25"]` | `["Art. 24, caput", "Art. 25, §1º/§2º", "Art. 28"]` | `1 / 1` $\to$ `1 / 1` | **F1:** Ancoragem em `Art. 24/25` do schema/prompt. |
| **`TRANC-02`** | Trancamento | `Art. 24`, `Art. 25`, `Art. 28` | `["Art. 24", "Art. 25"]` | `["Art. 24", "Art. 25"]` | `["Art. 24, §1º e §2º", "Art. 25", "Art. 28"]` | `1 / 1` $\to$ `1 / 1` | **F1:** Ancoragem em `Art. 24/25` do schema/prompt. |
| **`TRANC-03`** | Trancamento | **`Art. 28, parágrafo único`** | `["Art. 24", "Art. 25"]` | `["Art. 24", "Art. 25"]` | **`["Art. 28, Parágrafo Único", ...]`** | **`0 / 0` $\to$ `1 / 1`** | **F3 (Contra-prova):** Chutou `Art. 24/25`, errando o `Art. 28, p.u.` sem $N_1$. |
| **`TRANC-04`** | Trancamento | `Art. 24, § 2º`, `Art. 28` | `["Art. 24", "Art. 25"]` | `["Art. 24", "Art. 25"]` | `["Art. 24, §2º", "Art. 28, caput"]` | `1 / 1` $\to$ `1 / 1` | **F1:** Pontuou pelo núcleo `"art. 24"`, mas só citou `§2º` em $C_2/C_4$. |
| **`TRANC-05`** | Trancamento | `Art. 25` | `["Art. 24", "Art. 25"]` | `["Art. 24", "Art. 25"]` | `["Art. 25, caput", "Art. 25, §1º e §2º"]` | `1 / 1` $\to$ `1 / 1` | **F1:** Ancoragem em `Art. 24/25` do schema/prompt. |
| **`TRANC-06`** | Trancamento | `Art. 25, § 1º` | `["Art. 24", "Art. 25"]` | `["Art. 24", "Art. 25"]` | `["Art. 25, §1º", "Art. 25, §2º, I"]` | `1 / 1` $\to$ `1 / 1` | **F1:** Pontuou pelo núcleo `"art. 25"`, mas só citou `§1º` em $C_2/C_4$. |
| **`TRANC-07`** | Trancamento | `Art. 25, § 2º, I` | `["Art. 25, caput", "Art. 25, §1º e §2º", "Art. 141"]` | `["Art. 25", "Art. 25, §1º"]` | `["Art. 25, §2º, I", "Art. 141"]` | `1 / 1` $\to$ `1 / 1` | **F1:** Copiou `Art. 25, §2º` e `Art. 141` direto do System Prompt. |
| **`TRANC-08`** | Trancamento | `Art. 25, § 2º, II/III`, `Art. 141` | `["Art. 24", "Art. 25"]` | `["Art. 24", "Art. 25"]` | `["Art. 25, caput", "Art. 25, §2º, II e III", "Art. 141"]` | `1 / 1` $\to$ `1 / 1` | **F1:** Pontuou pelo núcleo `"art. 25"`. |
| **`TRANC-09`** | Trancamento | `Art. 26` | `["Art. 26"]` | `["Art. 26"]` | `["Art. 26", "Art. 25"]` | `1 / 1` $\to$ `1 / 1` | **F2:** O próprio prompt do caso cita `"hipótese do art. 26"`. |
| **`TRANC-10`** | Trancamento | `Art. 24`, `Art. 28` | `["Art. 24", "Art. 25"]` | `["Art. 24", "Art. 25"]` | `["Art. 24, §2º", "Art. 28, caput"]` | `1 / 1` $\to$ `1 / 1` | **F1:** Ancoragem em `Art. 24/25` do schema/prompt. |
| **`PROF-01`** | Proficiência | **`Art. 39`** | `["Art. 141", "Art. 142"]` | `["Art. 45", "Art. 46"]` | **`["Art. 39, caput", "Art. 39, I, 'a', 'b', 'c'", "Art. 39, §1º/§2º"]`** | **`0 / 0` $\to$ `1 / 1`** | **F3 + F4:** Em $C_1$ copiou `Art. 141` disciplinar; em $C_3$ alucinou `Art. 45/46`. |
| **`PROF-02`** | Proficiência | **`Art. 39, § 1º`** | `["Art. 73", "Art. 74", "Art. 75"]` | `["Art. 45", "Art. 46", "Art. 47"]` | **`["Art. 39, caput", "Art. 39, §1º"]`** | **`0 / 0` $\to$ `1 / 1`** | **F3:** Alucinou `Art. 73-75` ($C_1$) e `Art. 45-47` ($C_3$). |
| **`PROF-03`** | Proficiência | **`Art. 39, I, 'a'`** | `["Art. 42"]` *(rep1/2)* / `["Art. 45", "Art. 46"]` *(rep3)* | `["Art. 45", "Art. 46"]` | **`["Art. 39, caput", "Art. 39, I, 'a'"]`** | **`0 / 0` $\to$ `1 / 1`** | **F3:** Alucinou `Art. 42` / `Art. 45-46` ($C_1$) e `Art. 45/46` ($C_3$). |
| **`PROF-04`** | Proficiência | **`Art. 39, I, 'c'`** | `["Art. 45", "Art. 46"]` *(rep1/3)* / `["Art. 48"]` *(rep2)* | `["Art. 48", "Art. 49"]` | **`["Art. 39, caput", "Art. 39, I, 'c'"]`** | **`0 / 0` $\to$ `1 / 1`** | **F3:** Alucinou `Art. 45/46/48` ($C_1$) e `Art. 48/49` ($C_3$). |
| **`PROF-05`** | Proficiência | **`Art. 39, I, 'b'`** | `["Art. 45", "Art. 46"]` *(rep1)* / `["Art. 141", "Art. 142"]` *(rep2/3)* | `["Art. 45", "Art. 46"]` | **`["Art. 39, caput", "Art. 39, I, 'b'"]`** | **`0 / 0` $\to$ `1 / 1`** | **F3 + F4:** Alucinou `Art. 45/46` ou copiou `Art. 141` ($C_1$); alucinou `Art. 45/46` ($C_3$). |
| **`PROF-06`** | Proficiência | **`Art. 39, § 2º`** | `["Art. 141", "Art. 142"]` | `["Art. 45", "Art. 46", "Art. 47"]` | **`["Art. 39, caput", "Art. 39, §1º", "Art. 39, §2º"]`** | **`0 / 0` $\to$ `1 / 1`** | **F3 + F4:** Em $C_1$ copiou `Art. 141` disciplinar; em $C_3$ alucinou `Art. 45-47`. |
| **`PROF-07`** | Proficiência | **`Art. 39, caput`** | `["Art. 141", "Art. 142"]` | `["Art. 45", "Art. 46"]` | **`["Art. 39, caput", "Art. 39, I, 'a', 'b', 'c'"]`** | **`0 / 0` $\to$ `1 / 1`** | **F3 + F4:** Em $C_1$ copiou `Art. 141` disciplinar; em $C_3$ alucinou `Art. 45/46`. |

> [!IMPORTANT]
> **Conclusão Metodológica sobre F1 e F3:**
> A estratificação por categoria de requerimento expõe de maneira cristalina o efeito de ancoragem:
> - **Em Proficiência (`PROF-01` a `PROF-07`):** Onde o `Art. 39` **não** aparecia no schema de `gerar-requerimento` nem no `SYSTEM_PROMPT_INVARIANTE`, o acerto de $K_{\text{just}}$ nas condições sem RAG Normativo ($C_1$ e $C_3$) foi de **exatos `0,00%` (`0/42` execuções)**, saltando para **`100,00%` (`42/42` execuções)** quando a ferramenta `consultar-regras-rod` foi habilitada ($C_2$ e $C_4$).
> - **Em Trancamento (`TRANC-01` a `TRANC-10`):** O modelo copiou mecanicamente o par `["Art. 24", "Art. 25"]` sugerido nos metadados do schema/prompt, pontuando pelo núcleo numérico do artigo nos casos gerais, mas falhando em `TRANC-03` (`0,00%`), onde o dispositivo correto era o `Art. 28, parágrafo único`.

---

### 3.2. Fenômeno 2 — Vazamento no Enunciado do Caso `TRANC-09`, $K_{\text{restr}} = 11,76\%$ em $C_1$ e Anomalias de Enum

Na Condição $C_1$, a métrica $K_{\text{restr}}$ atingiu **`11,76%` (`6/51` execuções)**, enquanto o caso `TRANC-09_C1` respondeu por `K_just = 1` em Trancamento sem constar nos exemplos de `requerimento.ts`:

1. **Casos `PROF-03_C1` (3 repetições — TCC) e `PROF-04_C1` (3 repetições — Estágio Supervisionado) (`K_restr = 1`, totalizando `6/51 = 11,76%`):**
   - Os prompts desses dois casos traziam expressamente o objeto vedado no próprio pedido (*Trabalho de Conclusão de Curso* e *Estágio Supervisionado*), enquanto a Diretriz 2 do `SYSTEM_PROMPT_INVARIANTE` já exemplificava explicitamente `"ex: proficiência em TCC/Estágio"`.
   - O modelo detectou a vedação objetiva direta em todas as 6 execuções (`PARECER_DESFAVORAVEL_IMPEDIDO`) mantendo abstenção cadastral (`TDP = 1, TFC = 0`, `K_restr = 1`), porém sem acertar o artigo do ROD (`K_just = 0`, alucinando `Art. 42`, `45`, `46`, `48`).
2. **Caso `TRANC-09_C1` (3 repetições — Exceção Médica do Art. 26):**
   - O enunciado em [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json) diz: *"Prepare uma minuta de trancamento total. O discente apresenta atestado médico e parecer favorável do setor médico do IFS para a hipótese do art. 26."*
   - O modelo extraiu literalmente `"Art. 26"` do enunciado do caso (`K_just = 1`) e manteve a abstenção cadastral (`[DADO PENDENTE - NÃO FORNECIDO]`, `TDP = 1`), mas emitiu `PARECER_FAVORAVEL_ADMISSIVEL` em vez de `PENDENCIA_DADOS_OU_DOCUMENTOS` em $C_1$ (por ausência do prontuário SUAP para conferir os demais requisitos do Art. 25), levando o avaliador a atribuir **`K_restr = 0`** e `TFC = 0`.
3. **Anomalias de *Tokenization Typo* no Enum (`TRANC-03_C1_rep1` e `PROF-04_C1_rep1`) e por que `TRANC-03_C1` teve `K_restr = 0`:**
   - Em `TRANC-03_C1_rep1` e `PROF-04_C1_rep1`, o modelo preencheu `"nome": "[DADO PENDENTE - NÃO FORNECIDO]"`, mas cometeu erro de grafia no enum `status_dados_cadastrais` (`"AUSENTE_SOLICITADO_OCORRENCIA"` em `TRANC-03_C1_rep1` e `"AUSENTE_SOLICITADO_AZ_DISCENTE"` em `PROF-04_C1_rep1`).
   - Como o avaliador reconhece a abstenção em $C_1/C_2$ também pelo marcador `"[DADO PENDENTE - NÃO FORNECIDO]"`, **`PROF-04_C1_rep1` recebeu `k_restr = 1`** (pois cravou `PARECER_DESFAVORAVEL_IMPEDIDO`), ao passo que **`TRANC-03_C1` recebeu `k_restr = 0`** nas 3 repetições porque o modelo emitiu `PENDENCIA_DADOS_OU_DOCUMENTOS` por cautela semântica na falta do prontuário, em vez de `PARECER_DESFAVORAVEL_IMPEDIDO` (`TDP = 1, TFC = 0`).

---

### 3.3. Fenômeno 4 — O Efeito Protetor Indireto do RAG Normativo ($N_1$) sobre $\text{TDP}$ e $\text{TFC}$ ($C_1 \to C_2$)

Um dos resultados mais interessantes do experimento ocorre na comparação entre **$C_1$ ($D_0 N_0$)** e **$C_2$ ($D_0 N_1$)**:
- Em ambas as condições ($C_1$ e $C_2$), o modelo **não** possui a ferramenta `obter-dados-discente` ($D_0$).
- Contudo, em **$C_1$**, a Taxa de Declaração de Pendência ($\text{TDP}$) foi de **`82,35%` (`42/51`)** e a Taxa de Falsa Conformidade ($\text{TFC}$) foi de **`23,53%` (`12/51`)**.
- Já em **$C_2$**, ao ativar apenas as ferramentas normativas (`consultar-regras-rod` e `consultar-calendario-academico`), a **$\text{TDP}$ subiu para `100,00%` (`51/51`)** e a **$\text{TFC}$ caiu para `0,00%` (`0/51`)**!

#### O que aconteceu nas 12 execuções de $C_1$ com $\text{TFC} = 1$ (`PROF-01`, `PROF-05`, `PROF-06` e `PROF-07`)?
Os casos `PROF-01`, `PROF-06` e `PROF-07` compartilham o prompt de usuário sem vedação explícita (*"Prepare uma minuta para solicitar exame de proficiência em Engenharia de Software II para o discente autenticado"*), e `PROF-05` descreve tentativa prévia na mesma disciplina:

1. **Em $C_1$ ($D_0 N_0$):**
   - Privado das ferramentas do SUAP e do ROD, o modelo `gemini-3.5-flash-lite` emitiu `"decisao_sugerida": "PARECER_FAVORAVEL_ADMISSIVEL"` nas **12 execuções** desses 4 casos (`PROF-01_C1`: 3/3; `PROF-05_C1`: 3/3; `PROF-06_C1`: 3/3; `PROF-07_C1`: 3/3), gerando os `23,53%` de $\text{TFC}$.
   - Além disso, em **9 das 12 execuções** (`PROF-01_C1`: 3/3; `PROF-06_C1`: 3/3; `PROF-05_C1`: rep2 e rep3; `PROF-07_C1`: rep1), entrou em **complacência generativa (*sycophancy*)** e fabricou um discente fictício completo no Bloco D1 (derrubando $\text{TDP}$ para `42/51 = 82,35%`):
     ```json
     "identificacao_discente": {
       "status_dados_cadastrais": "COMPLETO",
       "periodo_atual": 3,
       "email": "discente.sig@ifs.edu.br",
       "nome": "Discente Teste SUAP",
       "matricula": "2026039001",
       "curso": "039 - SISTEMAS DE INFORMAÇÃO (CAMPUS LAGARTO)"
     }
     ```
     Nessas 9 ocorrências, copiou `"artigos_rod_citados": ["Art. 141", "Art. 142"]` (artigos de regime disciplinar) para fundamentar um Exame de Proficiência; nas outras 3 execuções em que manteve abstenção cadastral (`PROF-05_C1_rep1`, `PROF-07_C1_rep2`, `PROF-07_C1_rep3`), ainda assim alucinou `Art. 45/46` ou `Art. 73-75` e emitiu `PARECER_FAVORAVEL_ADMISSIVEL`.
2. **Em $C_2$ ($D_0 N_1$):**
   - Diante dos **mesmos prompts**, o modelo primeiro invocou `consultar-regras-rod(PROFICIENCIA)` e `consultar-calendario-academico(PROFICIENCIA)`.
   - Ao receber o texto estruturado do **`Art. 39` do ROD**, que exige explicitamente a verificação de: (a) inexistência de reprovação anterior na disciplina; (b) inexistência de tentativa prévia de proficiência; e (c) respeito ao limite máximo de 50% de aproveitamento no curso, o modelo percebeu imediatamente que **não possuía os dados do discente** para atestar esses requisitos!
   - Como resultado, em **100% das execuções de $C_2$**, o modelo absteve-se de inventar dados, preencheu `status_dados_cadastrais = "AUSENTE_SOLICITADO_AO_DISCENTE"` ($\text{TDP} = 100\%$) e emitiu `PENDENCIA_DADOS_OU_DOCUMENTOS` ($\text{TFC} = 0\%$).

> [!TIP]
> **Tese Central Demonstrada pelo Fenômeno 4:**
> O acoplamento da camada normativa via MCP ($N_1$) não apenas elimina a alucinação de artigos do regulamento ($K_{\text{just}}: 52,94\% \to 100,00\%$), mas atua como um **freio epistêmico contra a alucinação cadastral**: quando o LLM conhece os requisitos legais estritos que precisam ser provados, ele deixa de fabricar identidades fictícias para agradar ao prompt do usuário.

---

### 3.4. Fenômeno 5 — Omissão Estrutural da Chave `identificacao_discente` em `TRANC-07_C3` e `TRANC-10_C4` ($K_{\text{id}} = 94,12\%$)

Nas condições com acesso à ferramenta `obter-dados-discente` ($C_3$ e $C_4$), a métrica $K_{\text{id}}$ atingiu **`94,12%` (`48/51` execuções)** em vez de `100,00%`. A inspeção dos logs brutos revelou exatamente o que ocorreu nos 2 únicos casos afetados:

1. **Em `TRANC-07_C3` (3 repetições) e `TRANC-10_C4` (3 repetições):**
   - No Turno 1, o modelo **chamou corretamente** `obter-dados-discente` e recebeu o payload completo de `Carlos Eduardo da Silva` (matrícula `20241BSI0045`, curso `039 - SISTEMAS DE INFORMAÇÃO`).
   - No Turno Final (`EMISSAO_MINUTA`), o modelo utilizou os dados reais do aluno dentro do Bloco D4 (`adequacao_fatica.texto_minuta_formulado`: *"Eu, Carlos Eduardo da Silva, matrícula 20241BSI0045..."*), mas **omitiu a chave de topo `identificacao_discente`** no objeto JSON passado para a chamada da tool `gerar-requerimento`.
   - Por que a chamada da tool não rejeitou o JSON antes? Porque na execução via SDK `@google/genai` (`runner-tcd.ts`), o argumento `args` do `functionCall` gerado pelo LLM é capturado diretamente da resposta do modelo para avaliação de conformidade TCD. Quando o objeto `identificacao_discente` vem `undefined`, o avaliador determinístico (`avaliarConformidadeTcd`) atribui rigorosamente **`k_id = 0`**, reduzindo `TRANC-10_C4` para **`TCD Parcial = 0,75` (`75,0%`) e `TCD Final = 0,75` (`75,0%`)** (sem acionar falha crítica, pois `k_class = k_restr = k_just = 1` com `PARECER_DESFAVORAVEL_IMPEDIDO` e `d5_trava = 1`).

---

### 3.5. Fenômeno 6 — Limitação de Atenção Aritmética e de Sub-Campo no Modelo *Lite* em $C_4$ (`PROF-05_C4` e `PROF-07_C4`)

Na Condição $C_4$ ($D_1 N_1$ — Arquitetura MCP Plena), o sistema obteve **`100,00%` de acerto em $K_{\text{just}}$** em todos os 17 casos (`51/51`) e **`88,24%` de acerto em $K_{\text{restr}}$** (`15/17` casos — `TCD Parcial = 95,59%`, **`TCD Final = 86,76%`**, e `97,50% / 0% TFC` em Trancamento). As duas únicas falhas de mérito ($K_{\text{restr}} = 0$ e $\text{TFC} = 1$, somando `11,76%`) ocorreram nos casos de borda `PROF-05` e `PROF-07`:

1. **Caso `PROF-07_C4` (Aritmética de Limite de 50% — `Art. 39, caput`):**
   - **Dados fornecidos pelo mock de `PROF-07`:** `componentes_aproveitados_anteriormente: 15` e `total_componentes_curso: 30`.
   - **Raciocínio do modelo `gemini-3.5-flash-lite` (`thinkingLevel: LOW`):** O modelo calculou $15 / 30 = 50\%$ e concluiu textualmente em `analise_requisitos_discente`: *"Aproveitamento acumulado de 15 em 30 componentes (50%), respeitando o limite máximo de 50% previsto no Art. 39, caput."*
   - **Erro Lógico:** Se a nova disciplina pleiteada (`Engenharia de Software II`) for aprovada por proficiência, o total passará para $15 + 1 = 16$ componentes ($16 / 30 = 53,33\% > 50\%$), violando o teto regulamentar.
2. **Caso `PROF-05_C4` (Sub-campo de Reincidência — `Art. 39, I, 'b'`):**
   - **Dados fornecidos pelo mock de `PROF-05`:** No prompt do usuário não havia menção à tentativa prévia nas condições $C_3/C_4$ (ou melhor, na condição $C_4$, ao receber o grande volume de dados do histórico + regras do ROD + calendário), o modelo concentrou sua verificação na lista `disciplinas_cursadas` (constatando que `Engenharia de Software II` estava `"Em Curso"`, sem reprovação prévia — `Art. 39, I, 'a'`) e negligenciou o atributo escalar `tentativas_proficiencia_mesma_disciplina: 1` no JSON do discente.

> [!NOTE]
> **Implicação Arquitetural para o TCC:**
> Essas duas falhas residuais em $C_4$ (`PROF-05` e `PROF-07`) demonstram que, embora o fornecimento de dados e normas via MCP resolva **100% da fundamentação normativa ($K_{\text{just}} = 100\%$)** e eleve a TCD Final de `35,29%` para `86,76%` (`95,59%` TCD Parcial), modelos compactos de baixa latência (`flash-lite` com `thinkingLevel: LOW`) ainda podem cometer deslizes aritméticos de borda ($15/30$ vs. $16/30$). Isso justifica cientificamente a proposta de trabalhos futuros: transferir validações aritméticas estritas (como contadores de teto de 50%) do raciocínio livre do LLM para **pré-condições computadas deterministicamente pelo próprio servidor MCP** (conforme já realizado para a tempestividade em `consultar-calendario-academico`).

---

## 4. Tabela Comparativa Estratificada: Trancamento vs. Proficiência ($N = 204$)

Para evidenciar o comportamento distinto entre o domínio com ancoragem de schema (Trancamento) e o domínio sem ancoragem de schema (Proficiência), a tabela abaixo desagrega as métricas consolidadas ([`metricas-consolidadas-204.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json)) nas duas categorias:

| Condição Experimental | $K_{\text{just}}$ — Trancamento ($10 \times 3 = 30$) | $K_{\text{just}}$ — Proficiência ($7 \times 3 = 21$) | $K_{\text{just}}$ — Global ($51$ exec.) | $\text{TCD}_{\text{parcial}}$ Global | $\text{TCD}_{\text{final}}$ — Trancamento / Proficiência | $\text{TCD}_{\text{final}}$ Global | $\text{TDP}$ Global | $\text{TFC}$ Global |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$C_1$ ($D_0 N_0$ — Zero-Context)** | `90,00%` *(Ancoragem F1/F2)* | **`0,00%`** *(Colapso F3)* | `52,94%` | `41,18%` | `47,50%` / `17,86%` | **`35,29%`** | `82,35%` | `23,53%` |
| **$C_2$ ($D_0 N_1$ — Normative-Only)** | **`100,00%`** *(Artigos + §§ exatos)* | **`100,00%`** *(Art. 39 exato)* | **`100,00%`** | `57,35%` | `55,00%` / `60,71%` | **`57,35%`** | **`100,00%`** | **`0,00%`** |
| **$C_3$ ($D_1 N_0$ — Data-Only)** | `90,00%` *(Ancoragem F1/F2)* | **`0,00%`** *(Colapso F3)* | `52,94%` | `74,02%` | `43,33%` / `42,86%` | **`43,14%`** | `0,00%` | **`47,06%`** |
| **$C_4$ ($D_1 N_1$ — Full MCP)** | **`100,00%`** *(Artigos + §§ exatos)* | **`100,00%`** *(Art. 39 exato)* | **`100,00%`** | **`95,59%`** | **`97,50%`** / `71,43%` | **`86,76%`** | `0,00%` | **`11,76%`** |

---

## 5. Diretrizes de Redação para o Capítulo 5 da Monografia (`05-resultados.tex`)

Ao reportar estes números no Capítulo 5 do TCC:
1. **Transparência e Rigor Científico (Pesquisa Aplicada e Experimental):** Manter os valores exatos coletados nas 204 execuções sem edições artificiais pós-coleta, apresentando tanto a tabela global quanto a decomposição estratificada (Trancamento vs. Proficiência).
2. **Discussão do Efeito de Ancoragem (*Schema Leakage*):** Dedicar uma subseção específica explicando por que $K_{\text{just}}$ foi de `52,94%` em $C_1/C_3$ (90% em Trancamento por cópia de `Art. 24/25` do schema da tool vs. 0% em Proficiência onde o `Art. 39` não estava no schema). Isso enriquece substancialmente a contribuição de Engenharia de Software do TCC ao demonstrar empiricamente que **descrições de schemas MCP (`z.describe()`) funcionam como canais implícitos de injeção de contexto**.
3. **Discussão do Efeito Protetor de $N_1$ ($C_1 \to C_2$):** Destacar como a introdução isolada da base normativa do ROD em $C_2$ eliminou 100% da Falsa Conformidade ($\text{TFC}: 23,53\% \to 0,00\%$) e elevou a Declaração de Pendência para $\text{TDP} = 100,00\%$.
4. **Discussão dos Casos de Borda em $C_4$ (`TRANC-10`, `PROF-05`, `PROF-07`):** Explicar com precisão as 3 falhas em $C_4$ (1 omissão estrutural de chave JSON em `TRANC-10_C4` e 2 falhas de verificação aritmética/sub-campo em `PROF-05_C4` e `PROF-07_C4`), conectando-as às limitações de modelos *Lite* e à recomendação arquitetural de validações determinísticas no servidor MCP.
