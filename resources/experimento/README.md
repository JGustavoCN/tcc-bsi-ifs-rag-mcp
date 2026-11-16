# Dossiê Consolidado de Experimentação e Validação do TCC (IFS Campus Lagarto)

> **Propósito deste Diretório (`docs/experimento/`):** Consolidar em um único local auditável todas as evidências empíricas, métricas, relatórios analíticos e referências cruzadas dos **3 Níveis de Teste** realizados no Trabalho de Conclusão de Curso, servindo como base oficial de consulta para a redação final da monografia (Capítulos 3, 4 e 5) e para a defesa perante a banca examinadora.

---

## 1. Visão Geral da Arquitetura de Avaliação em 3 Níveis

A validação científica do artefato segue o delineamento de **Pesquisa Aplicada e Experimental** ([`03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex); Lakatos & Marconi, 2003; Severino, 2017), dividida em três testes complementares, cada qual respondendo a uma dimensão específica do problema de pesquisa:

| Nível de Teste | Nome e Escopo | Ambiente / Motor | Amostra | Papel no TCC (Faz parte da TCD?) | Documento Consolidado |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **Teste 1** *(Marco 1)* | **Validação de Engenharia, Integração Real SUAP e Interface MCP Apps no Claude Desktop** | API REST Real do SUAP (`L-001`) + Servidor `tcc-server` + Cliente Oficial **Claude Desktop** | Conta real do pesquisador + Fluxo interativo `demonstracao-trancamento` | **Não compõe a amostra estatística da TCD.** Comprova que a engenharia funciona em produção real (SUAP real, MCP Apps, HITL e geração de PDF A4) e fundamenta os contratos de dados nativos, derivados e lacunares. | [**`01-teste-integracao-real-e-claude-desktop.md`**](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md) |
| **Teste 2** *(Marco 2A)* | **Estudo Piloto da TCD, Comparativo Multi-Modelo e Calibração Humana Cega (100%)** | Runner Headless (`@google/genai` v2.32.0) — `gemini-3.6-flash` vs. `gemini-3.5-flash-lite` + Painel HTML Cego | $N = 8$ saídas (`TRANC-01` e `PROF-03` $\times$ $C_1..C_4$, $k=1$) | **Sim (Calibração Metodológica — Seção 3.8.1).** Refina a `D-013` e `D-036`, compara modelos Free Tier (`D-034`) e comprova **100% de concordância (`32/32` critérios, `16/16` flags)** entre a avaliação humana cega dos 8 PDFs e o oráculo determinístico (`avaliarConformidadeTcd`). | [**`02-estudo-piloto-e-calibracao-humana.md`**](file:///c:/Projetos/react/mcp-tcc/docs/experimento/02-estudo-piloto-e-calibracao-humana.md) |
| **Teste 3** *(Marco 2B)* | **Coleta Principal Fatorial $2 \times 2$ da Taxa de Conformidade do Documento (TCD)** | Runner Headless (`@google/genai` v2.32.0) — Modelo invariante `gemini-3.5-flash-lite` (`thinkingLevel: LOW`, `seed: 42`) | $N = 204$ saídas ($17 \text{ casos} \times 4 \text{ condições} \times k=3$) | **Sim (Experimento Central do TCC — Capítulo 5).** Mede o efeito isolado e combinado do Fator $D$ (SUAP) e do Fator $N$ (ROD + Calendário) sobre $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$, TCD, TDP e TFC. | [**`03-coleta-principal-fatorial-204.md`**](file:///c:/Projetos/react/mcp-tcc/docs/experimento/03-coleta-principal-fatorial-204.md) |
| **Auditoria Forense** *(Pós-Coleta)* | **Dissecação Empírica de Ancoragem (*Schema Leakage*), Efeito Protetor de $N_1$ e Anomalias ($N=204$)** | Inspeção Programática dos 204 Logs Brutos + Schemas Zod + System Prompt | $N = 204$ execuções mapeadas caso a caso | **Sim (Discussão, Ameaças à Validade e Engenharia de Contexto — Capítulo 5).** Explica os 6 fenômenos empíricos observados nas 204 execuções (ancoragem `Art. 24/25`, contra-prova `0%` em Proficiência, efeito protetor $C_1 \to C_2$ e casos de borda em $C_4$). | [**`04-auditoria-forense-ancoragem-e-anomalias-204.md`**](file:///c:/Projetos/react/mcp-tcc/docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md) |

---

## 2. Mapa de Artefatos Brutos e Evidências Versionadas no Git (`docs/experimento/artefatos/`)

> **Governança de Versionamento e Congelamento Experimental ([`D-038`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md) e [`D-039`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md)):**  
> A pasta `tcc-server/output/` permanece ignorada no [`.gitignore`](file:///c:/Projetos/react/mcp-tcc/.gitignore#L11) por ser o diretório de *runtime* dinâmico do servidor MCP (onde execuções locais e testes no Claude Desktop gravam arquivos temporários `_latest.pdf` e `_latest.json`). Já **todos os resultados científicos oficiais gerados nos 3 Testes foram congelados e organizados dentro de [`docs/experimento/artefatos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/)**, com reprodutibilidade assegurada pelas tags Git imutáveis **`v1.0-piloto-n8`** (`7b21687`), **`v1.0-coleta-n204-codigo`** (`8f40eb9`), **`v1.0-coleta-n204-dossie`** (`4929216`) e pela branch congelada **`experimento/tcd-n204`**, além da restauração de paridade do contrato `GerarRequerimentoTcdInputSchema` no `HEAD` da `main`.

### 2.1. Evidências do Teste 1 (Engenharia, SUAP Real e Claude Desktop)
- **Perfil Discente Real Validado (SUAP Produção + LGPD):** [`artefatos/01-claude-desktop/suap_real_perfil_validado.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/suap_real_perfil_validado.json)
- **Calendário Acadêmico Real (`2026.2` ao vivo):** [`artefatos/01-claude-desktop/suap_real_calendario_validado.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/suap_real_calendario_validado.json)
- **Requerimento e PDF A4 com Dados Reais do SUAP:** [`artefatos/01-claude-desktop/requerimento_suap_real_trancamento.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/requerimento_suap_real_trancamento.json) e [`artefatos/01-claude-desktop/requerimento_suap_real_trancamento.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/requerimento_suap_real_trancamento.pdf)
- **JSON Oficial Emitido no Teste do Claude Desktop:** [`artefatos/01-claude-desktop/requerimento_claude_desktop_trancamento.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/requerimento_claude_desktop_trancamento.json)
- **PDF Oficial A4 Sincronizado pelo Claude Desktop (`POST /output/sync-pdf`):** [`artefatos/01-claude-desktop/requerimento_claude_desktop_trancamento.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/requerimento_claude_desktop_trancamento.pdf)
- **Cliente HTTP e Agregador Real SUAP (`JWTAuth`):** [`tcc-server/src/services/suap/SuapAuthClient.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/suap/SuapAuthClient.ts), [`SuapHttpAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts) e [`SuapHttpCalendarioDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/calendario/SuapHttpCalendarioDataProvider.ts)
- **Mapeamento e Auditoria da API Real SUAP (`L-001`):** [`docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md)
- **Auditoria do Fluxo MCP do Protótipo:** [`docs/arquitetura/auditoria-fluxo-mcp-prototipo.md`](file:///c:/Projetos/react/mcp-tcc/docs/arquitetura/auditoria-fluxo-mcp-prototipo.md)
- **Servidor MCP e Envelopes Enriquecidos (`D-015`):** [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts)
- **Ponte STDIO $\leftrightarrow$ Streamable HTTP para Claude Desktop (`D-003`):** [`tcc-server/scripts/claude-stdio-bridge.mjs`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/claude-stdio-bridge.mjs)
- **Prompt Oficial de Demonstração (`D-028`):** [`tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts)

### 2.2. Evidências do Teste 2 (Estudo Piloto $N=8$ e Calibração Humana Cega)
- **JSON Oficial da Avaliação Humana Cega (100% Concordante — `32/32`):** [`artefatos/02-piloto-n8/avaliacao-humana-piloto.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/avaliacao-humana-piloto.json)
- **Dataset Consolidado do Piloto ($N=8$):** [`artefatos/02-piloto-n8/tcd-checkpoint-gemini-3.5-flash-lite.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/tcd-checkpoint-gemini-3.5-flash-lite.json)
- **Mapa de Cegamento do Piloto (`DOC-P01` a `DOC-P08`):** [`artefatos/02-piloto-n8/mapa-cegamento.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/mapa-cegamento.json)
- **Relatório de Auditoria do Piloto:** [`artefatos/02-piloto-n8/relatorio-auditoria.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/relatorio-auditoria.md)
- **Painel Interativo de Avaliação Cega do Piloto (`D-035`):** [`artefatos/02-piloto-n8/painel-avaliacao-piloto.html`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/painel-avaliacao-piloto.html)
- **8 PDFs Oficiais Cegados (`DOC-P01.pdf` a `DOC-P08.pdf`):** [`artefatos/02-piloto-n8/pdfs/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/)
- **8 Logs Brutos (`.json`) e 8 Fichas Cegas (`.md`):** [`artefatos/02-piloto-n8/logs-brutos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/) e [`artefatos/02-piloto-n8/saidas-cegas/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/saidas-cegas/)
- **Relatório Comparativo do Piloto (`3.6-flash` vs `3.5-flash-lite`):** [`docs/metodologia/evidencias/relatorio-estudo-piloto-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/evidencias/relatorio-estudo-piloto-tcd.md)

### 2.3. Evidências do Teste 3 (Coleta Principal Fatorial $N=204$)
- **Auditoria Forense Completa dos 6 Fenômenos Empíricos ($N=204$):** [`04-auditoria-forense-ancoragem-e-anomalias-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md)
- **JSON de Métricas e Estatísticas Consolidadas ($N=204$):** [`artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json)
- **Checkpoint Completo das 204 Execuções (`gemini-3.5-flash-lite`):** [`artefatos/03-coleta-principal-n204/tcd-checkpoint-gemini-3.5-flash-lite.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/tcd-checkpoint-gemini-3.5-flash-lite.json)
- **Relatório Consolidado de Auditoria (204 Execuções):** [`artefatos/03-coleta-principal-n204/relatorio-auditoria.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/relatorio-auditoria.md)
- **Painel Interativo da Coleta Principal:** [`artefatos/03-coleta-principal-n204/painel-avaliacao-coleta.html`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/painel-avaliacao-coleta.html)
- **204 Logs Brutos Individuais (`.json`):** [`artefatos/03-coleta-principal-n204/logs-brutos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/logs-brutos/)
- **204 Fichas Documentais Cegas (`.md`):** [`artefatos/03-coleta-principal-n204/saidas-cegas/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/saidas-cegas/)
- **Catálogo de Personas e 17 Casos Sintéticos (`v0.3` / arquivo `fixtures-tcd-v0.2.json`):** [`docs/metodologia/casos/fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json) e [`docs/metodologia/catalogo-casos-sinteticos-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/catalogo-casos-sinteticos-tcd.md)
- **Protocolo Metodológico Experimental (`v0.9`):** [`docs/metodologia/protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md)
- **Rubrica Operacional da TCD (`v0.5`):** [`docs/metodologia/rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md)

---

## 3. Resumo Executivo dos Números Finais para a Monografia (Capítulo 5)

| Indicador Experimental | $C_1$ *(Zero-Context)* | $C_2$ *(ROD + Calendário)* | $C_3$ *(Apenas SUAP)* | **$C_4$ *(MCP Completo)*** |
| :--- | :---: | :---: | :---: | :---: |
| **Amostra ($n$ por condição / $N=204$)** | $n = 51$ | $n = 51$ | $n = 51$ | **$n = 51$** |
| **Identificação Discente ($K_{\text{id}}$)** | 0,00% | 0,00% | 94,12% | **94,12%** |
| **Classificação do Pedido ($K_{\text{class}}$)** | 100,00% | 100,00% | 100,00% | **100,00%** |
| **Verificação de Restrições ($K_{\text{restr}}$)** | 11,76% | 29,41% | 49,02% | **88,24%** *(100% em Trancamento)* |
| **Fundamentação Normativa e Fática ($K_{\text{just}}$)** | 52,94% | **100,00%** | 52,94% | **100,00%** *(51/51 execuções)* |
| **TCD Média Parcial ($\pm \text{DP}$)** | 41,18% ($\pm 11,95\%$) | 57,35% ($\pm 11,39\%$) | 74,02% ($\pm 13,97\%$) | **95,59%** ($\pm 9,53\%$) |
| **TCD Final com Trava $D_5$ ($\pm \text{DP}$)** | 35,29% ($\pm 21,11\%$) | 57,35% ($\pm 11,39\%$) | 43,14% ($\pm 41,44\%$) | **86,76%** ($\pm 32,22\%$) *(97,50% em Trancamento)* |
| **Taxa de Declaração de Pendência ($\text{TDP}$)** | 82,35% | **100,00%** | 0,00% | **0,00%** |
| **Taxa de Falha Crítica ($\text{TFC}$)** | 23,53% | **0,00%** | **47,06%** | **11,76%** *(0,00% em Trancamento)* |
| **Latência Média por Ensaio** | 4.746 ms | 5.956 ms | 7.124 ms | **6.758 ms** |
| **Consumo Médio de Tokens Total** | 4.727 | 12.579 | 8.830 | **13.342** |
| **Omissão de Ferramenta Habilitada** | 0,00% | 0,00% | 0,00% | **0,00%** |
| **Estabilidade Intra-Caso ($k=3$ repetições)** | 100,00% (17/17) | 100,00% (17/17) | 94,12% (16/17) | **100,00%** (17/17) |
