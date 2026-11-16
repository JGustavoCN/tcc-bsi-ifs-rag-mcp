# D-033 — Evolução da Bancada Experimental para a Família Gemini 3.x (`@google/genai` v2.32.0), Unificação de Schemas via `z.toJSONSchema()` e Regras de Controle na `GenerateContent API`

**Status:** ✅ Adotada  
**Data:** 05 de Novembro de 2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Evolui:** [`D-030`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [`D-032`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-032-selecao-motor-ia-google-genai-vs-claude-desktop.md)  
**Componentes Afetados:** [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), [`tcc-server/scripts/sondar-modelos.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/sondar-modelos.ts), [`tcc-server/src/types/requerimento.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/requerimento.ts), [`tcc-server/src/services/scenario/ScenarioManagerService.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/scenario/ScenarioManagerService.ts), [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts), [`docs/tcc/capitulos/03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex)

---

## 1. Contexto do Problema

Durante a preparação para a execução do Estudo Piloto de 8 saídas e das 204 execuções da coleta principal da Taxa de Conformidade do Documento (TCD), o levantamento documental [`L-008`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/) sobre as notas de versão oficiais da Gemini API ([`models-catalog-releases.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/referencias-oficiais-google/models-catalog-releases.md)) e da SDK `@google/genai` `v2.32.0` ([`01-sondagem-parametros-gemini3.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md)) revelou quatro mudanças estruturais na plataforma Google AI Studio que exigiam evolução imediata da [`D-032`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-032-selecao-motor-ia-google-genai-vs-claude-desktop.md):

1. **Depreciação Oficial de `gemini-2.5-flash` e `gemini-2.5-pro`:**
   - Em **18/09/2026**, o acesso aos modelos Gemini 2.5 foi encerrado para novos projetos;
   - Em **02/11/2026**, `gemini-2.5-flash` e `gemini-2.5-pro` foram marcados como **Deprecated**, removidos do seletor de modelos do Google AI Studio e programados para **redirecionamento automático forçado em 01/12/2026** (`gemini-2.5-flash` $\rightarrow$ `gemini-3.5-flash-lite`; `gemini-2.5-pro` $\rightarrow$ `gemini-3.8-flash`). Manter `gemini-2.5-flash` comprometeria a estabilidade e a reprodutibilidade do experimento.
2. **Mudança nos Parâmetros de Controle Estocástico e Raciocínio na Família Gemini 3.x:**
   - Nos modelos da família Gemini 3.x (`gemini-3.8-flash`, `gemini-3.6-flash`, `gemini-3.5-flash-lite`), os parâmetros legados `temperature`, `top_p`, `top_k` e `thinking_budget` foram removidos e retornam erro `400 Bad Request` quando enviados. O controle da geração é realizado por `thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }` (ou `MEDIUM`) e pela semente determinística `seed: 42`.
3. **Validação Estrita de Assinaturas de Raciocínio (`thoughtSignature`) e `FunctionResponse`:**
   - A família Gemini 3 valida criptograficamente o atributo `thoughtSignature` entre turnos de *function calling*. O histórico deve preservar o objeto `candidate.content` intacto e devolver os resultados das ferramentas com `role: "user"` (incluindo `id: call.id` e `name: call.name`), além de reter a política de privacidade via `store: false` (introduzida após a mudança de *default logging* em 26/10/2026).
4. **Risco de Divergência entre Schemas de Ferramentas do Servidor MCP e do Runner:**
   - O script [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) mantinha cópias manuais dos objetos `FunctionDeclaration` das quatro ferramentas, gerando risco de desalinhamento em relação aos contratos Zod oficiais definidos em `tcc-server/src/types/`.

---

## 2. Alternativas Avaliadas

### 2.1. Seleção da Família de Modelos para a Bancada Experimental
* **Opção 1A — Manter `gemini-2.5-flash` até o redirecionamento automático:**
  - *Contras:* Risco de alteração silenciosa do motor no meio da coleta (redirecionamento para `3.5-flash-lite` em 01/12/2026) e rejeição de chamadas em novos projetos.
* **Opção 1B — Modelo de Última Geração `gemini-3.8-flash` (Set/2026):**
  - *Prós:* Lançado em setembro de 2026, representa a versão mais recente da família Flash para workflows agênticos e possui maior longevidade antes de eventual depreciação.
  - *Contras Identificados Empiricamente no Free Tier:* O Google AI Studio restringe a cota diária do `gemini-3.8-flash` a apenas **20 requisições por dia (20 RPD / 5 RPM)** por projeto no Free Tier ([`02-cotas-e-governanca-free-tier.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md)), além de apresentar picos frequentes de sobrecarga nos servidores globais (`503 UNAVAILABLE`).
* **Opção 1C — Modelo Estável `gemini-3.6-flash` (Jul/2026) e `gemini-3.5-flash-lite` (Jul/2026) da Geração Gemini 3 *(Adotada em conjunto com a Governança Multi-Dia da [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md))*:**
  - *Prós do `gemini-3.6-flash`:* Pertence à mesma geração Gemini 3 (`ThinkingLevel.LOW`, `seed: 42`, `store: false` e `parametersJsonSchema`), respondendo em ~1,4s por turno sem filas `503` e com $100\%$ de conformidade na condição $C_4$ do Estudo Piloto.
  - *Limitações do `gemini-3.6-flash`:* Assim como toda a linha Flash regular no Free Tier, compartilha o teto de **20 RPD / 5 RPM** ([`02-cotas-e-governanca-free-tier.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md)) e, por ter sido lançado 2 meses antes do `3.8-flash`, possui horizonte de depreciação futura ligeiramente mais curto.
  - *Complementaridade com `gemini-3.5-flash-lite` e Checkpoint Multi-Dia ([D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)):* Para execuções contínuas de alta volumetria no mesmo dia dentro do Free Tier, o **`gemini-3.5-flash-lite`** oferece **500 RPD e 15 RPM**; já para execuções nos modelos Flash regulares de 20 RPD (`3.6-flash` e `3.8-flash`), a [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md) institui o protocolo de retomada multi-dia via checkpoint atômico.

### 2.2. Estratégia de Declaração e Execução das Ferramentas MCP no Runner
* **Alternativa 3A — Schemas `FunctionDeclaration` Copiados Manualmente no `runner-tcd.ts` (Rejeitada):**
  - *Contras:* Viola o princípio de Fonte Única de Verdade (*Single Source of Truth*), exigindo manutenção duplicada sempre que um schema Zod em `src/types/` é refinado.
* **Alternativa 3B — Execução em Processo + Schemas Unificados via `z.toJSONSchema()` e `parametersJsonSchema` *(Adotada)*:**
  - *Prós:* Aproveita o conversor nativo `z.toJSONSchema()` do `zod` `v4.4.3` e o campo oficial `parametersJsonSchema` da interface `FunctionDeclaration` da SDK `@google/genai` `v2.32.0`. O runner importa diretamente `ObterDadosDiscenteInputSchema`, `ConsultarRegrasRodInputSchema`, `ConsultarCalendarioInputSchema` e `GerarRequerimentoTcdInputSchema` de `tcc-server/src/types/`, filtra as ferramentas por `scenarioManager.obterFerramentasPermitidas(condicao)` e executa os serviços de domínio em memória, garantindo 100% de paridade de contratos sem sobrecarga ou instabilidade de transporte HTTP em 204 execuções.
* **Alternativa 3C — Transporte HTTP/SSE Completo para Cada Caso:**
  - *Prós:* Exercita a camada HTTP a cada chamada.
  - *Contras:* Adiciona complexidade acidental de gerenciamento de sessões HTTP locais durante baterias longas, sem alterar os schemas nem a lógica de domínio avaliada pela TCD. Para garantir que o servidor MCP também imponha o isolamento fatorial quando conectado a clientes externos (MCP Inspector / Claude Desktop), adiciona-se o middleware `server.use("mcp:tools/list", ...)` em [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts).

---

## 3. Decisão Adotada

1. **Modelos Homologados da Família Gemini 3.x na Bancada Experimental:**
   - Adotam-se na `GenerateContent API` via `@google/genai` `v2.32.0` os modelos da geração Gemini 3 (**`gemini-3.6-flash`**, **`gemini-3.8-flash`** e **`gemini-3.5-flash-lite`**), conforme verificação empírica ([`sondagem-api-2026-11-09.json`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/evidencias/sondagem-api-2026-11-09.json), [L-008.1](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md) e [L-008.2](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md)). Enquanto os modelos Flash regulares (`3.8-flash` e `3.6-flash`) operam sob teto de 20 RPD no Free Tier com suporte a retomada multi-dia via checkpoint ([`D-034`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)), o `gemini-3.5-flash-lite` oferece cota ampla de 500 RPD / 15 RPM para execução contínua da Coleta Principal (conforme homologado em [`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md)). O runner alterna os modelos via variável `GEMINI_MODEL`.
2. **Parametrização Invariante para Gemini 3.x (Atualização de `RE-03` e `RE-05`):**
   - Remoção definitiva de `temperature`, `topP` e `topK` nas chamadas a modelos Gemini 3.x;
   - Fixação de `thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }`, `seed: 42` e `store: false` (garantindo ausência de retenção de logs na API conforme `RE-05`);
   - Preservação integral de `candidate.content` (e seu `thoughtSignature`) no array `contents`, enviando os retornos de ferramentas em blocos `{ role: "user", parts: [{ functionResponse: { id: call.id, name: call.name, response } }] }`;
   - Uso de `FunctionCallingConfigMode.ANY` com `allowedFunctionNames: ["gerar-requerimento"]` como salvaguarda determinística no turno final caso o modelo encerre as consultas sem invocar espontaneamente a ferramenta de saída.
3. **Fonte Única de Verdade para Schemas (`z.toJSONSchema()`):**
   - Exportação de [`GerarRequerimentoTcdInputSchema`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/requerimento.ts) (com os 5 blocos $D_1$–$D_5$ obrigatórios) em `src/types/requerimento.ts` e geração dinâmica de `parametersJsonSchema` via `z.toJSONSchema()` no [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts).
4. **Filtro de Isolamento no Servidor MCP (`mcp:tools/list`):**
   - Inclusão do middleware `server.use("mcp:tools/list", ...)` em [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts) sincronizado com `ScenarioManagerService.obterFerramentasPermitidas()`.

---

## 4. Impacto Metodológico no TCC

- **Blindagem contra Obsolescência Tecnológica:** A migração documentada do `gemini-2.5-flash` (depreciado em 02/11/2026) para a família `gemini-3.x` evita falhas de API e demonstra atualização rigorosa perante a banca;
- **Coerência entre Código e Monografia:** A Seção 3.4.3 (`RE-03` e `RE-05`) do Capítulo 3 ([`03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex)) passa a refletir fielmente o controle por `thinking_level`, `seed = 42` e `store = false`;
- **Sustentabilidade Econômica Comprovada:** A execução apoia-se inteiramente no Free Tier oficial disponibilizado pelo Google no Google AI Studio (conforme delimitado na [D-032](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-032-selecao-motor-ia-google-genai-vs-claude-desktop.md) e documentado em [`L-008`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/)), sem qualquer cobrança financeira ou necessidade de faturamento em moeda estrangeira para a pesquisa.

---

## 5. Evidências e Referências

- Catálogo e Lançamentos de Modelos da Google: [`docs/levantamentos/L-008-genai/referencias-oficiais-google/models-catalog-releases.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/referencias-oficiais-google/models-catalog-releases.md);
- Documentação Técnica da SDK `@google/genai`: [`docs/levantamentos/L-008-genai/referencias-oficiais-google/api-core-documentation.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/referencias-oficiais-google/api-core-documentation.md) e [`google-genai-sdk-typedoc.html`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/referencias-oficiais-google/google-genai-sdk-typedoc.html);
- Esclarecimento sobre Segregação B2C e Gratuidade do Free Tier: [`docs/levantamentos/L-008-genai/03-esclarecimento-plano-google-ai-pro.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/03-esclarecimento-plano-google-ai-pro.md);
- Síntese de Parâmetros e Sondagem Empírica: [`docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md) e [`evidencias/sondagem-api-2026-11-09.json`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/evidencias/sondagem-api-2026-11-09.json);
- Script de Sondagem Empírica: [`tcc-server/scripts/sondar-modelos.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/sondar-modelos.ts).

