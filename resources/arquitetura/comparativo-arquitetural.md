# 📑 Relatório Comparativo de Arquitetura: `poc-mcp-server` vs. `mcp-use-server`

Este documento apresenta a análise comparativa entre as duas abordagens de implementação desenvolvidas para o Trabalho de Conclusão de Curso (TCC): a abordagem baseada no **SDK Nativo do MCP (`poc-mcp-server`)** e a abordagem estruturada sobre o framework **`mcp-use` (`mcp-use-server`)**.

---

## 1. 🔍 Visão Geral das Duas Abordagens

```mermaid
graph TD
    subgraph "Abordagem 1: poc-mcp-server (SDK Nativo)"
        A1[SDK Oficial @modelcontextprotocol/sdk] --> B1[ext-apps experimental]
        B1 --> C1[Build Separado: Vite + TypeScript + Express]
        C1 --> D1[Ponte Manual: Clipboard + Fallback]
    end

    subgraph "Abordagem 2: mcp-use-server (Framework mcp-use)"
        A2[Framework mcp-use / MCPServer] --> B2[Views Integradas em React]
        B2 --> C2[Build Unificado: mcp-use build --inline]
        C2 --> D2[Ponte Nativa: useSendFollowUp + useHostContext]
        D2 --> E2[100% Stateless: Vercel Serverless / Next.js]
    end
```

---

## 2. 📊 Tabela Comparativa de Funcionalidades e Trade-Offs

| Critério / Funcionalidade | `poc-mcp-server` (SDK Nativo) | `mcp-use-server` (mcp-use Framework) | Vencedor / Impacto no TCC |
| :--- | :--- | :--- | :--- |
| **Padrão de UI** | SEP-1865 via `@modelcontextprotocol/ext-apps` | SEP-1865 nativo com Views React integradas | **`mcp-use`** (menos boilerplate, tipagem forte fim a fim) |
| **Pipeline de Build** | Duplo: `npm run build:ui` (Vite) + `npm run build:server` (tsc) | Único: `mcp-use build --inline` (Rollup/Rolldown embutido) | **`mcp-use`** (gera um único bundle distribuível) |
| **Gestão de Estado** | Servidor HTTP Express paralelo (`localhost:3001`) para preview | Servidor único MCP (porta 3000) servindo UI e ferramentas | **`mcp-use`** (arquitetura mais limpa e sem conflito de portas) |
| **Fluxo Human-in-the-Loop (Devolução)** | Cópia forçada para área de transferência (`navigator.clipboard`) | Injeção assistida no chat via `useSendFollowUp()` + Clipboard fallback | **`mcp-use`** (utiliza o padrão oficial do host) |
| **Deploy na Nuvem** | Difícil em Serverless (precisa de 2 servidores ou Docker) | **100% Stateless**, compatível com Vercel Edge / Serverless via `server.fetch` | **`mcp-use`** (pronto para produção sem custos de servidor fixo) |
| **Governança & Auditoria** | Logs manuais em JSON-Lines | Middleware de auditoria + telemetria nativa | **Empate** (ambos registram os eventos do experimento) |

---

## 3. 🎯 O Comportamento do Claude Desktop e a Experiência do Usuário (UX)

### O que acontece quando você clica em "Devolver com Parecer"?

Tanto na exploração inicial quanto no servidor consolidado `tcc-server`, o fluxo de interação com o cliente MCP segue este comportamento:

1. **Interação no Painel Visual:** O estudante analisa a folha A4 no chat, clica em "Solicitar Ajuste", digita a observação ou complemento desejado no modal e clica em Confirmar.
2. **Registro de Auditoria:** O evento de solicitação de ajuste é registrado para fins de rastreabilidade metodológica do experimento aplicado.
3. **Ponte com o Chat:** 
   * O `useSendFollowUp({ prompt: "..." })` transporta o texto do ajuste solicitado diretamente para a caixa de digitação do chat do cliente MCP.
4. **Confirmação do Usuário (Pressionar `Enter`):**
   * O estudante apenas confirma o envio (pressionando `Enter`).
   * A IA recebe a orientação e reexecuta `gerar-requerimento` com os ajustes solicitados.

