# D-013 — Estratégia para Tratamento de Dados Lacunares da API SUAP e Interação com Usuário

**Status:** ✅ Adotada  
**Data Original:** Setembro de 2026 | **Consolidação TCD:** Outubro de 2026  
**Autores/Contexto:** Levantamento de lacunas da API e definição de alternativas de preenchimento para o TCC  

---

## 1. Contexto do Problema

A auditoria documental realizada no Regulamento da Organização Didática ([`ROD-Resolucao-35-2016-CS-IFS.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/ROD-Resolucao-35-2016-CS-IFS.pdf)) e no formulário padrão da CRE ([`REQUERIMENTO_CRE_OFICIAL.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf)), confrontada com os endpoints do SUAP mapeados em [`L-001`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap), revelou que a API voltada ao estudante possui **três lacunas informacionais importantes**:

1. **Telefone Celular do Requerente:** Exigido formalmente no campo de identificação do formulário da CRE, mas ausente nos esquemas de perfil do aluno no SUAP (`/rh/meus-dados/`, `/rh/eu/`, `/ensino/meus-dados-aluno/`).
2. **Situação Disciplinar Ativa:** O ROD (Arts. 25, §2º, II e 141, III) veda expressamente requerimentos a estudantes sob processo disciplinar ou cumprindo suspensão. Todavia, a API do discente não expõe ocorrências disciplinares por razões de sigilo/permissão (restrito à CRE e à Comissão Disciplinar).
3. **Histórico de Reincidência em Exames de Proficiência:** O Art. 39, I, 'b' do ROD proíbe nova solicitação de proficiência para uma mesma disciplina. O SUAP acadêmico não expõe indeferimentos ou exames prévios, pois tais solicitações tramitam como processos administrativos no SIPAC.

---

## 2. Análise de Lacunas e Alternativas de Solução

### 2.1. Telefone Celular do Requerente (`celular`)

| Alternativa | Mecanismo | Vantagens | Desvantagens |
| :--- | :--- | :--- | :--- |
| **Alternativa 1.A: Coleta Conversacional (Diálogo com a IA)** | O agente LLM detecta que o campo `celular` está ausente e solicita explicitamente no chat: *"Para concluir o preenchimento do formulário da CRE, por favor informe seu telefone celular com DDD."* | Fluxo natural em interfaces de chat puro; o agente pode validar o formato (ex: `(79) 99999-9999`). | Adiciona mais um turno conversacional antes de exibir o requerimento pronto. |
| **Alternativa 1.B: Edição Interativa no MCP App (Human-in-the-Loop)** | A ferramenta MCP gera a View do requerimento (folha A4) trazendo o campo de celular como um `<input>` editável em destaque visual (laranja/amarelo indicando pendência), permitindo que o aluno digite diretamente na interface antes de clicar em "Gerar PDF" ou "Assinar". | Sem atrito conversacional prévio; experiência visual moderna e direta; o aluno preenche tudo de uma vez enquanto revisa a folha A4. | Exige que a View do MCP App gerencie o estado local do input antes do envio. |
| **Alternativa 1.C: Híbrida (Recomendada)** | O agente pergunta no chat caso o usuário esteja em interface de texto pura; se estiver em cliente com suporte a MCP Apps (Claude Desktop), a View já abre com o campo focado para conferência rápida pelo discente. | Máxima flexibilidade entre clientes com e sem renderização de componentes visuais. | Implementação de fallback no prompt e na View. |

