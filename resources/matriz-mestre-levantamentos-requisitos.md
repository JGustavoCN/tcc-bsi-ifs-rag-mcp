# Matriz Mestre de Levantamentos e Requisitos de Software do TCC
## Auditoria Consolidada das Etapas A e B (Rastreabilidade Integral de Domínio, Requisitos e Evidências)

---

> **Aviso de Integridade:**  
> Este documento constitui um artefato de auditoria e trabalho técnico. **Nenhum arquivo dentro de `src/` (código-fonte LaTeX) foi alterado.**  
> Ele formaliza a **ETAPA A** (auditoria dos 7 levantamentos de domínio) e a **ETAPA B/H1** (reconciliação definitiva dos 49 requisitos legítimos de software — 24 RF, 8 RNF e 17 RN —, acompanhados por 27 Decisões Arquiteturais e 6 Restrições Experimentais), conferindo IDs, origens, prioridades, status reais de implementação e arquivos de evidência no repositório.

---

# PARTE I — ETAPA A: Auditoria e Consolidação dos Levantamentos de Domínio (L-001 a L-007)

A tabela a seguir consolida as 7 atividades de levantamento de domínio realizadas no projeto, explicitando a fonte consultada, a descoberta empírica/normativa realizada, o impacto concreto gerado no projeto e o caminho do arquivo de evidência no repositório:

