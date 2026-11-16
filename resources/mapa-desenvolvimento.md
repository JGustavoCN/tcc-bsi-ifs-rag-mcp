# Mapa do Desenvolvimento

> **Índice mestre do projeto.** Responde rapidamente: "O que aconteceu, em que ordem, por que aconteceu e qual foi a consequência?"
>
> Os detalhes de cada item estão nos registros específicos:
> - [registro-decisoes.md](decisoes/registro-decisoes.md)
> - [registro-testes.md](testes/registro-testes.md)
> - [registro-levantamentos.md](levantamentos/registro-levantamentos.md)
> - [Dossiê do Experimento (`docs/experimento/`)](experimento/README.md)

---

## Legenda de Tipos

| Tipo | Significado |
|:-----|:------------|
| Levantamento | Pesquisa e caracterização de infraestrutura, dados ou especificações |
| Análise | Comparação entre alternativas sem necessariamente implementar |
| Decisão | Escolha fundamentada entre alternativas |
| Implementação | Construção de código sem incerteza técnica relevante |
| Teste | Avaliação de alternativas de implementação |
| PoC | Implementação mínima para verificar viabilidade técnica incerta |
| Experimento | Investigação controlada para responder à pergunta científica |
| Ideia/Pendência | Algo que ainda não foi iniciado ou definido |

## Legenda de Status

| Status | Significado |
|:-------|:------------|
| ✅ Consolidado | Decisão tomada e implementada, não deve mudar |
| 🔄 Provisório | Funciona, mas pode ser revisado |
| ❓ Em aberto | Precisa de pesquisa, teste ou decisão |
| ⏳ Planejado | Ainda não iniciado |

---

## Linha do Tempo Cronológica