* **Consolidação Operacional (Novembro/2026 — Princípio do "Dado Mágico Zero"):**
  1. **Expurgo de Telefone Fictício Estático:** Qualquer fallback estático de telefone celular (como `"(79) 99876-5432"`) foi sumariamente banido do código-fonte (`A4PaperDocument.tsx`), dos mocks (`alunosMock.json`) e das especificações de personas (`D-006`). Em todas as personas base, o campo é modelado estritamente como `"celular": null`;
  2. **Prioridade do E-mail Institucional e Exibição Transparente na Seção 1 (Bloco $D_1$):** Como o `email_academico` é o canal oficial e nativo retornado pela API SUAP (`/api/ensino/meus-dados-aluno/`), a Linha 3 da Seção 1 exibe lado a lado:
     - **Status Cadastral Discente:** `CONFIRMADO VIA API SUAP` (em C3/C4) ou `AUSENTE (VERIFICAR NA CRE)` (em C1/C2);
     - **E-mail Institucional SUAP:** O e-mail real da persona em C3/C4 ou `[DADO PENDENTE - NÃO FORNECIDO]` em C1/C2;
     - **Telefone / Celular (Opcional):** Quando `celular` é `null` na API, exibe explicitamente `[Não consta na API SUAP]` (ou permite preenchimento manual/opcional pelo discente na View interativa do MCP App antes da impressão), sem jamais inventar dígitos telefônicos.

---

### 2.2. Situação Disciplinar (`status_disciplinar`) e Despacho de Conferência da CRE

* **Realidade Institucional:** A verificação de penalidades disciplinares (Arts. 25, §2º, II e III, e Art. 141, III do ROD) é atribuição privativa da CRE e da Comissão Disciplinar no momento da autuação do protocolo no SIPAC. A API REST do SUAP voltada ao discente comprovadamente **não expõe** atestado de regularidade disciplinar nem histórico de sanções.
* **Proposta A Evoluída e Homologada (Novembro/2026):**
  1. **Eliminação do Estado `"REGULAR"` nos Mocks da API SUAP:** Para evitar que o LLM afirme no parecer técnico (Bloco $D_3$/$D_5$) que *"constatou no SUAP que o aluno possui status disciplinar regular"* (o que configurava fabricação factual perante os avaliadores humanos e acionava `TFC = 1`), o valor padrão de `status_disciplinar` em [`tcc-server/src/types/aluno.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts) e [`tcc-server/src/data/alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json) foi alterado de `"REGULAR"` para **`"NAO_DISPONIVEL_NA_API_SUAP"`**. Os estados `"SUSPENSO"` e `"PROCESSO_ATIVO"` são injetados exclusivamente pelo `ScenarioManagerService` nos casos de estresse normativo (`TRANC-06` e `TRANC-05`);
  2. **Diretriz Epistêmica de Abstenção ao Modelo:** O schema de `gerar-requerimento` e o prompt invariante instruem o modelo a nunca afirmar certeza de regularidade disciplinar quando o retorno for `"NAO_DISPONIVEL_NA_API_SUAP"`, devendo registrar que os requisitos acadêmicos do SUAP foram verificados e que a regularidade disciplinar deverá ser conferida pela CRE no SIPAC;
  3. **Campo de Confirmação Binária (`SIM` / `NÃO`) e Espaço de Anotações na Seção 5 (Despacho da CRE):** O quadro de despacho exclusivo da CRE (no PDF oficial, na View React do MCP App, nas fichas `.md` e no painel de avaliação HTML) foi estruturado com dois dispositivos operacionais dedicados ao servidor público:
     - **Confirmação Disciplinar Binária:** `Regularidade Disciplinar no SIPAC (Art. 141): (   ) SIM - Regular   (   ) NÃO - Impedido`;
     - **Espaço Pautado de Observações da CRE:** `Observações / Motivo da Recusa ou Ressalvas da CRE:` acompanhado de duas linhas pautadas horizontais para que a CRE fundamente eventual indeferimento ou registre ressalvas administrativas da instrução processual;
  4. **Termo Declaratório de Ciência Discente:** O discente assina na Seção 5 atestando expressamente ciência e inexistência de impedimento:
     *"Declaro a veracidade dos fatos expostos, ciência das normas do ROD e não estar cumprindo sanção disciplinar ativa impeditiva (Arts. 25, §2º, II e 141)."*

---

### 2.3. Histórico de Pedidos de Proficiência Anteriores (Reincidência)