### Por que o Claude Desktop não envia sozinho sem o `Enter`?
A documentação oficial do MCP e as diretrizes de segurança da Anthropic determinam que:
> *"A promise do follow-up é resolvida quando o host aceita a mensagem, não quando o modelo responde. O host coloca o texto como rascunho (draft) na caixa de entrada para evitar que iframes executem ações não autorizadas ou consumam tokens sem a ciência do usuário."*

---

## 4. 📖 Onde foi Encontrado o Jeito Certo no `mcp-use`

O padrão oficial foi identificado a partir das seguintes referências:

1. **Documentação de Interatividade do `mcp-use`:**
   * Declaração de `useSendFollowUp()` em `mcp-use/react` (`dist/react/hooks/use-send-follow-up.d.ts`).
   * Capacidade `hostCapabilities?.message` via `useHostContext()`.
2. **Especificação SEP-1865 (MCP Apps):**
   * Padrão de protocolo `ui://views/<nome>.html` associado a `view: { name: "..." }` nas ferramentas.
3. **Especificação de Arquitetura Stateless do MCP 2026-07-28:**
   * Remoção de variáveis globais de sessão em memória, permitindo que cada chamada HTTP POST seja atômica.

---

## 5. 🛠️ Como Implementar Passo a Passo com `mcp-use`

### Passo 1: Definir a Ferramenta com View no Servidor
Em [`index.ts`](file:///c:/Projetos/react/mcp-tcc/legacy/mcp-use-server/index.ts):
```typescript
import { MCPServer } from "mcp-use";

const server = new MCPServer({ name: "mcp-tcc-ifs", version: "2.0.0" });

export const gerarRequerimentoPdf = server.tool(
  {
    name: "gerar-requerimento-pdf",
    inputSchema: GerarRequerimentoInputSchema,
    outputSchema: GerarRequerimentoOutputSchema,
    view: {
      name: "painel-auditoria", // Vincula à view em views/painel-auditoria/view.tsx
      prefersBorder: false
    }
  },
  async (input, ctx) => {
    // 100% Stateless: gera o PDF e retorna os dados estruturados
    const pdfBytes = await pdfService.gerarRequerimentoPdf(input);
    return {
      content: [{ type: "text", text: "Minuta gerada com sucesso." }],
      structuredContent: { ...dados, pdf_base64: Buffer.from(pdfBytes).toString("base64") }
    };
  }
);

export default server;
```

### Passo 2: Construir a View Interativa com `useSendFollowUp`
Em [`views/painel-auditoria/view.tsx`](file:///c:/Projetos/react/mcp-tcc/legacy/mcp-use-server/views/painel-auditoria/view.tsx):
```tsx
import { useCallTool, useToolContext, useSendFollowUp, useHostContext } from "mcp-use/react";

export default function PainelAuditoriaView() {
  const { toolOutput } = useToolContext<"gerar-requerimento-pdf">();
  const homologarTool = useCallTool("homologar-requerimento");
  const sendFollowUp = useSendFollowUp();
  const hostContext = useHostContext();

  const handleDevolver = async (parecer: string) => {
    // 1. Grava a decisão no servidor
    await homologarTool.callTool({
      matricula: toolOutput.aluno.matricula,
      decisao: "rejected",
      feedback: parecer
    });

    // 2. Transfere o parecer para o chat do Claude Desktop
    const promptMsg = `Recuso a minuta oficial com o seguinte parecer: "${parecer}". Por favor reformule.`;
    if (hostContext?.hostCapabilities?.message !== undefined) {
      await sendFollowUp({ prompt: promptMsg });
    }
  };

  return (/* JSX com folha A4 e modal de recusa */);
}
```

---

## 6. 🎓 Conclusão para o TCC

A migração da `poc-mcp-server` para o `mcp-use-server` representou um salto de maturidade no projeto:
1. **Redução de Complexidade:** De 2 servidores paralelos e 2 passos de build para **1 servidor unificado** com build inline.
2. **Aderência Normativa:** Uso dos hooks padronizados (`useSendFollowUp`, `useHostContext`) em total conformidade com a SEP-1865.
3. **Escalabilidade:** Servidor 100% stateless pronto para publicação na Vercel sem custo de infraestrutura fixa.