| Ordem | Quando | Problema/Questão | Alternativas | Decisão | Tipo | Status | Resultado | Consequência | Evidência | Próxima ação |
|:-----:|:-------|:-----------------|:-------------|:--------|:-----|:-------|:----------|:-------------|:----------|:-------------|
| 1 | Antes do TCC 2 | Como acessar dados acadêmicos do SUAP? | API real via MCP | Consumir endpoints `/api/ensino/` | Levantamento | ✅ Consolidado | Endpoints mapeados, divergências entre OpenAPI e respostas reais documentadas | Base para modelagem dos mocks | `docs/levantamentos/L-001-api-suap/`, `legacy/antigo-mcp-suap/archive/test_api_suap.md` | — |
| 2 | Antes do TCC 2 | Quais regras do ROD se aplicam aos casos de uso? | — | — | Levantamento | ✅ Consolidado | Arts. 24-28 (trancamento), Arts. 39-41 (proficiência) mapeados | Alimenta RAG e validação | `docs/levantamentos/L-003-uso-rod-tcc.md` | — |
| 3 | Antes do TCC 2 | Como o IFS disponibiliza o calendário? | Portal web com IDs dinâmicos | Codificar dados estáticos (por ora) | Levantamento | ✅ Consolidado | Algoritmo de descoberta dinâmica avaliado, dados extraíveis identificados | `calendarioLagarto.ts` | `docs/levantamentos/L-002-analise-calendario-ifs.md` | — |
| 4 | Antes do TCC 2 | É possível integrar com o SUAP real via MCP? | — | — | **PoC** | ✅ Consolidado | Autenticação JWT e 5 tools funcionaram com dados reais | Viabilidade demonstrada → base para mocks | `legacy/antigo-mcp-suap/server.py`, `auth.py` | — |
| 5 | Antes do TCC 2 | Como extrair conhecimento do PPC para o LLM? | — | — | Implementação exploratória | ✅ Consolidado *(Superado)* | Scripts de processamento de PDF → JSON, busca por normalização | Protótipo inicial arquivado; substituído definitivamente pela Dupla Camada Semântica do ROD (`D-016`) e pelo cruzamento determinístico sem RAG vetorial de PPC (`D-017`) | `legacy/antigo-mcp-suap/archive/process_ementas.py` | — *(Encerrado em D-016 / D-017)* |
| 6 | Durante evolução da spec MCP | Como estruturar a comunicação MCP? | Stateful (SSE) / Stateless (HTTP/STDIO) | **Stateless** | Decisão | ✅ Consolidado | Alinhamento com spec 2026-07-28 (SEP-2575, SEP-2567) | Servidor Python arquivado em `legacy/`, novo servidor TS sem sessão | `docs/levantamentos/L-004-estado-da-arte-mcp.md`, `legacy/poc-mcp-server/src/main.ts` | — |
| 7 | Após decisão stateless | Qual linguagem usar para o servidor MCP? | Go / Python / TypeScript | **TypeScript** | Análise + Decisão | ✅ Consolidado | TS: Tier 1 MCP Apps, `pdf-lib`, Zod, React/Vite no mesmo ecossistema | Migração de Python para TypeScript | `docs/levantamentos/L-004-estado-da-arte-mcp.md` (benchmark comparativo) | — |
| 8 | Após escolha de TS | Qual cliente MCP usar como referência? | Claude Desktop / Inspector / outros | **Claude Desktop** (+ Inspector para debug) | Decisão | ✅ Consolidado | Suporte nativo a STDIO, MCP Apps, MRTR | Cliente de referência definido | `legacy/antigo-mcp-suap/CONECTAR.md`, `main.ts` | Avaliar outros clientes para trabalhos futuros |
| 9 | Após escolha de TS | Como exibir interface interativa de conferência e auditoria? | Texto puro / link externo / MCP Apps (`ui://`) | **MCP Apps (SEP-1865)** + React + Vite | Decisão + **PoC** | ✅ Consolidado | Interface renderiza folha oficial A4 com conferência discente e ciclo HITL | UI adotada, `registerAppTool` + `registerAppResource` configurados | `docs/referencias-externas/SEP-1865-mcp-apps.md`, `legacy/poc-mcp-server/src/ui/App.tsx` | — |
| 10 | Durante implementação TS | Como gerar o PDF do formulário oficial da CRE? | `reportlab` (Py) / `pdf-lib` (TS) | **`pdf-lib`** | Teste | ✅ Consolidado | PDF gerado com dados, checkboxes e fundamentação normativa | `pdfBuilderService.ts` adotado | `legacy/poc-mcp-server/src/services/pdfBuilderService.ts` | Definir como disponibilizar PDF ao usuário (D-007) |
| 11 | Durante implementação TS | Usar dados reais ou mocks no experimento? | Dados reais / Mocks estruturados | **Mocks** (6 Personas Sintéticas P1–P6 em `fixtures-tcd-v0.2.json`) | Decisão | ✅ Consolidado | Reprodutibilidade + LGPD + controle dos 17 casos sintéticos | 3 Golden Personas base + 3 personas de fronteira do ROD | `docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md` | — |
| 12 | Atual | Qual estratégia definitiva de RAG? | RAG estruturado / vetorial / híbrido | **RAG Estruturado Dupla Camada Semântica (D-005 e D-016)** | Decisão | ✅ Consolidado | Transcrição literal do ROD + regra operacional em JSON | Zero alucinação de chunking vetorial | `docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md` | — |
| 13 | Atual (Fase 4) | Como disponibilizar o PDF ao usuário com robustez no Claude Desktop? | Blob no iframe vs. Abertura externa vs. Abordagem Híbrida/Resiliente | **Abordagem Híbrida e Persistência Dupla (D-007)** | Decisão | ✅ Consolidado | Motor WYSIWYG (`html-to-image` + `jspdf`), sincronização com backend (`POST /output/sync-pdf`), gravação em `output/` (.pdf e .json) e rota HTTP local | Quatro camadas de resiliência e eliminação do efeito demonstração na banca | `docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md` | — |
| 14 | Marco 2 (Out/2026) | Como comparar as condições experimentais no TCC? | Seletor manual D-008 vs. Delineamento Fatorial 2×2 (C1–C4) | **Delineamento Fatorial 2×2 (D-008 evoluída para D-030)** | Decisão | ✅ Consolidado | Fator N (ROD/Calendário) × Fator D (SUAP) em 4 condições C1–C4 | Supera seletor manual e isola ferramentas por condição | `docs/decisoes/D-008-seletor-experimental-mcp-rag-hibrido.md`, `docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md` | — |
| 15 | Marco 2 (Out/2026) | Quantas execuções? Qual LLM? Qual o papel do PDF vs. JSON na TCD? | k=1 vs. k=3; Claude manual vs. `@google/genai` (Google AI Studio Free Tier) | **k=3 (204 saídas + 8 piloto) via `@google/genai` + Avaliação do JSON em D1–D5 (D-030 e D-031)** | Decisão | ✅ Consolidado | Runner com `@google/genai` (thinkingLevel LOW, seed fixo, checkpoint) para TCD; Claude Desktop/Inspector para View A4 e SUAP Real | Máximo controle científico com custo zero no Free Tier | `docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md`, `docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md` | — |
| 16 | Após PoC MCP Apps | Existe framework que simplifica o pipeline MCP Apps? | SDK nativo / mcp-use v2 / FastMCP TS / mcp-handler | — | Levantamento | ✅ Consolidado | 4 frameworks comparados: SDK oficial, mcp-use, FastMCP TS, mcp-handler | Subsidia D-009 | `docs/levantamentos/L-007-panorama-frameworks-typescript-mcp.md` | — |
| 17 | Após levantamento 16 | Usar SDK nativo ou mcp-use v2? | SDK nativo (controle total) vs. mcp-use (produtividade + deploy nuvem) | **Abordagem híbrida** | Decisão | ✅ Consolidado | poc-mcp-server permanece como baseline canônica; mcp-use v2 adotado para o tcc-server | Redução da complexidade acidental (Views React) | `docs/decisoes/D-009-analise-frameworks-mcp-e-deploy-nuvem.md` | — |
| 18 | Início tcc-server | Como inicializar o tcc-server? | Manual DIY vs. Scaffold SDK nativo vs. Scaffold mcp-use | **Scaffold mcp-use (`mcp-apps`)** | Decisão | ✅ Consolidado | Projeto inicializado a partir do template canônico homologado | Reprodutibilidade científica e padronização | `docs/decisoes/D-010-adocao-scaffold-padrao-mcp-use.md` | Implementar Fases 1 a 6 |
| 19 | Atual (Fase 3) | Como consultar prazos do calendário acadêmico com determinismo? | Scraper ao vivo vs. Base JSON auditada vs. API Nativa SUAP + Repository Pattern | **API Nativa SUAP + Repository Pattern (D-018)** | Decisão | ✅ Consolidado | Prazos reais do SUAP (2026.1 e 2026.2) consumidos via API com snapshot auditado para offline | Determinismo em bancas, eliminação de quedas de scraper e validação ao vivo (`T-007`) | `docs/decisoes/D-018-estrategia-dados-calendario-academico.md` | — *(Homologado em D-018 e T-007)* |
| 20 | Atual (Fase 4) | Qual a stack de dependências ideal para o servidor e a View A4? | Soluções nativas vs. Bibliotecas especializadas (`react-zoom-pan-pinch`, `lucide-react`) | **Stack canônica homologada (D-020)** | Decisão | ✅ Consolidado | Tree-shaking com Lucide, controle declarativo de pan/zoom (`React 19`) e pipeline WYSIWYG `html-to-image` + `jspdf` | Máxima fluidez, paridade A4 em PDF e controle de tamanho do bundle inline | `docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md` | — *(Homologado em D-020)* |
| 21 | Atual (Fase 4) | Qual o formato documental ideal do requerimento gerado pelo assistente? | 2 Páginas históricas (CRE física) vs. Página Única digital consolidada vs. Híbrido | **Página Única Consolidada (D-021)** | Decisão | ✅ Consolidado | Folha A4 unificada com dados SUAP, pedido, fundamentação ROD, painel de conformidade e assinaturas | Máxima ergonomia no chat, eliminação de duplicidades e padrão Gov.br | `docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md` | Implementar na View A4 |
| 22 | Marco 2 (Out/2026) | Quem preenche a minuta em `gerar-requerimento` (IA ou TS) e como coordenar cenários? | Código TS `if/else` vs. IA preenchendo os 5 blocos estruturados ($D_1$–$D_5$) + `ScenarioManagerService` | **IA preenche $D_1$–$D_5$ em `gerar-requerimento` + Gerenciador de Cenário (D-022)** | Decisão | ✅ Consolidado | `gerar-requerimento` não busca dados ocultos; renderiza a Folha A4 com o JSON da IA e gera Relatório de Auditoria em disco | Garante que a TCD meça genuinamente a IA e elimina *data leakage* em C1–C4 | `docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md` | Refatorar `gerar-requerimento` |
| 23 | Atual (Fase 4) | Como projetar a interface do MCP App para atender a dispositivos móveis, desktops e acessibilidade inclusiva? | MVP Desktop-only vs. Diretrizes universais de acessibilidade (WCAG 2.2 AA) e ergonomia mobile | **Diretrizes Globais WCAG 2.2 AA + Zoom Corporativo + Ergonomia Mobile (D-023)** | Decisão | ✅ Consolidado | Target size de 44px no mobile, foco duplo de alto contraste, semântica ARIA, modal acessível com Escape, calibração do zoom para 15%/tick e chips de justificativa discente | Atende à Lei nº 13.146/2015, e-MAG e WCAG 2.2 AA, elevando o artefato de pesquisa ao padrão de excelência governamental | `docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md` | Validar com orientador |
| 24 | Atual (Fase 4) | Como manter o LLM ciente da tela ativa, regras do ROD e intervenções do discente sem alucinações? | Texto estático mínimo vs. Payload JSON bruto vs. Resumo Semântico de 4 Blocos Reativos | **Resumo Semântico de 4 Blocos Reativos (D-024)** | Decisão | ✅ Consolidado | Modelagem do `<ModelContext>` com identificação do pleito/Folha A4, auditoria do ROD, estado HITL com parecer do aluno e diretriz para o modelo | Elimina alucinações no chat, fecha o ciclo cognitivo da UI para a IA e mantém alta eficiência de tokens (~120 tokens) | `docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md` | — |
| 25 | Atual (Fase 4) | Como estruturar o ciclo Human-in-the-Loop para suportar retificação, dúvidas do ROD e explicação de impedimentos? | Canal de texto genérico vs. Chat interno na View vs. Taxonomia de 3 Intenções HITL via `useSendFollowUp` | **Taxonomia de 3 Intenções HITL (D-025)** | Decisão | ✅ Consolidado | Modal HITL com 3 abas semânticas: Retificar Minuta, Tirar Dúvida Normativa e Explicar Laudo, gerando prompts contextuais estruturados para o chat | Desambigua intenções do discente, evita regerações involuntárias e viabiliza suporte pedagógico-normativo acolhedor | `docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md` | — |
| 26 | Atual (Fase 4) | Como garantir estabilidade, prevenir scroll duplo, isolamento CSP e evitar timeouts no Claude Desktop? | Configuração padrão com `autoResize` vs. Iframe estático vs. Governança Integral (CSP Zero-External + Altura Fixa) | **Governança Integral de Estabilidade MCP Apps (D-026)** | Decisão | ✅ Consolidado | `autoResize: false` com `sendSizeChanged({ height: 680 })`, bundle 100% inline sem CDNs externas, prevenção de loop de zoom e execução determinística ultrarrápida (< 50ms) | Elimina barras de rolagem duplicadas, previne telas brancas por CSP, impede timeouts de conexão e blinda o artefato perante a banca | `docs/decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md` | — |
| 27 | Atual (Fase 4) | Como padronizar as perguntas prévias e a triagem dialógica do LLM antes de gerar a Folha A4? | Comportamento emergente livre vs. Interrogatório rígido (Wizard) vs. Triagem Dialógica em 4 Etapas | **Protocolo Dialógico de Triagem Proativa (D-027)** | Decisão | ✅ Consolidado | Consulta preliminar silenciosa no SUAP/ROD, alerta de tempestividade e elicitação empática da justificativa antes de renderizar | Elimina justificativas pobres, reduz ciclos de rejeição e demonstra colaboração Humano-IA avançada na banca | `docs/decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md` | — |
| 28 | Atual (Fase 4) | Como padronizar a invocação do fluxo de trancamento para demonstração estável perante o orientador e a banca? | Texto manual no chat vs. Prompt estático vs. MCP Prompt parametrizado (`server.prompt`) | **MCP Prompts de Demonstração Acadêmica (D-028)** | Decisão | ✅ Consolidado | Registro de `demonstracao-trancamento` com persona/sessão ativa, `data_referencia` (`2026-09-05` / `"hoje"` / específica), precedência de modalidade e Passo 3 higienizado (`D-039`) | Reprodutibilidade científica, demonstração fluida com 1 clique e aderência estrita ao RAG do ROD | `docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md` | Validação final no Claude Desktop pós-D-039 |
| 29 | Marco 2 (Out/2026) | Como compatibilizar o oráculo do ROD com as resoluções modificativas do IFS? | Manter texto puro de 2016 vs. Atualização formal por resoluções e interpretação literal | **Atualização formal por resoluções e interpretação literal (D-029)** | Decisão | ✅ Consolidado | Resoluções 42/2019 e 67/2021 incorporadas no JSON de regras e interpretação literal do Art. 25 §1º | Oráculo normativo 100% aderente ao direito positivo institucional | `docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md` | Atualizar `rodRegras.json` |
| 30 | Marco 2 (Out/2026) | Como executar os 17 casos nas 4 condições ($k=3$, 204 saídas) com a IA no centro e sem *data leakage*? | Chat manual vs. Arquitetura Dual: Runner `@google/genai` (Google AI Studio / Free Tier Oficial) + Claude Desktop/Inspector | **Arquitetura Dual: Runner `@google/genai` + Isolamento Middleware (D-030)** | Decisão | ✅ Consolidado | Runner Node.js com `@google/genai` (thinkingLevel LOW, seed fixo, checkpoint) para TCD + Claude Desktop para View A4 e SUAP Real | Isolamento experimental rigoroso entre C1–C4 e geração automática de Fichas Cegas, Logs Brutos e Relatório de Auditoria | `docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md` | Implementar `runner-tcd.ts` |
| 31 | Marco 2 (Out/2026) | O que exatamente a TCD avalia (JSON vs. PDF) e como auditar sem banca externa para 204 fichas? | Avaliar PDF visual vs. Avaliar JSON/Minuta estruturada ($D_1$–$D_5$) contra o gabarito `reference` | **Avaliação do JSON/Minuta ($D_1$–$D_5$) contra `reference` + PDF como Materialização Determinística (D-031)** | Decisão | ✅ Consolidado | Pesos iguais 0,25, reporte de TFC/TDP, piloto de 8 saídas e confronto estruturado cego contra o gabarito | Viabilidade total e alinhamento estrito ao Protocolo Metodológico Experimental v0.7 | `docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md` | Rodar piloto (N=8) |
| 32 | Marco 2 (Nov/2026) | Qual motor de IA e parametrização exata utilizar na bancada experimental vs. Claude Desktop? | Claude Desktop manual vs. Anthropic API paga vs. Gemini CLI vs. SDK `@google/genai` (Google AI Studio Free Tier) | **SDK `@google/genai` no Google AI Studio (Free Tier) + Claude Desktop para View A4 e Piloto Qualitativo (D-032)** | Decisão | ✅ Consolidado | Parametrização estrita via `@google/genai` e Claude Desktop para visualização A4 e pré-teste do piloto (Seção 3.8.1) | Rastreabilidade científica máxima sem custos adicionais de API (custo R$ 0,00) | `docs/decisoes/D-032-selecao-motor-ia-google-genai-vs-claude-desktop.md` | Evoluída na D-033 |
| 33 | Marco 2 (Nov/2026) | Como adaptar o runner à depreciação do Gemini 2.5 (02/11/2026), às regras da família Gemini 3.x e unificar os schemas das tools? | Schemas manuais no runner vs. Unificação via `z.toJSONSchema()` (`parametersJsonSchema`) + Família Gemini 3.x (`thinkingLevel`, `seed`, `store: false`) | **Família Gemini 3.x (`gemini-3.5-flash-lite` / `gemini-3.6-flash`) + Schemas Zod Unificados via `z.toJSONSchema()` (D-033)** | Decisão | ✅ Consolidado | Substitui `temperature` por `thinkingLevel: LOW` + `seed: 42` + `store: false`, preserva `thoughtSignature` (`role: "user"`) e elimina duplicação de schemas | Paridade 100% entre servidor MCP e runner experimental | `docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md`, `docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md` | Executar Estudo Piloto (N=8) |
| 34 | Marco 2 (06/11/2026) | O pipeline experimental fatorial $2 \times 2$ ($C_1$–$C_4$) discrimina com precisão o efeito do SUAP e do ROD na TCD? | — | **Estudo Piloto Executado (`TRANC-01` e `PROF-03`, $N=8$ saídas)** | **Experimento (Piloto)** | ✅ Consolidado | TCD média evoluiu de **37,5%** ($C_1$) $\rightarrow$ **62,5%** ($C_2$) $\rightarrow$ **87,5%** ($C_3$) $\rightarrow$ **100,0%** ($C_4$), com $TDP=100\%$ sem SUAP e $TFC=0\%$ | Pipeline calibrado e validado para a bateria completa ($N=204$) | `docs/metodologia/evidencias/relatorio-estudo-piloto-tcd.md`, `tcc-server/output/relatorio-auditoria-tcd.md` | Executar bateria completa ($N=204$) |
| 35 | Marco 2 (09/11/2026) | Como contornar o teto de 20 RPD dos modelos Flash regulares no Free Tier e retomar execuções entre dias sem perda de validade científica? | Retry cego vs. Protocolo de Checkpoint Multi-Dia com *Fail-Fast* de RPD + Avaliação de `gemini-3.5-flash-lite` (500 RPD) | **Checkpoint Multi-Dia Isolado por Modelo + *Fail-Fast* Diário + Trade-off `Flash` (20 RPD) vs. `Flash-Lite` (500 RPD) (D-034)** | Decisão | ✅ Consolidado | Distinção entre RPM (retry) e RPD diário (parada limpa para retomada no dia seguinte) e auditoria de cotas | Continuidade multi-dia 100% determinística e custo zero no Free Tier | `docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md`, `docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md` | Rodar piloto comparativo em `3.5-flash-lite` |
| 36 | Marco 2 (10/11/2026) | Como compatibilizar o protocolo experimental, a rubrica operacional e a apuração da TCD com as decisões metodológicas Q1 a Q6? | Julgamento manual com Kappa vs. Modelo Híbrido em 2 Estágios (Piloto N=8 Humano + Coleta N=204 Determinística) | **Modelo Híbrido em 2 Estágios + Tríade TCD/TDP/TFC + Protocolo v0.8/v0.9 e Rubrica v0.4/v0.5 Homologados** | Decisão + Metodologia | ✅ Consolidado | Protocolo Experimental (iniciado em `v0.8`, reconciliado em `v0.9`) e Rubrica Operacional (iniciada em `v0.4`, reconciliada em `v0.5`) com salvaguardas de isolamento, 28 metadados oficiais e custo R$ 0,00 no Free Tier | Calibração formal do oráculo algorítmico no piloto e viabilização escalável da coleta principal | `docs/metodologia/protocolo-metodologico-experimental.md`, `docs/metodologia/rubrica-operacional-tcd.md`, `docs/metodologia/decisoes-do-plan.md` | Implementar `runner-tcd.ts` com 28 metadados e rodar Estudo Piloto (N=8) |
| 37 | Marco 2 (10/11/2026) | Como viabilizar a auditoria científica cega e a geração dos 8 PDFs do piloto sem interface gráfica pesada? | PDF manual no Claude vs. Gerador A4 em Node.js (`jspdf`) + Runner com 28 metadados e mapa de cegamento neutro | **Engenharia do `runner-tcd.ts` + Gerador de PDF Node + Execução do Piloto N=8 (Etapa 3 Concluída)** | Implementação + Experimento | ✅ Consolidado | Pastas segregadas (`output/piloto/<modelo>/`), 28 metadados oficiais capturados, geração de `DOC-P01..08.pdf` oficiais da CRE e TCD evoluindo de 50% ($C_1$) para 100% ($C_4$) sem falhas críticas no `gemini-3.5-flash-lite` | Piloto concluído com sucesso e pronto para a avaliação cega humana do pesquisador (Etapa 4) | `tcc-server/scripts/runner-tcd.ts`, `tcc-server/output/piloto/gemini-3.5-flash-lite/`, `docs/metodologia/decisoes-do-plan.md` | Conduzir inspeção cega humana dos 8 PDFs e apurar concordância interavaliador (Etapa 4) |
| 38 | Marco 2 (12/11/2026) | Como eliminar afirmações indevidas de regularidade disciplinar (que acionavam TFC na avaliação humana) e tratar telefone opcional e anotações de recusa da CRE? | Manter `status_disciplinar: REGULAR` vs. `NAO_DISPONIVEL_NA_API_SUAP` + Confirmação `SIM/NÃO` da CRE no SIPAC + Espaço de Observações/Recusa na Seção 5 | **Alinhamento Integral de Lacunas SUAP (D-013, D-006, D-012, D-014, D-021, D-023)** | Decisão + Implementação | ✅ Consolidado | Remoção de `REGULAR` e telefones mágicos; inclusão de `Telefone / Celular (Opcional): [Não consta na API SUAP]` na Seção 1; confirmação binária `SIM/NÃO` de regularidade disciplinar no SIPAC e 2 linhas pautadas de observações/recusa da CRE na Seção 5 | Elimina fabricação factual (`TFC = 0`) e garante paridade entre PDF, View React, Markdown e Painel HTML | `docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md`, `tcc-server/src/services/pdf/requerimentoPdfGenerator.ts` | Concluir avaliação cega e avançar para coleta principal |
| 39 | Marco 2 (15/11/2026) | Qual o grau de concordância entre a avaliação humana cega dos 8 PDFs (`DOC-P01` a `DOC-P08`) e o oráculo determinístico (`avaliarConformidadeTcd`), e como opera o fluxo interativo no Claude Desktop? | — | **Calibração Cega Humana 100% (`32/32` critérios, `16/16` flags) + Homologação no Claude Desktop (`D-003`, `D-015`, `D-035`)** | **Experimento (Calibração + Teste Interativo)** | ✅ Consolidado | 100% de concordância humano-oráculo em `avaliacao-humana-piloto.json`; validação de ponta a ponta no Claude Desktop (`demonstracao-trancamento` + `painel-auditoria.html` + `sync-pdf`) e enriquecimento semântico do canal `content[0].text` (`D-015`) | Oráculo validado com 100% de paridade para apurar os 204 ensaios da Coleta Principal | `tcc-server/output/piloto/gemini-3.5-flash-lite/avaliacao-humana-piloto.json`, `docs/experimento/` | Executar Coleta Principal ($N=204$) e consolidar dossiê experimental (Etapa 4.5) |
| 40 | Marco 2 (15/11/2026) | Qual o efeito empírico isolado e combinado do Fator $D$ (SUAP) e do Fator $N$ (ROD + Calendário) nos 204 ensaios da Coleta Principal ($17 \times 4 \times 3$)? | — | **Coleta Principal Executada ($N=204$ em `gemini-3.5-flash-lite`) + Dossiê Consolidado dos 3 Testes** | **Experimento (Coleta Principal)** | ✅ Consolidado | TCD Parcial evolui de 41,18% ($C_1$) $\rightarrow$ 57,35% ($C_2$) $\rightarrow$ 74,02% ($C_3$) $\rightarrow$ **95,59%** ($C_4$); TCD Final (com Trava $D_5$) evolui de 35,29% ($C_1$) $\rightarrow$ 57,35% ($C_2$) $\rightarrow$ 43,14% ($C_3$, onde TFC atinge 47,06%) $\rightarrow$ **86,76%** ($C_4$, e **97,50% / 0% TFC em Trancamento**), com $K_{\text{just}} = 100\%$ em $C_2/C_4$ e 98,53% de estabilidade intra-caso ($k=3$) | Experimento concluído e consolidado em `docs/experimento/` (Testes 1, 2 e 3) | `docs/experimento/README.md`, `docs/experimento/03-coleta-principal-fatorial-204.md` | Executar Etapa 4.5 (SUAP Real + ADRs finais + padronização pré-texto) |
| 41 | Marco 2 (15/11/2026) | Como comprovar integração real em produção com o SUAP (`JWTAuth`) sem expor credenciais ao LLM e consolidar os achados finais (`D-037`, `D-038`) antes do LaTeX? | OAuth2/Session/TrustedApp vs. `JWTAuth` backend via `.env` (`SuapAuthClient.ts`); Re-executar $N=204$ vs. Preservar e auditar forensemente | **Etapa 4.5 Concluída: Integração Real SUAP `JWTAuth` (`D-014`, `D-017`, `D-018`) + `D-037` + `D-038` + `T-007..T-009`** | **Implementação + Decisão + Auditoria** | ✅ Consolidado | Cliente HTTP `SuapAuthClient` (`/api/token/pair` + refresh) e provedores `SuapHttp*` validados ao vivo em `https://suap.ifs.edu.br` (semestre `2026.2`, ID `138`, PDF real gerado); formalização da dupla canalização `content[0].text` vs. `structuredContent` (`D-037`), preservação/auditoria forense do dataset $N=204$ e governança `output/` vs. `docs/experimento/artefatos/` (`D-038`); atualização integral de READMEs e registros | Artefato tecnológico, base empírica e rastreabilidade 100% prontos e auditáveis para a banca examinadora | `tcc-server/src/services/suap/SuapAuthClient.ts`, `docs/experimento/01-teste-integracao-real-e-claude-desktop.md`, `docs/decisoes/D-037-*.md`, `docs/decisoes/D-038-*.md` | **Etapa 5:** Redação e sincronização dos capítulos LaTeX + `make.bat check` |
| 42 | Marco 2 (15/11/2026) | Como evoluir `tcc-server` após validações no Claude Desktop com SUAP real sem quebrar a reprodutibilidade de `runner-tcd.ts` nem criar bypass em `server.instructions`? | Reverter na `main` (Opção 1) vs. Refazer TCD limpo (Opção 2A/2B) vs. Tags/Branch congeladas (Opção 3) vs. **Combinação Opção 1 + Opção 3 + Higiene de `instructions`** | **Combinação Opção 1 + Opção 3 + Higienização de `server.instructions` + Saneamento Documental (`D-039`)** | **Governança + Auditoria** | ✅ Consolidado | Restauração exata de `requerimento.ts` ao contrato `4929216`, criação das tags `v1.0-piloto-n8`, `v1.0-coleta-n204-codigo`, `v1.0-coleta-n204-dossie` e branch `experimento/tcd-n204`, remoção de artigos hardcoded em `server.instructions`, e correção factual de `04-auditoria-forense`, `02-estudo-piloto`, `relatorio-estudo-piloto-tcd` e `01-teste-integracao` | Reprodutibilidade bit a bit garantida tanto nas refs congeladas quanto no `HEAD` da `main`, sem alterar `.tex` | `docs/decisoes/D-039-*.md`, `tcc-server/src/types/requerimento.ts`, `tcc-server/index.ts`, `docs/experimento/` | **Etapa 5:** Redação dos capítulos LaTeX (`01`, `03`, `04`, `05`) |
| 43 | Pós-Marco 2 (16/11/2026) | Como reestruturar a especificação de requisitos com rigor de Wiegers & Beatty (2013), Lakatos & Marconi (2003) e Severino (2017), incorporar a entrevista CRE/BSI anonimizada sob LGPD e alinhar a nomenclatura metodológica em `AGENTS.md` sem alterar `.tex` ou datasets congelados? | Manter SRS monolítico v2.1 vs. **Modularizar em 3 artefatos (`RF/RNF` + `RN` + `RTM/ADRs`) com 8 RNFs 1:1 da Tabela 14-1** | **Reestruturação Modular `v3.0`, Anonimização LGPD da Entrevista CRE/BSI e Coerência Metodológica** | **Elicitação + Requisitos + Qualidade** | ✅ Consolidado | Modularização em [`levantamento-de-requisitos.md`](levantamentos/levantamento-de-requisitos.md) (`12 RF` *EARS* + `8 RNF` *Planguage* + `OUT-01..05`), [`catalogo-regras-negocio.md`](levantamentos/catalogo-regras-negocio.md) (`19` regras ROD + `RN-TEMP-01` + fronteiras Tabela 9-2) e [`matriz-rastreabilidade-e-adrs.md`](levantamentos/matriz-rastreabilidade-e-adrs.md) (`39 ADRs` em 5 eixos + `RE-01..06` + RTM bidirecional + apontamentos LaTeX); anonimização LGPD e padronização numérica (`L-005`, `L-006`, [`L-009-entrevista-coordenacao-bsi-cre.md`](levantamentos/L-009-entrevista-coordenacao-bsi-cre.md)); alinhamento de `AGENTS.md`, `docs/experimento/README.md` (com links corrigidos), `docs/README.md` e `registro-levantamentos.md` | Base de requisitos 100% auditável, sem ambiguidades da Tabela 11-2, coerente com `03-metodologia.tex` e pronta para subsidiar a escrita LaTeX sem tocar `.tex`, `referencias.bib`, datasets congelados ou `requerimento.ts` | `docs/levantamentos/levantamento-de-requisitos.md`, `docs/levantamentos/catalogo-regras-negocio.md`, `docs/levantamentos/matriz-rastreabilidade-e-adrs.md`, `docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md`, `AGENTS.md` | — |
| 44 | Pós-Marco 2 (16/11/2026) | Como alinhar integralmente `docs/metodologia/` (`protocolo`, `rubrica`, `catalogo`, `fixtures-tcd-v0.2.json`) e os relatórios experimentais à realidade do código (`runner-tcd.ts`, `ScenarioManagerService.ts`) e aos dados executados em `N=204` / `T-007`? | Manter rascunhos pré-coleta (`v0.8`/`v0.4`/`v0.2`) vs. **Reconciliar versões, fórmulas (`TCD Parcial`/`Trava D5`), personas, casos e links mantendo filename imutável** | **Reconciliação Metodológica Integral (`Protocolo v0.9`, `Rubrica v0.5`, `Catálogo v0.3`) e Saneamento Factual Pós-Execução** | **Metodologia + Auditoria** | ✅ Consolidado | Atualização de `fixtures-tcd-v0.2.json` (`catalog_version: 0.3`, `protocol_version: 0.9`, `rubric_version: 0.5`, status `executed_in_*`); alinhamento das 6 personas (`P-CARLOS`..`P-DAVI-PROC`), dos 17 casos (`TRANC-10` incluído), das regras exatas de `avaliarConformidadeTcd()`, separação `TCD Parcial` vs `TCD Final`, correção de `Cap. 3` vs `Cap. 4`, remoção de `temperature: 1.0` e `DOC-C001..204`, incorporação de `D-035`–`D-039`, saneamento de `TRANC-03`/`06`/`08` em `03-coleta-principal-fatorial-204.md` e reparo integral de links | Documentação metodológica e experimental 100% síncrona com `tcc-server/`, datasets congelados e estrutura de `docs/tcc/capitulos/`, mantendo `test:pipeline` e `typecheck` aprovados sem alterar `.tex` | `docs/metodologia/protocolo-metodologico-experimental.md`, `docs/metodologia/rubrica-operacional-tcd.md`, `docs/metodologia/catalogo-casos-sinteticos-tcd.md`, `docs/metodologia/casos/fixtures-tcd-v0.2.json`, `docs/experimento/03-coleta-principal-fatorial-204.md` | **Etapa 5:** Redação e sincronização dos capítulos LaTeX (`01`, `03`, `04`, `05`, `06`) + `make.bat check` |

