# Matriz Consolidada de Fichamento Teórico-Metodológico do Model Context Protocol (MCP)
## Entregável de Fundamentação da Seção 2.4 do Trabalho de Conclusão de Curso
### Mapeamento Epistemológico, Auditoria de Evidências (E01 a E11) e Inventário de Fontes

> **Projeto:** Trabalho de Conclusão de Curso (BSI — IFS *Campus* Lagarto)  
> **Tema:** Assistente Acadêmico Inteligente baseado em RAG e MCP para Suporte a Requerimentos Discentes e Integração ao SUAP  
> **Orientador:** Prof. Me. Diego Armando de Oliveira Meneses  
> **Metodologia Científica:** Concepção e avaliação do artefato regidas por *Design Science Research (DSR)* (Hevner et al., 2004; Wieringa, 2014); pesquisa bibliográfica, documentação sistemática e método científico fundamentados em Lakatos & Marconi (2003) e Severino (2007)  
> **Data de Consolidação:** 18 de Outubro de 2026  
> **Documentos Auditados:** `resources/auditoria-fluxo-mcp-prototipo.md`, `c:/Projetos/react/mcp-tcc/tcc-server` (`package.json`, `package-lock.json`, `index.ts`), acervo de PDFs em `resources/references/`  
> **Status:** ✅ Auditado com Evidências Reproduzíveis e Localizadores Exatos

---

## 1. Princípios Metodológicos e Separação Epistemológica

Em consonância com as diretrizes do orientador e o rigor da *Design Science Research* (DSR), a fundamentação do **Model Context Protocol (MCP)** neste trabalho separa com clareza três categorias de evidências:

```
┌────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1. EVIDÊNCIA DOCUMENTAL E NORMATIVA (Especificações e Manuais Oficiais)                       │
│    • Define o que o protocolo padroniza, suas entidades e regras formais de sintaxe.          │
│    • Fontes: Especificação Oficial da Linux Foundation / Anthropic, JSON-RPC 2.0.              │
├────────────────────────────────────────────────────────────────────────────────────────────────┤
│ 2. EVIDÊNCIA EMPÍRICA DO ARTEFATO (Código-Fonte e Ambiente Real do Protótipo)                  │
│    • Comprova as decisões de engenharia de software e versões efetivas no tcc-server.          │
│    • Fontes: package.json, package-lock.json, index.ts, views/ e relatórios de auditoria.     │
├────────────────────────────────────────────────────────────────────────────────────────────────┤
│ 3. EVIDÊNCIA CIENTÍFICA (Literatura Revisada por Pares e Preprints Acadêmicos)                │
│    • Fundamenta desafios de integração, contratos semânticos, taxonomia de falhas e limites.  │
│    • Fontes: Ray (2025), Hasan et al. (2026), Taraghi et al. (2026), Singh et al. (2025).     │
└────────────────────────────────────────────────────────────────────────────────────────────────┘
```

> [!IMPORTANT]
> **Ressalvas Fundamentais de Rigor:**
> 1. **Versão de Pacote vs. Versão de Protocolo:** A presença de pacotes `@modelcontextprotocol/*` na versão `2.0.0` no `package-lock.json` comprova a versão da biblioteca cliente/servidora no ecossistema npm, gerenciada pelo meta-framework direto `mcp-use@2.5.2`. A especificação formal do protocolo MCP é um documento aberto sob coordenação da Linux Foundation / Agentic AI Foundation, devendo-se citar a versão consultada (2024-11-05 e revisões subsequentes) sem rotular genericamente a especificação de "MCP 2.0".
> 2. **Transportes no Protótipo (Dualidade STDIO e HTTP):** No uso integrado e demonstração com o Claude Desktop, utiliza-se o transporte local **STDIO** (subprocesso direto gerenciado pelo hospedeiro, comunicando-se pelas streams padrão sem portas de rede). Para testes de contrato, validação de esquemas e depuração via **MCP Inspector** (`@mcp-use/inspector`), o servidor disponibiliza opcionalmente o endpoint local em **HTTP** na porta 3000 (`127.0.0.1:3000/mcp`), além das rotas de entrega e sincronização de PDFs.
> 3. **Sobriedade Operacional no STDIO:** O transporte STDIO estabelece comunicação local por entrada e saída padrão entre processos, eliminando a dependência de portas de rede para essa conexão, sem que isso implique presunção de garantias absolutas de isolamento de segurança de arquivos ou privilégios do sistema operacional.
> 4. **Stateless não significa Idempotente:** A execução do servidor com a configuração `legacy: "stateless"` opera em regime sem estado de sessão conversacional em memória entre requisições. Essa escolha mitiga interferências entre rodadas sucessivas, mas não garante por si só a idempotência de ferramentas com persistência em disco (como `gerar-requerimento`).
> 5. **Delimitação de Agência:** O protótipo acadêmico implementa *Single-Agent Tool Use* em domínio institucional fechado conduzido por um fluxo dialógico estruturado. Ele **não** constitui um agente autônomo aberto com planejamento irrestrito.

---

## 2. Inventário Geral de Referências do MCP e Status de Disponibilidade

