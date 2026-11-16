# Notas do Experimento

> **REGISTRO HISTÓRICO (SETEMBRO/2026 — PRÉ-MARCO 2):** Este arquivo preserva as anotações iniciais de concepção do experimento (quando ainda se avaliava 3 níveis sob `spec-poc-tcc.md`). Para o desenho fatorial $2 \times 2$ efetivamente homologado e executado ($N=8$ piloto + $N=204$ coleta principal), consulte [`protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md) (`v0.9`), [`rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md) (`v0.5`) e [`docs/experimento/README.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md).

---

## Resumo do Desenho Experimental (conforme spec_poc_tcc.md)

**Pergunta de pesquisa:**
Qual arquitetura apresenta maior conformidade normativa na geração de requerimentos acadêmicos?

**Variável independente:**
A configuração do sistema — 3 níveis:
1. **RAG isolado** — apenas base normativa, sem dados dinâmicos do aluno.
2. **MCP isolado** — apenas dados do aluno, sem contexto normativo.
3. **Híbrido (RAG + MCP)** com Human-in-the-Loop (HITL) via MRTR.

**Variável dependente:**
Taxa de Conformidade do Documento (TCD) — percentual de critérios normativos atendidos no requerimento gerado.

**Cenários de teste (Golden Personas):**
Definição formal detalhada em [D-006](../decisoes/D-006-definicao-golden-personas-mocks-discentes.md). 3 personas mock representando situações distintas:
1. Aluno regular no 4º período, elegível para trancamento total/parcial (`20241BSI0045`).
2. Aluna no 2º período com 3 disciplinas, quer trancar 2 — violação do Art. 24, §2º e Art. 28 (`20241BSI0088`).
3. Aluno no 7º período solicitando proficiência em TCC I / suspenso — vedação do Art. 39, I, 'c' e Art. 25, §2º, II (`20231BSI0012`).

---

## Questões Abertas

### QE-1 — Como isolar as três configurações experimentais?

**Problema:**
Para comparar RAG vs. MCP vs. Híbrido, é necessário que a única diferença entre as condições seja a disponibilidade das fontes de informação. O prompt, o LLM, o fluxo e a interface devem ser idênticos.

**Status:** Em análise (ver D-008 em `registro-decisoes.md`)

**Riscos:**
- Se o "modo híbrido" tiver um prompt diferente dos outros, introduz-se uma variável confundidora.
- Se o MCP App só está presente no modo híbrido, a interface é uma variável adicional.

---

### QE-2 — Como medir a TCD?

**Problema:**
Definir critérios objetivos e reprodutíveis para avaliar se o documento gerado está em conformidade.

**Possíveis critérios:**
- Campos obrigatórios preenchidos corretamente?
- Tipo de requerimento marcado corretamente?
- Fundamentação normativa cita o artigo correto do ROD?
- Vedações e impedimentos foram identificados?
- Prazos do calendário acadêmico foram verificados?

**Status:** Em definição.

---

### QE-3 — Quantas execuções por cenário?

**Problema:**
LLMs são não-determinísticos. Uma única execução por cenário pode não ser representativa.

**Status:** Não decidido. Consultar orientador sobre poder estatístico mínimo.

---

### QE-4 — Qual LLM usar?

**Problema:**
O Claude Desktop usa um modelo específico (Claude Sonnet/Opus). Se o modelo mudar entre execuções, introduz outra variável.

**Status:** Não discutido ainda. Registrar versão exata do modelo em cada execução.

---

### QE-5 — O HITL faz parte da variável independente ou é transversal?

**Problema:**
O ciclo de conferência humana (HITL / MRTR) permite que o discente solicite ajustes em um requerimento e o LLM corrija. Isso melhora o resultado final, mas:
- Se o HITL só existe na condição híbrida, ele é parte da variável independente.
- Se o HITL existe nas três condições, é transversal.

**Status:** Depende da definição do protocolo experimental.

---

## Estado Atual do Projeto (Fotografia — Setembro 2026)

> Resumo executivo. O detalhamento completo com a tabela cronológica está em `docs/mapa-desenvolvimento.md`.

### Decisões consolidadas
- D-001: Stateful → Stateless (spec 2026-07-28)
- D-002: Python → TypeScript (MCP Apps Tier 1, `pdf-lib`, Zod)
- D-003: Claude Desktop como cliente principal
- D-004: MCP Apps (SEP-1865) + React + Vite
- D-006: Mocks estruturados para o experimento (3 Golden Personas)

### Decisões em aberto
- D-005: Estratégia definitiva de RAG
- D-007: Disponibilização do PDF ao usuário
- D-008: Seletor experimental MCP/RAG/Híbrido

### Levantamentos concluídos
- L-001: API SUAP
- L-002: Calendário acadêmico IFS
- L-003: ROD (Resolução 35/2016)
- L-004: Estado da arte MCP 2026
- L-005: SEP-1865 / MRTR
- L-006: Formulário oficial CRE

### PoCs / Testes concluídos
- T-001: PoC integração real SUAP
- T-002: PoC MCP Apps no Claude Desktop
- T-003: Teste geração de PDF (`pdf-lib`)

### Implementações exploratórias (provisórias)
- T-004: RAG estruturado (funcional, mas decisão final pendente)
- T-005: Simulação programática do experimento

### Próximas ações
1. Auditar se falta algo não registrado
2. Fechar decisões abertas (RAG, protocolo experimental, PDF)
3. Fundamentar decisões que precisam de artigos
4. Consolidar protótipo + protocolo experimental
5. Reescrever capítulos do TCC

---

## Referências Cruzadas

| Tema | Documento |
|:-----|:----------|
| **Mapa mestre (índice geral)** | `docs/mapa-desenvolvimento.md` |
| Decisões arquiteturais | `docs/decisoes/registro-decisoes.md` |
| Testes e PoCs | `docs/testes/registro-testes.md` |
| Levantamentos | `docs/levantamentos/registro-levantamentos.md` |
| Especificação técnica completa | `docs/arquitetura/spec-poc-tcc.md` |
| Mocks e personas (baseline) | `legacy/poc-mcp-server/src/mocks/alunosMock.ts` |
| Simulação (baseline) | `legacy/poc-mcp-server/src/simulateTccExperiment.ts` |