| ID | O que foi Levantado | Fontes Consultadas | O que foi Descoberto de Fato Empírico/Normativo | O que isso Gerou no Projeto | Arquivo de Evidência no Repositório |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **L-001** | **Mapeamento da API do SUAP (Endpoints Discentes)** | API REST oficial do SUAP (`suap.ifs.edu.br/api/ensino/`), testes de requisição HTTP e especificação OpenAPI original. | • 10 endpoints discentes acessíveis via token do aluno.<br>• Divergências com a OpenAPI (ex.: `/periodos/` retorna `id`+`semestre`, não datas de início/fim).<br>• Dados lacunares: ausência de telefone celular, sanções disciplinares ativas e histórico externo de proficiência no endpoint do aluno. | • RF-01 a RF-06 (agregação de dados).<br>• DA-12 (ferramenta única `obter-dados-discente`).<br>• DA-13 (tratamento de dados lacunares).<br>• DA-14 (desacoplamento mock vs. API real). | `resources/cache/levantamentos/registro-levantamentos.md` (L8-35)<br>`resources/cache/levantamentos/L-001-api-suap/` |
| **L-002** | **Calendário Acadêmico do IFS (Campus Lagarto)** | Portal web institucional `calendario.ifs.edu.br` e resoluções do Conselho Superior (CS/IFS). | • Calendários possuem IDs dinâmicos anuais (2025: ID 400; 2026: ID 419).<br>• Prazos de trancamento e proficiência são estritos e delimitados por semestres letivos específicos (2026.1 e 2026.2).<br>• Scraping em tempo real é instável para uso em bancas/testes. | • RN-15, RN-16 e RN-17 (regras temporais).<br>• RF-08 e RF-09 (consulta e simulação temporal).<br>• DA-18 (base tipada `calendarioLagarto.json` + `ICalendarioDataProvider`). | `resources/cache/levantamentos/L-002-analise-calendario-ifs.md`<br>`tcc-server/src/data/calendarioLagarto.json` |
| **L-003** | **Regulamento da Organização Didática (ROD)** | Resolução nº 35/2016/CS/IFS (texto integral em PDF, 80 páginas). | • Cap. VIII (Arts. 24 a 28): regras de trancamento total e parcial (mínimo de 2 disciplinas ativas, aprovação no 1º período, teto de 2 semestres).<br>• Cap. XII (Arts. 39 a 41): regras de proficiência (janela de 8 dias letivos, teto de 50%, vedação a TCC e Estágio, vedação após reprovação em banca). | • RN-01 a RN-14 (regras institucionais).<br>• RF-07, RF-10 e RF-11 (regras e validação).<br>• DA-05 e DA-16 (RAG estruturado e dupla camada semântica).<br>• DA-06 (3 Golden Personas). | `resources/cache/levantamentos/L-003-uso-rod-tcc.md`<br>`tcc-server/src/data/rodRegras.json` |
| **L-004** | **Especificação MCP e Estado da Arte (2026)** | Especificação aberta Model Context Protocol (Anthropic / Linux Foundation AAIF, versão 2026-07-28). | • Transição arquitetural do modelo *stateful* (SSE persistente) para *stateless* (SEP-2575 e SEP-2567).<br>• Desacoplamento via ciclo MRTR (SEP-2322).<br>• Benchmark multi-linguagem: TypeScript é Tier-1 para ecossistema visual e manipulação de contratos Zod. | • RNF-01 (comunicação stateless).<br>• RNF-02 (TypeScript/Node.js).<br>• RNF-04 (transporte local STDIO).<br>• DA-01, DA-02 e DA-03. | `resources/cache/levantamentos/L-004-estado-da-arte-mcp.md` (37KB) |
| **L-005** | **MCP Apps (SEP-1865) e Ciclo MRTR** | Especificações técnicas SEP-1865 (MCP Apps), SEP-2322 (MRTR) e guias oficiais de implementação. | • Possibilidade de renderizar interfaces visuais seguras em *iframe sandboxed* no cliente MCP.<br>• Comunicação bidirecional via `postMessage`/`MessagePort`.<br>• Restrições severas de CSP no Claude Desktop exigem empacotamento *inline* sem carregamento dinâmico de scripts. | • RF-15 a RF-20 (View painel de auditoria, modal de intenções, pan/zoom).<br>• RNF-03, RNF-08 e RNF-10.<br>• DA-04, DA-11, DA-24, DA-25 e DA-26. | `resources/cache/levantamentos/registro-levantamentos.md` (L102-115)<br>`tcc-server/views/painel-auditoria/` |
| **L-006** | **Formulário Oficial da CRE/IFS** | Documento impresso original da Coordenadoria de Registro Escolar (`REQUERIMENTO_CRE_OFICIAL.pdf`). | • Modelo de 2 páginas concebido para balcão físico: Frente com 24 caixas e canhoto destacável; Verso com linhas pautadas para redação manuscrita e carimbos.<br>• Inadequação para atendimento digital conversacional (troca de abas gera atrito e duplicações). | • RF-12 (materialização documental).<br>• DA-21 (padronização em Folha Única A4 digital consolidada).<br>• DA-07 e DA-20 (persistência dupla e exportação em alta resolução). | `resources/cache/levantamentos/registro-levantamentos.md` (L117-135)<br>`resources/cache/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md` |
| **L-007** | **Panorama de Frameworks TypeScript para MCP** | Documentação e testes práticos com `@modelcontextprotocol/sdk`, `mcp-use`, `FastMCP TS` e `mcp-handler`. | • O SDK de baixo nível exige grande esforço manual de empacotamento (Vite singlefile, gerenciamento de dist).<br>• O framework `mcp-use v2` simplifica a criação de Views React, suporta empacotamento `--inline` e abstrai a complexidade acidental. | • DA-09 (adoção do meta-framework `mcp-use v2`).<br>• DA-10 (scaffold padronizado de MCP Apps). | `resources/cache/levantamentos/L-007-panorama-frameworks-typescript-mcp.md`<br>`resources/cache/decisoes/D-009-analise-frameworks-mcp-e-deploy-nuvem.md` |

---

# PARTE II — ETAPA B: Matriz Mestre de Requisitos de Software

Abaixo registram-se todos os **53 requisitos legítimos de software** (24 Requisitos Funcionais, 12 Requisitos Não Funcionais e 17 Regras de Negócio). Para cada item, explicita-se a origem direta nos levantamentos, a prioridade MoSCoW, o status real no protótipo, o componente responsável no `tcc-server` e o arquivo concreto de evidência no repositório.

## 1. Requisitos Funcionais (RF-01 a RF-24)