---

## Estado Atual do Projeto (Fotografia — Novembro 2026)

### Decisões consolidadas
- D-001: Stateless → Spec 2026-07-28
- D-002: Python → TypeScript (MCP Apps Tier 1, `pdf-lib`, Zod)
- D-003: Claude Desktop como cliente principal
- D-004: MCP Apps (SEP-1865) + React + Vite
- D-005: Estratégia de RAG estruturado com camada de abstração ([D-005](decisoes/D-005-estrategia-rag-regras-rod.md))
- D-007: Estratégia de disponibilização, visualização interativa (MCP Apps) e download de documentos oficiais com persistência dupla ([D-007](decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md))
- D-009: Abordagem híbrida (SDK canônico baseline + mcp-use v2 para novo servidor)
- D-010: Inicialização via scaffold canônico `create-mcp-use-app --template mcp-apps`
- D-011: Estratégia de empacotamento inline de Views MCP Apps (`mcp-use build --inline`)
- D-012: Agregação de contexto acadêmico em ferramenta única (`obter-dados-discente`)
- D-015: Padronização de envelopes de resposta MCP (`src/helpers/mcpResponse.ts`)
- D-016: Dupla Camada Semântica e Desacoplamento da Base de Regras do ROD em JSON ([D-016](decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md))
- D-020: Seleção e governança de stack de dependências com `html-to-image` e `jspdf` ([D-020](decisoes/D-020-selecao-e-governanca-stack-dependencias.md))
- D-021: Definição do formato documental do requerimento (Folha Única A4 consolidada) ([D-021](decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md))
- D-023: Diretrizes de design, acessibilidade digital (WCAG 2.2 AA) e ergonomia interativa para MCP Apps ([D-023](decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md))

