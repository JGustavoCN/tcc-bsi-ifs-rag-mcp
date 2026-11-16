# D-030 — Arquitetura de Isolamento Experimental Fatorial 2×2 e Bancada Automatizada com `@google/genai` (Google AI Studio / Free Tier Oficial)

**Status:** ✅ Adotada  
**Data Inicial:** 26/10/2026 | **Consolidação Definitiva:** 31/10/2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts), [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), [`docs/metodologia/casos/fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json), [`docs/metodologia/protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md)

---

## 1. Contexto do Problema e Linha do Tempo Evolutiva (De D-008 à D-030)

### 1.1. Evolução Histórica (Pesquisa Aplicada e Experimental)
1. **Concepção Inicial ([D-008](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-008-seletor-experimental-mcp-rag-hibrido.md) e [D-028](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md)):** Inicialmente, planejou-se realizar todos os testes manualmente dentro do **Claude Desktop** (utilizando o modelo Claude 4.5 Haiku), acionando Prompts MCP padronizados e um seletor manual de modo.
2. **Identificação do Gargalo Operacional e Científico:** Com a consolidação do Protocolo Metodológico Experimental v0.7 ([`protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md)), o experimento foi estruturado em um **Delineamento Fatorial $2 \times 2$** com **17 casos sintéticos × 4 condições ($C_1$ a $C_4$) × 3 repetições ($k=3$) = 204 execuções principais** (além de **8 execuções do estudo piloto**). Executar 212 interações manualmente em uma interface gráfica de chat revelou-se inviável e sujeito a interferências de *system prompts* ocultos e limites de mensagens.
3. **O Requisito Inegociável ("A IA no Centro"):** Ao mesmo tempo, constatou-se que um script de teste jamais poderia substituir o LLM por chamadas diretas a funções TypeScript: **o Modelo de Linguagem precisa estar no centro de todas as 212 execuções**, decidindo autonomamente quais ferramentas MCP chamar, interpretando os retornos e preenchendo os 5 blocos estruturados da minuta na ferramenta `gerar-requerimento` (conforme [D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)).

### 1.2. O Delineamento Fatorial $2 \times 2$ ($C_1$ a $C_4$)
O experimento manipula dois fatores independentes:
- **Fator N (Contexto Normativo-Temporal — ROD e Calendário):** Ausente ($N=0$) vs. Presente ($N=1$);
- **Fator D (Contexto Cadastral Discente — SUAP Sintético):** Ausente ($D=0$) vs. Presente ($D=1$).

| Condição | Fator N | Fator D | Ferramentas MCP Expostas à IA | Objetivo Analítico |
| :---: | :---: | :---: | :--- | :--- |
| **$C_1$** | $0$ | $0$ | Apenas `gerar-requerimento` *(formulário estruturado em branco)* | Linha de base sem contexto institucional externo |
| **$C_2$** | $1$ | $0$ | `consultar-regras-rod`, `consultar-calendario-academico`, `gerar-requerimento` | Efeito isolado das normas do ROD e prazos ($C_2 - C_1$) |
| **$C_3$** | $0$ | $1$ | `obter-dados-discente`, `gerar-requerimento` | Efeito isolado dos dados cadastrais discentes ($C_3 - C_1$) |
| **$C_4$** | $1$ | $1$ | `obter-dados-discente`, `consultar-regras-rod`, `consultar-calendario-academico`, `gerar-requerimento` | Arquitetura MCP Integrada e interação fatorial ($N \times D$) |

---

## 2. Análise Comparativa das 6 Opções de Motor de Execução da IA

Para definir como executar os lotes da TCD mantendo a IA no centro e aproveitando a infraestrutura disponível ao pesquisador, foram avaliadas seis alternativas técnicas:

| Abordagem | Automação e Repetibilidade | Controle Científico (Metodologia) | Integração MCP | Impacto Financeiro e Limites | Papel Decidido |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Gemini CLI (`@google/gemini-cli`)** | Alta (scriptável via `gemini -p`) | Médio (injeta *system prompt* interno do agente de CLI) | Nativa via `settings.json` | Gratuito no ecossistema Google | Descartado em favor do SDK direto para evitar *system prompt* oculto de CLI |
| **2. Script Node.js Direto (`@google/genai` + MCP Client via Google AI Studio)** | **Total** (100% scriptável em loop com checkpoint incremental e exportação JSON/MD) | **Máximo** (`thinkingLevel: LOW`, `seed: 42` fixo, *system prompt* 100% controlado pelo pesquisador) | **Nativa** via cliente MCP conectado ao `tcc-server` | **Custo zero (R$ 0,00)** (executado estritamente no **Free Tier oficial do Google AI Studio** com o modelo `gemini-3.5-flash-lite`, cota de 500 RPD e espaçamento de 4s para respeitar 15 RPM — ver [L-008.2](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md)) | **✅ ADOTADA para a Bancada Experimental da TCD ($C_1$–$C_4$)** |
| **3. Claude Desktop (Interface Gráfica) + Prompts MCP (`D-028`)** | Baixa (100% manual no chat; inviável para 204 repetições) | Parcial (sem controle de `seed` ou `temperature=0`) | Nativa + **Renderização ao vivo do MCP App (View A4)** | Sem custo extra, mas limitado por janela de 5h | **✅ ADOTADA para Demonstração Visual (MCP Apps A4) e Validação com Usuário Real do SUAP** |
| **4. Claude Code CLI (`@anthropic-ai/claude-code`)** | Alta | Baixo (forte viés de *system prompt* para engenharia de software) | Nativa | Exige assinatura Claude Pro/Max ou API paga | Rejeitada |
| **5. SDK Anthropic (`@anthropic-ai/sdk`)** | Total | Máximo | Nativa via cliente MCP | Exige compra de créditos em dólar no console da Anthropic | Rejeitada (desnecessária e onerosa diante da gratuidade estrita do Free Tier oficial no Google AI Studio) |
| **6. Manufact Inspector (`mcp-use dev`)** | Manual (debug unitário) | Alto para inspeção de payloads JSON-RPC e screenshots | Nativa do framework `mcp-use v2` | Gratuito localmente | **✅ ADOTADA para Depuração Técnica e Captura de Telas da View A4** |

### 2.1. Princípio da Gratuidade Estrita e Viabilidade no Free Tier Oficial do Google AI Studio
A pesquisa do TCC assume como compromisso metodológico e ético a **gratuidade estrita (custo financeiro R$ 0,00)** e a reprodutibilidade da pesquisa acadêmica em instituições públicas de ensino:
- **Free Tier Oficial do Google AI Studio:** A infraestrutura de testes consome exclusivamente a cota gratuita oficial da Developer API no projeto `gen-lang-client-0440361682`;
- **Modelo Invariante Otimizado:** Conforme levantamento técnico [L-008.2](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md) e decisão [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md), adota-se o modelo **`gemini-3.5-flash-lite`** (500 RPD / 15 RPM), permitindo concluir as 204 execuções em apenas 1 a 2 dias sem barreiras de cota e sem custos por token;
- **Segregação Contratual B2C vs. Developer API:** Conforme detalhado na Nota Técnica [L-008.3](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/03-esclarecimento-plano-google-ai-pro.md), eventuais planos promocionais de usuário final (como a assinatura Google AI Pro / Google One com desconto de estudante) são produtos B2C de armazenamento e interface web, não concedendo cotas adicionais para a Developer API. Assim, a bancada opera 100% no Free Tier oficial.

Essa infraestrutura permite executar integralmente o **Estudo Piloto (8 saídas)** e a **Coleta Principal ($17 \times 4 \times 3 = 204$ saídas)** via `@google/genai` com controle laboratorial rigoroso e sem nenhum custo financeiro.

---

## 3. Decisão Adotada: Arquitetura Dual (Bancada `@google/genai` + Demonstração Claude Desktop / Inspector)

Adotou-se a **Arquitetura Dual (Opções 2 + 3/6)**:

1. **Ambiente 1 — Protótipo Interativo e Demonstração Funcional (Claude Desktop + Manufact Inspector):**
   - Utilizado para demonstrar a experiência conversacional *Human-in-the-Loop* (HITL), a invocação de Prompts MCP ([D-028](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md)), a validação técnica de conectividade com o **usuário real do SUAP do autor** e a renderização visual interativa da **Folha Única A4 (MCP Apps / PDF)**;
   - Conta com o comando rápido de seleção de cenário para alternar entre `SUAP_REAL` e as personas `P1`–`P6`.

2. **Ambiente 2 — Bancada Experimental Automatizada da TCD (`tcc-server/scripts/runner-tcd.ts`):**
   - Script em Node.js/TypeScript utilizando o SDK **`@google/genai`** conectado como cliente MCP ao `tcc-server`;
   - Opera com parâmetros científicos rigorosos no modelo invariante **`gemini-3.5-flash-lite`** (`thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }`, `seed: 42` fixo, `store: false`, prompt de sistema invariante e `sleep` de 4 segundos entre chamadas para respeitar o limite de 15 RPM do Free Tier oficial — ver [D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md) e [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md));
   - Possui **Checkpoint Incremental**: salva cada execução imediatamente em disco; caso ocorra interrupção de rede ou limite temporário de taxa (RPM/RPD), o runner retoma exatamente do caso e condição onde parou;
   - Mantém **$k = 3$ repetições por célula** na coleta principal ($17 \text{ casos} \times 4 \text{ condições} \times 3 \text{ repetições} = 204 \text{ saídas}$, precedidas pelas **8 saídas do Piloto** com `TRANC-01` e `PROF-03`).

3. **Isolamento via Middleware Nativo do `mcp-use v2` e Geração dos 3 Artefatos de Auditoria:**
   - O `tcc-server` intercepta `mcp:tools/list` e `mcp:tools/call` para expor e permitir **exclusivamente** as ferramentas da condição ativa ($C_1, C_2, C_3$ ou $C_4$);
   - Ao final de cada execução, o sistema grava automaticamente três artefatos auditáveis:
     1. **`output/experimento/saidas-cegas/DOC-XXXX.md`:** Ficha textual padronizada com os 5 blocos ($D_1$–$D_5$) gerados pela IA, sem identificação de condição;
     2. **`output/experimento/logs-brutos/<case_id>_<cond>_rep<n>.json`:** Registro integral da execução (tools ofertadas, tools chamadas, argumentos, retornos, latência e JSON bruto);
     3. **`output/experimento/relatorio-auditoria-execucao.md`:** Relatório consolidado em tabela comparando o que a IA preencheu contra o gabarito oficial (`reference` de `fixtures-tcd-v0.2.json`) e apurando a estabilidade entre as 3 repetições.

---

## 4. Impacto Metodológico no TCC

- **Coerência Integral com o Capítulo 3 (`03-metodologia.tex`) e Protocolo v0.7:** Preserva o desenho fatorial $2 \times 2$, os 17 casos, as 8 saídas do piloto e as 204 saídas da coleta principal ($k=3$);
- **Protagonismo Genuíno da IA:** A IA executa todo o raciocínio sobre as ferramentas MCP disponíveis na condição e preenche os campos da minuta;
- **Reprodutibilidade e Rastreabilidade:** Qualquer membro da banca pode inspecionar os logs brutos em JSON e o relatório consolidado de auditoria em Markdown.

---

## 5. Evidências e Referências

- Protocolo Metodológico Experimental v0.7: [`docs/metodologia/protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md);
- Capítulo 3 da Monografia: [`docs/tcc/capitulos/03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex);
- Fixtures Sintéticas (17 casos e 6 personas): [`docs/metodologia/casos/fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json);
- Evolução Histórica do Seletor: [`docs/decisoes/D-008-seletor-experimental-mcp-rag-hibrido.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-008-seletor-experimental-mcp-rag-hibrido.md);
- Contrato de `gerar-requerimento`: [`docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md).