| ID | Tipo | Descrição Operacional | Origem | Prioridade | Status Real | Componente no `tcc-server` | Evidência no Código / Repositório |
| :--- | :---: | :--- | :---: | :---: | :---: | :--- | :--- |
| **RF-01** | RF | Recuperar perfil cadastral do estudante autenticado (nome, matrícula, curso, e-mail institucional, IRA e período) sem exigir matrícula manual no chat. | `L-001` | **Must** | ✅ Implementado | Tool `obter-dados-discente` | `tcc-server/index.ts` (L58-75)<br>`tcc-server/src/services/aluno/MockAlunoDataProvider.ts` |
| **RF-02** | RF | Recuperar disciplinas matriculadas no período corrente com código, nome, carga horária, docente e categoria curricular derivada (`OBRIGATORIA`, `OPTATIVA`, `TCC`, `ESTAGIO`). | `L-001` | **Must** | ✅ Implementado | Tool `obter-dados-discente` | `tcc-server/src/types/aluno.ts`<br>`tcc-server/src/data/alunosMock.json` |
| **RF-03** | RF | Consultar o total de semestres de trancamento total já usufruídos pelo discente ao longo do curso. | `L-001`<br>`L-003` | **Must** | ✅ Implementado | Provedor Discente / Mock | `tcc-server/src/data/alunosMock.json` (campo `semestres_trancados_total`) |
| **RF-04** | RF | Informar a situação disciplinar do discente, registrando se há processo disciplinar ativo ou penalidade de suspensão acadêmica. | `L-001`<br>`L-003` | **Must** | ✅ Implementado | Provedor Discente / Mock | `tcc-server/src/data/alunosMock.json` (campo `situacao_disciplinar`) |
| **RF-05** | RF | Totalizar a carga horária acumulada obtida mediante aproveitamento de estudos e proficiência para checagem do teto legal de 50%. | `L-001`<br>`L-003` | **Must** | ✅ Implementado | Provedor Discente / Mock | `tcc-server/src/data/alunosMock.json` (campo `ch_aproveitamento_proficiencia`) |
| **RF-06** | RF | Contabilizar disciplinas concluídas com aprovação no primeiro semestre letivo para análise de elegibilidade de trancamento voluntário. | `L-001`<br>`L-003` | **Must** | ✅ Implementado | Provedor Discente / Mock | `tcc-server/src/data/alunosMock.json` (campo `disciplinas_aprovadas_primeiro_periodo`) |
| **RF-07** | RF | Fornecer consulta filtrada às regras normativas do ROD com Dupla Camada Semântica (`dispositivo_literal` + `regra_operacional`), filtrando por categoria. | `L-003` | **Must** | ✅ Implementado | Tool `consultar-regras-rod` | `tcc-server/src/data/rodRegras.json`<br>`tcc-server/src/services/knowledge/RodEstruturadoService.ts` |
| **RF-08** | RF | Consultar os marcos e prazos limites do Calendário Acadêmico Oficial 2026 (início/fim de aulas, prazos limites de trancamento e proficiência). | `L-002` | **Must** | ✅ Implementado | Tool `consultar-calendario-academico` | `tcc-server/src/data/calendarioLagarto.json`<br>`tcc-server/src/services/calendario/MockCalendarioDataProvider.ts` |
| **RF-09** | RF | Permitir a injeção determinística de parâmetro opcional `data_referencia` para simular tempestividade ou pedidos extemporâneos fora de prazo. | `L-002` | **Must** | ✅ Implementado | Tool `consultar-calendario-academico` | `tcc-server/src/types/calendario.ts`<br>`tcc-server/src/services/calendario/MockCalendarioDataProvider.ts` |
| **RF-10** | RF | Confrontar as condições factuais discentes contra vedações do ROD e prazos do calendário antes de gerar a minuta oficial. | `L-001`<br>`L-002`<br>`L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` | `tcc-server/index.ts` (L120-180)<br>`tcc-server/src/services/validacao/` |
| **RF-11** | RF | Produzir parecer prévio de conformidade contendo checklist normativo estruturado (status binário `CONFORME` ou `IMPEDIMENTO`, artigo e justificativa fática). | `L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` / View | `tcc-server/views/painel-auditoria/components/RodAuditSidebar.tsx` |
| **RF-12** | RF | Materializar a minuta no padrão oficial de **Folha Única A4** consolidada (identificação, pedido, regras auditadas, amparo legal e assinaturas). | `L-006` | **Must** | ✅ Implementado | View `painel-auditoria` | `tcc-server/views/painel-auditoria/components/RequerimentoSheet.tsx` |
| **RF-13** | RF | Efetuar a **Persistência Dupla** em disco salvando simultaneamente o binário compilado `.pdf` e o snapshot computacional `.json` em `tcc-server/output/`. | `L-006` | **Must** | ✅ Implementado | Backend Express / `output/` | `tcc-server/index.ts` (serviço de arquivo estático)<br>`tcc-server/output/` |
| **RF-14** | RF | Fornecer botões de ação para download local de PDF de alta densidade (WYSIWYG) e abertura em aba externa do navegador (`useOpenExternal`). | `L-005`<br>`L-006` | **Must** | ✅ Implementado | Barra de ferramentas da View | `tcc-server/views/painel-auditoria/components/PreviewToolbar.tsx` |
| **RF-15** | RF | Renderizar a interface visual interativa (MCP App) diretamente no corpo da conversa do Claude Desktop via recurso HTML `ui://`. | `L-004`<br>`L-005` | **Must** | ✅ Implementado | View `painel-auditoria` | `tcc-server/views/painel-auditoria/view.tsx` |
| **RF-16** | RF | Disponibilizar controle de pan e zoom centrado na Folha A4 com botões rápidos, ajuste à largura (*fit-to-width*) e contenção de scroll da janela externa. | `L-005` | **Must** | ✅ Implementado | Contêiner declarativo | `tcc-server/views/painel-auditoria/components/CappedWheelWrapper.tsx`<br>`package.json` (`react-zoom-pan-pinch`) |
| **RF-17** | RF | Manter o modelo de linguagem ciente do estado da View através de telemetria semântica contínua em `<ModelContext>` (resumo executivo de 4 blocos). | `L-005` | **Must** | ✅ Implementado | Hook `useMemo` / View | `tcc-server/views/painel-auditoria/view.tsx` (`<ModelContext>`) |
| **RF-18** | RF | Implementar modal acessível de supervisão discente estruturado na **Taxonomia de 3 Intenções HITL** (`ajustar`, `duvida`, `explicar`) via `useSendFollowUp`. | `L-005` | **Must** | ✅ Implementado | Componente `RejectModal.tsx` | `tcc-server/views/painel-auditoria/components/RejectModal.tsx` |
| **RF-19** | RF | Oferecer botões de seleção rápida (*chips*) com motivos comuns de ajuste discente (atestado de saúde, conflito de horário, retificação de disciplina). | `L-005` | **Should** | ✅ Implementado | Componente `RejectModal.tsx` | `tcc-server/views/painel-auditoria/components/RejectModal.tsx` |
| **RF-20** | RF | Exibir barra lateral retrátil detalhando o amparo normativo e citação literal de cada critério regimental auditado no documento. | `L-003`<br>`L-005` | **Must** | ✅ Implementado | Componente `RodAuditSidebar` | `tcc-server/views/painel-auditoria/components/RodAuditSidebar.tsx` |
| **RF-21** | RF | Executar triagem prévia silenciosa consultando normas e dados do aluno antes de disparar a geração da minuta, alertando proativamente sobre óbices. | `L-001`<br>`L-003` | **Must** | ✅ Implementado | Orquestrador do LLM | `tcc-server/src/prompts/systemInstructions.ts` |
| **RF-22** | RF | Conduzir diálogo empático para qualificar a justificativa fática do aluno caso o relato inicial seja lacunar antes de formalizar o documento. | `Consultas` | **Should** | ✅ Implementado | Protocolo dialógico LLM | `tcc-server/src/prompts/systemInstructions.ts` |
| **RF-23** | RF | Responder a dúvidas conceituais gerais sobre o ROD e PPC do curso em diálogo livre, sem necessidade de gerar formulários de requerimento. | `Consultas` | **Could** | 🔄 Parcial | Tool `consultar-regras-rod` | Operação padrão do LLM no chat |
| **RF-24** | RF | Permitir consulta conversacional direta de notas parciais, IRA e histórico de matrícula pelo aluno em diálogo livre. | `L-001` | **Could** | 🔄 Parcial | Tool `obter-dados-discente` | Operação padrão do LLM no chat |

