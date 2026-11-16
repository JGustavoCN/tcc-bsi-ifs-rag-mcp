# L-005 — Levantamento de Especificações: MCP Apps (`SEP-1865`) e MRTR (`SEP-2322`)

**Status:** ✅ Concluído  
**Data:** Agosto de 2026  
**Localização das Especificações Integrais:** [`docs/referencias-externas/`](file:///c:/Projetos/react/mcp-tcc/docs/referencias-externas/)

---

## 1. Propósito do Levantamento

Consolidar os padrões abertos da extensão de interface interativa do *Model Context Protocol* (**MCP Apps — `SEP-1865`**) e do fluxo sem estado de requisições em múltiplos turnos (**Multi Round-Trip Requests — `SEP-2322`**), servindo de base técnica para a interface visual embutida no Claude Desktop e para o ciclo *Human-in-the-Loop* (HITL) do servidor em `tcc-server/`.

---

## 2. Síntese Técnica Levantada

| Documento Fonte em `docs/referencias-externas/` | Escopo Coberto | Impacto Direto no Projeto |
| :--- | :--- | :--- |
| **[`SEP-1865-mcp-apps.md`](file:///c:/Projetos/react/mcp-tcc/docs/referencias-externas/SEP-1865-mcp-apps.md)** | Extensão `io.modelcontextprotocol/ui`: declaração de recursos `ui://` com `mimeType: "text/html;profile=mcp-app"`, vínculo ferramenta-UI via `_meta.ui.resourceUri`, comunicação bidirecional JSON-RPC em *iframe sandbox* e política CSP (`connect-src`). | Fundamenta a View React inline ([`view.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/view.tsx)), o canal duplo `content[0].text` vs. `structuredContent` e o isolamento CSP sem CDNs externas (`D-004`, `D-011`, `D-026`, `D-037`). |
| **[`SEP-2322-mrtr.md`](file:///c:/Projetos/react/mcp-tcc/docs/referencias-externas/SEP-2322-mrtr.md)** | Padrão *Multi Round-Trip Requests* (MRTR), substituindo requisições servidor-cliente persistentes pelo fluxo *stateless* (`elicitation/create`, propagação de `_meta`) em múltiplas rodadas cliente $\leftrightarrow$ servidor. | Fundamenta a comunicação *stateless* (`D-001`), a triagem dialógica proativa (`D-027`) e o ciclo de revisão/retificação via contexto sincronizado (`D-024`, `D-025`). |
| **[`guia-build-mcp-app.md`](file:///c:/Projetos/react/mcp-tcc/docs/referencias-externas/guia-build-mcp-app.md)** e **[`guia-create-mcp-app.md`](file:///c:/Projetos/react/mcp-tcc/docs/referencias-externas/guia-create-mcp-app.md)** | Fluxo *Host calls tool $\to$ Host renders UI $\to$ Server returns result $\to$ UI receives result*, hooks de interface e empacotamento em HTML único para execução em *iframe sandbox*. | Subsidiou a escolha de TypeScript + React + `mcp-use build --inline` (`D-002`, `D-009`, `D-010`, `D-011`) e o guia interno [`guia-implementacao-mcp-apps.md`](file:///c:/Projetos/react/mcp-tcc/docs/guias/guia-implementacao-mcp-apps.md). |

---

## 3. Rastreabilidade no Sistema

- **Requisitos vinculados:** [`RF-07`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md#L118), [`RF-08`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md#L119), [`RNF-03`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md#L176), [`RNF-07`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md#L208) e [`RNF-08`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md#L216).
- **ADRs subsidiárias:** [`D-004`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-004-adocao-mcp-apps-interface-visual.md), [`D-011`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md), [`D-024`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md), [`D-025`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md), [`D-026`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md) e [`D-037`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md).
