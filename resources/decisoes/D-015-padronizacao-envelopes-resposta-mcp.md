# D-015 — Padronização de Envelopes de Resposta MCP e Separação de Canais (Content vs. StructuredContent)

**Status:** ✅ Adotada  
**Data:** Setembro de 2026  
**Autores/Contexto:** Padrão arquitetural de comunicação MCP para o `tcc-server` (TCC IFS Campus Lagarto)  

---

## 1. Contexto e Motivação

Na especificação oficial do **Model Context Protocol (MCP)** e nas diretrizes do meta-framework **`mcp-use v2`**, o retorno de uma ferramenta (`server.tool`) não é um objeto de domínio solto, mas um envelope formal (`ToolResult`) projetado para atender simultaneamente a dois consumidores com naturezas distintas:

1. **O Modelo de Linguagem (LLM):** Consome o canal `content: [{ type: "text", text }]`. Esse canal deve conter resumos textuais concisos, limpos e de alto valor semântico para evitar estouro de tokens de raciocínio intermediário.
2. **A Interface Visual (MCP App / View) e Clientes Estruturados:** Consomem o canal `structuredContent: T`, validado estritamente contra o `outputSchema` definido em Zod.
3. **Controle Operacional de Erros:** Falhas operacionais esperadas (como discente não encontrado ou parâmetros fora do padrão) não devem disparar exceções não tratadas (`throw`), que quebram o fluxo do protocolo, mas devem retornar a flag **`isError: true`** acompanhada de mensagem explicativa no canal `content`.

A ausência de um padrão unificado leva à repetição de código, divergências de tipagem TypeScript e risco de inflar o canal textual com JSONs brutos gigantescos.

---

## 2. Alternativas Avaliadas

### Alternativa A: Retorno Manual Ad-Hoc em Cada Ferramenta *(Rejeitada)*
* **Descrição:** Cada callback de ferramenta monta manualmente o objeto `{ content: [...], structuredContent: ... }`.
* **Desvantagens:**
  * Duplicação contínua de código boilerplate em cada nova tool do servidor.
  * Inconsistência no tratamento de erros: ferramentas alternando entre `throw new Error(...)` e retornos manuais sem a flag `isError`.
  * Risco de descompasso com a tipagem estrita do `mcp-use`, onde `structuredContent` é mandatório para ferramentas com `outputSchema`.

### Alternativa B: Módulo Centralizador de Helpers Tipados com União Discriminada *(Adotada)*
* **Descrição:** Criação do módulo [`src/helpers/mcpResponse.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/helpers/mcpResponse.ts) exportando funções puras tipadas:
  * `mcpSuccess<T>(text: string, structuredData: T, meta?: Record<string, unknown>)`: Garante a obrigatoriedade de `structuredContent` e o formato canônico de `content`.
  * `mcpError<T>(errorMessage: string, errorData?: T)`: Garante `isError: true as const` e mensagem clara para orientação conversacional da IA.
* **Vantagens:**
  * **Tipagem Estrita com Zero Erros:** Atende perfeitamente à união discriminada interna do `mcp-use`.
  * **Economia de Tokens:** O texto enviado ao LLM é um resumo inteligível (ex.: `[SUAP] Aluno localizado: Carlos Eduardo... | Período: 4º | IRA: 8.7`), enquanto o JSON completo de 50 linhas fica confinado ao `structuredContent` para consumo da folha A4.
  * **Elegância e Reutilização:** As próximas ferramentas do projeto (`consultar-regras-rod`, `gerar-requerimento-cre`) já nascem integradas ao mesmo padrão.

---

## 3. Decisão

Adotar a **Alternativa B**: Padronizar todas as respostas de ferramentas do servidor através do helper [`src/helpers/mcpResponse.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/helpers/mcpResponse.ts).

Adicionalmente, refinamos os contratos Zod em [`src/types/aluno.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts):
* O `ObterDadosDiscenteInputSchema` agora possui descrições detalhadas instruindo explicitamente a IA sobre quais personas de teste estão disponíveis (`20241BSI0045`, `20241BSI0088`, `20231BSI0012`) e a finalidade experimental de cada uma.

---

## 4. Refinamento Pós-Teste Interativo no Claude Desktop (Completude Semântica do Canal `content`)

Durante o teste de homologação interativa de ponta a ponta no **Claude Desktop** com o prompt `demonstracao-trancamento` (Novembro de 2026), verificou-se empiricamente um comportamento crucial da arquitetura de clientes MCP:
- Enquanto o iframe da View React (`painel-auditoria`) consome o objeto `structuredContent`, **o modelo de linguagem hospedeiro (LLM do Claude Desktop) recebe em sua janela de contexto exclusivamente o texto contido em `content[0].text` (`resumoTexto`)**.
- Inicialmente, o `resumoTexto` de `obter-dados-discente` informava apenas a contagem agregada (`"Disciplinas matriculadas: 5"`), omitindo a lista nominal das disciplinas e os indicadores de `aluno.historico` (`disciplinas_aprovadas_1_periodo: 6`, `trancamentos_anteriores: 0`, `ch_integralizada: 1080/3000h`), e o `resumoTexto` de `consultar-regras-rod` listava apenas os números dos artigos (`"Dispositivos: Art. 24..."`), omitindo o `dispositivo_literal` e a `regra_operacional`.
- Com essa omissão no canal textual, o Claude Desktop agiu com cautela epistêmica estrita: declarou não ter acesso ao texto integral dos artigos nem à comprovação de aprovação no 1º período e emitiu `PENDENCIA_DADOS_OU_DOCUMENTOS`.
- **Correção Aplicada em [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts):** Enriqueceram-se os resumos textuais (`content[0].text`) das ferramentas `obter-dados-discente`, `consultar-regras-rod` e `consultar-calendario-academico` para incluir todos os indicadores normativos do histórico, a relação nominal de disciplinas matriculadas e a Dupla Camada Semântica (`dispositivo_literal` + `regra_operacional`) de cada artigo do ROD, além de mesclar os dados da sessão ativa em `gerar-requerimento` quando `identificacao_discente` é preenchido pela IA.

---

## 5. Consequências e Rastreabilidade

* **Para o Servidor (`tcc-server`):** Os handlers em [`index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts) entregam simultaneamente completude decisória para o LLM via `content` e tipagem estrita para a View A4 via `structuredContent`.
* **Para a Monografia do TCC:** O capítulo metodológico e a discussão de engenharia documentam a distinção prática entre `content` (contexto cognitivo do LLM) e `structuredContent` (estado de renderização da UI em MCP Apps).
* **Evidências no Repositório:**
  - Helper Canônico: [`tcc-server/src/helpers/mcpResponse.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/helpers/mcpResponse.ts)
  - Schemas Enriquecidos: [`tcc-server/src/types/aluno.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts)
  - Tools Refatoradas: [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts)