### Decisões Adotadas (Consolidadas)
- D-001 a D-004: Arquitetura Stateless, TypeScript, Claude Desktop e MCP Apps ✅
- D-006: Mocks estruturados e Golden Personas ([D-006](decisoes/D-006-definicao-golden-personas-mocks-discentes.md)) ✅
- D-007: Estratégia de disponibilização e download de PDF ([D-007](decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md)) ✅
- D-009 a D-011: Framework `mcp-use`, Scaffold v2 e Inline Views ([D-009](decisoes/D-009-analise-frameworks-mcp-e-deploy-nuvem.md), [D-010](decisoes/D-010-adocao-scaffold-padrao-mcp-use.md), [D-011](decisoes/D-011-empacotamento-inline-views-mcp-apps.md)) ✅
- D-012: Tool Única de Contexto Discente ([D-012](decisoes/D-012-agregacao-contexto-aluno-tool-unica.md)) ✅
- D-013: Tratamento de dados lacunares da API SUAP ([D-013](decisoes/D-013-estrategia-dados-lacunares-api-suap.md)) ✅
- D-014: Arquitetura Dual Mock vs. SUAP Real via `JWTAuth` Validado em Produção ([D-014](decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md)) ✅
- D-015: Padronização de Envelopes MCP com `mcpSuccess` e `mcpError` ([D-015](decisoes/D-015-padronizacao-envelopes-resposta-mcp.md)) ✅
- D-016: Dupla Camada Semântica do ROD em JSON estruturado ([D-016](decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md)) ✅
- D-017: Cruzamento determinístico no agregador sem RAG de PPC — Validado ao vivo no SUAP ([D-017](decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md)) ✅
- D-018: Dados do calendário acadêmico e tempestividade — Provider real SUAP validado em 2026.2 ([D-018](decisoes/D-018-estrategia-dados-calendario-academico.md)) ✅
- D-019: Resiliência e cache persistente para serviços externos ([D-019](decisoes/D-019-estrategia-resiliencia-cache-fallback-servicos-externos.md)) ⏳ *(Proposta / Planejamento Futuro)*
- D-020: Governança da stack de dependências ([D-020](decisoes/D-020-selecao-e-governanca-stack-dependencias.md)) ✅
- D-021: Formato documental em Folha Única A4 de Alta Densidade ([D-021](decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)) ✅
- D-022: Coordenação de cenários experimentais e protagonismo cognitivo da IA em `gerar-requerimento` ([D-022](decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)) ✅
- D-023: Diretrizes de design, acessibilidade WCAG 2.2 AA e ergonomia MCP Apps ([D-023](decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md)) ✅
- D-024: Estruturação Semântica do ModelContext e Sincronização HITL ([D-024](decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md)) ✅
- D-025: Estratégia de Refinamento HITL e Taxonomia de Intenções via useSendFollowUp ([D-025](decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md)) ✅
- D-026: Diretrizes de Estabilidade, Ciclo de Vida do Iframe e Isolamento CSP ([D-026](decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md)) ✅
- D-027: Protocolo Dialógico de Elicitação Proativa e Triagem Prévia Pré-Requerimento ([D-027](decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md)) ✅
- D-028: Disponibilização de MCP Prompts Padronizados para Simulação e Demonstração Acadêmica ([D-028](decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md)) ✅
- D-029: Interpretação Normativa do ROD e Atualização por Resoluções Modificativas ([D-029](decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md)) ✅
- D-030: Arquitetura de Isolamento Experimental Fatorial 2×2 e Bancada Automatizada com `@google/genai` ([D-030](decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), evoluída de [D-008](decisoes/D-008-seletor-experimental-mcp-rag-hibrido.md)) ✅
- D-031: Formalização Operacional da Métrica TCD, Objeto de Avaliação (JSON/Minuta vs. PDF) e Auditoria contra o Gabarito ([D-031](decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md)) ✅
- D-032: Seleção do Motor Fundacional de IA: SDK `@google/genai` (Google AI Studio) vs. Claude Desktop para Demonstração e Estudo Piloto ([D-032](decisoes/D-032-selecao-motor-ia-google-genai-vs-claude-desktop.md)) ✅
- D-033: Evolução da Bancada Experimental para a Família Gemini 3.x (`@google/genai` v2.32.0), Unificação de Schemas via `z.toJSONSchema()` e Regras de Controle na `GenerateContent API` ([D-033](decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md)) ✅
- D-034: Governança de Cotas do Free Tier (RPM/RPD), Trade-offs de Seleção de Modelos (`Flash` vs. `Flash-Lite`) e Protocolo de Retomada Multi-Dia via Checkpoint Atômico ([D-034](decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)) ✅
- D-035: Instrumentação do Painel Interativo de Avaliação Cega da TCD, Paridade Documental via PDF Integrado, Acessibilidade WCAG 2.2 AA (Sem Emojis) e Acoplamento ao Runner Experimental ([D-035](decisoes/D-035-painel-interativo-avaliacao-cega-tcd-paridade-pdf-guia-metodologico.md)) ✅
- D-036: Unificação Epistêmica da Perspectiva Discente na Minuta de Requerimento (Petição do Requerente vs. Laudo de Auditoria Prévia da CRE) ([D-036](decisoes/D-036-unificacao-perspectiva-discente-minuta-requerimento.md)) ✅
- D-037: Dupla Canalização Semântica no `ToolResult` (`content[0].text` para Cognição do LLM vs. `structuredContent` para Views MCP Apps) ([D-037](decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md)) ✅
- D-038: Governança dos Artefatos Experimentais e Diagnóstico Forense de Ancoragem de Schema vs. Efeito Protetor do ROD ($N=204$) ([D-038](decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md)) ✅
- D-039: Governança de Versionamento Experimental (Tags/Branch Git), Desacoplamento de Contratos TCD vs. Produção e Higienização Epistêmica de `server.instructions` ([D-039](decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md)) ✅


