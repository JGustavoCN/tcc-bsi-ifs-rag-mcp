# D-025 — Estratégia de Refinamento Human-in-the-Loop (HITL), Taxonomia de Intenções e Canais de Retorno via useSendFollowUp

**Status:** ✅ Adotada  
**Data:** 24/09/2026  
**Autores/Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `tcc-server/views/painel-auditoria/components/RejectModal.tsx`, `tcc-server/views/painel-auditoria/view.tsx`, `tcc-server/views/painel-auditoria/components/PreviewToolbar.tsx`, `tcc-server/views/painel-auditoria/components/RodAuditSidebar.tsx`, `docs/decisoes/registro-decisoes.md`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema e Motivação Científica

No paradigma de interfaces interativas baseadas no protocolo **Model Context Protocol (MCP Apps / SEP-1865)**, a colaboração entre o usuário humano e o Modelo de Linguagem de Grande Escala (LLM) atinge seu ponto crítico na fase de **conferência discente (Human-in-the-Loop - HITL)**.

Historicamente, interfaces de conferência limitam-se a ações binárias ingênuas de aprovação (*"Aprovar"*) ou rejeição (*"Recusar"*), ou a um campo de texto genérico de "ajuste". No entanto, no ecossistema acadêmico do IFS regulamentado pelo ROD (Resolução nº 35/2016/CS/IFS):
1. O estudante não quer apenas "rejeitar" a minuta: ele frequentemente possui **dúvidas normativas** sobre o laudo (ex: *"Por que meu pedido exige no mínimo duas disciplinas aprovadas no 1º período?", "Se eu trancar, perco minha bolsa de pesquisa?"*);
2. Em casos de impedimento ou intempestividade, o discente necessita de **transparência algorítmica** e pedagógica (ex: *"Explique em detalhes por que a regra do Art. 25 não foi atendida e quais são as minhas alternativas institucionais"*);
3. Quando necessita alterar dados (disciplina cursando, justificativa de saúde ou conflito de horário), o discente precisa de **retificação direcionada**, acionando o modelo para reinvocar a ferramenta `gerar-requerimento` com parâmetros retificados.

Sem uma taxonomia clara de intenções, o prompt enviado ao modelo através do canal de retorno (`useSendFollowUp`) torna-se ambíguo. O modelo anfitrião (como o Claude Desktop) não sabe se deve redigir uma explicação didática, recalcular a auditoria ou regenerar imediatamente o formulário, gerando atrito e quebra na experiência do usuário.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Canal de Retorno Genérico e Não Estruturado (Baseline)
* Um único botão *"Pedir Ajuste"* que envia uma string crua no formato `[Ajuste]: <texto>` via `sendFollowUp`.
* **Prós:** Menor complexidade inicial na interface do React.
* **Contras:** O modelo não distingue se o usuário está fazendo uma pergunta, pedindo uma explicação sobre as regras do ROD ou solicitando a regeração do PDF; risco elevado de respostas confusas no chat ou regerações involuntárias da view sem esclarecer as dúvidas do estudante.

### Alternativa 2: Chat Integrado Dentro do Iframe da View (Conversação Isolada)
* Embutir uma caixa de bate-papo paralela dentro da própria view do MCP App.
* **Prós:** O usuário conversa sem sair da janela do documento.
* **Contras:** Viola frontalmente a arquitetura oficial do MCP Apps (a conversa oficial ocorre no chat anfitrião do Claude Desktop/ChatGPT); duplica a interface de chat desnecessariamente; aumenta drasticamente o peso do bundle e consome recursos gráficos do cliente.

### Alternativa 3: Taxonomia de 3 Intenções HITL com Despacho Estruturado via `useSendFollowUp` (Proposta)
* Estruturar a interação de retorno do estudante em **três intenções semânticas canônicas**:
  1. ✍️ **Retificar / Refazer Minuta (`intent: "ajustar"`):** Solicita ao LLM alteração direta em disciplinas, justificativa ou amparo, instruindo-o a invocar `gerar-requerimento` novamente;
  2. ❓ **Tirar Dúvida Normativa (`intent: "duvida"`):** Envia questionamento sobre regras do ROD, prazos regimentais e procedimentos da CRE, solicitando explicação didática e acolhedora sem invalidar a minuta atual;
  3. 🔍 **Explicar Laudo de Conformidade (`intent: "explicar"`):** Requisita detalhamento transparente sobre os dispositivos checados (atendidos vs. impedimentos), orientando caminhos alternativos de recurso institucional.
