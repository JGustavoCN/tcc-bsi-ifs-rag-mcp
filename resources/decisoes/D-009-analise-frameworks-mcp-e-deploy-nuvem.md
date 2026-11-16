# D-009 — Análise Comparativa de Frameworks MCP (mcp-use vs. Nativo) e Estratégia de Deploy

**Status:** ✅ Adotada  
**Data:** Agosto/Setembro de 2026  
**Autores/Contexto:** Discussão técnica para o TCC (IFS Campus Lagarto)

---

## 1. Contexto e Motivação

Durante a construção da Prova de Conceito ([`legacy/poc-mcp-server`](file:///c:/Projetos/react/mcp-tcc/legacy/poc-mcp-server)), a implementação das interfaces visuais interativas (*MCP Apps* — SEP-1865) via SDK canônico (`@modelcontextprotocol/sdk` e `@modelcontextprotocol/ext-apps`) exigiu um pipeline manual complexo:
1. Configuração do bundler Vite com o plugin `vite-plugin-singlefile` para gerar um arquivo HTML monolítico;
2. Leitura manual em disco via `fs.readFile(path.join(DIST_DIR, 'mcp-app.html'))`;
3. Gestão manual da camada de comunicação bidirecional (`postMessage` / `MessagePort` e `app.ontoolresult`).

Esse processo evidenciou uma sobrecarga de **complexidade acidental** (conforme a definição clássica de Fred Brooks, 1986): tempo e esforço de desenvolvimento dedicados a infraestrutura de empacotamento e gestão de arquivos estáticos, em vez da **complexidade essencial** (lógica de conformidade normativa do ROD, fluxo de auditoria Human-in-the-Loop e alinhamento pedagógico/administrativo).

Adicionalmente, ao projetar o deploy em ambientes de computação *Serverless* (ex.: Vercel), a leitura manual de arquivos locais no sistema de arquivos temporário (`fs.readFile`) frequentemente quebra devido ao empacotamento das funções Lambda.

---

## 2. Alternativas Avaliadas

### Alternativa A: SDK Nativo Oficial (`@modelcontextprotocol/sdk` + `@modelcontextprotocol/ext-apps`)
* **Descrição:** Abordagem canônica mantida pela Anthropic e pela Linux Foundation (AAIF).
* **Vantagens:**
  - Governança oficial e longevidade garantida (risco zero de abandono);
  - Menor superfície de ataque (mínimo de dependências transitivas — OWASP MCP04);
  - Controle cirúrgico do ciclo de vida das mensagens JSON-RPC 2.0 e dos tokens de contexto (ex.: poda de strings base64 pesadas antes do envio ao LLM).
* **Desvantagens:**
  - Alta verbosidade para renderização de UI (*MCP Apps*);
  - Exige orquestração manual de builds Vite e gestão de arquivos no diretório `dist/`.

### Alternativa B: Meta-Framework Opinativo (`mcp-use v2`)
* **Descrição:** Framework TypeScript voltado para desenvolvimento ágil de servidores MCP com Views React nativas e suporte a deploy Serverless.
* **Vantagens:**
  - Eliminação do pipeline manual de `dist/` e `fs.readFile`: as Views React (`views/.../view.tsx`) são tratadas como cidadãs de primeira classe;
  - Fornecimento de hooks declarativos prontos (`useToolContext`, `useCallTool`);
  - Suporte nativo a autenticação OAuth 2.1 e arquitetura *stateless* (SEP-1868) compatível com Vercel;
  - Ferramentas integradas de DX (Inspector embutido e CLI de captura de screenshots).
* **Desvantagens:**
  - Dependência de projeto comunitário/comercial (Manufact), com risco de *breaking changes* e potencial *lock-in*;
  - Maior volume de dependências transitivas.

---

## 3. Decisão e Estratégia Adotada

1. **Abordagem Híbrida e Pragmática:**
   - **Para a PoC Existente:** A implementação atual em [`legacy/poc-mcp-server`](file:///c:/Projetos/react/mcp-tcc/legacy/poc-mcp-server) permanece documentada e funcional como a linha de base canônica de baixo nível, demonstrando domínio rigoroso dos protocolos fundamentais para a banca acadêmica.
   - **Para Novos Projetos / Deploy Remoto:** Conduzir um *Spike* experimental (teste exploratório) com `mcp-use v2` para validar a facilidade de deploy na Vercel e a redução da complexidade acidental de UI.

2. **Hospedagem na Nuvem (Vercel) com Mocks Estruturados:**
   - O servidor MCP hospedado na nuvem operará como um endpoint *Stateless* HTTP (`/api/mcp`).
   - Para fins do experimento acadêmico, o servidor utilizará **mocks estruturados** (as 3 Golden Personas), garantindo zero atrito de configuração para avaliadores externos, 100% de conformidade com a LGPD e imunidade a falhas de rede.

---

## 4. Impacto no Trabalho Acadêmico (TCC)

* **Capítulo 2 (Fundamentação Teórica):** Enriquecido com a análise comparativa entre SDKs de baixo nível e meta-frameworks de alto nível.
* **Capítulo 3 (Metodologia e Engenharia de Software):** Justificativa formal da escolha técnica com base na redução da complexidade acidental e nas necessidades de escalabilidade serverless.
* **Capítulo 5 (Trabalhos Futuros):** Discussão sobre a maturação do ecossistema de ferramentas MCP.
