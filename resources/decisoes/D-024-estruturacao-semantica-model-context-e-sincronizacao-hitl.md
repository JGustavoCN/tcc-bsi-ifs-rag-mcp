# D-024 — Estruturação Semântica do ModelContext e Sincronização de Estado Human-in-the-Loop (MCP Apps)

**Status:** ✅ Adotada  
**Data:** 24/09/2026  
**Autores/Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `tcc-server/views/painel-auditoria/view.tsx`, `tcc-server/views/painel-auditoria/types.ts`, `docs/decisoes/registro-decisoes.md`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema e Motivação Científica

Na extensão **MCP Apps (`io.modelcontextprotocol/ui` / SEP-1865)** do ecossistema *Model Context Protocol*, a interface visual renderizada no cliente anfitrião (como Claude Desktop ou interfaces web compatíveis) opera em um ambiente isolado (sandboxed iframe). Para que o Modelo de Linguagem de Grande Escala (LLM) mantenha consciência contextual contínua do que o discente está visualizando e realizando na tela, o framework `mcp-use v2` disponibiliza o componente `<ModelContext content="...">`.

### O Desafio da "Cegueira Semântica" e Dessincronização Cognitiva:
Em implementações ingênuas de MCP Apps, ocorrem três patologias graves:
1. **Passividade do Contexto:** A string de contexto resume-se a dados estáticos básicos de identificação (ex: `"Requerimento: trancamento discente: Carlos"`). O LLM ignora se o requerimento atende ou não ao Regulamento da Organização Didática (ROD), quais artigos foram verificados e se há impedimentos;
2. **Cegueira do Ciclo Human-in-the-Loop (HITL):** Quando o estudante interage com a interface (por exemplo, solicitando um ajuste ou correção de justificativa no `RejectModal`), o modelo não recebe a atualização do estado mental da tela, podendo responder a mensagens subsequentes com base em premissas desatualizadas;
3. **Ausência de Diretrizes de Comportamento (Grounding Operacional):** O LLM, desprovido de instruções claras sobre o seu papel frente à interface aberta, tende a alucinar: pode redigir textos informais de substituição no chat, tentar pedir matrículas e CPFs novamente ou ignorar que deve acionar a ferramenta `gerar-requerimento` com parâmetros retificados.

Para a validade científica do Trabalho de Conclusão de Curso (TCC) em Sistemas de Informação sob **Pesquisa Aplicada e Experimental**, faz-se imperativo definir como modelar a visibilidade semântica do artefato para a IA de forma enxuta, determinística e livre de alucinações.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Contexto Mínimo Estático (Baseline Atual)
* O `<ModelContext>` transmite apenas os metadados fixos de identificação inicial do requerimento e do aluno em uma linha simples.
* **Prós:** Consumo quase nulo de tokens de contexto (~25 tokens).
* **Contras:** A IA permanece cega à conformidade normativa do ROD e às ações de refinamento do estudante; exige que o discente reexplique o problema no chat caso queira suporte; alta probabilidade de alucinações normativas.

### Alternativa 2: Espelhamento Integral de Payload JSON Bruto
* Injeção de todo o JSON de saída (`toolOutput`) e estado interno da view dentro do `<ModelContext>`.
* **Prós:** Todos os dados brutos estão disponíveis ao modelo.
* **Contras:** Desperdício severo da janela de contexto (inchaço de tokens com strings de base64 de PDF, metadados internos de UI e arrays redundantes); saturação desnecessária do prompt de atenção do modelo; violação do princípio de *Token Efficiency* preconizado na literatura do MCP.

### Alternativa 3: Resumo Executivo Semântico de 4 Blocos Reativos (Proposta)
* Modelagem declarativa de um resumo textual de alta densidade informativa, estruturado em **4 blocos sintéticos** recalculados dinamicamente via `useMemo`:
  1. **Bloco 1 (Identificação e Documento):** Tipo de requerimento, identificação civil/acadêmica (Carlos Eduardo / BSI / 2026.1) e formato consolidado (Folha Única A4 Gov.br / IFS conforme [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md));
  2. **Bloco 2 (Auditoria Regimental do ROD):** Situação de conformidade normativa, quantidade de dispositivos checados, menção ao amparo legal e disciplina envolvida;
  3. **Bloco 3 (Estado do Ciclo Human-in-the-Loop):** Sinalização em tempo real do status da conferência (`CONFERÊNCIA DISCENTE` vs. `AJUSTE SOLICITADO`) acompanhado do parecer ou motivo de retificação inserido pelo aluno;
  4. **Bloco 4 (Diretriz Operacional do Agente):** Instrução assertiva orientando o assistente a utilizar a ferramenta `gerar-requerimento` caso o estudante solicite mudanças nos parâmetros pelo chat.