### Levantamentos concluídos
- L-001: API SUAP (endpoints, esquemas, divergências em `docs/levantamentos/L-001-api-suap/`)
- L-002: Calendário acadêmico IFS (`docs/levantamentos/L-002-analise-calendario-ifs.md`)
- L-003: ROD (`docs/levantamentos/L-003-uso-rod-tcc.md`)
- L-004: Estado da arte MCP 2026 (`docs/levantamentos/L-004-estado-da-arte-mcp.md`)
- L-005: MCP Apps SEP-1865 / MRTR SEP-2322 (`docs/levantamentos/L-005-mcp-apps-e-mrtr.md` $\to$ `docs/referencias-externas/`)
- L-006: Formulário oficial CRE (`docs/levantamentos/L-006-formulario-oficial-cre.md` $\to$ `docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf`)
- L-007: Panorama de frameworks TypeScript para MCP (`docs/levantamentos/L-007-panorama-frameworks-typescript-mcp.md`)
- L-008: Levantamento Técnico de GenAI: Modelos Gemini 3, SDK `@google/genai` e Governança do Free Tier (`docs/levantamentos/L-008-genai/`) (inclui L-008.1 de parâmetros estocásticos, L-008.2 de cotas do Free Tier e L-008.3 de segregação B2C/Free Tier)
- L-009: Entrevista despadronizada focalizada com coordenação de BSI e CRE (`docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md`, anonimizada sob LGPD)
- Suíte Modular de Requisitos `v3.0`: [`levantamento-de-requisitos.md`](levantamentos/levantamento-de-requisitos.md), [`catalogo-regras-negocio.md`](levantamentos/catalogo-regras-negocio.md) e [`matriz-rastreabilidade-e-adrs.md`](levantamentos/matriz-rastreabilidade-e-adrs.md)

