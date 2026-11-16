# D-037: Dupla Canalização Semântica no `ToolResult` (`content[0].text` para Cognição do LLM vs. `structuredContent` para Views MCP Apps)

**Status:** ✅ Adotada  
**Data:** 15/11/2026  
**Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `tcc-server/index.ts`, `tcc-server/src/helpers/mcpResponse.ts`, `docs/experimento/01-teste-integracao-real-e-claude-desktop.md`, `docs/decisoes/registro-decisoes.md`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema e Evidência Empírica no Teste Interativo (Claude Desktop)

Conforme padronizado na [D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md), toda ferramenta do servidor `tcc-server` retorna um objeto `CallToolResult` via `mcpSuccess(text, structuredData)` ([`mcpResponse.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/helpers/mcpResponse.ts#L50-L60)) contendo dois canais paralelos de entrega:
1. **`content: [{ type: "text", text }]`** (`resumoTexto`): representação textual enviada na janela de contexto conversacional do modelo de linguagem no Host MCP;
2. **`structuredContent: structuredData`**: payload JSON completo e validado por `outputSchema`, consumido programaticamente pelo cliente/iframe da View React MCP Apps (`painel-auditoria`).

Durante o **Teste 1 — Validação Interativa no Claude Desktop** (descrito em [`01-teste-integracao-real-e-claude-desktop.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md)), executando o prompt `demonstracao-trancamento` com Carlos Eduardo da Silva, observou-se uma assimetria cognitiva crítica:
- O Host MCP (Claude Desktop) exibe `structuredContent` para a View React (`ui://views/painel-auditoria.html`), mas alimenta a janela de raciocínio do modelo **exclusivamente** com o texto de `content[0].text` (ou trata resumos abreviados como única evidência verbalizada pela ferramenta);
- Quando `obter-dados-discente` retornava um resumo sintético em `content[0].text` (ex.: apenas o total de disciplinas matriculadas sem listar códigos, nomes, classificações curriculares e o bloco `aluno.historico`), o LLM não enxergava as demais disciplinas nem os registros de histórico já presentes em `structuredContent`;
- Como consequência prática, ao invocar `gerar-requerimento`, o Claude chegou a declarar erroneamente *"histórico ausente/pendente"* ou deixou de verificar disciplinas co-matriculadas exigidas pelo Art. 24, § 2º do ROD, mesmo com o JSON estruturado contendo 100% desses campos no payload da ferramenta.

Analogamente, em `consultar-regras-rod`, resumos curtos sem a reprodução dos dois níveis da base normativa ([D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md): `dispositivo_literal` e `regra_operacional`) reduziam a precisão da fundamentação jurídica redigida pelo assistente antes da emissão da minuta.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Serializar o JSON Bruto Completo (`JSON.stringify`) em `content[0].text`
- Enviar o mesmo objeto JSON bruto de `structuredContent` serializado como string dentro de `content[0].text`.
- **Vantagens:** Garante paridade absoluta entre os dois canais sem manutenção de formatadores textuais.
- **Desvantagens:**
  - Quebra a separação semântica preconizada na [D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md) (onde `content` deve ser legível para o raciocínio do LLM e `structuredContent` tipado para Views e clientes estruturados);
  - Infla desnecessariamente a janela de contexto com chaves JSON repetitivas, ruído sintático e metadados de interface.

### Alternativa 2: Dupla Canalização Semântica Balanceada (Enriquecimento Estruturado de `content[0].text`) — *Adotada*
- Manter os dois canais especializados conforme o contrato da [D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md), garantindo porém **completude fática equivalente** entre `content[0].text` e `structuredContent`:
  - Em `obter-dados-discente` (`tcc-server/index.ts`), compor `resumoTexto` com identificação acadêmica completa, contadores de carga horária, **listagem integral de todas as disciplinas matriculadas** (código, título, categoria curricular D-017, situação) e o bloco resumido/completo de **`aluno.historico`** (trancamentos anteriores, proficiências e aprovações relevantes);
  - Em `consultar-regras-rod` (`tcc-server/index.ts`), incluir no `resumoTexto` cada artigo retornado com seus **dispositivos literais e regras operacionais** completos, eliminando omissões por sumarização excessiva.

---

## 3. Decisão Adotada

Adota-se formalmente a **Alternativa 2 (Dupla Canalização Semântica Balanceada)**.

Principais regras arquiteturais consolidadas:
1. **`content[0].text` é o canal de verdade cognitiva para o LLM:** Nenhum fato indispensável à auditoria normativa do ROD (lista completa de componentes matriculados, histórico de trancamentos/proficiências, prazos do calendário e dispositivos literais/operacionais) pode existir apenas em `structuredContent` sem representação explícita em `content[0].text`;
2. **`structuredContent` permanece o canal canônico de renderização UI (SEP-1865):** A View React (`painel-auditoria`) continua consumindo os objetos fortemente tipados validados pelos schemas Zod de saída;
3. **Alinhamento no Runner Experimental (`runner-tcd.ts`):** Como a bancada `@google/genai` devolve o resultado das funções em memória via `FunctionResponse`, manter `content[0].text` rico e completo no servidor `mcp-use` garante simetria entre o comportamento observado no Claude Desktop e o comportamento da bancada experimental.

---

## 4. Impacto Metodológico no TCC

- **Contribuição Técnica Original para o Capítulo 4 (Desenvolvimento):** Evidencia uma armadilha prática relevante da engenharia de **MCP Apps (SEP-1865)**: hosts MCP podem isolar `structuredContent` para o iframe visual da View sem expô-lo automaticamente ao modelo linguístico na mesma granularidade que `content[0].text`. O desenvolvedor de servidores MCP precisa projetar `content` e `structuredContent` como canais semanticamente equivalentes, evitando "cegueira parcial" do agente em ferramentas com UI interativa;
- **Qualidade das Demonstrações Interativas:** Após o ajuste em `tcc-server/index.ts`, a revalidação no Claude Desktop demonstrou chamada espontânea e ordenada das ferramentas (`obter-dados-discente` → `consultar-calendario-academico` → `consultar-regras-rod` → `gerar-requerimento`), leitura integral das disciplinas e histórico sem falsas pendências e renderização da Folha Única A4 com sincronização de PDF (`POST /output/sync-pdf`).

---

## 5. Evidências e Referências

- Envelope tipado `mcpSuccess` e `mcpError`: [`tcc-server/src/helpers/mcpResponse.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/helpers/mcpResponse.ts)
- Implementação do enriquecimento textual em `obter-dados-discente` e `consultar-regras-rod`: [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts)
- Registro empírico do Teste 1 no Claude Desktop: [`docs/experimento/01-teste-integracao-real-e-claude-desktop.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md)
- Padronização prévia dos envelopes MCP: [`D-015`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md)
- Dupla camada semântica do ROD: [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md)