* **Prós:**
  - Ancoragem cognitiva imediata do LLM sem consumo excessivo de tokens (~120–150 tokens);
  - Sincronização bidirecional em tempo real: qualquer intervenção no modal de ajuste atualiza o contexto cognitivo da IA;
  - Eliminação de alucinações sobre regras institucionais e ações esperadas;
  - Alto valor de contribuição para a monografia científica perante a banca.
* **Contras:** Exige sincronização reativa cuidadosa no estado do React (`view.tsx`).

---

## 3. Decisão Proposta

Propõe-se a adoção da **Alternativa 3** para implementação no componente principal da interface ([`tcc-server/views/painel-auditoria/view.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/view.tsx)).

### Estrutura Semântica Padronizada:
```typescript
const modelContextContent = useMemo(() => {
  // Bloco 1: Identificação do Pleito e Discente
  const docInfo = `[ESTADO DA INTERFACE MCP APP]\n- Documento: Requerimento Oficial de ${data.tipo_requerimento.toUpperCase().replace("_", " ")} (Folha Única A4 Gov.br/IFS)\n- Discente: ${data.aluno.nome_completo} (Matrícula: ${data.aluno.matricula}, Curso: ${data.aluno.curso}, Período: ${data.periodo_letivo})`;

  // Bloco 2: Auditoria Regimental (ROD)
  const discInfo = data.disciplina ? ` | Disciplina: ${data.disciplina}` : "";
  const auditInfo = `- Auditoria Normativa: SITUAÇÃO ${data.status === "pronto_com_impedimentos" ? "COM APONTAMENTOS / IMPEDIMENTOS" : "REGULAR / CONFORME"} (${data.regras_auditadas.length} dispositivos analisados)${discInfo}\n- Amparo Legal: ${data.enquadramento_rod || "Resolução nº 35/2016/CS/IFS (ROD)"}`;

  // Bloco 3: Estado Dinâmico do Ciclo Human-in-the-Loop (HITL)
  const hitlInfo = data.status === "ajuste_solicitado"
    ? `- Estado da Revisão: [AJUSTE SOLICITADO PELO ESTUDANTE]\n- Parecer Discente: "${ultimoAjuste || "O discente solicitou retificação de dados/justificativa."}"`
    : `- Estado da Revisão: [EM CONFERÊNCIA DISCENTE] (Minuta gerada aguardando conferência final ou download do PDF pelo estudante)`;

  // Bloco 4: Diretriz Operacional para o LLM
  const guideline = `- Diretriz para o Modelo: O discente está visualizando a folha oficial acima. Se ele solicitar alterações em disciplinas, dados, ou justificativa no chat, invoque a ferramenta "gerar-requerimento" com os parâmetros atualizados para gerar uma nova versão da minuta.`;

  return `${docInfo}\n${auditInfo}\n${hitlInfo}\n${guideline}`;
}, [data, ultimoAjuste]);
```

---

## 4. Impacto Metodológico no TCC

* **Capítulo 3 (Metodologia e Arquitetura do Artefato):** Formaliza o mecanismo de *Model-Driven Context Grounding*, posicionando o `<ModelContext>` como canal de telemetria semântica que fecha o ciclo cibernético entre a UI interativa e o raciocínio do agente autônomo.
* **Capítulo 4 (Avaliação Experimental e Resultados):** Viabiliza testes comparativos de precisão e taxa de alucinação do modelo quando submetido a perguntas do usuário com e sem o `<ModelContext>` enriquecido, constituindo evidência quantitativa e qualitativa contundente de engenharia de software para a banca.
* **Governança de Dados ("Dado Mágico Zero"):** Todos os campos injetados no contexto originam-se comprovadamente do SUAP (`IAlunoDataProvider`), da base estruturada de regras do ROD (`rodRegras.json`) e das ações do estudante, sem geração arbitrária.

---

## 5. Relação com Outras Decisões

* **Complementa:** [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md) (informa expressamente à IA que a minuta é em Página Única A4).
* **Fundamenta:** [D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md) (facilita a orquestração multi-ferramentas em cenários HITL).
* **Alinha-se com:** [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) (acompanha a ergonomia da interface no front-end).
