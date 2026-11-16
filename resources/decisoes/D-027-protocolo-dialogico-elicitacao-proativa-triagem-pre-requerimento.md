# D-027 — Protocolo Dialógico de Elicitação Proativa e Triagem Prévia Pré-Requerimento (Human-in-the-Loop)

**Status:** ✅ Adotada  
**Data:** 24/09/2026  
**Autores/Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `tcc-server/index.ts`, `tcc-server/views/painel-auditoria/view.tsx`, `docs/decisoes/registro-decisoes.md`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema e Motivação Científica

Com a implementação da estruturação semântica do `<ModelContext>` ([D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md)) e da taxonomia de intenções Human-in-the-Loop ([D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md)), o comportamento do Modelo de Linguagem de Grande Escala (LLM / Claude) no aplicativo hospedeiro evoluiu significativamente:
1. O modelo deixou de atuar como um "gerador cego e passivo" que apenas cospe o formulário preenchido de forma imediata e descartável;
2. Ele passou a reconhecer que o estudante está ativamente em **fase de conferência (`[EM CONFERÊNCIA DISCENTE]`)** e começou a fazer perguntas de alinhamento no chat.

Entretanto, observou-se a necessidade de **padronizar e direcionar a qualidade dessas perguntas prévias** feitas pelo modelo antes de acionar a ferramenta de geração visual (`gerar-requerimento`). Se o modelo não seguir um protocolo claro de elicitação, ele pode oscilar entre dois extremos indesejáveis:
* **Precipitação Transacional:** Assumir justificativas genéricas e superficiais (ex: *"motivos pessoais"*) no primeiro turno e invocar a View A4 antes que o discente tenha expressado sua real necessidade;
* **Interrogatório Excessivo ou Incoerente:** Fazer perguntas burocráticas sobre dados cadastrais que a API do SUAP já fornece (matrícula, curso, ano de ingresso) ou questionar sobre regras que o sistema determinístico de backend já valida.

No escopo de um TCC em Sistemas de Informação (IFS - Campus Lagarto) baseado em **Pesquisa Aplicada e Experimental**, a interação conversacional prévia à emissão documental constitui o primeiro estágio da colaboração Humano-IA. É mandatório desenhar um **Protocolo Dialógico de Triagem e Elicitação Proativa**.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Comportamento Emergente Livre (Status Quo)
* Deixar o LLM livre para decidir quando e o que perguntar com base apenas nos schemas Zod das ferramentas e na diretriz genérica do `<ModelContext>`.
* **Prós:** Zero esforço de parametrização adicional no servidor MCP.
* **Contras:** Falta de reprodutibilidade científica nos experimentos; o modelo pode em alguns turnos fazer perguntas excelentes e em outros pular etapas essenciais de escuta ao discente.

### Alternativa 2: Interrogatório Rígido Passo a Passo (Form Wizard em Chat)
* Forçar o modelo a passar por um questionário linear fixo e sequencial de 5 a 6 perguntas antes de liberar qualquer visualização documental.
* **Prós:** Garante que todos os campos teóricos sejam questionados.
* **Contras:** Experiência cansativa e burocrática para o discente; duplica perguntas sobre dados que o SUAP já possui; frustra o usuário que busca autoatendimento ágil.

### Alternativa 3: Protocolo Dialógico de Triagem Proativa em 4 Etapas (Proposta)
* Estabelece diretrizes formais de prompting e anotações nas ferramentas MCP para conduzir um diálogo fluido, empático e cientificamente fundamentado em 4 etapas bem delimitadas:
  1. **Etapa 1 — Identificação da Demanda e Consulta Silenciosa:** O discente manifesta a intenção (ex: *"quero trancar uma matéria"*). O assistente consulta silenciosamente o calendário (`consultar-calendario-academico`) e o histórico discente (`obter-dados-discente`) sem sobrecarregar o aluno com perguntas redundantes;
  2. **Etapa 2 — Alerta Proativo de Tempestividade e Normas:** Antes de pedir dados profundos, o assistente informa com transparência e clareza sobre prazos e regras do ROD (ex: *"Carlos, o período de trancamento de 2026.1 encerra em 15 dias e você atende ao requisito de estar matriculado em pelo menos 4 disciplinas..."*);
  3. **Etapa 3 — Elicitação Empática e Qualificação da Justificativa:** O modelo orienta o estudante a estruturar uma justificativa sólida perante a CRE e a Coordenação (ex: *"Qual disciplina específica você deseja trancar? E qual o motivo principal — choque de horários, questões de trabalho ou motivos de saúde? Assim posso redigir uma justificativa consistente para a sua solicitação."*);
  4. **Etapa 4 — Confirmação Human-in-the-Loop Pré-Renderização:** O modelo alinha os parâmetros coletados e pede a confirmação discente para gerar a minuta oficial na tela: *"Com base nisso, posso abrir a folha oficial de requerimento para sua conferência visual?"*.
* **Prós:**
  - Demonstração clara de Inteligência Artificial Colaborativa perante a banca;
  - Elimina justificativas pobres ou inválidas perante as instâncias administrativas do IFS;
  - Respeita o princípio de "Zero Dado Mágico", integrando dados do SUAP com as declarações fáticas do aluno;
  - Reduz drasticamente a necessidade de sucessivos ciclos de rejeição/retificação na interface visual.
* **Contras:** Requer refinamento cuidadoso das instruções da ferramenta no servidor e validação experimental.

---

## 3. Decisão Proposta (Preparação de Terreno)

Propõe-se que, na revisão da arquitetura conversacional do projeto, seja adotada a **Alternativa 3** como padrão operacional de triagem dialógica.

### Diretrizes de Elicitação Prévia Sugeridas para o Assistente:
1. **Nunca pergunte o que o sistema já sabe:** Não solicitar matrícula, curso, campus, e-mail institucional ou período letivo — esses dados pertencem ao perfil institucional já autenticado;
2. **Triagem de Tempestividade em Primeiro Lugar:** Se o prazo regimental do calendário estiver expirado, alertar o discente com acolhimento antes de incentivar a formulação da justificativa;
3. **Auxílio na Redação da Justificativa Administrativa:** Traduzir a queixa informal do aluno em termos administrativos claros, precisos e respeitosos adequados ao formulário da CRE;
4. **Consentimento Explícito para Emissão:** Somente invocar `gerar-requerimento` após o discente confirmar que os termos preliminares refletem a sua vontade.

---

## 4. Impacto Metodológico no TCC

* **Capítulo 3 (Construção do Artefato):** Documenta a camada de orquestração conversacional orientada a regras acadêmicas, demonstrando que o assistente atua como um preposto de triagem qualificada da Secretaria Acadêmica (CRE);
* **Capítulo 4 (Avaliação Experimental):** Permite quantificar a melhoria na qualidade textual das justificativas submetidas pelos estudantes em comparação com o preenchimento manual isolado no papel ou formulários estáticos;
* **Critério de Usabilidade (SUS / TAM):** Eleva a percepção de utilidade (Perceived Usefulness) e facilidade de uso (Perceived Ease of Use), pilares centrais na avaliação de aceitação de tecnologia pelo corpo discente.

---

## 5. Relação com Outras Decisões

* **Fundamentada em:** [D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md) (Contexto cognitivo do ModelContext).
* **Alinhada com:** [D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md) (Taxonomia e canais de retorno HITL).
* **Consome:** [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) (Regras operacionais do ROD) e [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) (Prazos do calendário acadêmico).