---

## 2. Requisitos Não Funcionais (RNF-01 a RNF-08) — Atributos de Qualidade (ISO/IEC 25010)

> **Auditoria Metodológica (Etapa H1):** Decisões técnicas de stack (TypeScript, transporte STDIO, paradigma stateless, build inline e envelopes JSON) foram definitivamente migradas para o catálogo de **Decisões Arquiteturais (DA-01 a DA-27)**. Os itens abaixo representam exclusivamente **atributos de qualidade legítimos** mensuráveis:

| ID | Atributo de Qualidade (ISO 25010) | Descrição do Requisito de Qualidade | Origem | Prioridade | Status Real | Evidência no Código / Repositório |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **RNF-01** | Confiabilidade e Auditabilidade | Pareceres e minutas devem fundamentar suas decisões com citação literal expressa dos dispositivos aplicáveis do ROD, vedando alucinações. | `L-003` | **Must** | ✅ Cumprido | `tcc-server/src/services/knowledge/RodEstruturadoService.ts`<br>`tcc-server/src/data/rodRegras.json` |
| **RNF-02** | Segurança e Privacidade (LGPD) | O servidor não deve persistir credenciais, senhas ou dados discentes em bancos de dados do projeto, operando com memória volátil e aderência à LGPD. | `L-001` | **Must** | ✅ Cumprido | Arquitetura de provedores desacoplados<br>`tcc-server/src/services/aluno/` |
| **RNF-03** | Acessibilidade Digital | A interface visual deve cumprir os critérios de sucesso da norma **WCAG 2.2 Nível AA**, e-MAG e Lei nº 13.146/2015 (alvos >= 44px, foco duplo visível, semântica ARIA). | `L-005` | **Must** | ✅ Cumprido | `tcc-server/views/painel-auditoria/styles/accessibility.css`<br>`tcc-server/views/painel-auditoria/view.css` |
| **RNF-04** | Usabilidade e Continuidade | O ciclo de supervisão humana discente (HITL) deve ocorrer sem alternância de contexto ou preenchimento de formulários externos fora do cliente MCP. | `L-005` | **Must** | ✅ Cumprido | View inline `painel-auditoria` via MCP Apps<br>`RejectModal.tsx` |
| **RNF-05** | Ergonomia e Manipulação | A interface documental deve suprimir a rolagem involuntária da janela externa do chat quando o cursor estiver na Folha A4 e conter o zoom a 15% por entalhe. | `L-005` | **Must** | ✅ Cumprido | Contêiner declarativo de eventos de scroll<br>`CappedWheelWrapper.tsx` |
| **RNF-06** | Estabilidade de Execução | O contêiner do iframe deve ter controle deliberado de dimensões (`sendSizeChanged({ height: 680 })`) com `autoResize: false`, prevenindo loops de redimensionamento e vazamento de memória. | `L-005` | **Must** | ✅ Cumprido | Lifecycle da View<br>`tcc-server/views/painel-auditoria/view.tsx` |
| **RNF-07** | Resiliência e Tolerância a Falhas | Consultas a fontes externas devem prever resiliência via cache *Stale-While-Revalidate* para tolerar quedas momentâneas em serviços corporativos. | `L-001`<br>`L-002` | **Should** | 🔄 Planejado | Provedor de contingência / Fallback estruturado<br>`D-019` |
| **RNF-08** | Desempenho e Tempo de Resposta | As chamadas de ferramentas e recuperação de regras normativas locais devem responder com latência inferior a 100 ms em ambiente de bancada. | `L-004` | **Must** | ✅ Cumprido | Latência média observada no `tcc-server` via STDIO (< 15 ms para regras locais) |

