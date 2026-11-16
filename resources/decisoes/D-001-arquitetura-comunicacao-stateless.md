# D-001 — Arquitetura de Comunicação: Transição Stateful (SSE) para Stateless (HTTP/STDIO)

**Status:** ✅ Adotada  
**Data Original:** Agosto de 2026 | **Atualização/Consolidação:** Outubro de 2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** `legacy/antigo-mcp-suap/`, `legacy/poc-mcp-server/src/main.ts`, `tcc-server/`

---

## 1. Contexto do Problema

O projeto iniciou com a especificação original do Model Context Protocol (MCP) legada (2024/2025), a qual preconizava conexões persistentes baseadas em Server-Sent Events (SSE), handshake bidirecional `initialize`/`initialized` e manutenção de sessões ativas por identificador único (`Mcp-Session-Id`).

A publicação da especificação oficial MCP 2026-07-28 (em particular as propostas de melhoria SEP-2575 e SEP-2567) desmantelou esse modelo, estabelecendo que servidores MCP devem operar de forma preferencialmente desacoplada e sem retenção de estado de transporte (*stateless*).

---

## 2. Alternativas Avaliadas

### Alternativa 1: Arquitetura Stateful (SSE Persistente)
- **Como funcionaria:** Manter conexões abertas bidirecionais via SSE com sessões contínuas no processo do servidor.
- **Desvantagens:**
  1. Exige *sticky sessions*, mecanismos de reconexão e armazenamento em memória de sessões abertas;
  2. Inviabiliza a escalabilidade em contêineres e arquiteturas *serverless*;
  3. Introduz risco de travamento de sessão em clientes de desktop durante pausas prolongadas do usuário discente.

### Alternativa 2: Arquitetura Stateless com Encapsulamento de Metadados (Adotada)
- **Como funcionaria:** Cada ciclo de requisição/resposta é atômico. A comunicação opera via transporte padrão local (STDIO) no Claude Desktop ou HTTP pontual, com o estado de execução encapsulado em metadados (`_meta`, `requestState`).
- **Vantagens:**
  1. Elimina necessidade de gerenciar sessões zumbis ou buffers persistentes de eventos;
  2. Alinha o servidor à especificação oficial do MCP (2026-07-28);
  3. Desacopla a camada de aplicação, transferindo a responsabilidade de manutenção de contexto temporal para o cliente hospedeiro e o ciclo MRTR (*Model-Resolved Tool Results* / SEP-2322).

---

## 3. Decisão Adotada

Adotou-se o paradigma **Stateless** (Alternativa 2):
1. O servidor em Python com FastAPI/SSE foi formalmente descontinuado e arquivado em `legacy/antigo-mcp-suap/`;
2. A implementação canônica em TypeScript adota comunicação desacoplada sem sessão persistente (`sessionIdGenerator: undefined`);
3. Requisições cíclicas e confirmações interativas utilizam o fluxo MRTR e metadados contextuais, sem prender canais SSE abertos.

---

## 4. Impacto Metodológico no TCC

- **Reprodutibilidade Experimental:** Garante que cada teste em bancada execute em um ciclo limpo, sem contaminação por resíduos de sessões anteriores (*stateless execution*);
- **Segurança Operacional:** Elimina a necessidade de portas TCP abertas quando em transporte STDIO local, protegendo os dados discentes em conformidade com a LGPD.

---

## 5. Evidências e Referências

- Servidor legado arquivado: `legacy/antigo-mcp-suap/server.py`;
- Servidor baseline stateless: `legacy/poc-mcp-server/src/main.ts`;
- Levantamento de Estado da Arte: [`docs/levantamentos/L-004-estado-da-arte-mcp.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-004-estado-da-arte-mcp.md);
- Especificações: SEP-2575, SEP-2567 e SEP-2322 (MRTR).