### PoCs concluídas
- T-001: Integração real SUAP (autenticação JWT + 5 tools + divergências documentadas — legado Python)
- T-002: MCP Apps no Claude Desktop (interface renderiza, comunicação bidirecional funcional)

### Testes e Experimentos Concluídos (`T-003` a `T-009`)
- T-003: Geração de PDF A4 (evoluída de `pdf-lib` para `html-to-image` + `jspdf` / Node) ✅
- T-004: RAG estruturado (consolidado em Dupla Camada Semântica `rodRegras.json` via D-016) ✅
- T-005: Simulação programática do experimento (consolidada no `tcc-server/scripts/runner-tcd.ts`) ✅
- T-006: Spike mcp-use v2 + Claude Desktop e validação de views inline (`docs/testes/T-006-plano-spike-mcp-use-vercel.md`) ✅
- T-007: **Teste 1** — Integração Real SUAP (`JWTAuth`) em produção (`2026.2`) + Homologação Claude Desktop (`docs/experimento/01-teste-integracao-real-e-claude-desktop.md`) ✅
- T-008: **Teste 2** — Estudo Piloto Fatorial ($N=8$) + Calibração Humana Cega 100% (`32/32`) (`docs/experimento/02-estudo-piloto-e-calibracao-humana.md`) ✅
- T-009: **Teste 3** — Coleta Principal Fatorial ($N=204$) + Auditoria Forense (`docs/experimento/03-coleta-principal-fatorial-204.md`, `04-auditoria-forense-ancoragem-e-anomalias-204.md`) ✅