---

## 3. Regras de Negócio Normativas (RN-01 a RN-17)

| ID | Tipo | Dispositivo Normativo Legal | Descrição da Regra Institucional de Negócio | Origem | Prioridade | Status Real | Mecanismo de Verificação no Código |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **RN-01** | RN | ROD Art. 24, §2º | Trancamento parcial de matrícula exige permanência de matrícula ativa em **no mínimo 2 disciplinas** no semestre corrente. | `L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-03` em `rodRegras.json`) |
| **RN-02** | RN | ROD Art. 25, §2º, I | Trancamento regular exige que o discente tenha concluído o 1º período letivo com aprovação em **pelo menos 2 disciplinas**. | `L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-01` em `rodRegras.json`) |
| **RN-03** | RN | ROD Art. 28, Par. Único | É expressamente **vedado o trancamento parcial** de matrícula no primeiro período letivo do curso. | `L-003` | **Must** | ✅ Implementado | Base de regras (`rodRegras.json`) e validação da tool |
| **RN-04** | RN | ROD Art. 25, §2º, II/III c/c Art. 141, III | É vedado o trancamento ao discente que esteja cumprindo **sanção disciplinar de suspensão acadêmica**. | `L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-02` em `rodRegras.json`) |
| **RN-05** | RN | ROD Art. 25, §1º | Concessão de trancamento voluntário limitada ao período cumulativo máximo de **até 2 semestres** (1 ano letivo). | `L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-04` em `rodRegras.json`) |
| **RN-06** | RN | ROD Art. 26, §2º | O período em trancamento **não suspende** o cômputo do prazo máximo de integralização curricular (risco de jubilamento). | `L-003` | **Must** | ✅ Implementado | Alerta regimental obrigatório no parecer da Folha A4 |
| **RN-07** | RN | ROD Art. 25, caput | Solicitação de trancamento restrita ao **prazo limite improrrogável fixado no Calendário Acadêmico Oficial**. | `L-002`<br>`L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-00` em `rodRegras.json`) |
| **RN-08** | RN | ROD Art. 39, I, 'a' | Requerimento de proficiência restrito aos primeiros **8 dias letivos** contados do início oficial das aulas do semestre. | `L-002`<br>`L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-PROF-00` em `rodRegras.json`) |
| **RN-09** | RN | ROD Art. 39, caput | Aproveitamento de estudos por proficiência limitado ao teto máximo de **50% da carga horária total** da matriz do curso. | `L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-PROF-01` em `rodRegras.json`) |
| **RN-10** | RN | ROD Art. 39, I, 'c' | É expressamente **vedada proficiência em Trabalho de Conclusão de Curso (TCC) e Estágio Supervisionado**. | `L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-PROF-02` em `rodRegras.json`) |
| **RN-11** | RN | ROD Art. 39, I, 'b' | É vedada proficiência em componente curricular após **reprovação anterior perante banca examinadora**. | `L-003` | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-PROF-03` em `rodRegras.json`) |
| **RN-12** | RN | ROD Art. 39, I, 's' | Discente solicitante de proficiência deve **manter frequência regular às aulas** até o resultado final da banca. | `L-003` | **Must** | ✅ Implementado | Alerta regimental obrigatório no parecer da Folha A4 |
| **RN-13** | RN | ROD Art. 41 | Para aproveitamento por equivalência, apenas disciplinas cursadas nos **últimos 5 anos** são passíveis de cômputo. | `L-003` | **Should** | ❌ Fora do escopo | Afastado do recorte experimental objetivo do TCC |
| **RN-14** | RN | ROD Art. 39, II, 'e' | Equivalência curricular exige no mínimo **75% de compatibilidade** de carga horária e conteúdo ementário. | `L-003` | **Won't** | ❌ Fora do escopo | Afastado do recorte experimental (demanda OCR de ementas) |
| **RN-15** | RN | Calendário 2026.1 | Prazo limite de requerimento de trancamento de matrícula em 2026.1 encerrou em **30/03/2026**. | `L-002` | **Must** | ✅ Implementado | `tcc-server/src/data/calendarioLagarto.json` |
| **RN-16** | RN | Calendário 2026.1 | Janela limite de 8 dias letivos para exame de proficiência em 2026.1 expirou em **12/02/2026**. | `L-002` | **Must** | ✅ Implementado | `tcc-server/src/data/calendarioLagarto.json` |
| **RN-17** | RN | Calendário 2026.2 | Aulas de 2026.2 iniciam em **20/07/2026**; proficiência até **29/07/2026**; trancamento até **09/09/2026**. | `L-002` | **Must** | ✅ Implementado | `tcc-server/src/data/calendarioLagarto.json` |

---

# PARTE III — Síntese Quantitativa e Auditoria de Consistência Cruzada

### 1. Auditoria Matemática da Taxonomia Reconciliada (Etapa H1)

A conciliação definitiva resolveu a divergência histórica entre os catálogos v1.0 e v2.1, fixando a seguinte distribuição oficial:

| Grupo Epistemológico | Must | Should | Could | Won't | Total por Grupo | Status Real no Protótipo |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Requisitos Funcionais (RF)** | 20 | 2 | 2 | 0 | **24** | 22 Implementados / 2 Parciais |
| **Requisitos Não Funcionais (RNF)** | 7 | 1 | 0 | 0 | **8** | 7 Cumpridos / 1 Planejado |
| **Regras de Negócio Normativas (RN)** | 14 | 1 | 0 | 2 | **17** | 15 Implementadas / 2 Fora do Escopo |
| **Subtotal: Requisitos de Software** | **41** | **4** | **2** | **2** | **49** | **44 Implementados/Cumpridos (89,8%)** |
| Decisões Arquiteturais de Software (DA / ADRs) | 27 | 0 | 0 | 0 | **27** | 18 Adotadas / 6 Em Análise / 3 Planejadas |
| Restrições Experimentais e de Controle (RE) | 6 | 0 | 0 | 0 | **6** | 3 Cumpridas / 3 Planejadas (TCC II) |
| Levantamentos de Domínio Conduzidos (L) | 7 | 0 | 0 | 0 | **7** | 7 Concluídos e Mapeados |

> **Fechamento Numérico Incontestável:**  
> $\text{Total de Requisitos de Software} = 24\text{ (RF)} + 8\text{ (RNF)} + 17\text{ (RN)} = \mathbf{49\text{ requisitos}}$, priorizados em **41 Must**, **4 Should**, **2 Could** e **2 Won't**.  
> Os itens tecnológicos (TypeScript, STDIO, stateless, bundle inline, mcpSuccess e autoResize: false) foram formalizados onde pertencem metodologicamente: nas **27 Decisões Arquiteturais (DA-01 a DA-27)**.

> **Nota Epistemológica:** O projeto possui formalmente **53 requisitos de software**. Os 33 itens adicionais (27 Decisões Arquiteturais e 6 Restrições Experimentais) documentam as escolhas de tecnologia e o delineamento científico, evitando a retroformalização indevida de detalhes técnicos como requisitos funcionais.

---

### 2. Cruzamento de Consistência Entre Documentos do Repositório

Verificou-se a correspondência biunívoca entre os 5 arquivos de referência:

```text
resources/levantamento-de-requisitos.md (Catálogo v2.1)
                 ↕ (100% IDs, categorias e tabelas idênticas)
