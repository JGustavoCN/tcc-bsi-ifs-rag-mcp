# D-034 — Governança de Cotas do Free Tier (RPM/RPD), Trade-offs de Seleção de Modelos (`Flash` vs. `Flash-Lite`) e Protocolo de Retomada Multi-Dia via Checkpoint Atômico

**Status:** ✅ Adotada  
**Data:** 09 de Novembro de 2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Evolui / Complementa:** [`D-030`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [`D-032`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-032-selecao-motor-ia-google-genai-vs-claude-desktop.md), [`D-033`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md)  
**Componentes Afetados:** [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), [`docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md), [`docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md), [`docs/tcc/capitulos/03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex)

---

## 1. Contexto do Problema e Diagnóstico Real de Limites no Free Tier

Durante a execução empírica da sondagem de modelos ([`L-008.1`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md)) e das baterias do Estudo Piloto na conta do projeto Google Cloud (`gen-lang-client-0440361682`), constatou-se que a execução em lote no **Free Tier** oficial do Google AI Studio está sujeita a restrições estritas de **Requisições por Dia (RPD)** e **Requisições por Minuto (RPM)** que variam drasticamente conforme a subfamília do modelo escolhido.

A inspeção direta do painel oficial de limites de taxa da conta (`https://aistudio.google.com/rate-limit`, cujos dados brutos foram extraídos e auditados em [`02-cotas-e-governanca-free-tier.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md) e [`evidencias/dump-cotas-ai-studio-bruto.txt`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/evidencias/dump-cotas-ai-studio-bruto.txt)) revelou a matriz exata de alocação do Free Tier em novembro de 2026:

| Modelo no Google AI Studio | Categoria | RPM (Limite/Min) | TPM (Tokens/Min) | RPD (Limite/Dia) | Consumo Registrado nos Testes | Situação Operacional no Free Tier |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **`gemini-3.8-flash`** | Saída de texto (Flash atual — Set/2026) | **5 RPM** | 250K | **20 RPD** | `25 / 20` (Esgotado) | Teto diário estrito de 20 chamadas; sujeito a erros `503 UNAVAILABLE` em horários de pico. |
| **`gemini-3.6-flash`** | Saída de texto (Flash estável — Jul/2026) | **5 RPM** | 250K | **20 RPD** | `21 / 20` (Esgotado) | Teto diário estrito de 20 chamadas; latência ultrarrápida (~1,4s) sem erros `503`. |
| **`gemini-3-flash` / `2.5-flash`** | Saída de texto (Gerações anteriores) | **5 RPM** | 250K | **20 RPD** | `0 / 20` | Teto diário estrito de 20 chamadas (`2.5-flash` depreciado em 02/11/2026). |
| **`gemini-3.5-flash-lite`** | Saída de texto (Flash-Lite — Jul/2026) | **15 RPM** | 250K | **500 RPD** | `5 / 500` (Disponível) | **Cota ampla de 500 chamadas/dia** e 15 chamadas/minuto no Free Tier. |
| **`gemini-3.1-flash-lite`** | Saída de texto (Flash-Lite anterior) | **15 RPM** | 250K | **500 RPD** | `1 / 500` (Disponível) | **Cota ampla de 500 chamadas/dia** e 15 chamadas/minuto no Free Tier. |
| **`gemini-4-argon` / `3.1-pro` / `2.5-pro`** | Raciocínio / Pro Flagship | **0 RPM** | 0 | **0 RPD** | `0 / 0` (Bloqueado) | Indisponíveis no Free Tier; exigem vinculação de faturamento (*Cloud Billing Tier 1*). |

### Implicações Técnicas Diretas:
1. **Barreira de 20 RPD nos Modelos Flash Regulares:** Como cada ensaio experimental multi-turn da TCD realiza entre **1 chamada** (em $C_1$) e **2 a 3 chamadas** `generateContent` (em $C_2, C_3, C_4$, onde o primeiro turno invoca as ferramentas MCP e o segundo turno submete os 5 blocos em `gerar-requerimento`), um limite de **20 RPD** permite executar apenas **7 a 10 casos por dia** por modelo Flash completo no Free Tier.
2. **Amplitude de 500 RPD nos Modelos Flash-Lite:** O modelo **`gemini-3.5-flash-lite`** (lançado em 21/07/2026 para workflows agênticos de alta frequência) dispõe de **500 RPD** e **15 RPM** gratuitamente, o que comporta tanto o Estudo Piloto (8 saídas $\approx 14\text{ a }18$ requisições) quanto a bateria experimental completa (204 saídas $\approx 360\text{ a }420$ requisições) com folga e a custo zero.
3. **Necessidade de Retomada Multi-Dia Determinística:** Caso o pesquisador execute baterias nos modelos de 20 RPD (`gemini-3.8-flash` ou `gemini-3.6-flash`) ou divida a coleta principal de 204 saídas em mais de uma janela diária (as cotas redefinem à meia-noite no horário do Pacífico — PT), o script [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) precisa interromper a execução imediatamente ao detectar o esgotamento da cota diária (*Daily Quota Fail-Fast*) e retomar no dia seguinte a partir do exato ponto de parada, **sem qualquer perda de validade científica ou contaminação entre dias**.

---

## 2. Alternativas e Trade-offs Avaliados

### 2.1. Eixo A — Escolha do Modelo frente às Cotas do Free Tier
* **Alternativa A1 — Uso Exclusivo de Modelos Flash Completos (`gemini-3.8-flash` / `gemini-3.6-flash`) no Free Tier (20 RPD/dia):**
  - *Prós:* Máxima capacidade paramétrica de raciocínio dentro da linha Flash e aderência comprovada de $100\%$ na condição $C_4$ durante o Estudo Piloto.
  - *Contras / Trade-off:* No `gemini-3.8-flash` (Set/2026), além do teto de 20 RPD, há alta incidência de filas `503 UNAVAILABLE` por demanda global; no `gemini-3.6-flash` (Jul/2026), a resposta é estável (~1,4s), mas o modelo é 2 meses mais antigo (sujeito a depreciação futura mais cedo) e também está limitado a 20 RPD no Free Tier, exigindo múltiplos dias para completar 204 saídas sem faturamento pago.
* **Alternativa A2 — Uso do `gemini-3.5-flash-lite` (500 RPD / 15 RPM no Free Tier):**
  - *Prós:* Cota 25 vezes maior no Free Tier (**500 RPD** contra 20 RPD) e triplo de vazão por minuto (**15 RPM** contra 5 RPM), permitindo rodar baterias inteiras no mesmo dia sem custos financeiros e com latência sub-segundo (~0,8s). Suporta integralmente `ThinkingLevel.LOW`, `seed: 42`, `store: false`, `thoughtSignature` e `parametersJsonSchema`.
  - *Contras / Trade-off:* Por ser um modelo compacto (*Lite*), exige validação empírica no Estudo Piloto de 8 saídas para verificar se não apresenta degradação cognitiva na interpretação combinada das regras do ROD, calendário e prontuário SUAP.
* **Alternativa A3 — Arquitetura Flexível Multi-Modelo com Homologação Empírica Comparativa (`3.8-flash`, `3.6-flash` e `3.5-flash-lite`) *(Adotada)*:**
  - *Prós:* Documenta transparentemente na monografia os testes realizados nos três modelos da geração Gemini 3 (`gemini-3.8-flash`, `gemini-3.6-flash` e `gemini-3.5-flash-lite`), isola os checkpoints e relatórios por modelo para evitar mistura de amostras e permite operar 100% no Free Tier tanto em tiragem contínua de alta vazão (`gemini-3.5-flash-lite` com 500 RPD) quanto em tiragem particionada multi-dia (`gemini-3.6-flash` / `gemini-3.8-flash` com 20 RPD).

### 2.2. Eixo B — Comportamento do Runner ao Atingir o Limite Diário de Cota (RPD)
* **Alternativa B1 — Retry Cego e Continuação do Loop (Rejeitada):**
  - *Problema:* Quando o erro `429 RESOURCE_EXHAUSTED` decorre do esgotamento da cota diária (`GenerateRequestsPerDayPerProjectPerModel-FreeTier`), aguardar 4s, 8s e 12s e passar para o próximo caso da fila apenas dispara uma cascata de falhas em todos os casos restantes até o fim do loop.
* **Alternativa B2 — Protocolo de Checkpoint Atômico Multi-Dia com *Daily Quota Fail-Fast* e Retomada Determinística *(Adotada)*:**
  - *Funcionamento:*
    1. **Distinção Automática entre Limite por Minuto (RPM) e Limite Diário (RPD):** Ao capturar um erro da API, o runner verifica se a mensagem contém o identificador de cota diária (`GenerateRequestsPerDay` ou `PerDay`).
       - Se for erro transitório de **RPM** (`PerMinute`) ou sobrecarga momentânea (`503 UNAVAILABLE`), o runner aplica *backoff* progressivo e retenta a chamada no mesmo turno.
       - Se for exaustão de **RPD** (`GenerateRequestsPerDay`), o runner lança imediatamente uma exceção tipada `DailyQuotaExhaustedError` (*fail-fast*), abortando o caso em andamento sem gravá-lo pela metade.
    2. **Persistência Atômica e Isolamento por Modelo:** Cada caso concluído com sucesso é salvo imediatamente em disco no checkpoint (`output/tcd-checkpoint.json`) contendo o campo `modelo_utilizado`. O runner filtra o checkpoint pelo modelo ativo (ou permite `--reset-checkpoint`), garantindo que uma bateria iniciada em um modelo nunca seja contaminada por outro modelo na retomada.
    3. **Encerramento Limpo e Retomada Transparente no Dia Seguinte:** Ao detectar `DailyQuotaExhaustedError`, o runner gera o relatório parcial consolidado até aquele ponto, exibe o progresso exato ($X / N$ execuções concluídas) e encerra com código de saída controlado. No dia seguinte (após o reset das cotas à meia-noite PT), basta executar exatamente o mesmo comando (`npm run tcd:piloto` ou `npm run tcd:completo`): o runner lê o checkpoint, pula com `⏩ Já presente no checkpoint` todas as execuções já concluídas para aquele modelo e retoma a partir do exato caso/condição/repetição onde havia parado.

---

## 3. Demonstração da Invariância Científica na Execução Particionada Multi-Dia

Para fins de sustentação metodológica perante a banca examinadora (Seção 3.4 e Seção 3.9 de Ameaças à Validade), demonstra-se formalmente por que a execução particionada em múltiplos dias via checkpoint produz resultados **idênticos** a uma execução contínua em dia único:

```mermaid
flowchart LR
    subgraph Dia1["Dia D (Até atingir limite RPD)"]
        E1["Ensaios 1..k"] --> CP["tcd-checkpoint.json<br/>(Gravação Atômica + Modelo)"]
        E_LIM["Ensaio k+1 bate 429 RPD"] --> STOP["Fail-Fast Limpo<br/>(Descarta k+1 incompleto)"]
    end

    subgraph Reset["Meia-Noite PT (Reset Google AI Studio)"]
        CP -.->|"Estado 100% Determinístico"| CP2["Leitura do Checkpoint no Dia D+1"]
    end

    subgraph Dia2["Dia D+1 (Retomada Automática)"]
        CP2 --> SKIP["Pula Ensaios 1..k<br/>(Já concluídos)"]
        SKIP --> E_NEXT["Retoma exatamente do Ensaio k+1<br/>(Mesmo Prompt, Seed=42, Data Fixa)"]
    end
```

1. **Independência Estatística Total entre Ensaios (*Stateless Trials*):** Cada execução $(i, m, r)$ instancia um array `contents` novo e independente, com `store: false` na API. Nenhuma execução anterior influencia a memória ou o contexto das execuções seguintes.
2. **Congelamento Temporal Determinístico (`ScenarioManagerService`):** O relógio real do sistema operacional no dia da execução **não interfere** nas respostas das ferramentas MCP. Antes de cada caso, `ScenarioManagerService.ativarCenario(caseId, condicao)` injeta no `MockCalendarioDataProvider` a data de referência estática definida na fixture daquele caso (`reference_date`, ex: `"2026-09-10"`). Assim, consultar a tempestividade em 05/11/2026 ou em 10/11/2026 produz **exatamente o mesmo retorno byte a byte**.
3. **Invariância dos Parâmetros do Modelo:** O identificador do modelo (`modelo_utilizado`), o `SYSTEM_PROMPT_INVARIANTE`, a semente `seed: 42`, o `thinkingLevel: ThinkingLevel.LOW` e os schemas gerados por `z.toJSONSchema()` permanecem inalterados entre as sessões de execução.

---

## 4. Decisão Adotada

1. **Adoção do Protocolo de Checkpoint Multi-Dia com *Fail-Fast* de RPD (`DailyQuotaExhaustedError`):**
   - O [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) passa a distinguir falhas transitórias de RPM/503 (que acionam retry com espera) de falhas de exaustão diária de RPD (`GenerateRequestsPerDay`), interrompendo imediatamente a bateria quando a cota do dia acaba e retomando exatamente do mesmo ponto na execução seguinte para o mesmo `modelo_utilizado`.
2. **Registro Transparente dos Três Modelos da Família Gemini 3.x Testados:**
   - Ficam documentados e homologados na bancada os três modelos testados empiricamente no Free Tier:
     - **`gemini-3.8-flash`** (Set/2026 — 20 RPD / 5 RPM): modelo mais recente da linha Flash, com maior longevidade frente à depreciação, porém restrito a 20 RPD/dia no Free Tier e sujeito a picos `503`;
     - **`gemini-3.6-flash`** (Jul/2026 — 20 RPD / 5 RPM): modelo Flash estável com latência ~1,4s e 100% de precisão na condição $C_4$ do piloto, restrito a 20 RPD/dia no Free Tier e com horizonte de depreciação ligeiramente mais próximo por ser 2 meses anterior ao `3.8-flash`;
     - **`gemini-3.5-flash-lite`** (Jul/2026 — **500 RPD / 15 RPM**): modelo compacto de alta vazão no Free Tier, capaz de executar baterias inteiras no mesmo dia sem esgotamento de cota diária.

---

## 5. Impacto Metodológico no TCC

- **Blindagem contra Interrupções de Cota:** O pesquisador pode executar baterias em qualquer modelo da família Gemini 3 no Free Tier sabendo que, caso o limite diário seja atingido, nenhum dado já coletado é perdido e a retomada no dia seguinte preserva 100% da integridade experimental;
- **Rigor e Transparência Científica:** Toda a cadeia de tomada de decisão — desde a tentativa inicial no `gemini-3.8-flash`, a análise no `gemini-3.6-flash`, a auditoria da tabela real de limites do Google AI Studio ([`02-cotas-e-governanca-free-tier.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md)) e a homologação do `gemini-3.5-flash-lite` em [`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md) — fica documentada com total rastreabilidade para a banca examinadora.

---

## 6. Evidências e Referências

- Mapeamento e Auditoria de Cotas no Free Tier: [`docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md) e [`evidencias/dump-cotas-ai-studio-bruto.txt`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/evidencias/dump-cotas-ai-studio-bruto.txt);
- Documentação Oficial de Limites e Quotas: [`docs/levantamentos/L-008-genai/referencias-oficiais-google/rate-limits-and-quotas.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/referencias-oficiais-google/rate-limits-and-quotas.md);
- Levantamento Empírico de Modelos e Parâmetros: [`docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md);
- Nota Técnica de Gratuidade Estrita e Segregação B2C: [`docs/levantamentos/L-008-genai/03-esclarecimento-plano-google-ai-pro.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/03-esclarecimento-plano-google-ai-pro.md);
- Implementação no Runner Experimental: [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts).