### Questões experimentais resolvidas
- QE-1 a QE-6: Resolvidas e homologadas entre o Protocolo v0.8 (`D-030`–`D-034`), o Painel Cego (`D-035`) e a Auditoria Forense (`D-038`).

### Notas metodológicas adicionais
- Deploy na nuvem e uso exclusivo de mocks por conformidade LGPD registrados em [`D-009`](decisoes/D-009-analise-frameworks-mcp-e-deploy-nuvem.md), [`D-014`](decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md) e [`T-006`](testes/T-006-plano-spike-mcp-use-vercel.md).

### Próximas ações (Pré-Texto e Etapa 5 — Escrita Final do TCC)
1. ~~Auditar se falta alguma decisão, levantamento ou teste não registrado~~ ✅ (atualização set/2026)
2. ~~Executar spike T-006 (mcp-use) para resolver D-009, D-010 e D-011~~ ✅ (concluído set/2026)
3. ~~Homologar decisões Q1 a Q6, Rubrica Operacional v0.4 e Protocolo Experimental v0.8 (Etapa 2)~~ ✅ (concluído nov/2026)
4. ~~Implementar enriquecimento de 28 metadados oficiais no `runner-tcd.ts`, gerador de PDF Node e rodar Estudo Piloto N=8 (Etapa 3)~~ ✅ (concluído nov/2026)
5. ~~Conduzir avaliação cega humana dos 8 PDFs oficiais da CRE (`DOC-P01.pdf` a `DOC-P08.pdf`) pelo pesquisador aplicando a Rubrica v0.4 (Etapa 4)~~ ✅ (concluído 15/11/2026 — 100% de concordância `32/32`)
6. ~~Apurar concordância interavaliador (humano vs. oráculo) via `avaliacao-humana-piloto.json` e homologar teste interativo no Claude Desktop~~ ✅ (concluído 15/11/2026)
7. ~~Executar Coleta Principal ($N=204$ ensaios no `gemini-3.5-flash-lite` no Free Tier a custo R$ 0,00) e consolidar Dossiê dos 3 Testes em `docs/experimento/`~~ ✅ (concluído 15/11/2026)
8. ~~Executar Etapa 4.5 (Pré-Texto): Integração Real SUAP (`JWTAuth`) ao vivo, formalização de `D-037`/`D-038`/`D-039`, `T-007..T-009` e saneamento organizacional pré-LaTeX (higiene `D-028`, unificação `docs/`, `L-008` indexado)~~ ✅ (concluído 15/11/2026)
9. ~~Reestruturar e racionalizar [`levantamento-de-requisitos.md`](levantamentos/levantamento-de-requisitos.md) (`v3.0`) com [`catalogo-regras-negocio.md`](levantamentos/catalogo-regras-negocio.md), [`matriz-rastreabilidade-e-adrs.md`](levantamentos/matriz-rastreabilidade-e-adrs.md) e anonimização LGPD da entrevista CRE/BSI~~ ✅ (concluído 16/11/2026) — pendente apenas 1 execução demonstrativa final no Claude Desktop com `demonstracao-trancamento` higienizado.
10. **Etapa 5 (Escrita LaTeX):** Reescrever e atualizar Capítulos do TCC (`01-introducao.tex`, `03-metodologia.tex`, `04-desenvolvimento.tex`, `05-resultados.tex`, `06-conclusao.tex`) em `docs/tcc/capitulos/` observando os apontamentos da Seção 4 de [`matriz-rastreabilidade-e-adrs.md`](levantamentos/matriz-rastreabilidade-e-adrs.md) e sincronizar com `c:/Projetos/latex/project-tcc/src/capitulos/` validando via `.\make.bat check`.

