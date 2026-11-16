# D-004 — Adoção da Especificação MCP Apps (SEP-1865) para Interface Visual e Supervisão Human-in-the-Loop

**Status:** ✅ Adotada  
**Data Original:** Agosto de 2026 | **Atualização/Consolidação:** Outubro de 2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** `legacy/poc-mcp-server/src/ui/`, `tcc-server/views/`, `tcc-server/resources/`

---

## 1. Contexto do Problema

A tramitação de solicitações formais na administração pública exige fé pública, clareza e segurança documental. Interfaces conversacionais baseadas em texto puro (Markdown simples em balões de chat) geram severas desvantagens quando aplicadas a processos burocráticos institucionais da Coordenadoria de Registro Escolar (CRE):
1. **Insegurança do Requerente:** O discente não tem visão imediata da conformidade dos dados que serão encaminhados para protocolo;
2. **Falta de Padronização:** O texto livre no chat varia em estrutura e não reflete os quadros regulamentares do formulário físico da CRE;
3. **Ausência de Ponto de Parada Crítico:** Sem uma interface visual integrada, não há uma etapa explícita de supervisão humana (*Human-in-the-Loop*) antes de gerar o documento final.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Resposta Puramente Textual no Chat
- O modelo redige uma mensagem longa no chat com os dados do requerimento.
- **Desvantagens:** Não permite visualizar a folha A4 oficial nem realizar auditoria visual de checkboxes e carimbos; não fornece botões estruturados de ação.

### Alternativa 2: Link Externo para Abertura em Navegador Web
- O servidor MCP retorna um link HTTP local ou remoto para o discente abrir o formulário em outra aba.
- **Desvantagens:** Quebra o fluxo da conversa, exige manter um servidor web com portas de rede abertas e perde o contexto integrado da sessão do assistente.

### Alternativa 3: Interface Rica Integrada via MCP Apps (SEP-1865) *(Adotada)*
- Utilização da extensão oficial do protocolo que permite ao servidor MCP fornecer recursos de interface gráfica (`ui://`) renderizados em *iframe sandboxed* diretamente dentro do cliente conversacional (Claude Desktop).
- **Vantagens:**
  1. Permite exibir a **Folha Única A4** estilizada com layout de alta densidade visual, checkboxes, painel de regras do ROD e campos de assinatura;
  2. Oferece comunicação bidirecional segura via `postMessage`/`MessagePort` entre a View React e o modelo;
  3. Viabiliza a supervisão *Human-in-the-Loop* com modais acessíveis para retificação e esclarecimento discente ([D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md)).

---

## 3. Decisão Adotada

Adotou-se formalmente a extensão **MCP Apps (SEP-1865)** com React e empacotamento *inline* (conforme detalhado em [D-010](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-010-adocao-scaffold-padrao-mcp-use.md) e [D-011](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md)):
1. O servidor `tcc-server` expõe a visualização do documento através de uma View React vinculada à ferramenta de geração;
2. A View permite conferência visual integral dos dados antes da exportação oficial do PDF;
3. No delineamento experimental da TCD ([D-031](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md)), o MCP App atua como a **materialização visual determinística** do JSON estruturado gerado pela IA.

---

## 4. Impacto Metodológico no TCC

- **Contribuição Científica:** O trabalho não se restringe a avaliar prompts de texto, demonstrando a vanguarda do estado da arte do protocolo MCP na interação discente (*Generative UI / MCP Apps*);
- **Transparência e Governança:** Garante o princípio de *Human-in-the-Loop*, no qual o assistente inteligente apoia a elaboração e audita as regras, mas a conferência final é soberanamente discente e institucional.

---

## 5. Evidências e Referências

- Especificação aberta: [`docs/referencias-externas/SEP-1865-mcp-apps.md`](file:///c:/Projetos/react/mcp-tcc/docs/referencias-externas/SEP-1865-mcp-apps.md);
- PoC inicial: `legacy/poc-mcp-server/src/ui/App.tsx`;
- Views consolidadas do servidor: `tcc-server/views/` e `tcc-server/resources/requerimento-viewer/`;
- Diretrizes de Acessibilidade e Estabilidade: [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) e [D-026](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md).

