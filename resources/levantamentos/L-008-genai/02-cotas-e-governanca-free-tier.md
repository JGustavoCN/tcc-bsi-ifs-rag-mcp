# L-008.2 — Mapeamento de Cotas, Limites do Free Tier e Governança Experimental

**Data:** 09 de Novembro de 2026 (Atualizado em 10 de Novembro de 2026)  
**Status:** ✅ Homologado no Marco 2  
**Conta / Projeto de Teste:** `gen-lang-client-0440361682` (Google AI Studio)  
**Evidência Primária Bruta:** [`evidencias/dump-cotas-ai-studio-bruto.txt`](evidencias/dump-cotas-ai-studio-bruto.txt)  
**Decisão Arquitetural Vinculada:** [`D-034`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)

---

## 1. Princípio de Execução: Gratuidade Estrita e Zero Custo Financeiro

A pesquisa experimental deste TCC é desenvolvida sob a premissa fundamental de **reprodutibilidade com custo financeiro zero** para o discente e para a instituição pública de ensino (IFS - Campus Lagarto).

Todos os testes agênticos são executados estritamente no **Free Tier oficial disponibilizado pelo Google no Google AI Studio**, sem contratação de instâncias pagas, sem planos corporativos e sem custos em moeda estrangeira.

---

## 2. Auditoria Direta do Painel de Cotas do Projeto (`dump-cotas-ai-studio-bruto.txt`)

A auditoria direta realizada no painel `https://aistudio.google.com/rate-limit` sobre a conta vinculada ao projeto comprovou os seguintes limites ativos por modelo no Free Tier:

| Família de Modelos | Modelo Específico | RPM (Req/min) | TPM (Tokens/min) | RPD (Req/dia) | Situação Operacional no Free Tier |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Modelos Pro** | `gemini-3.1-pro`<br/>`gemini-2.5-pro` | 0 | 0 | **0** | **❌ Indisponíveis no Free Tier.** Cota zero; exigem obrigatoriamente faturamento pago em nuvem (*Cloud Billing Tier 1*). |
| **Flash Completo** | `gemini-3.8-flash`<br/>`gemini-3.6-flash`<br/>`gemini-2.5-flash` | 5 | 250K | **20** | **⚠️ Restrição Severa de Volume Diário.** Limite de apenas 20 requisições HTTP por dia por projeto. |
| **Flash Lite (Compactos)** | **`gemini-3.5-flash-lite`**<br/>`gemini-3.1-flash-lite` | **15** | **250K** | **500** | **✅ Cota Ampla para Automação Agêntica.** Limite 25 vezes superior em RPD e 3 vezes superior em RPM, ideal para tarefas multi-turn. |

---

## 3. A Matemática das Requisições HTTP para a Coleta Principal ($N=204$)

No planejamento experimental fatorial ($17 \text{ casos} \times 4 \text{ condições} \times 3 \text{ repetições} = 204 \text{ ensaios}$), deve-se atentar que **ensaio experimental $\neq$ requisição HTTP**:

1. **Natureza Multi-Turn:** Como o modelo opera em turnos conversacionais autônomos (`mode: AUTO`), cada ensaio realiza em média de **2 a 3 requisições HTTP `generateContent`**:
   - Turno 1: recepção do pedido do aluno e emissão de FunctionCall(s);
   - Turno 2: recepção do retorno das ferramentas e emissão da minuta formal em `gerar-requerimento`;
   - Turno 3 (eventual): fechamento estrutural caso o modelo finalize em texto livre.
2. **Volume Total Estimado:**
   $$\text{Requisições Totais} = 204 \text{ ensaios} \times 2{,}2 \text{ a } 2{,}7 \text{ turnos} \approx \mathbf{410\text{ a }550\text{ requisições HTTP}}$$

### Comparativo de Viabilidade de Execução:
* **Nos modelos Flash regulares (20 RPD):** $500 \text{ chamadas} / 20 \text{ RPD} \approx \mathbf{25\text{ dias}}$ seguidos de execuções manuais fracionadas.
* **No modelo `gemini-3.5-flash-lite` (500 RPD):** $500 \text{ chamadas} / 500 \text{ RPD} \approx \mathbf{1\text{ a }2\text{ dias}}$ de processamento automatizado, sem custo.

---

## 4. Governança de Checkpoint e Fail-Fast (`D-034`)

Para garantir que o runner opere com total resiliência mesmo diante de limites diários:
1. **Detecção Fail-Fast (`DailyQuotaExhaustedError`):** Quando a API retorna erro HTTP 429 com a assinatura `RESOURCE_EXHAUSTED` e mensagem indicando esgotamento de cota diária (`GenerateRequestsPerDay`), o runner aborta imediatamente novas chamadas, evitando penalizações na conta;
2. **Checkpoint Atômico Isolado:** O arquivo `output/coleta-principal/gemini-3.5-flash-lite/tcd-checkpoint-gemini-3.5-flash-lite.json` registra cada ensaio concluído. Ao reiniciar no dia seguinte (após a meia-noite no fuso do Google - Pacific Time), o runner pula automaticamente os casos já processados e retoma exatamente de onde parou.

