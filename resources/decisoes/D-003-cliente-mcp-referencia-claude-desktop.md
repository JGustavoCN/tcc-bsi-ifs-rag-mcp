# D-003 — Cliente MCP de Referência para Demonstração Interativa: Claude Desktop (+ Manufact Inspector)

**Status:** ✅ Adotada  
**Data Original:** Agosto de 2026 | **Atualização/Consolidação:** Novembro de 2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** `tcc-server/index.ts`, `tcc-server/scripts/claude-stdio-bridge.mjs`, `tcc-server/package.json`, `docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md`

---

## 1. Contexto do Problema

A demonstração prática e científica do Assistente Acadêmico Inteligente exige um cliente hospedeiro (*MCP Host*) capaz de negociar nativamente três primitivas fundamentais da especificação aberta:
1. Canal de transporte local seguro por entrada/saída padrão (STDIO), sem exposição desnecessária de portas de rede em conformidade com as boas práticas de segurança institucional;
2. Negociação e renderização de extensões de interface visual interativa (MCP Apps / SEP-1865 / `io.modelcontextprotocol/ui`);
3. Ciclo de retorno e confirmação *Human-in-the-Loop* (HITL) e Prompts MCP parametrizados ([D-028](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md)).

---

## 2. Alternativas Avaliadas

### Alternativa 1: Claude Desktop (Adotada como Cliente de Referência Interativo)
- **Vantagens:**
  - Mantido diretamente pelos idealizadores da especificação oficial do Model Context Protocol;
  - Suporte completo e maduro a transporte STDIO, MCP Apps em iframe sandboxed e Prompts MCP;
  - Não exige configuração de portas de rede nem certificados TLS para execução local segura.
- **Limitações:** Interface gráfica manual, tornando-o inviável para executar baterias repetitivas em lote de centenas de testes automatizados (necessidade que motivou a criação do Runner Headless em [D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)).

### Alternativa 2: MCP Inspector Oficial (`@modelcontextprotocol/inspector` / Manufact Inspector)
- **Vantagens:** Excelente para depuração e inspeção detalhada de envelopes JSON-RPC brutos, verificação de esquemas Zod e captura de screenshots de Views.
- **Limitações:** Focado em depuração de desenvolvedor; não fornece a experiência fluida de chat com IA para simular o autoatendimento discente de ponta a ponta.

### Alternativa 3: Editores e Extensões Baseados em IDE (Cursor, Cline, Goose)
- **Limitações:** Suporte heterogêneo ou instável a MCP Apps e foco em fluxos de programação/edição de código, distorcendo o perfil de uso de um assistente acadêmico institucional.

---

## 3. Decisão Adotada

Adotou-se o **Claude Desktop** como cliente principal de referência para demonstração interativa e o **Manufact Inspector (`mcp-use dev`)** para depuração e validação visual de componentes:
1. Como o meta-framework **`mcp-use v2`** expõe nativamente o servidor MCP e os bundles de MCP Apps (Views React + rotas auxiliares como `POST /output/sync-pdf`) sobre o transporte **Streamable HTTP** (`http://localhost:3000/mcp`), enquanto o **Claude Desktop** inicia servidores locais via **STDIO** (`stdin`/`stdout`), homologaram-se duas topologias de conexão compatíveis:
   - **Modo A — Servidor Ativo + `mcp-remote` (Ideal para Demonstração Ao Vivo com Logs Visíveis):** Executa-se `npm run serve` no terminal (`tcc-server/`), compilando as Views e subindo `http://localhost:3000/mcp`, enquanto o `claude_desktop_config.json` utiliza `npx -y mcp-remote http://localhost:3000/mcp`. Permite acompanhar em tempo real no terminal todas as chamadas `tools/call`, `prompts/get`, `resources/read` (`ui://views/painel-auditoria.html`) e `POST /output/sync-pdf`;
   - **Modo B — Ponte Autônoma STDIO (`claude-stdio-bridge.mjs`):** Script dedicado ([`tcc-server/scripts/claude-stdio-bridge.mjs`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/claude-stdio-bridge.mjs)) que recebe mensagens JSON-RPC via `stdin` do Claude Desktop, verifica se a porta `3000` está ativa (iniciando o build `.mcp-use/build/index.js` em background caso necessário) e encaminha os envelopes via HTTP `POST` para `http://127.0.0.1:3000/mcp` mantendo `mcp-session-id`.
2. As demonstrações para a orientação e para a banca examinadora utilizam a interface do Claude Desktop em conjunto com os Prompts MCP ([D-028](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md)) e a Folha Única A4 ([D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md));
3. A coleta massiva de 204 execuções da Taxa de Conformidade do Documento (TCD) foi desacoplada da interface gráfica e transferida para o Runner automatizado com `@google/genai` ([D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)).

---

## 4. Impacto Metodológico no TCC

- **Confiabilidade da Prova de Conceito:** Evita inconsistências de clientes experimentais e garante que a banca examine o protótipo sobre a implementação de referência da indústria;
- **Compatibilidade Híbrida STDIO + Streamable HTTP:** Preserva o carregamento de iframes MCP Apps (`ui://views/painel-auditoria.html`) e o salvamento local de PDFs (`POST /output/sync-pdf`) na porta local `3000`, sem exigir infraestrutura externa.

---

## 5. Evidências e Referências

- Servidor `tcc-server`: [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts);
- Ponte STDIO $\leftrightarrow$ Streamable HTTP: [`tcc-server/scripts/claude-stdio-bridge.mjs`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/claude-stdio-bridge.mjs);
- Prompt de Demonstração Acadêmica: [`tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts);
- Especificação de Isolamento e Runner: [`docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md).

