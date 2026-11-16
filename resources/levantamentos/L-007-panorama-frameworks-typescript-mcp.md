# L-007 — Panorama e Levantamento de Frameworks TypeScript para MCP (2026)

**Status:** ✅ Concluído  
**Data:** Agosto de 2026  
**Finalidade:** Mapear o ecossistema de desenvolvimento de servidores MCP em TypeScript para subsidiar a fundamentação teórica do TCC.

---

## 1. Contexto do Ecossistema

Com a consolidação do *Model Context Protocol* (MCP) pela Linux Foundation e pela Anthropic ao longo de 2025/2026, o ecossistema de desenvolvimento em TypeScript bifurcou-se em duas camadas principais:

1. **Camada de Baixo Nível (SDK Canônico):** Foco em aderência estrita à especificação, estabilidade e controle detalhado do protocolo JSON-RPC.
2. **Camada de Alto Nível (Meta-Frameworks):** Foco em experiência do desenvolvedor (DX), abstração de *boilerplate*, renderização unificada de interfaces visuais (*MCP Apps*) e integração com ambientes *Serverless* / Nuvem.

---

## 2. Comparativo Detalhado das Soluções TypeScript

| Critério de Avaliação | `@modelcontextprotocol/sdk` (Oficial) | `mcp-use v2` | `FastMCP` (TypeScript) | `mcp-handler` / Next.js Route |
| :--- | :--- | :--- | :--- | :--- |
| **Mantenedor / Origem** | Anthropic / Linux Foundation (AAIF) | Comunidade Open-Source / Manufact | Jannik / Punkpeye | Inngest / Vercel Community |
| **Padrão de UI / Views** | Suporte via `@modelcontextprotocol/ext-apps` (Manual: Vite Singlefile) | **Nativo de 1ª classe** (`views/.../view.tsx` com hooks) | Limitado / Componentes server-side | Não nativo (apenas API data) |
| **Paradigma de Estado** | Stateless & Stateful configuráveis | **Stateless nativo (SEP-1868)** | Stateless / Lightweight | Stateless Serverless |
| **Deploy Serverless (Vercel)** | Requer adaptação manual de rotas | **Nativo** (`POST /api/mcp`) | Bom suporte | **Nativo** no App Router |
| **Pegada / Dependências** | **Mínima** (<5 MB, quase zero transitivas) | Média (~74 MB no dev stack) | Leve (~30 MB) | Mínima (embutido no Next.js) |
| **Segurança (OWASP MCP04)**| **Excelente** (superfície de ataque mínima) | Requer auditoria de pacotes terceiros | Boa | Excelente |
| **DX e Ferramentas Embutidas**| Requer MCP Inspector separado | **Inspector integrado, Tunneling e Screenshot CLI** | CLI básico | Debugger do Next.js |
| **Autenticação Integrada** | Manual (primitivas HTTP) | **OAuth 2.1 pronto (Supabase, Auth0)** | Provider proxy | NextAuth / Supabase Auth |

---

## 3. Análise das Principais Abordagens

### 3.1. `@modelcontextprotocol/sdk` (SDK Nativo Oficial)
* **Arquitetura:** Expõe as classes `McpServer`, `StdioServerTransport` e `SSEServerTransport`.
* **Pontos Fortes:** É a implementação de referência mundial. Nunca sofrerá descontinuidade arbitrária. Permite total auditoria de código, ideal para teses acadêmicas que necessitam dissecar os pacotes do protocolo.
* **Gargalos Identificados:** Desenvolver interfaces visuais com `@modelcontextprotocol/ext-apps` requer montar um pipeline de build com Vite para gerar um arquivo HTML monolítico e ler em runtime com `fs.readFile`, o que causa atritos em funções *serverless*.

### 3.2. `mcp-use v2`
* **Arquitetura:** Meta-framework opinativo que encapsula o SDK oficial e integra um pipeline de compilação de componentes React para entregar as Views diretamente ao cliente MCP.
* **Pontos Fortes:** Reduz drasticamente a quantidade de código necessária para criar *MCP Apps*. Possui hooks como `useToolContext()` e `useCallTool()`, tornando o desenvolvimento de interfaces no MCP tão simples quanto desenvolver páginas no Next.js. Suporte de fábrica para Vercel e Supabase OAuth 2.1.
* **Pontos de Atenção:** Acoplamento ao ecossistema comercial da Manufact para certas facilidades de deploy e volume considerável de dependências de compilação.

### 3.3. `FastMCP` (TypeScript)
* **Arquitetura:** Inspirado na versão Python homônima, focado em minimalismo e rápida prototipação de ferramentas simples (I/O textual).
* **Pontos Fortes:** Sintaxe muito limpa para expor funções como ferramentas.
* **Pontos de Atenção:** Suporte a *MCP Apps* (SEP-1865) e renderização visual complexa ainda em estágio inicial em comparação com o `mcp-use`.

---

## 4. Síntese para a Monografia

O surgimento de ferramentas como o `mcp-use` marca a transição da fase de "especificação bruta" para a fase de "industrialização e produtividade" do ecossistema MCP. No texto do TCC, esse levantamento fundamenta o debate sobre a maturidade da tecnologia e as opções de arquitetura disponíveis para engenheiros de software.
