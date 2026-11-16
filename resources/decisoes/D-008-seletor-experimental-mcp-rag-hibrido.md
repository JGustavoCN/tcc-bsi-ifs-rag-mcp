# D-008 — Seletor Experimental MCP/RAG/Híbrido em Tempo de Execução (Evoluída para D-030)

**Status:** 🔄 Evoluída / Substituída Formalmente por [D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md) e [D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)  
**Data Original:** Setembro de 2026 | **Consolidação Histórica:** Outubro de 2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** Metodologia Experimental, [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), [`docs/metodologia/protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md)

---

## 1. Contexto do Problema Original (Como a Ideia Nasceu na Fase 1)

Nas fases iniciais de modelagem da pesquisa (agosto/setembro de 2026), a hipótese preliminar do TCC pretendia comparar três modos operacionais amplos:
- **Modo A:** RAG isolado (apenas normas do ROD);
- **Modo B:** MCP isolado (apenas dados do SUAP);
- **Modo C:** Híbrido RAG + MCP com ciclo *Human-in-the-Loop* (HITL).

Para viabilizar a execução dos testes no cliente MCP interativo (**Claude Desktop** com Claude 4.5 Haiku), cogitou-se criar um mecanismo de **"Seletor Experimental" em tempo de execução**, onde o pesquisador alternaria manualmente qual modo e qual perfil de aluno estaria ativo antes de enviar o prompt no chat.

Contudo, durante o amadurecimento metodológico da pesquisa (**Pesquisa Aplicada e Experimental**), identificou-se que essa abordagem inicial esbarrava em **seis limitações críticas**:
1. **Falta de Linha de Base Pura ($C_1$):** A tríade inicial não possuía uma condição de controle zero-contexto ($N=0, D=0$) para isolar o conhecimento paramétrico prévio do LLM;
2. **Inviabilidade de Escala Manual no Chat:** Executar 17 casos × 4 condições × 3 repetições (**204 execuções**, além das 8 do piloto) clicando manualmente no Claude Desktop seria humanamente exaustivo e sujeito a limites de mensagens por janela de 5 horas;
3. **Interferência de *System Prompt* Oculto de UI:** Clientes de chat desktop injetam prompts de sistema ocultos que não podem ser auditados nem travados com `temperature = 0` e `seed` fixo;
4. **Risco de Quebra de Cegamento Visual:** Se uma condição exibisse a interface gráfica do MCP App (PDF A4) e outra exibisse apenas texto livre no chat, a avaliação da Taxa de Conformidade do Documento (TCD) perderia o cegamento quanto à condição experimental;
5. **Acoplamento Indevido em `gerar-requerimento`:** A ferramenta de geração buscava internamente os dados do discente e do calendário via código TypeScript, o que vazaria dados nas condições restritas se não fosse refatorada;
6. **Necessidade de Separar Demonstração Interativa vs. Bancada Experimental:** O Claude Desktop (com Prompts MCP de [D-028](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md) e conexão real ao SUAP do autor) é ideal para **demonstração funcional e visual do artefato MCP Apps (Folha A4)**, mas o benchmark quantitativo da TCD exige um executor automatizado com controle estrito de parâmetros.

---

## 2. Evolução Histórica e Superação Formal pela D-030 e D-022

Em vez de descartar a necessidade original de alternar cenários e condições, a ideia embrionária da **D-008** amadureceu e foi formalmente absorvida por duas decisões consolidadas:

1. **[D-022 — Coordenação de Cenários Experimentais e Contrato Cognitivo de `gerar-requerimento`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md):**
   - Implementa o `ScenarioManagerService` no `tcc-server`, permitindo trocar tanto automaticamente (via Runner) quanto manualmente em modo de demonstração (`DEV`/`DEMO`) entre as **6 Personas Sintéticas (`P1` a `P6`)**, os **17 casos (`TRANC-01` a `PROF-07`)** e o perfil **`SUAP_REAL`**;
   - Refatora a ferramenta `gerar-requerimento` para que **a própria IA preencha os 5 blocos estruturados ($D_1$ a $D_5$)** sem busca oculta no servidor, preservando o protagonismo cognitivo do LLM.

2. **[D-030 — Arquitetura de Isolamento Experimental Fatorial 2×2 e Bancada Automatizada com `@google/genai`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md):**
   - Substitui a tríade inicial pelo **Delineamento Fatorial $2 \times 2$ ($C_1, C_2, C_3, C_4$)**;
   - Adota uma **Arquitetura Dual de Execução**:
     - **Bancada Experimental da TCD:** Script automatizado em Node.js (`runner-tcd.ts`) utilizando o SDK oficial **`@google/genai` (Google AI Studio)** no **Free Tier oficial gratuito (custo zero / R$ 0,00)** com o modelo invariante `gemini-3.5-flash-lite`, operando como cliente MCP real conectado ao `tcc-server` com `thinkingLevel: LOW` e `seed: 42` fixo;
     - **Demonstração Interativa e Visual (MCP Apps A4 + SUAP Real):** Executada no **Claude Desktop** e no **Manufact Inspector (`mcp-use v2`)**, utilizando o seletor de cenário e os Prompts MCP ([D-028](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md)).

---

## 3. Conclusão e Rastreabilidade

Este arquivo é mantido como **registro histórico da evolução metodológica (Pesquisa Aplicada e Experimental)**, documentando como a concepção inicial de um seletor manual no chat (Fase 1) evoluiu para a arquitetura fatorial $2 \times 2$ automatizada e auditável formalizada em [**D-030**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md) e [**D-022**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md).