---

## Diagrama de Encadeamento Causal

```mermaid
flowchart TD
    subgraph "Levantamentos (L-001 a L-009)"
        L1["L-001: API SUAP"]
        L2["L-002: Calendário IFS"]
        L3["L-003: ROD Res. 35/2016"]
        L4["L-004: MCP estado da arte"]
        L5["L-005: SEP-1865 / MRTR"]
        L6["L-006: Formulário CRE"]
        L7["L-007: Frameworks TS MCP"]
        L8["L-008: Gemini 3 e Free Tier"]
        L9["L-009: Entrevista BSI/CRE"]
    end

    subgraph "PoCs e Testes (T-001 a T-009)"
        T1["T-001: PoC SUAP Python ✅"]
        T2["T-002: PoC MCP Apps ✅"]
        T3["T-003: Teste PDF A4 ✅"]
        T6["T-006: Spike mcp-use ✅"]
        T7["T-007: Teste 1 SUAP Real + Claude ✅"]
        T8["T-008: Teste 2 Piloto N=8 (100% Calib.) ✅"]
        T9["T-009: Teste 3 Coleta N=204 + Forense ✅"]
    end

    subgraph "Decisões Consolidadas (D-001 a D-039)"
        D1["D-001: Stateless ✅"]
        D2["D-002: TypeScript ✅"]
        D3["D-003: Claude Desktop ✅"]
        D4["D-004: MCP Apps ✅"]
        D5["D-005/D-016: ROD JSON Dupla Camada ✅"]
        D6["D-006/D-014: Arquitetura Dual (Mock + JWTAuth SUAP) ✅"]
        D9["D-009..D-011: mcp-use v2 Inline Views ✅"]
        D12["D-012/D-017: Tool Única + Agregador Determinístico ✅"]
        D30["D-030..D-036: Fatorial 2x2 + Free Tier + Painel Cego ✅"]
        D37["D-037: Dupla Canalização ToolResult ✅"]
        D38["D-038: Governança N=204 e Forense ✅"]
        D39["D-039: Tags/Branch + Higiene Instructions ✅"]
    end

    subgraph "Artefato Oficial"
        P["tcc-server/ TypeScript (mcp-use v2 + JWTAuth + Runner @google/genai)"]
    end

    subgraph "Dossiê Experimental"
        E["docs/experimento/ (Testes 1, 2 e 3 + Auditoria Forense) ✅"]
    end

    L1 --> T1
    L4 --> D1
    D1 --> D2
    L5 --> D4
    D4 --> T2
    L6 --> T3
    L3 --> D5
    L2 --> D5
    T1 -->|"esquemas + JWTAuth"| D6
    T2 -->|"complexidade acidental"| L7
    L7 --> D9
    L8 --> D30
    L1 -->|"agregação de endpoints"| D12
    D12 --> P
    D9 --> P
    D2 --> P
    D3 --> P
    D6 --> P
    D5 --> P
    D30 --> P
    P --> T7
    P --> T8
    P --> T9
    T7 --> D37
    T9 --> D38
    D38 --> D39
    T7 --> E
    T8 --> E
    T9 --> E
```

---

## Observações Metodológicas

> [!IMPORTANT]
> **Classificação fiel ao que aconteceu.** Cada item reflete o tipo de atividade realmente realizada, não uma classificação retroativa para "sofisticar" a documentação. Se algo foi um levantamento, está como levantamento — mesmo que pudesse ser narrado como PoC.

> [!NOTE]
> **Evolução histórica de `T-004` e `D-005`:** Na fase exploratória inicial (`T-004`), o RAG estruturado encontrava-se em avaliação provisória (`❓`). A solução definitiva foi formalizada na **Dupla Camada Semântica em JSON** (`rodRegras.json`, [D-016](decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md)) e no **cruzamento determinístico de API** sem RAG vetorial de PPC ([D-017](decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md)), ambos comprovados no Teste 1 (`T-007`) e no Experimento Principal (`T-009`).

> [!WARNING]
> **O PDF (T-003) é classificado como "teste exploratório" e não como "PoC"**, porque não havia incerteza técnica substancial sobre a viabilidade de gerar PDFs — a questão era qual arquitetura adotar (`html-to-image` + `jspdf` / Node em Folha Única A4, [D-007](decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md) e [D-021](decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)).
