# L-008.1 — Sondagem de Modelos e Parâmetros da Família Gemini 3.x na SDK `@google/genai` v2.32.0

**Data:** 05 de Novembro de 2026 (Atualizado em 10 de Novembro de 2026)  
**Status:** ✅ Homologado no Marco 2  
**Escopo:** Verificação estática de tipos (`node_modules/@google/genai/dist/genai.d.ts`), cruzamento com a documentação oficial da Google ([`referencias-oficiais-google/`](referencias-oficiais-google/)) e validação empírica via script ([`tcc-server/scripts/sondar-modelos.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/sondar-modelos.ts)) com registro de evidência em JSON ([`evidencias/sondagem-api-2026-11-09.json`](evidencias/sondagem-api-2026-11-09.json)).

---

## 1. Síntese dos Achados Técnicos na SDK `@google/genai` v2.32.0

| Aspecto Técnico | Situação no Gemini 2.5 (Legado) | Situação na Família Gemini 3.x (`@google/genai` v2.32.0) | Impacto no `runner-tcd.ts` |
| :--- | :--- | :--- | :--- |
| **Ciclo de Vida do Modelo** | `gemini-2.5-flash` e `2.5-pro` marcados como **Deprecated** em 02/11/2026; redirecionamento forçado em 01/12/2026. | Modelos GA ativos: **`gemini-3.8-flash`** (02/09/2026), **`gemini-3.6-flash`** (21/07/2026) e **`gemini-3.5-flash-lite`** (21/07/2026). | Adotar **`gemini-3.5-flash-lite`** como modelo invariante oficial da Coleta Principal (500 RPD Free Tier). |
| **Controle de Variância (`RE-03`)** | Usava `temperature: 0.0`, `topP: 1.0`, `seed: 42`. | `temperature`, `topP`, `topK` e `thinkingBudget` retornam erro `400 Bad Request` no Gemini 3. Usa-se compulsoriamente **`thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }`** + **`seed: 42`**. | Substituir `temperature: 0.0` por `thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }` e `seed: 42`. |
| **Privacidade e Retenção (`RE-05`)** | Sem retenção padrão explícita no payload. | Mudança em 26/10/2026 ativou `store=true` por padrão em projetos pagos. `GenerateContentConfig` expõe **`store?: boolean`** (linha 6459 de `genai.d.ts`). | Definir `store: false` em `GenerateContentConfig` e desativar logging no painel Settings do AI Studio. |
| **Assinatura de Raciocínio (`thoughtSignature`)** | Opcional entre turnos. | Validação estrita em *function calling*. Exige preservar `candidate.content` intacto e enviar `functionResponse` com **`role: "user"`**, `id: call.id` e `name: call.name`. | Configurar `role: "user"` e propagar `id: call.id` nas respostas de tools. |
| **Declaração de Schemas de Tools** | Objeto OpenAPI `parameters` manual com tipos em maiúsculas (`OBJECT`, `STRING`). | `FunctionDeclaration` expõe **`parametersJsonSchema?: unknown`** (linha 5933 de `genai.d.ts`), aceitando diretamente a saída de `z.toJSONSchema()` do `zod` `v4.4.3`. | Eliminar duplicação manual de schemas e derivar diretamente dos tipos Zod em `src/types/`. |

---

## 2. Como Executar a Sondagem Empírica

Com a chave configurada em `tcc-server/.env` (`GEMINI_API_KEY=...`), o script de teste pode ser executado via:

```bash
npx --prefix tcc-server tsx tcc-server/scripts/sondar-modelos.ts
```

O script testa os modelos candidatos (`gemini-3.8-flash`, `gemini-flash-latest`, `gemini-3.6-flash` e `gemini-3.5-flash-lite`) em um fluxo real de 2 turnos com `z.toJSONSchema()`, `ThinkingLevel.LOW`, `seed: 42`, `store: false` e `FunctionCallingConfigMode.ANY`, gravando o log primário em [`evidencias/sondagem-api-2026-11-09.json`](evidencias/sondagem-api-2026-11-09.json).

---

## 3. Resultados Empíricos Coletados na Conta do Projeto (`gen-lang-client-0440361682`)

Na sondagem executada em 09/11/2026 (arquivo de evidência primária [`evidencias/sondagem-api-2026-11-09.json`](evidencias/sondagem-api-2026-11-09.json)), obtiveram-se os seguintes resultados na API oficial:

| Modelo Sondado | Disponível na Chave? | `modelVersion` Retornado | `ThinkingLevel.LOW` | `seed: 42` | `store: false` | `parametersJsonSchema` | `thoughtSignature` (`role: "user"`) | Latência Média por Turno | Observação Operacional |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`gemini-3.8-flash`** | ✅ Sim | `gemini-3.8-flash` | ✅ | ✅ | ✅ | ✅ | ✅ | ~103s (sujeito a filas e retries por 503) | Modelo mais recente (Set/2026). Totalmente compatível, porém com instabilidade de filas globais e teto estrito de 20 RPD. |
| **`gemini-flash-latest`** | ✅ Sim | `gemini-3.8-flash` | ✅ | ✅ | ✅ | ✅ | ✅ | ~272s (alta concorrência) | Alias dinâmico que aponta exatamente para `gemini-3.8-flash`. |
| **`gemini-3.6-flash`** | ✅ Sim | `gemini-3.6-flash` | ✅ | ✅ | ✅ | ✅ | ✅ | **~1,4s** (estável e rápido) | Estável anterior da geração 3 Flash. Latência determinística de milissegundos, mas restrito ao teto de 20 RPD no Free Tier. |
| **`gemini-3.5-flash-lite`** | ✅ Sim | `gemini-3.5-flash-lite` | ✅ | ✅ | ✅ | ✅ | ✅ | **~0,8s** (instantâneo) | **Modelo escolhido para a Coleta Principal.** Latência ultrabaixa, 100% compatível e com cota ampla de 500 RPD no Free Tier. |

---

## 4. Rastreabilidade com Decisões Arquiteturais
- **[D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md):** Desenho fatorial $2 \times 2$ e runner de benchmark.
- **[D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md):** Parametrização da família Gemini 3 e contrato de execução.
- **[D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md):** Governança de cotas do Free Tier e checkpoint atômico.
- **[decisoes-do-plan.md (Seção 6)](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md#L261-L322):** Homologação do `gemini-3.5-flash-lite` como modelo invariante.