Abaixo está o mapeamento exato de todas as fontes necessárias para fundamentar a Seção 2.4, discriminando quais já estão arquivadas localmente em [`resources/references/`](file:///c:/Projetos/latex/project-tcc/resources/references/) e quais estão disponíveis para download / consulta direta via web.

### 2.1 Tabela de Rastreabilidade do Acervo Bibliográfico

| # | Referência / Autores | Título da Obra | Veículo / Origem | Status no Repositório | Localizador Local ou Link Direto |
| :-: | :--- | :--- | :--- | :---: | :--- |
| **01** | **Ray (2025)** | *A Survey on Model Context Protocol: Architecture, State-of-the-art, Challenges and Future Directions* | TechRxiv (Preprint de Revisão, 45 págs.) | ✅ **Disponível no Disco** | [`resources/references/artigos-mcp-llm/ray2025-survey-model-context-protocol.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/ray2025-survey-model-context-protocol.pdf) |
| **02** | **Hasan & Li (2026)** | *Model Context Protocol (MCP) Tool Descriptions Are Smelly! Towards Improving AI Agent Efficiency with Augmented MCP Tool Descriptions* | *ACM Transactions on Software Engineering and Methodology* (Just Accepted, out. 2026, 53 págs.) | ✅ **Disponível no Disco** | [`resources/references/artigos-mcp-llm/hasan2026smelly-mcp-tool-descriptions.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/hasan2026smelly-mcp-tool-descriptions.pdf) |
| **03** | **Taraghi, Morovati & Khomh (2026)** | *Real Faults in Model Context Protocol (MCP) Software: A Comprehensive Taxonomy* | *ACM Transactions on Software Engineering and Methodology* (Just Accepted, set. 2026, 46 págs.) | ✅ **Disponível no Disco** | [`resources/references/artigos-mcp-llm/taraghi2026faults-real-faults-mcp.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/taraghi2026faults-real-faults-mcp.pdf) |
| **04** | **Ehtesham & Singh (2025)** | *A Survey of Agent Interoperability Protocols: Model Context Protocol (MCP), Agent Communication Protocol (ACP), Agent-to-Agent Protocol (A2A), and Agent Network Protocol (ANP)* | arXiv:2505.02279v2 (Kent State / Cleveland State) | ✅ **Disponível no Disco** | [`resources/references/artigos-mcp-llm/ehtesham2025protocols-survey-mcp-acp-a2a-anp.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/ehtesham2025protocols-survey-mcp-acp-a2a-anp.pdf) |
| **05** | **Errico, Ngiam & Sojan (2025)** | *Securing the Model Context Protocol (MCP): Risks, Controls, and Governance* | arXiv:2511.20920v1 (Vanta / MintMCP / Darktrace) | ✅ **Disponível no Disco** | [`resources/references/artigos-mcp-llm/errico2025security-securing-mcp.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/errico2025security-securing-mcp.pdf) |
| **06** | **Singh et al. (2025)** | *Agentic Retrieval-Augmented Generation: A Survey on Agentic RAG* | arXiv:2501.09136 (Survey, 27 págs.) | ✅ **Disponível no Disco** | [`resources/references/fundamentacao_rag/Agentic Retrieval-Augmented Generation...pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao_rag/Agentic%20Retrieval-Augmented%20Generation%20-%20A%20Survey%20on%20Agentic%20RAG%20(Singh%20et%20al.,%202025).pdf) |
| **07** | **Gao et al. (2024)** | *Retrieval-Augmented Generation for Large Language Models: A Survey* | arXiv:2312.10997 | ✅ **Disponível no Disco** | [`resources/references/fundamentacao-rag/gao2024rag-survey-rag-llms.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/Retrieval-Augmented%20Generation%20for%20Large.pdf) |
| **08** | **Lewis et al. (2020)** | *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks* | NeurIPS 2020 (Artigo Seminal de RAG) | ✅ **Disponível no Disco** | [`resources/references/fundamentacao-rag/lewis2020-rag-knowledge-intensive-nlp.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/Retrieval-Augmented%20Generation%20for.pdf) |
| **09** | **Soliman & Gurevych (2025)** | *A Survey on Advances in Retrieval-Augmented Generation over Tabular Data and Table QA* | arXiv:2412.04424 (TU Darmstadt) | ✅ **Disponível no Disco** | [`resources/references/fundamentacao-rag/soliman2025tabular-rag-tabular-data.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao_rag/Retrieval-Augmented%20Generation%20over%20Tabular%20Data%20and%20Table%20QA.pdf) |
| **10** | **Cheng et al. (2026)** | *A Survey on Knowledge-Oriented Retrieval-Augmented Generation* | *ACM Transactions on Information Systems* (v. 44, n. 8, Art. 170, 57 págs.) | ✅ **Disponível no Disco** | [`resources/references/fundamentacao-rag/cheng2026knowledge-knowledge-oriented-rag.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao-rag/cheng2026knowledge-knowledge-oriented-rag.pdf) |
| **11** | **Anthropic (2024)** | *Introducing the Model Context Protocol* | Anúncio Técnico Institucional (25 nov. 2024) | 🌐 **Web / Online** | [anthropic.com/news/model-context-protocol](https://www.anthropic.com/news/model-context-protocol) |
| **12** | **Linux Foundation / AAIF (2024–2026)** | *Model Context Protocol Specification* | Especificação Aberta do Protocolo | 🌐 **Web / Online** | [modelcontextprotocol.io/specification](https://modelcontextprotocol.io/specification) |
| **13** | **JSON-RPC Working Group (2010)** | *JSON-RPC 2.0 Specification* | Especificação de Protocolo de Transporte | 🌐 **Web / Online** | [jsonrpc.org/specification](https://www.jsonrpc.org/specification) |
| **14** | **Patil et al. (2023/2024)** | *Gorilla: Large Language Model Connected with Massive APIs* | arXiv:2305.15334 / NeurIPS 2024 | 🌐 **A Baixar (Opcional)** | [arxiv.org/pdf/2305.15334](https://arxiv.org/pdf/2305.15334) |
| **15** | **Qin et al. (2023/2024)** | *ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs* | arXiv:2307.16789 / ICLR 2024 | 🌐 **A Baixar (Opcional)** | [arxiv.org/pdf/2307.16789](https://arxiv.org/pdf/2307.16789) |
| **16** | **Luo et al. (2025)** | *MCP-Universe: Benchmarking Large Language Models with Real-World Model Context Protocol Servers* | arXiv:2508.14704 (Salesforce AI Research, 31 págs.) | ✅ **Disponível no Disco** | [`resources/references/artigos-mcp-llm/luo2025mcpuniverse-benchmarking-llms-mcp.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/luo2025mcpuniverse-benchmarking-llms-mcp.pdf) |
| **17** | **Wu et al. (2026)** | *MCPMark: A Benchmark for Stress-Testing Realistic and Comprehensive MCP Use* | *Proceedings of ICLR 2026* (pp. 79852–79895, 44 págs.) | ✅ **Disponível no Disco** | [`resources/references/artigos-mcp-llm/wu2026mcpmark-stress-testing-mcp.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/wu2026mcpmark-stress-testing-mcp.pdf) |
| **18** | **Zullo (2025)** | *mcp-use: The TypeScript framework for building Model Context Protocol applications and servers* | Documentação Técnica Oficial (v2.5.2) | 🌐 **Documentação / Código** | [github.com/mcp-use/mcp-use](https://github.com/mcp-use/mcp-use) e [mcp-use.com](https://mcp-use.com) |
| **19** | **Colina et al. (2025)** | *Zod: TypeScript-first schema validation with static type inference* | Documentação Técnica Oficial (v4.6.5 / 3.x) | 🌐 **Documentação / Código** | [zod.dev](https://zod.dev) |

> [!NOTE]
> Todos os artigos científicos mapeados (**Ray, 2025**, **Hasan & Li, 2026**, **Taraghi et al., 2026**, **Wu et al., 2026**, **Luo et al., 2025**, **Ehtesham & Singh, 2025**, **Errico et al., 2025** e os surveys de RAG) **encontram-se integralmente baixados em PDF no repositório local**, prontos para auditoria de texto integral. Não há necessidade de download externo adicional.


---

## 3. Matriz de Auditoria e Fichamento de Evidências do MCP (E01 a E11)

Esta matriz conecta diretamente as afirmações da **Seção 2.4** às suas evidências documentais, empíricas ou científicas, provendo rastreabilidade reproduzível e limites epistemológicos rigorosos perante a banca examinadora:

| ID | Proposição Textual para a Seção 2.4 | Categoria da Evidência | Fonte Prioritária | Evidência Reproduzível (Localizador Exato) | Status de Validação | Limites de Interpretação e Cuidados Epistemológicos |
| :-: | :--- | :---: | :--- | :--- | :---: | :--- |
| **E01** | O MCP é um padrão aberto que visa solucionar integrações fragmentadas ($N \times M \to N + M$) entre modelos de linguagem e ferramentas, inspirado no Language Server Protocol (LSP). | **Documental & Científica** | Anthropic (2024); Especificação Oficial MCP (2024-11-05); Ray (2025); Linux Foundation (2025) | Anthropic (2024): *"replacing fragmented integrations with a single protocol"*.<br>Especificação MCP (*Overview*): *"MCP takes some inspiration from the Language Server Protocol, which standardizes how to add support for programming languages across a whole ecosystem of development tools."*<br>Ray (2025, p. 2, 6): trata da superação de interfaces de integração *stateless* e falta de composabilidade.<br>Linux Foundation (2025): Anúncio institucional de formação da *Agentic AI Foundation* para acolhimento da governança aberta. | **Confirmado na Fonte Primária** | **Motivação e Governança:** Fundamenta a gênese técnica do protocolo e o desacoplamento arquitetural sem atribuir a formulação $N \times M$ ou a inspiração no LSP a Ray (2025). Não extrapolar afirmando que o protocolo resolve alucinações probabilísticas dos modelos neurais. |
| **E02** | A arquitetura organiza-se em três entidades com responsabilidades delimitadas: aplicação hospedeira (*Host*), cliente (*Client*) e servidor (*Server*). | **Documental & Científica** | Especificação Oficial MCP (2024-11-05); Ray (2025, p. 2–4, 10–11) | Especificação MCP (*Architecture*): *"Host (the application that coordinates LLMs and UI), Client (the connector that manages 1:1 sessions), Server (the provider of context and tools)"*.<br>Ray (2025, p. 2): *"We dissect its layered host–client–server architecture"*. | **Confirmado na Fonte Primária** | **Arquitetura:** Descrever a separação funcional de papéis entre a aplicação de interface (Claude Desktop) e o serviço independente (`tcc-server`). Manter consistência terminológica ("aplicação hospedeira"). |
| **E03** | O protocolo padroniza três primitivas fundamentais no servidor: ferramentas (*tools*), recursos (*resources*) e modelos de instrução (*prompts*). | **Documental & Científica** | Especificação Oficial MCP (2024-11-05); Ray (2025, p. 2, 7–9) | Ray (2025, p. 2): *"each of which may expose tools, resources, and prompts designed to augment the inferential capabilities of LLMs"*. | **Confirmado na Fonte Primária** | **Capacidades:** Diferenciar funções executáveis (`tools`), documentos passivos sob URI (`resources`) e roteiros conversacionais parametrizados (`prompts`). Ressalvar que as ferramentas têm suas assinaturas disponibilizadas para que a aplicação hospedeira e o modelo determinem sua invocação durante a sessão, condicionada por instruções de sistema, objetivos da interação e políticas de permissão, e não por escolha puramente autônoma do modelo. |
| **E04** | A comunicação assenta-se sobre JSON-RPC 2.0. A especificação inaugural de 5 de novembro de 2024 contemplava STDIO e HTTP/SSE; revisões posteriores e a literatura documentam Streamable HTTP. | **Documental & Científica** | JSON-RPC 2.0 (2010); Especificação MCP (2024-11-05); Ray (2025, p. 11–12) | Especificação MCP (2024-11-05, *Transports*): stdio e HTTP com SSE.<br>Ray (2025, p. 11): *"The MCP standard supports two primary transport layers: stdio and streamable HTTP... stdio is ideal for local subprocesses"*; p. 12: *"At the core of the MCP lies JSON-RPC 2.0"*. | **Confirmado na Fonte Primária** | **Transporte:** Separar a cronologia normativa (STDIO e SSE na versão de nov/2024; Streamable HTTP em especificações e revisões posteriores documentadas por Ray, 2025). Descrever o STDIO como comunicação local sem porta de rede, sem alegar isolamento absoluto de segurança. |
| **E05** | Descrições de ferramentas imprecisas (*tool description smells*) degradam a seleção de ferramentas e o preenchimento de argumentos, mitigadas por descrições aumentadas (+5,85 p.p. de ganho mediano em *task success rate*). | **Científica** | Hasan & Li et al. (2026, *ACM TOSEM*) | Hasan et al. (2026, *ACM TOSEM*): *"97.1% of the analyzed tool descriptions contain at least one smell, with 56% failing to state their purpose clearly... yield a statistically significant increase of 5.85 percentage points in task success rate"*. | **Confirmado na Literatura Científica** | **Rigor Semântico:** Limitar a métrica de 97,1% de defeitos e o ganho mediano de 5,85 p.p. à amostra estudada (856 ferramentas em 103 servidores MCP avaliadas no benchmark dos autores), justificando a elaboração rigorosa de schemas Zod com `.describe()` no `tcc-server`. |
| **E06** | Problemas de configuração somam 87,83% dos 419 rótulos examinados por Taraghi et al. (2026) (Server/Tool 31,74%, Server/Host 28,64% e Server Setting 27,45%), reforçando a relevância de validações em tempo de execução. | **Científica** | Taraghi, Morovati & Khomh (2026, p. 1, 14–18) | Taraghi et al. (2026, p. 14): *"The labels are organized into five high-level categories: Server Setting (27.45%), Server/Tool Configuration (31.74%), Server/Host Configuration (28.64%)"*. Total da amostra: 419 rótulos de falhas reais. | **Confirmado na Literatura Científica** | **Robustez de Software:** Respaldar a validação estrita com Zod e envelopes `mcpSuccess` / `mcpError` com base no conjunto examinado, sem extrapolar que problemas de interface superam quantitativamente falhas cognitivas ou probabilísticas dos modelos de linguagem. |
| **E07** | O protótipo utiliza `mcp-use@2.5.2` como dependência direta do `package.json`, gerenciando os pacotes `@modelcontextprotocol/*` na versão `2.0.0` e `zod@4.6.5` no `package-lock.json`. | **Empírica do Artefato** | `tcc-server/package.json` (L12-18) e `package-lock.json` | `package.json`: `"mcp-use": "2.5.2"`, `"zod": "^4.4.3"`, `"typescript": "^7.0.2"`. `package-lock.json`: `@modelcontextprotocol/client@2.0.0`, `core@2.0.0`, `ext-apps@2.0.0`, `server@2.0.0`, `zod@4.6.5`. | **Confirmado no Artefato (Código)** | **Caracterização Tecnológica:** Registrar a hierarquia exata de dependências, distinguindo o meta-framework direto dos pacotes de baixo nível encapsulados e da especificação aberta do protocolo. |
| **E08** | O framework `mcp-use` possibilita execução em regime sem estado de sessão (*stateless*), padronização de duplo canal (`content` e `structuredContent`) e componentes visuais (MCP Apps). | **Documental & Empírica** | Documentação `mcp-use`; Código-fonte do `tcc-server` (`index.ts`, `src/helpers/mcpResponse.ts`) | `index.ts` (linhas 15–25): `legacy: "stateless"`, `basePath: "/mcp"`; `mcpResponse.ts`: helper com `content` textual e `structuredContent` validado por Zod. | **Confirmado no Artefato (Código)** | **Decisões de Projeto:** Apresentar como soluções de engenharia do artefato (`D-009`, `D-010`, `D-015`). Ressalvar que *stateless* não garante idempotência de operações com persistência em disco, exigindo separação de arquivos no experimento. |
| **E09** | A extensão MCP Apps permite disponibilizar a Folha Única A4 em *sandboxed iframe* na aplicação hospedeira para apoiar a supervisão humana (*Human-in-the-Loop*) via mensagens de retificação. | **Documental & Empírica** | `@modelcontextprotocol/ext-apps@2.0.0`; `views/painel-auditoria/view.tsx` | `view.tsx`: componente `<ModelContext>` e hook `useSendFollowUp` em `RejectModal.tsx` para envio de mensagens textuais estruturadas de retorno com apontamentos discentes para a sessão do hospedeiro. | **Confirmado no Artefato (Código)** | **Interação Discente:** Descrever a interface visual como recurso de inspeção da minuta pelo estudante e canal de envio de mensagens textuais de retorno para reprocessamento na sessão. Respaldar a caracterização técnica do meta-framework em Zullo (2025) e a implementação do modal no código do componente (`RejectModal.tsx`), sem presumir sincronização contínua, edição bidirecional automática de estado nem dispensa de novo ciclo de inferência. |
| **E10** | O servidor expõe quatro ferramentas desacopladas por interfaces: três de consulta (`obter-dados-discente`, `consultar-regras-rod`, `consultar-calendario-academico`) e uma operacional de geração e persistência (`gerar-requerimento`). | **Empírica do Artefato** | `tcc-server/index.ts` (linhas 241–647); `src/services/` | `IRodKnowledgeService.ts`, `IAlunoDataProvider.ts`, `ICalendarioDataProvider.ts` e `PdfBuilderService.ts`, operando sobre bases institucionais locais. | **Confirmado no Artefato (Código)** | **Descrição Arquitetural:** Documentar o inventário funcional das ferramentas implementadas, distinguindo as ferramentas de consulta (que atuam como recuperadores no RAG estruturado) da ferramenta de emissão e persistência física em PDF/JSON (`PdfBuilderService`). Registrar a dupla modalidade de operação do protótipo (STDIO com o Claude Desktop e serviço HTTP na porta 3000 para rotas `/output/` e MCP Inspector). |
| **E11** | O MCP padroniza a interoperabilidade e a comunicação; as ferramentas de consulta atuam como módulos de recuperação (*Retrievers*) do RAG; a minuta do requerimento gerada é o artefato avaliado pela TCD no desenho fatorial $2 \times 2$. | **Científica & Dedutiva** | Lewis et al. (2020); Gao et al. (2024, p. 4–5); Singh et al. (2025, p. 2–4); Soliman & Gurevych (2025) | Gao et al. (2024, p. 4): *"Modular RAG includes methods such as adaptive retrieval and tool use"*; Singh et al. (2025, p. 2): *"retriever operates actively via Tool Use"*. | **Dedução Teórico-Metodológica** | **Articulação Teórica & Unidade de Análise:** O MCP padroniza a interoperabilidade e a invocação de ferramentas; as ferramentas de consulta atuam como *retrievers* estruturados; e a Taxa de Conformidade do Documento (TCD) avalia especificamente a minuta do requerimento acadêmico gerada (confrontada com a rubrica operacional de 5 dimensões), sem confusão com laudos separados. O isolamento C1–C4 é requisito metodológico cuja efetivação depende de registros de execução do harness e controle de variáveis. |

---

## 4. Análise Crítica dos Pontos Centrais Auditados

### 4.1 Versão dos Pacotes npm vs. Especificação Protocolar
No `tcc-server`, a hierarquia de dependências é estritamente demarcada:
- **Dependência Direta no `package.json` (L12-18):** O meta-framework `mcp-use` encontra-se na versão `2.5.2`, acompanhado de `zod` (`^4.4.3`), `react` (`^19.2.7`) e `typescript` (`^7.0.2` em desenvolvimento);
- **Dependências Oficiais Transitivas no `package-lock.json`:** O `mcp-use` gerencia e instala internamente os pacotes oficiais de baixo nível da organização `@modelcontextprotocol`: `@modelcontextprotocol/client` (v2.0.0), `@modelcontextprotocol/core` (v2.0.0), `@modelcontextprotocol/ext-apps` (v2.0.0) e `@modelcontextprotocol/server` (v2.0.0), resolvendo a validação estrita no `zod` na versão `4.6.5`;
- **Especificação Conceitual do Protocolo:** A especificação aberta inaugural foi formalizada em 5 de novembro de 2024 (versão 2024-11-05). Em 10 de dezembro de 2024, a Linux Foundation anunciou a intenção de constituir a *Agentic AI Foundation* (Linux Foundation, 2024) para coordenar a governança aberta do protocolo. A monografia não confunde a versão dos SDKs (`2.0.0`) com a versão do protocolo aberto.

### 4.2 Modalidades de Transporte: STDIO vs. HTTP no Protótipo
A especificação contempla transportes locais e remotos, refletidos no protótipo de forma dual e complementar:
1. **Ambiente de Uso e Demonstração Interativa (Claude Desktop):** O servidor é acionado via transporte **STDIO** (executado como subprocesso local gerenciado pela aplicação hospedeira, comunicando-se pelas streams de entrada e saída padrão do sistema operacional, sem exigir uma porta de rede para essa conexão);
2. **Ambiente de Depuração e Entrega de Artefatos (Porta HTTP 3000):** Simultaneamente, o servidor disponibiliza um endpoint local em **HTTP** na porta 3000 (`127.0.0.1:3000/mcp`) para inspeção de esquemas e contratos via ferramenta oficial `@mcp-use/inspector`, além de rotas `/output/` para download e sincronização de PDFs gerados pela Folha A4.
Essa coexistência atende a propósitos distintos de engenharia: integração nativa com o cliente hospedeiro e suporte à depuração e entrega de documentos.

### 4.3 Rigor Semântico de Contratos e Mitigação de *Smelly Descriptions*
O trabalho empírico seminal de **Hasan & Li (2026)** com 856 ferramentas em 103 servidores MCP revelou que:
- **97,1% das ferramentas** apresentam pelo menos um *smell* semântico em suas descrições;
- **56% das ferramentas** falham em explicitar claramente o seu objetivo (*Unclear Purpose*);
- A refatoração e o enriquecimento de descrições (*augmented descriptions*) produzem um ganho mediano de **5,85 pontos percentuais** no índice de sucesso de tarefas (*task success rate*) no benchmark avaliado.

> **Evidências Literais Auditadas no PDF (`resources/references/artigos-mcp-llm/hasan2026smelly-mcp-tool-descriptions.pdf` — *ACM TOSEM*):**  
> - **Página 1 (Abstract):** *"Hence, we examine 856 tools spread across 103 MCP servers empirically, assess their description quality, and... operationalizing this rubric through an FM-based scanner, we find that 97.1% of the analyzed tool descriptions contain at least one smell, with 56% failing to state their purpose clearly. While augmenting these descriptions for all components improves task success rates by a median of 5.85 percentage points..."*  
> - **Findings (ACM TOSEM):** *"Augmented tool descriptions yield a statistically significant increase of 5.85 percentage points in task success rate across domain-model combinations, while causing regressions in 16.67% of cases..."*

**Aplicação Direta no `tcc-server`:**
Para evitar que o LLM selecione ferramentas inadequadas ou alucine parâmetros:
1. Todas as ferramentas utilizam validação rigorosa de entrada via **Zod schemas** com descrições em linguagem natural nos métodos `.describe()`;
2. A ferramenta `consultar-regras-rod` utiliza anotações semânticas explícitas (`readOnlyHint: true`, `destructiveHint: false`, `openWorldHint: false`);
3. As regras normativas são devolvidas com **Dupla Camada Semântica (`D-016`)**:
   - `dispositivo_literal`: O texto canônico da Resolução nº 35/2016/CS/IFS para garantia de fé pública e citação jurídica formal;
   - `regra_operacional`: A tradução sintética e clara das vedações regimentais para consumo cognitivo do modelo;
   - `condicao_logica`: Critérios paramétricos objetivos (ex.: quantitativo mínimo de disciplinas ativas).

### 4.4 Taxonomia de Defeitos e Blindagem de Fronteiras (Taraghi et al., 2026)
A investigação empírica de **Taraghi, Morovati & Khomh (2026)** demonstrou que a robustez de um sistema MCP depende substancialmente da contenção de erros nas suas interfaces e configurações:
- **Server/Tool Configuration (31,74% das falhas):** Descompassos entre o tipo de dados retornado pela ferramenta e o esperado pelo esquema, além de parâmetros nulos mal tratados;
- **Server/Host Configuration (28,64% das falhas):** Divergências no aperto de mão (*handshake*) e falhas na negociação de capacidades;
- **Server Setting (27,45% das falhas):** Variáveis de ambiente e caminhos de arquivos incorretos.

> **Evidências Literais Auditadas no PDF (`resources/references/artigos-mcp-llm/taraghi2026faults-real-faults-mcp.pdf` — *ACM TOSEM*):**  
> - **Página 14 (4.1 The Final Taxonomy):** *"The labels are organized into five high-level categories: Server Setting (27.45%), Server/Tool Configuration (31.74%), Server/Host Configuration (28.64%), Documentation (6.92%), and General Programming (5.25%)."*  
> - **Página 14 (Amostra):** Total de 419 rótulos de falhas reais auditadas e categorizadas empiricamente a partir de repositórios de código aberto de servidores MCP.
> - **Cuidado Epistemológico:** A soma das três categorias totaliza **87,83%** dos 419 rótulos examinados no estudo. Essa métrica comprova a proeminência de problemas de parametrização e integração dentro da taxonomia de falhas de software MCP proposta pelos autores; contudo, permanece estritamente restrita a essa amostra e taxonomia, não autorizando inferir que falhas de interface superam quantitativamente as falhas cognitivas ou probabilísticas do próprio modelo de linguagem.

No `tcc-server`, a adoção do helper `mcpResponse.ts` com tipagem forte e a captura de erros previsíveis com `isError: true` atua diretamente na prevenção dessa classe majoritária de defeitos de configuração de software.

### 4.5 Articulação Teórica: MCP como Protocolo de Interoperabilidade e Módulos de Recuperação no RAG
A monografia não confunde MCP com RAG nem reduz o protocolo a uma mera camada de transporte:
```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ MODEL CONTEXT PROTOCOL (MCP)                                                     │
│ Protocolo aberto de interoperabilidade que padroniza a comunicação entre         │
│ aplicações hospedeiras, clientes e servidores, incluindo descoberta e invocação  │
│ de ferramentas e acesso a recursos sob JSON-RPC 2.0.                             │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│ RETRIEVAL-AUGMENTED GENERATION (RAG)                                             │
│ Paradigma de geração de texto condicionado a memórias externas não-paramétricas. │
│ As ferramentas de consulta de dados atuam como módulos recuperadores             │
│ (Retrievers) quando seus retornos são integrados ao contexto do modelo.          │
└──────────────────────────────────────────────────────────────────────────────────┘
```
As ferramentas de consulta `consultar-regras-rod`, `obter-dados-discente` e `consultar-calendario-academico` exercem o papel de **módulos recuperadores (*Retrievers*)** dentro do paradigma de **Modular RAG com Dados Estruturados** (Gao et al., 2024; Soliman & Gurevych, 2025; Huang et al., 2025), quando seus retornos condicionam a geração textual da minuta. Em contrapartida, a ferramenta `gerar-requerimento` desempenha função operacional distinta de emissão, persistência e visualização do documento, não atuando como recuperador de contexto. O MCP assegura a padronização e o desacoplamento da invocação de todas as capacidades.

### 4.6 Delimitação de Agência e Controle Experimental Fatorial ($2 \times 2$)
O assistente acadêmico opera sob o padrão de **Single-Agent Tool Use** em domínio institucional fechado. A flexibilidade do MCP permite que a aplicação:
1. Na interação livre, viabilize ao modelo invocar ferramentas dinamicamente conforme a demanda do discente, mediada pelas instruções de sistema e permissões do hospedeiro;
2. No desenho experimental fatorial $2 \times 2$, estabeleça como requisito de controle a habilitação programada dos fatores N (contexto normativo-temporal) e D (dados cadastrais discentes). A configuração do servidor, contudo, **não comprova isoladamente a execução efetiva das condições experimentais**: é indispensável registrar, para cada caso, as ferramentas disponibilizadas, as invocações realizadas, seus argumentos e resultados, além das variáveis de controle mantidas rigorosamente constantes (mesmo modelo, mesmo prompt de sistema e mesmos casos de teste), fundamentando a mensuração da **Taxa de Conformidade do Documento (TCD)** (tendo como unidade de análise a **minuta do requerimento acadêmico gerada**) e a verificação empírica do isolamento entre C1, C2, C3 e C4.

### 4.7 Decisão de Engenharia: Meta-framework `mcp-use v2` vs. SDK Oficial de Baixo Nível
No âmbito da *Design Science Research* (DSR), a opção pelo `mcp-use v2.5.2` (Zullo, 2025) sustenta-se como uma **decisão de engenharia de software fundamentada na documentação técnica oficial e nos requisitos do artefato**:
- **Abstração de Boilerplate:** O SDK oficial opera em baixo nível, exigindo código repetitivo para instanciar rotas, gerenciar pipes STDIO e acoplar esquemas JSON Schema. O `mcp-use` abstrai o servidor através de uma API declarativa concisa (`server.tool()`, `server.prompt()`).
- **Validação Integrada em Runtime:** Integração nativa com a biblioteca **Zod**, garantindo que inputs e outputs passem por validação de esquemas e sanitização antes de atingir os serviços de domínio, prevenindo a classe de defeitos *Server/Tool Configuration* apontada por Taraghi et al. (2026).
- **Suporte a Interfaces Visuais (MCP Apps):** O meta-framework fornece empacotamento completo para componentes React em *sandboxed iframes* (`mcp-use/react`), disponibilizando a Folha Única A4 no chat. Para apoiar a supervisão humana (*Human-in-the-Loop*), a interface conta com o componente `<ModelContext>` e o hook `useSendFollowUp` em `RejectModal.tsx`, que dispara uma mensagem textual de retorno com os apontamentos do discente para a sessão do hospedeiro, **sem presumir edição bidirecional automática de estado, aprovação prévia garantida nem dispensa de novo ciclo de inferência**.
- **Regime sem Estado de Sessão (*Stateless Runtime*):** A configuração `legacy: "stateless"` permite executar o servidor sem depender da manutenção de estado conversacional em memória entre requisições. Essa escolha mitiga interferências entre diálogos sucessivos, mas **não garante, por si só, idempotência das operações nem ausência de efeitos colaterais** (como arquivos PDF/JSON gravados em disco na geração do requerimento). No protocolo experimental, o isolamento completo requer mecanismos adicionais de separação de diretórios, identificadores únicos por execução e limpeza de estado entre rodadas.

### 4.8 Limitações Empíricas de Agência e Deriva de Contexto (Wu et al., 2026; Luo et al., 2025)
A literatura científica recente de avaliação de sistemas agênticos baseados em MCP adverte enfaticamente contra o uso de agentes autônomos abertos em fluxos críticos de produção:
- **MCPMark (Wu et al., 2026, ICLR 2026, pp. 79852–79895):** Em testes de estresse com 127 tarefas complexas de CRUD sob o protocolo MCP, os modelos de fronteira necessitaram em média de **16,2 turnos conversacionais e 17,4 invocações de ferramentas**, registrando quedas drásticas de acurácia devido à **deriva de contexto (*context drift*)** e custos de latência quando o planejamento da IA se estende indefinidamente.
- **MCP-Universe (Luo et al., 2025, p. 1–5):** Avaliando 11 servidores MCP reais em múltiplos domínios, os autores comprovaram que mesmo os modelos mais avançados atingem taxas de sucesso inferiores a 45% em tarefas multi-etapas abertas, em virtude da rápida saturação da janela de contexto (*long-context challenge*) e da inabilidade de inferir dependências implícitas entre ferramentas.
- **Convergência no TCC:** Esses resultados empíricos chancelam a escolha metodológica deste trabalho de **delimitar o assistente a um domínio institucional fechado conduzido por um protocolo dialógico em 4 etapas**, impedindo laços abertos de raciocínio e garantindo que cada chamada de ferramenta atenda a um objetivo estrito de auditoria normativa e cadastral.

---

## 5. Auditoria Cruzada de Rastreabilidade e Status de Confirmação

Para assegurar verificação independente e transparência epistemológica perante a banca examinadora, a tabela a seguir consolida o cruzamento entre as proposições teóricas, as evidências rastreáveis e seu status concreto:

| Proposição / Tópico | Fonte / Artefato Consultado | Localizador Exato | Status de Validação | Observação Epistemológica |
| :--- | :--- | :--- | :---: | :--- |
| **Gênese e LSP** | Anthropic (2024); Ray (2025) | Ray (2025, p. 1–3) | **Confirmado na Fonte Primária** | Desacoplamento $N \times M \to N + M$ fundamentado na literatura. |
| **Governança da AAIF** | Linux Foundation (2024) | Press Release (10 dez. 2024) | **Confirmado na Fonte Primária** | Sustenta o anúncio institucional de intenção de formar a fundação. |
| **Arquitetura Tripartite** | Especificação MCP (2024-11-05); Ray (2025) | spec.modelcontextprotocol.io; Ray (2025, p. 2) | **Confirmado na Fonte Primária** | Divisão conceitual Host, Client e Server. |
| **Transporte Inicial vs. Streamable** | Especificação MCP (2024-11-05); Ray (2025) | Spec 2024 (STDIO/SSE); Ray (2025, p. 11–12) | **Confirmado na Fonte Primária** | Distinção cronológica preservada. |
| **Taxonomia Smells (Hasan & Li)** | Hasan & Li (2026) | `resources/references/artigos-mcp-llm/hasan2026smelly-mcp-tool-descriptions.pdf` (*ACM TOSEM*) | **Confirmado no PDF Integral** | 97,1% smells; 56% unclear purpose; +5,85 p.p. ganho mediano em *task success rate*. |
| **Taxonomia Falhas (Taraghi et al.)** | Taraghi et al. (2026) | `resources/references/artigos-mcp-llm/taraghi2026faults-real-faults-mcp.pdf` (*ACM TOSEM*, p. 14) | **Confirmado no PDF Integral** | 31,74% Server/Tool; 28,64% Server/Host; 27,45% Server Setting (87,83% de 419 rótulos). |
| **Pacotes e Dependências** | `tcc-server/package.json` e `package-lock.json` | `package.json` (L12-18); `package-lock.json` | **Confirmado no Artefato (Código)** | `mcp-use@2.5.2` direto; `@modelcontextprotocol/*@2.0.0` e `zod@4.6.5` transitivos. |
| **Transporte Dual no Protótipo** | `tcc-server/index.ts` | Linhas 15–38 e 241–647 | **Confirmado no Artefato (Código)** | STDIO ativo no Claude Desktop; HTTP:3000 ativo para MCP Inspector e entrega de PDFs. |
| **Regime Stateless** | `tcc-server/index.ts` | Linha 18 (`legacy: "stateless"`) | **Confirmado no Artefato (Código)** | Não mantém sessão conversacional em RAM; não garante per se idempotência em disco. |
| **Retificação Discente via MCP Apps** | Zullo (2025); `views/painel-auditoria/` | `view.tsx`, `RejectModal.tsx` | **Confirmado no Artefato (Código) & Doc** | Envio de mensagem textual de retorno via `useSendFollowUp` para reprocessamento; Zullo (2025) documenta o meta-framework e o código comprova a implementação. |
| **Articulação MCP e RAG** | Gao et al. (2024); Singh et al. (2025) | Gao et al. (2024, p. 4); Singh et al. (2025, p. 2) | **Dedução Teórico-Metodológica** | O MCP padroniza a interoperabilidade e a invocação de ferramentas; as ferramentas de consulta atuam como retrievers estruturados, enquanto gerar-requerimento executa a emissão e a persistência. |
| **Isolamento Fatorial C1–C4 (TCD)** | Protocolo Metodológico do TCC | `resources/protocolo-metodologico-experimental.md` | **Requisito Metodológico (Planejado & Implementado)** | **Planejado:** Condições C1 a C4 definidas no desenho $2 \times 2$.<br>**Implementado:** Controle de disponibilização de ferramentas no servidor.<br>**A Executar:** Coleta de 30 casos de teste via *harness* experimental.<br>**A Analisar:** Mensuração da TCD sobre a minuta gerada conforme a rubrica operacional. |

---

## 6. Estrutura da Cadeia Argumentativa para a Seção 2.4

A Seção 2.4 no arquivo LaTeX [`src/capitulos/02-referencial.tex`](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex) estrutura-se na seguinte sequência de **cinco blocos argumentativos interligados**:

1. **Bloco 1 — Gênese e Motivação:**
   - O problema da integração combinatória $N \times M$ entre modelos fundacionais e ferramentas computacionais;
   - Origem na Anthropic (2024), anúncio de intenção da transição para a Agentic AI Foundation / Linux Foundation e analogia conceitual com o Language Server Protocol (LSP).
2. **Bloco 2 — Arquitetura Tripartite e Mensageria JSON-RPC 2.0:**
   - Os papéis formais de *Host*, *Client* e *Server*;
   - Mensageria padronizada sobre o protocolo JSON-RPC 2.0 (mensagens com tipagem, notificações e erros);
   - Distinção cronológica dos transportes: STDIO e SSE inaugurais (2024-11-05); transmissões contínuas sob Streamable HTTP documentadas na literatura de 2025 (Ray, 2025);
   - Justificativa do STDIO para processos locais sem porta de rede.
3. **Bloco 3 — Primitivas do Protocolo e Qualidade dos Contratos:**
   - As três capacidades fundamentais: *Tools*, *Resources* e *Prompts*;
   - A literatura empírica de contratos semânticos: *tool description smells* (Hasan & Li, 2026; 97,1% smells, 56% unclear purpose, +5,85 p.p. *task success rate* mediano);
   - Taxonomia de falhas em software MCP (Taraghi et al., 2026; 87,83% nas três categorias de configuração sobre 419 rótulos);
   - Validação em tempo de execução com Zod e anotações ricas (`.describe()`).
4. **Bloco 4 — A Engenharia de Implementação no Artefato (`tcc-server`):**
   - Papel do meta-framework direto `mcp-use@2.5.2` gerenciando os pacotes `@modelcontextprotocol/*@2.0.0` e `zod@4.6.5`;
   - Execução sem estado de sessão (*stateless runtime*) mitigando acoplamentos conversacionais em RAM, sem presumir idempotência de escrita em disco;
   - Dualidade operacional: transporte STDIO no Claude Desktop e serviço HTTP convencional na porta 3000 para `/output/` (PDFs) e MCP Inspector;
   - Extensão MCP Apps: visualização em iframe e envio de mensagens estruturadas de retificação discente (*Human-in-the-Loop*), sem presumir edição bidirecional automática de estado.
5. **Bloco 5 — Articulação com RAG e Enquadramento no Desenho Experimental:**
   - Conexão funcional: MCP padroniza a interoperabilidade; ferramentas de consulta desempenham papel de *retrievers* no contexto da arquitetura;
   - O desenho fatorial $2 \times 2$ (Fator N e Fator D) viabilizado pela modularidade do servidor;
   - Exigência de logs de execução e controle rigoroso de variáveis para demonstrar o isolamento empírico entre C1, C2, C3 e C4 na avaliação da TCD.

---

## 7. Entradas BibTeX Padronizadas para `src/referencias.bib`

Para garantir que a compilação via `.\make.bat build` e auditoria `.\make.bat check` ocorra sem qualquer pendência de citação, as entradas BibTeX correspondentes são estruturadas abaixo conforme as normas ABNT (compatíveis com `biblatex-abnt` / `abntex2-alf`):

```bibtex
@online{mcp2024spec,
  author  = {{Model Context Protocol}},
  title   = {Model Context Protocol Specification},
  year    = {2024},
  url     = {https://spec.modelcontextprotocol.io/specification/2024-11-05/},
  urldate = {2026-10-18},
  note    = {Vers{\~a}o 2024-11-05 (governan{\c{c}}a sob a Agentic AI Foundation / Linux Foundation)}
}

@online{anthropic2024mcp,
  author  = {{Anthropic}},
  title   = {Introducing the Model Context Protocol},
  year    = {2024},
  url     = {https://www.anthropic.com/news/model-context-protocol},
  urldate = {2026-10-18},
  note    = {Publicado em 25 de novembro de 2024}
}

@online{linuxfoundation2024aaif,
  author  = {{Linux Foundation}},
  title   = {Linux Foundation Announces Intent to Form Agentic {AI} Foundation to Accelerate Open Source Innovation in Agentic {AI}},
  year    = {2024},
  url     = {https://www.linuxfoundation.org/press/linux-foundation-announces-intent-to-form-agentic-ai-foundation},
  urldate = {2026-10-18},
  note    = {Publicado em 10 de dezembro de 2024}
}

@article{ray2025,
  author  = {Partha Pratim Ray},
  title   = {A Survey on Model Context Protocol: Architecture, State-of-the-art, Challenges and Future Directions},
  journal = {TechRxiv},
  year    = {2025},
  doi     = {10.36227/techrxiv.174495492.22752319/v1},
  note    = {Preprint publicado em 18 abr. 2025}
}

@article{hasan2026smelly,
  author    = {Mohammed Mehedi Hasan and Hao Li and Gopi Krishnan Rajbahadur and Bram Adams and Ahmed E. Hassan},
  title     = {Model Context Protocol ({MCP}) Tool Descriptions Are Smelly! Towards Improving {AI} Agent Efficiency with Augmented {MCP} Tool Descriptions},
  journal   = {ACM Transactions on Software Engineering and Methodology},
  year      = {2026},
  month     = oct,
  issn      = {1049-331X},
  publisher = {Association for Computing Machinery},
  address   = {New York, NY, USA},
  url       = {https://doi.org/10.1145/3858625},
  doi       = {10.1145/3858625},
  note      = {Just Accepted}
}

@article{taraghi2026faults,
  author    = {Mina Taraghi and Mohammad Mehdi Morovati and Foutse Khomh},
  title     = {Real Faults in Model Context Protocol ({MCP}) Software: A Comprehensive Taxonomy},
  journal   = {ACM Transactions on Software Engineering and Methodology},
  year      = {2026},
  month     = sep,
  issn      = {1049-331X},
  publisher = {Association for Computing Machinery},
  address   = {New York, NY, USA},
  url       = {https://doi.org/10.1145/3850159},
  doi       = {10.1145/3850159},
  note      = {Just Accepted}
}

@article{ehtesham2025protocols,
  author  = {Abul Ehtesham and Aditi Singh},
  title   = {A Survey of Agent Interoperability Protocols: Model Context Protocol ({MCP}), Agent Communication Protocol ({ACP}), Agent-to-Agent Protocol ({A2A}), and Agent Network Protocol ({ANP})},
  journal = {arXiv preprint arXiv:2505.02279},
  year    = {2025}
}

@article{errico2025security,
  author  = {Herman Errico and Jiquan Ngiam and Shanita Sojan},
  title   = {Securing the Model Context Protocol ({MCP}): Risks, Controls, and Governance},
  journal = {arXiv preprint arXiv:2511.20920},
  year    = {2025}
}

@inproceedings{patil2023gorilla,
  author    = {Shishir G. Patil and Tianjun Zhang and Xin Wang and Joseph E. Gonzalez},
  title     = {Gorilla: Large Language Model Connected with Massive {APIs}},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2024}
}

@article{qin2023toolllm,
  author  = {Yujia Qin and Shihao Liang and Yining Ye and Kunlun Zhu and others},
  title   = {{ToolLLM}: Facilitating Large Language Models to Master 16000+ Real-world {APIs}},
  journal = {arXiv preprint arXiv:2307.16789},
  year    = {2023}
}

@article{luo2025mcpuniverse,
  author  = {Ziyang Luo and Zhiqi Shen and Wenzhuo Yang and Zirui Zhao and Prathyusha Jwalapuram and Amrita Saha and Doyen Sahoo and Silvio Savarese and Caiming Xiong and Junnan Li},
  title   = {{MCP-Universe}: Benchmarking Large Language Models with Real-World Model Context Protocol Servers},
  journal = {arXiv preprint arXiv:2508.14704},
  year    = {2025}
}

@inproceedings{wu2026mcpmark,
  author    = {Zijian Wu and Xiangyan Liu and Xinyuan Zhang and Lingjun Chen and Fanqing Meng and Lingxiao Du and Yiran Zhao and Fanshi Zhang and Yaoqi Ye and Jiawei Wang and Zirui Wang and Jinjie Ni and Yufan Yang and Arvin Xu and Michael Qizhe Shieh},
  title     = {{MCPMark}: A Benchmark for Stress-Testing Realistic and Comprehensive {MCP} Use},
  booktitle = {Proceedings of the International Conference on Learning Representations ({ICLR})},
  volume    = {2026},
  pages     = {79852--79895},
  year      = {2026},
  url       = {https://proceedings.iclr.cc/paper_files/paper/2026/file/8138d211ce8790fdfbeeeb9781838a37-Paper-Conference.pdf}
}

@online{zullo2025mcpuse,
  author  = {Pietro Zullo},
  title   = {mcp-use: The {TypeScript} framework for building Model Context Protocol applications and servers},
  year    = {2025},
  url     = {https://github.com/mcp-use/mcp-use},
  urldate = {2026-10-18},
  note    = {Vers{\~a}o 2.5.2}
}
```