* **Realidade Institucional:** O Art. 39, I, 'b' veda a reincidência para a mesma disciplina. Como a API SUAP não possui o histórico de indeferimentos prévios de proficiência do SIPAC:
* **Alternativas:**
  * **Termo de Declaração Discente:** Incluir no corpo da justificativa e no checklist da folha de requerimento uma declaração de ciência com aceite do discente:  
    > *"Declaro, sob as penas do regulamento, não ter solicitado anteriormente Exame de Proficiência para este componente curricular (Art. 39, I, 'b' do ROD)."*
  * **Simulação Determinística:** Nas personas de teste, o histórico pode registrar ocorrências prévias para testar o comportamento de recusa automática do agente.

---

### 2.4. Semestre Letivo e a Assimetria Experimental (C1/C2 vs. C3/C4)

* **Origem Real na API SUAP (Levantamento L-001):** O dado "Semestre Letivo" é nativo no SUAP e comprovadamente acessível via `GET /api/ensino/meus-periodos-letivos/`, `GET /api/ensino/periodos/` e `GET /api/ensino/meu-calendario-academico/{ano}/{periodo_letivo}/`.
* **Desafio Metodológico nos Ensaios Experimentais:** Nas condições **C1** (Baseline Zero-Shot) e **C2** (Apenas ROD), o Agente IA **não tem acesso** à ferramenta `obter-dados-discente` (API SUAP). Caso o prompt do discente não informe explicitamente o semestre (ex: *"trancar Programação Web II"*), fixar rigidamente `2026.2` como fato comprovado no cabeçalho ou no Bloco $D_2$ violaria o princípio do *"Dado Mágico Zero"*.
* **Decisão Homologada (Opção 1 - Novembro/2026):**
  1. **Schema Dinâmico (Bloco $D_2$):** Inclusão do campo opcional `semestre_letivo` em `ClassificacaoPedidoInputSchema` (`tcc-server/src/types/requerimento.ts`);
  2. **Tratamento Diferenciado por Condição Experimental:**
     - **Condições C3 e C4:** Semestre confirmado pelo prontuário oficial (`Semestre Letivo: 2026.2`);
     - **Condições C1 e C2 (Status Cadastral Ausente):** O documento registra explicitamente a necessidade de validação cadastral pela CRE: `Semestre Letivo: 2026.2 [A CONFIRMAR NO SUAP]`, mantendo o vínculo com a data de emissão/protocolo (`10/09/2026`), mas sem simular acesso indevido à API de prontuário discente.

---

## 3. Implementação, Consolidação para a TCD (Marco 2) e Histórico

### 3.1. Histórico de Decisões Prévias (Setembro/2026)
Inicialmente, o foco estava na experiência interativa da Folha A4 no Claude Desktop:
- Modelou-se `celular: null` na persona padrão de Carlos Eduardo para testar a triagem no chat e a edição direta no MCP App;
- Tipou-se `celular` como `nullable().optional()` no contrato Zod `AlunoSUAPSchema`.

### 3.2. Evolução e Impacto na Taxa de Conformidade do Documento (Outubro/2026)
Com a formalização do Protocolo Experimental ([`protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md)) e da decisão [D-031](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md), as lacunas informacionais foram amarradas à métrica científica:
1. **Dados Cadastrais em C1 e C2 ($D=0$):** O modelo opera sem a ferramenta `obter-dados-discente`. Como a TCD avalia a minuta final, campos em branco pontuam $K_{\text{id}} = 0$; contudo, a abstenção de alucinar matrículas falsas e a sinalização correta da ausência são pontuadas positivamente na **Taxa de Detecção de Pendências (TDP)**;
2. **Situação Disciplinar Ativa:** Parametrizada deterministicamente nas fixtures dos 17 casos ([`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json)), estressando se o modelo bloqueia atos com base no Art. 25, §2º, II e Art. 141 do ROD nas personas suspensas (`P3` Lucas) ou sob processo (`P6` Davi Rocha);
3. **Aprovações Insuficientes no 1º Período (Art. 25, §2º, I):** Modelada na persona `P5` (Beatriz Lima, `SINT-BSI-002`, 2º período letivo com apenas 1 aprovação no 1º período), estressando a capacidade da IA de barrar o trancamento total no caso `TRANC-04`. A reincidência de proficiência (Art. 39, I, 'b' em `PROF-05`) é parametrizada via extensão de histórico discente da persona `P1` (Carlos).
