# Documentação Técnica e Científica do Projeto (TCC)

Este diretório centraliza todo o arcabouço documental, normativo, metodológico, arquitetural e experimental que fundamenta o **Trabalho de Conclusão de Curso (TCC)** em Sistemas de Informação no **IFS - Campus Lagarto**, seguindo o delineamento de **Pesquisa Aplicada, Documental e Experimental** ([`03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex)) e as regras de governança de [`AGENTS.md`](file:///c:/Projetos/react/mcp-tcc/AGENTS.md).

---

## 🗺️ Ponto de Partida Recomendado

Antes de navegar pelas pastas individuais, consulte os documentos mestres de rastreabilidade:
1. [**`mapa-desenvolvimento.md`**](file:///c:/Projetos/react/mcp-tcc/docs/mapa-desenvolvimento.md) — Linha do tempo cronológica de tudo o que foi investigado, decidido, implementado e validado.
2. [**`levantamentos/levantamento-de-requisitos.md`**](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md) (`v3.0`) — Especificação mestre de requisitos (Objetivos, Visão, Fontes, `RF-01..RF-12`, `RNF-01..RNF-08`, `OUT-01..OUT-05`), acompanhada dos catálogos [`catalogo-regras-negocio.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/catalogo-regras-negocio.md) e [`matriz-rastreabilidade-e-adrs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/matriz-rastreabilidade-e-adrs.md).
3. [**`decisoes/registro-decisoes.md`**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md) — Índice consolidado das **39 ADRs (`D-001` a `D-039`)**.
4. [**`experimento/README.md`**](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md) — Portal executivo consolidando os **3 Testes** da pesquisa e seus artefatos curados.
5. [**`testes/registro-testes.md`**](file:///c:/Projetos/react/mcp-tcc/docs/testes/registro-testes.md) — Registro completo de PoCs, spikes e baterias de teste (**`T-001` a `T-009`**).

---

## 📂 Estrutura de Pastas de `docs/`

| Diretório | Descrição e Conteúdo |
| :--- | :--- |
| **[`arquitetura/`](./arquitetura/)** | **Especificações Técnicas de Engenharia**: arquitetura do sistema, fluxos de integração, auditoria preliminar do protótipo (`auditoria-fluxo-mcp-prototipo.md`) e comparativos arquiteturais (`spec-poc-tcc.md`, `comparativo-arquitetural.md`). |
| **[`decisoes/`](./decisoes/)** | **Architectural Decision Records (ADRs)**: registro formal de todas as decisões arquiteturais e metodológicas consolidadas (**`D-001` a `D-039`**) em arquivos individuais e em `registro-decisoes.md`. |
| **[`experimento/`](./experimento/)** | **Dossiê Consolidado dos Testes e Resultados**: integra o Teste 1 (`01-teste-integracao-real-e-claude-desktop.md`), Teste 2 (`02-estudo-piloto-e-calibracao-humana.md`), Teste 3 (`03-coleta-principal-fatorial-204.md`), Auditoria Forense (`04-auditoria-forense-ancoragem-e-anomalias-204.md`), notas e subpasta versionada [`artefatos/`](./experimento/artefatos/) com JSONs, PDFs, HTMLs e relatórios de auditoria. |
| **[`guias/`](./guias/)** | **Manuais e Boas Práticas**: guias de implementação de MCP Apps, geração de PDF A4 em alta fidelidade e Human-in-the-Loop via MRTR. |
| **[`institucional/`](./institucional/)** | **Ground Truth e Ativos do IFS**: texto oficial do ROD (Resolução nº 35/2016), resoluções modificativas, modelo de requerimento da CRE e design tokens institucionais. |
| **[`levantamentos/`](./levantamentos/)** | **Requisitos (`v3.0`) e Estudos Prévios (`L-001` a `L-009`)**: Especificação de Requisitos ([`levantamento-de-requisitos.md`](./levantamentos/levantamento-de-requisitos.md)), Catálogo de Regras de Negócio ([`catalogo-regras-negocio.md`](./levantamentos/catalogo-regras-negocio.md)), Matriz de Rastreabilidade e ADRs ([`matriz-rastreabilidade-e-adrs.md`](./levantamentos/matriz-rastreabilidade-e-adrs.md)), API do SUAP (`L-001`), Calendário (`L-002`), ROD (`L-003`), MCP (`L-004`), MCP Apps/MRTR (`L-005`), Formulário CRE (`L-006`), Frameworks TS (`L-007`), GenAI/Gemini 3 (`L-008-genai/`) e Entrevista BSI/CRE ([`L-009`](./levantamentos/L-009-entrevista-coordenacao-bsi-cre.md), anonimizada sob LGPD). |
| **[`metodologia/`](./metodologia/)** | **Instrumentos Metodológicos Formais**: [`protocolo-metodologico-experimental.md`](./metodologia/protocolo-metodologico-experimental.md) (`v0.9`), [`rubrica-operacional-tcd.md`](./metodologia/rubrica-operacional-tcd.md) (`v0.5`), [`catalogo-casos-sinteticos-tcd.md`](./metodologia/catalogo-casos-sinteticos-tcd.md) (`v0.3`), [`fixtures-tcd-v0.2.json`](./metodologia/casos/fixtures-tcd-v0.2.json) e evidências do piloto (`evidencias/`). |
| **[`referencias-externas/`](./referencias-externas/)** | **Especificações e Padrões Oficiais**: especificações da Model Context Protocol Foundation (SEP-1865 MCP Apps, SEP-2322 MRTR, guias oficiais do ecossistema). |
| **[`tcc/`](./tcc/)** | **Monografia Acadêmica Oficial**: código-fonte oficial em LaTeX da monografia estruturada conforme padrões ABNT (`main.tex`, `capitulos/`, `figuras/`, `referencias.bib`, `main.pdf`). *(Não confundir com rascunhos arquivados em `legacy/antigo-mcp-suap/docs/tcc/`).* |
| **[`testes/`](./testes/)** | **Histórico Técnico de Testes (`T-001` a `T-009`)**: PoCs exploratórias iniciais, spike `mcp-use` (`T-006`), capturas auxiliares (`evidencias/`) e indexação dos 3 testes principais (`T-007` a `T-009`) em `registro-testes.md`. |

---

## 🔗 Relação com os Demais Diretórios do Repositório

- **`tcc-server/`**: Implementação oficial em produção e bancada experimental do servidor MCP em TypeScript (`mcp-use` v2 + MCP Apps + Runner `@google/genai` + Provedores Reais `JWTAuth` do SUAP). Veja [`tcc-server/README.md`](file:///c:/Projetos/react/mcp-tcc/tcc-server/README.md).
- **`legacy/`**: Implementações anteriores preservadas exclusivamente como **evidência histórica** das PoCs iniciais (`antigo-mcp-suap/` incluindo rascunho antigo de `.tex`, `poc-mcp-server/`, `mcp-use-server/`). Não representa a versão corrente do TCC nem do servidor MCP.
- **`external/`**: Repositórios externos clonados localmente apenas para consulta técnica offline (`ext-apps/`, `mcp-use-repo/`, `mcp-use-docs/`).
