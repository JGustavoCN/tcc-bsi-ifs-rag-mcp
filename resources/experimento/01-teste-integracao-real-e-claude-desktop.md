# Teste 1 (Marco 1): Validação de Engenharia, Integração Real SUAP e Interface MCP Apps no Claude Desktop

**Escopo Metodológico:** Validação Funcional e de Engenharia do Artefato (**Pesquisa Aplicada e Experimental** — Marco 1)  
**Natureza do Teste:** Qualitativo e Funcional de Ponta a Ponta (*End-to-End Engineering Proof*)  
**Relação com a Pesquisa Empírica (TCD):** Este teste comprova que o artefato construído opera em condições reais de produção (API REST real do SUAP e cliente oficial Claude Desktop com MCP Apps e *Human-in-the-Loop*), mas **não compõe a amostra estatística da Taxa de Conformidade do Documento (TCD)**, a qual exige personas controladas e isolamento fatorial $2 \times 2$ (Testes 2 e 3).

---

## 1. Papel Metodológico do Teste 1 na Pesquisa

No contexto da **Pesquisa Aplicada, Documental e Experimental** ([`03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex)), antes de submeter o artefato ao experimento fatorial controlado da Taxa de Conformidade do Documento (TCD), é indispensável comprovar sua **viabilidade técnica real** em duas frentes de engenharia:
1. **Integração Real com o Ecossistema SUAP (IFS Campus Lagarto):** Demonstrar que o agregador de dados do servidor MCP (`SuapHttpAlunoDataProvider` + `SuapHttpCalendarioDataProvider` via `SuapAuthClient`) autentica via JWT real, consome as rotas de produção do SUAP com a conta real do discente pesquisador, cruza dados curriculares sem necessidade de RAG de PDF de PPC e identifica com exatidão quais dados são nativos, derivados ou lacunares;
2. **Interoperabilidade Real no Cliente Hospedeiro Oficial (Claude Desktop):** Demonstrar que o servidor MCP (`tcc-server`) opera sobre o protocolo aberto no cliente de referência da Anthropic, expondo as 4 Tools, o Prompt parametrizado (`demonstracao-trancamento`), o Recurso de Interface Visual (`ui://views/painel-auditoria.html` — MCP Apps) e a persistência física do requerimento A4 em PDF com supervisão *Human-in-the-Loop* (HITL).

> **Por que a conta real do SUAP não é utilizada diretamente nos 204 ensaios da TCD?**  
> Porque um único discente real possui um estado acadêmico fixo no semestre vigente (ex.: está regularmente matriculado, no 8º período, sem reprovações impeditivas), o que tornaria impossível testar cenários normativos de borda exigidos pela pesquisa (como calouro no 1º período — `Art. 25, §2º, I`, discente com processo disciplinar — `Art. 141`, excesso de aproveitamentos > 50% — `Art. 39, caput`, ou reincidência em exame de proficiência — `Art. 39, I, 'b'`). Além disso, a consulta ao vivo dependeria da disponibilidade externa do SUAP e exporia dados pessoais protegidos pela LGPD. Por isso, o Teste 1 valida a engenharia real e alimenta o contrato fiel de mocks (`IAlunoDataProvider` — [D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md)) utilizado nos Testes 2 e 3.

---

## 2. Parte A — Integração Real de Produção no `tcc-server` (`JWTAuth` + Provedores HTTP SUAP)

Além do mapeamento empírico inicial (`L-001`), o servidor oficial **`tcc-server`** foi equipado com provedores HTTP reais completos em TypeScript que consomem a API de produção do SUAP (`https://suap.ifs.edu.br`):

1. **Autenticação Transparente `JWTAuth` com Auto-Refresh ([`SuapAuthClient.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/suap/SuapAuthClient.ts)):**
   - Dentre os 4 esquemas previstos no OpenAPI do SUAP (`JWTAuth`, `OAuth2TokenAuth`, `SessionAuth` e `TrustedAppAuth`), adotou-se `JWTAuth (Bearer)` via `/api/token/pair` e `/api/token/refresh`, por ser a única interface pública compatível com contas discentes sem necessidade de Dynamic Client Registration (DCR) ou credenciais administrativas da Reitoria ([D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md)).
   - As credenciais e tokens permanecem isolados em variáveis de ambiente (`.env` / `claude_desktop_config.json`), garantindo **segurança e zero atrito no chat**: o LLM nunca recebe senhas nem tokens JWT.
2. **Agregador Real Discente ([`SuapHttpAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts)) e Calendário Real ([`SuapHttpCalendarioDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/calendario/SuapHttpCalendarioDataProvider.ts)):**
   - Ativados via `ALUNO_DATA_SOURCE=suap` e `CALENDARIO_DATA_SOURCE=suap` (comando `npm run serve:suap` ou `npm run test:suap-real`).
   - **Execução Real Validada (15/11/2026 — Script [`testar-integracao-suap-real.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/testar-integracao-suap-real.ts)):**
     - **Perfil Discente Real (`1.225 ms`):** Recuperou o discente `Discente Pesquisador (Anonimizado LGPD)` (`202300XXXX`), `039 - SISTEMAS DE INFORMAÇÃO (CAMPUS LAGARTO)`, `8º período (2026.2)`, `IRA: 8.8`, `2580/3000h` integralizadas, CPF mascarado pela LGPD (`***.***.***-**`) e lacunas explícitas da `D-013` (`celular: null`, `status_disciplinar: "NAO_DISPONIVEL_NA_API_SUAP"`, `tentativas_proficiencia_mesma_disciplina` omitido).
     - **Classificação Curricular Determinística (`D-017`) e Enriquecimento Docente (`D-012`):** Das 2 disciplinas recuperadas ao vivo em `2026.2`, o agregador classificou deterministicamente `EMPREENDEDORISMO` (`GRAD.2530`, docente `Docente Responsável 1 (Anonimizado LGPD)`) como `[OBRIGATORIA]` e `TRABALHO DE CONCLUSÃO DE CURSO II` (`GRAD.4040`, docente `Docente Responsável 2 (Anonimizado LGPD)`) como `[TCC]` cruzando `/api/ensino/disciplinas/2026.2/`, `/api/ensino/requisitos-conclusao/` e `/api/ifs/ensino/diarios/2026.2` (e indicou que, com 2 matérias no período, `TRANCAMENTO_CURSO` é a modalidade regimentalmente admissível frente ao `Art. 24, § 2º`).
     - **Calendário Acadêmico Real (`260 ms`):** Recuperou ao vivo o semestre `2026.2` (`ID 138`) de `/api/ensino/meu-calendario-academico/2026/2/`, convertendo datas brasileiras (`24/08/2026`–`13/01/2027`, trancamento até `23/09/2026`, proficiência até `03/09/2026`) para ISO 8601 (100% idêntico a `calendarioLagarto.json`).

| Categoria de Dado | Origem na API Real do SUAP | Tratamento Arquitetural no `tcc-server` | Decisão Vinculada |
| :--- | :--- | :--- | :---: |
| **Dados Nativos** | `/api/ensino/meus-dados-aluno/`, `/api/ensino/aluno-matriculado/`, `/api/ensino/disciplinas/{semestre}/`, `/api/ensino/meu-calendario-academico/{ano}/{periodo}/` | Consumidos ao vivo por `SuapHttpAlunoDataProvider` e `SuapHttpCalendarioDataProvider` via `SuapAuthClient` (`JWTAuth` + auto-refresh). | [D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md), [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) |
| **Dados Derivados / Cruzados** | Cruzamento entre `/api/ensino/disciplinas/{semestre}/`, `/api/ensino/requisitos-conclusao/` e `/api/ensino/meus-periodos-letivos/` | O agregador classifica deterministicamente `[OBRIGATORIA]`, `[OPTATIVA]`, `[TCC]` e `[ESTAGIO]` e extrai `ch_integralizada` e aprovações sem RAG vetorial de PPC. | [D-017](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md) |
| **Dados Lacunares** | **Telefone celular** e **Situação Disciplinar** (ausentes nos endpoints estudantis; ocorrências tramitam com sigilo no SIPAC) | O schema retorna `celular: null` (editável pelo aluno na View A4) e `status_disciplinar: "NAO_DISPONIVEL_NA_API_SUAP"`, delegando a conferência (`Art. 141`) à CRE no SIPAC. | [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md) |

---

## 3. Parte B — Teste Interativo de Ponta a Ponta no Claude Desktop

### 3.1. Topologia de Conexão e Transporte Híbrido (`STDIO` $\leftrightarrow$ `Streamable HTTP`)
Conforme documentado em [D-003](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-003-cliente-mcp-referencia-claude-desktop.md), o servidor `tcc-server` (construído sobre `mcp-use v2`) opera nativamente via **Streamable HTTP** (`http://localhost:3000/mcp`) para servir simultaneamente as primitivas JSON-RPC do MCP, o bundle estático do MCP App (`ui://views/painel-auditoria.html`) e o endpoint de sincronização de PDFs (`POST /output/sync-pdf`). Para conexão com o **Claude Desktop**, foram validadas duas formas equivalentes:
1. **Execução com Servidor Ativo + `mcp-remote`:** Iniciar `npm run serve` no terminal (`tcc-server/`) e conectar o Claude Desktop via `npx -y mcp-remote http://localhost:3000/mcp`;
2. **Ponte STDIO Autônoma (`claude-stdio-bridge.mjs`):** Script dedicado ([`tcc-server/scripts/claude-stdio-bridge.mjs`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/claude-stdio-bridge.mjs)) que recebe JSON-RPC via `stdin`/`stdout` do Claude Desktop, garante que o servidor local na porta `3000` esteja ativo e encaminha as requisições HTTP mantendo o cabeçalho `mcp-session-id`.

### 3.2. Log Real de Execução no Claude Desktop (`demonstracao-trancamento`)
Durante o teste prático conduzido pelo pesquisador no Claude Desktop invocando o prompt MCP `demonstracao-trancamento` (`modalidade: "parcial"`, `disciplina: "Programação Web II"`), o servidor registrou a sequência completa de chamadas do protocolo:

```text
[mcp-use] built index.ts + views (painel-auditoria) → .mcp-use\build/index.js (4250ms)
mcp-use server running at http://localhost:3000/mcp
initialize claude-ai (via mcp-remote 0.16.6)/0.1.0 /mcp 200 client=claude-ai (via mcp-remote 0.16.6)/0.1.0 21ms
tools/list /mcp 200 client=unknown 38ms
prompts/list /mcp 200 client=unknown 24ms
resources/list /mcp 200 client=unknown 32ms
prompts/get demonstracao-trancamento /mcp 200 client=unknown 48ms {"modalidade":"parcial","disciplina":"Programação Web II","justificativa":""}
tools/call obter-dados-discente /mcp 200 client=unknown 23ms {}
tools/call consultar-calendario-academico /mcp 200 client=unknown 48ms {"semestre":"2026.2","tipo_requerimento":"TRANCAMENTO","data_referencia":"2026-09-05"}
tools/call consultar-regras-rod /mcp 200 client=unknown 40ms {"categoria":"TRANCAMENTO"}
resources/read ui://views/painel-auditoria.html /mcp 200 client=unknown 24ms
tools/call gerar-requerimento /mcp 200 client=unknown 111ms
POST /output/sync-pdf 200 68ms
```

### 3.3. Achado Técnico Relevante: Separação Cognitiva entre `content` e `structuredContent` ([D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md) e [D-037](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md))
A inspeção do comportamento do Claude Desktop durante este teste revelou um achado arquitetural de grande valor para a dissertação do TCC:
- No protocolo MCP com MCP Apps, o campo `structuredContent` do `ToolResult` é entregue ao iframe da interface visual (`painel-auditoria.html`), enquanto **o modelo de linguagem (LLM) no cliente hospedeiro enxerga exclusivamente o texto serializado em `content[0].text` (`resumoTexto`)**.
- Na primeira rodada do teste interativo, como o `resumoTexto` de `obter-dados-discente` resumia apenas a quantidade de disciplinas (`"Disciplinas matriculadas: 5"`) sem listar seus nomes e sem expor os indicadores de `aluno.historico` (`disciplinas_aprovadas_1_periodo: 4`, `trancamentos_anteriores: 0` no mock de `Carlos Eduardo da Silva`), e o `resumoTexto` de `consultar-regras-rod` listava apenas os números dos artigos sem o `dispositivo_literal` e a `regra_operacional`, o modelo Claude agiu com rigorosa cautela epistêmica: declarou que o SUAP não havia detalhado a aprovação no 1º período nem os nomes das disciplinas e emitiu preventivamente `PENDENCIA_DADOS_OU_DOCUMENTOS`.
- **Refinamento Implementado em [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts):** Enriqueceram-se os textos de `content[0].text` nas ferramentas `obter-dados-discente`, `consultar-regras-rod` e `consultar-calendario-academico` para incluir todos os indicadores do histórico acadêmico, a lista nominal das disciplinas matriculadas e a Dupla Camada Semântica (`dispositivo_literal` + `regra_operacional`) de cada artigo do ROD, além de mesclar os dados da sessão ativa do discente em `gerar-requerimento`.

### 3.4. Validação no Claude Desktop com Sessão Real do SUAP e Guardrails de Pós-Processamento (`D-039`)
Em rodadas subsequentes de validação interativa no Claude Desktop conectadas à conta real do pesquisador no SUAP (`202300XXXX`, 8º período, matriculado em `EMPREENDEDORISMO` e `TRABALHO DE CONCLUSÃO DE CURSO II` em `2026.2`, protocolo avaliado em `15/11/2026`), verificou-se o comportamento ponta a ponta em condições reais de produção:
1. **Cache em memória de 30s (`SuapHttp*`):** Segunda consulta a `consultar-calendario-academico` reduziu de `676 ms` para `97 ms` e `gerar-requerimento` executou em `126 ms`, mantendo aderência estrita aos tetos da Folha Única A4 (`350/250/350/700/350` caracteres);
2. **Coerência determinística em `regrasAuditadas` e ergonomia da View A4 ([`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts)):** Correções de pós-processamento para `ROD-TRANC-06` (`Art. 26, caput` marcado como `NAO_ATENDIDO` quando fora do prazo sem exceção comprovada), diferenciação visual entre `✕ NÃO ATENDIDO` e `✕ VEDADO` em [`A4PaperDocument.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx) e cobertura explícita das regras de Proficiência na [`RodAuditSidebar.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/RodAuditSidebar.tsx);
3. **Desacoplamento TCD vs. Produção e Higiene de `server.instructions` ([D-039](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md)):** As orientações interativas para o Claude Desktop permaneceram isoladas em `tcc-server/index.ts` (com `server.instructions` restrito à orquestração e ergonomia A4/HITL, sem duplicar artigos do ROD), preservando bit a bit o schema experimental `GerarRequerimentoTcdInputSchema` da Coleta Principal ($N=204$).

---

## 4. Artefatos Versionados e Conclusão do Teste 1

Os artefatos reais gerados tanto pela integração HTTP ao vivo com o SUAP quanto pelo fluxo interativo no Claude Desktop foram congelados e versionados em [`docs/experimento/artefatos/01-claude-desktop/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/):
- **Integração Real HTTP SUAP (`SuapHttp*DataProvider`):**
  - **Perfil Discente Real Validado (Zod + LGPD):** [`suap_real_perfil_validado.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/suap_real_perfil_validado.json)
  - **Calendário Acadêmico Real (`2026.2` ao vivo):** [`suap_real_calendario_validado.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/suap_real_calendario_validado.json)
  - **Requerimento e PDF A4 Emitidos com Dados Reais do SUAP:** [`requerimento_suap_real_trancamento.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/requerimento_suap_real_trancamento.json) e [`requerimento_suap_real_trancamento.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/requerimento_suap_real_trancamento.pdf)
- **Fluxo Interativo no Claude Desktop (MCP Apps + `POST /output/sync-pdf`):**
  - **JSON do Requerimento Gerado:** [`requerimento_claude_desktop_trancamento.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/requerimento_claude_desktop_trancamento.json)
  - **PDF Oficial A4 Sincronizado:** [`requerimento_claude_desktop_trancamento.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/requerimento_claude_desktop_trancamento.pdf)

O Teste 1 (Marco 1) cumpriu integralmente seu objetivo:
1. Comprovou em tempo real a integração completa do `tcc-server` (`SuapHttpAlunoDataProvider` + `SuapHttpCalendarioDataProvider` via `JWTAuth`) contra a API REST do SUAP de produção e a pertinência do tratamento de dados derivados ([D-017](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md)) e lacunares ([D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md));
2. Validou de ponta a ponta no Claude Desktop a execução das 4 ferramentas MCP, do prompt acadêmico `demonstracao-trancamento`, da renderização do MCP App (`painel-auditoria.html`) e da geração/sincronização do PDF A4 (`POST /output/sync-pdf`).