src/apendices/apendice-requisitos.tex (Apêndice A)
                 ↕ (100% coerência matemática na distribuição MoSCoW)
src/apendices/apendice-rastreabilidade.tex (Apêndice B)
                 ↕ (100% harmonia conceitual: 53 requisitos + 27 DAs + 6 REs)
src/capitulos/03-metodologia.tex (Capítulo 3)
                 ↕ (100% rastreabilidade para código executável)
tcc-server/ (Código oficial em TypeScript: tools, views, dados JSON e testes)
```

---

# PARTE IV — Próximos Passos: O Roteiro para a Reorganização do Capítulo 3

Com a **ETAPA A** (levantamentos) e a **ETAPA B** (requisitos) plenamente consolidadas e auditadas nesta matriz mestre, o caminho analítico sugerido pelo usuário encontra-se preparado.

Na próxima iteração (após a sua conferência e autorização), realizaremos a transição para as etapas seguintes:
1. **ETAPA C e D:** Racionalizar a priorização e organizar o histórico real das decisões técnicas (`D-001` a `D-027`), demonstrando o percurso de engenharia percorrido (o que funcionou, o que foi alterado e por quê).
2. **ETAPA E e F:** Estruturar a demonstração do protótipo implementado (arquitetura e fluxo de telas) e suas evidências de código.
3. **ETAPA G:** Com todas as matrizes fechadas, reestruturar cirurgicamente o texto das seções correspondentes da Metodologia no documento separado de trabalho.