* Cada intenção possui cabeçalho formal, chips de sugestão rápida específicos e orientações operacionais claras para o LLM.
* **Prós:**
  - Desambiguação total no raciocínio do modelo de linguagem;
  - Respostas precisas e contextuais no chat do Claude Desktop;
  - Preserva a minuta atual quando o estudante apenas quer tirar dúvidas (sem alterar indevidamente o estado para `ajuste_solicitado`);
  - Fallback resiliente com cópia em clipboard para clientes que não suportam `sendFollowUp`.
* **Contras:** Exige interface multimodal rica no modal (`RejectModal.tsx`).

---

## 3. Decisão Proposta

Propõe-se a adoção da **Alternativa 3**, implementando no MCP App (`painel-auditoria`) um **Centro de Interação Human-in-the-Loop** unificado.

### 3.1. Taxonomia de Intenções Semânticas (Payload HITL)

```typescript
export type HitlIntent = "ajustar" | "duvida" | "explicar";

export interface HitlFeedbackPayload {
  intent: HitlIntent;
  mensagem: string;
}
```

### 3.2. Formatação dos Prompts Injetados no Chat Anfitrião

1. **Intenção `ajustar` (Retificar Requerimento):**
   ```text
   [HITL: RETIFICAÇÃO DO REQUERIMENTO]
   O discente solicita alteração na minuta oficial de {tipo_requerimento}:
   "{mensagem}"
   Instrução: Atualize os parâmetros cadastrais/disciplinares e invoque novamente a ferramenta "gerar-requerimento" para regenerar a minuta da Folha A4.
   ```

2. **Intenção `duvida` (Dúvida Normativa do ROD):**
   ```text
   [HITL: DÚVIDA NORMATIVA SOBRE O ROD]
   O discente solicita esclarecimento regulamentar sobre o pleito de {tipo_requerimento}:
   "{mensagem}"
   Amparo Regimental na tela: {enquadramento_rod}
   Instrução: Responda de forma didática, clara e fundamentada no Regulamento da Organização Didática (Resolução nº 35/2016/CS/IFS), orientando o estudante sobre seus direitos e prazos sem alterar a minuta existente.
   ```

3. **Intenção `explicar` (Detalhamento do Laudo / Impedimentos):**
   ```text
   [HITL: EXPLICAR LAUDO DE CONFORMIDADE]
   O discente solicita explicação detalhada sobre a auditoria realizada:
   "{mensagem}"
   Situação na tela: {situacao_auditoria} | Regras auditadas: {resumo_regras}
   Instrução: Explique em detalhes por que as regras foram consideradas atendidas ou com impedimentos, traduzindo o jargão normativo e orientando como proceder perante a Coordenadoria de Registro Escolar (CRE).
   ```

### 3.3. Ergonomia e Acessibilidade (WCAG 2.2 AA)
* O modal disponibiliza abas acessíveis (`role="tablist"` e `role="tab"` com `aria-selected`);
* Cada aba altera dinamicamente os chips rápidos de justificativa, o rótulo do textarea e o botão de ação;
* Suporte nativo à tecla `Escape` e foco automático no textarea.

---

## 4. Impacto Metodológico no TCC

* **Capítulo 3 (Construção do Artefato):** Demonstra a maturidade da engenharia de software do artefato ao modelar o ciclo *Human-in-the-Loop* não como um evento mecânico de rejeição, mas como um **mecanismo de refinamento cognitivo e dialógico** entre discente e assistente inteligente.
* **Capítulo 4 (Resultados e Discussão):** Permite avaliar métricas de assertividade do modelo em 3 categorias de tarefas (retificação de parâmetros, elucidação normativa e transparência de decisão institucional).

---

## 5. Relação com Outras Decisões

* **Conecta-se com:** [D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md) (a intenção e o parecer do discente atualizam o `<ModelContext>` dinamicamente).
* **Alinha-se com:** [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) (preserva WCAG 2.2 AA e áreas mínimas de toque de 44px).
* **Fundamenta:** [D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md) (cenários experimentais multi-turnos).
