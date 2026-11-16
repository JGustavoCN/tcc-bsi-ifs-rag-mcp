# Registro de Levantamentos

> **Documento vivo.** Levantamentos são atividades de pesquisa e caracterização de infraestrutura que não são decisões nem PoCs.
> Eles alimentam decisões e implementações futuras.

---

## Mapa Estrutural e Nomenclatura de `docs/levantamentos/`

Todos os levantamentos seguem sequência numérica única sem lacunas (**`L-001` a `L-009`**) em padrão *ASCII kebab-case*, acompanhados pelo índice mestre (`registro-levantamentos.md`) e pelos três arquivos da suíte modular de requisitos `v3.0`:

| Identificador / Grupo | Artefato / Localização | Papel no Repositório e no TCC |
| :--- | :--- | :--- |
| **`registro-levantamentos.md`** | [`registro-levantamentos.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/registro-levantamentos.md) | Índice mestre desta pasta (espelha `registro-decisoes.md` e `registro-testes.md`). |
| **`L-001`** *(API SUAP)* | [`L-001-api-suap/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md) | Catálogo de endpoints estudantis do SUAP (`mapeamento-endpoints-estudante.md` + `endpoints/`). |
| **`L-002`** *(Calendário)* | [`L-002-analise-calendario-ifs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md) | Evolução de web scraping para rota nativa `/api/ensino/meu-calendario-academico/`. |
| **`L-003`** *(Normas ROD)* | [`L-003-uso-rod-tcc.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-003-uso-rod-tcc.md) | Extração de Arts. 24–28 e 39–41 do ROD para os estudos de caso. |
| **`L-004`** *(Spec MCP)* | [`L-004-estado-da-arte-mcp.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-004-estado-da-arte-mcp.md) | Panorama técnico MCP 2026 (*stateless*, STDIO vs. HTTP, benchmark de linguagens, SMCP). |
| **`L-005`** *(MCP Apps / MRTR)* | [`L-005-mcp-apps-e-mrtr.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-005-mcp-apps-e-mrtr.md) | Síntese e rastreabilidade de SEP-1865 e SEP-2322 (originais em [`docs/referencias-externas/`](file:///c:/Projetos/react/mcp-tcc/docs/referencias-externas/SEP-1865-mcp-apps.md)). |
| **`L-006`** *(Formulário CRE)* | [`L-006-formulario-oficial-cre.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-006-formulario-oficial-cre.md) | Anatomia do modelo oficial de 2 páginas ([`REQUERIMENTO_CRE_OFICIAL.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf)) vs. Folha Única A4 (`D-021`). |
| **`L-007`** *(Frameworks TS)* | [`L-007-panorama-frameworks-typescript-mcp.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-007-panorama-frameworks-typescript-mcp.md) | Comparativo entre `@modelcontextprotocol/sdk`, `mcp-use v2`, `FastMCP` e `mcp-handler`. |
| **`L-008`** *(GenAI / Gemini 3)* | [`L-008-genai/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/README.md) | Parâmetros Gemini 3 (`L-008.1`), cotas Free Tier (`L-008.2`) e segregação B2C/API (`L-008.3`). |
| **`L-009`** *(Entrevista BSI/CRE)* | [`L-009-entrevista-coordenacao-bsi-cre.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md) | Entrevista despadronizada focalizada com coordenação de BSI e CRE (anonimizada LGPD). |
| **Suíte de Requisitos `v3.0`** | [`levantamento-de-requisitos.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md), [`catalogo-regras-negocio.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/catalogo-regras-negocio.md), [`matriz-rastreabilidade-e-adrs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/matriz-rastreabilidade-e-adrs.md) | Especificação mestre (`12 RF` + `8 RNF` + `OUT-01..05`), regras `ROD`/`RN-TEMP-01` e RTM bidirecional com `39` ADRs + `RE-01..06`. |

---

## L-001 — Mapeamento da API do SUAP (Endpoints do Estudante)

**Status:** ✅ Concluído  
**Data:** Agosto de 2026

**Descrição:**
Levantamento e classificação dos endpoints da API REST do SUAP acessíveis pelo token do próprio estudante, focando no escopo acadêmico individual.

**O que foi mapeado:**
- 11 endpoints estudantis categorizados por módulo no guia geral (`mapeamento-endpoints-estudante.md`) e catálogo detalhado em `endpoints/`: perfil acadêmico, histórico, boletim, avaliações, horários, aulas, entregas, grade, programas sociais e comunicações.
- Para cada endpoint: dados retornados, campos úteis e estratégia de cruzamento determinístico com o ROD e PPC (`D-017`).
- 3 casos de uso propostos no mapeamento original: simulador de aprovação, auditor de atividades complementares e recomendador de matrícula.

**Divergências documentadas:**
- Formato real vs. documentação OpenAPI (ex: `/api/ensino/periodos/` retorna `id`+`semestre` ao invés de `data_inicio`+`data_fim`).
- SUAP implementado no IFS apenas em 2025; períodos anteriores (2023-2024) podem ter dados incompletos vindos do SIGAA.

**Consequência:**
Os mocks do protótipo experimental foram modelados com base nos esquemas reais descobertos neste levantamento.

**Artefatos existentes no projeto:**
- `docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md` (visão geral + casos de uso)
- `docs/levantamentos/L-001-api-suap/endpoints/` (documentação detalhada por endpoint)
- `legacy/antigo-mcp-suap/archive/test_api_suap.md` (testes práticos contra a API real)
- `legacy/antigo-mcp-suap/archive/openapi.json` (spec OpenAPI original do SUAP)

---

## L-002 — Calendário Acadêmico do IFS

**Status:** ✅ Concluído (Atualizado com Rota Nativa SUAP)  
**Data Inicial:** 12 de agosto de 2026 | **Atualização Crítica:** Outubro de 2026

**Descrição:**
Levantamento exploratório e evolução da integração do calendário acadêmico para o Campus Lagarto (Graduação). Inicialmente projetado como web scraping contra `calendario.ifs.edu.br` devido à ausência de rotas na API, o estudo evoluiu para a validação empírica da nova rota oficial nativa do SUAP (`/api/ensino/meu-calendario-academico/`).

**O que foi descoberto e consolidado:**
- **Histórico do Scraping:** O portal web expunha IDs dinâmicos anuais (2025: 400, 2026: 419) e eventos diários em inputs HTML ocultos (`.evento-para-edicao-hidden-json`).
- **Problemas Práticos:** Durante a fase de testes e planejamento, o portal `calendario.ifs.edu.br` sofreu instabilidades e quedas frequentes de servidor (*downtimes*), evidenciando a fragilidade de depender de "gambiarras" de scraping para validações acadêmicas críticas.
- **Avanço Institucional do IFS:** O IFS disponibilizou a rota oficial `/api/ensino/meu-calendario-academico/{ano}/{periodo_letivo}/`, eliminando a necessidade de scrapers para checagem do ROD.
- **Comparativo de Granularidade:** A API entrega com precisão absoluta os marcos regulatórios do ROD (`data_fim_trancamento`, `data_fim_certificacao`, etapas bimestrais e prova final), mas não lista feriados municipais dia a dia (que o site exibia).
- **Proposta de Evolução:** Recomenda-se à TI do IFS expor também o array de microeventos e feriados na API para extinguir 100% de qualquer necessidade residual de scraping.

**Consequência:**
A decisão [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) adota os dados oficiais comprovados pela API real, mantendo a base canônica `calendarioLagarto.json` sincronizada com as datas reais de 2026.1 (início em 09/03/2026, trancamento até 08/04/2026).

**Artefato existente:**
- `docs/levantamentos/L-002-analise-calendario-ifs.md` (Relatório Técnico Completo)

---

## L-003 — Regulamento da Organização Didática (ROD)

**Status:** ✅ Concluído  
**Data:** 12 de agosto de 2026

**Descrição:**
Mapeamento e estruturação das regras normativas da Resolução nº 35/2016/CS/IFS (ROD) relevantes para os dois estudos de caso do TCC: **Trancamento de Matrícula** (Cap. VIII, Arts. 24-28) e **Exame de Proficiência / Equivalência** (Cap. XII, Arts. 39-41).

**O que foi mapeado:**
- Regras de elegibilidade, vedações e prazos para cada estudo de caso.
- Cruzamento de cada item normativo com a integração técnica (qual dado vem do RAG, qual vem do MCP).
- 3 cenários de teste derivados do ROD para compor o Golden Dataset.
- Diagrama de sequência do fluxo completo MCP + RAG para trancamento parcial.

**Consequência:**
- As regras mapeadas fundamentam os objetos em `legacy/poc-mcp-server/src/knowledge/rodNormas.ts`.
- Os 3 cenários de teste derivados (trancamento no 1º semestre, trancamento que viola mínimo de disciplinas, proficiência em TCC) fundamentam as 3 Golden Personas em `legacy/poc-mcp-server/src/mocks/alunosMock.ts`.

**Artefatos existentes:**
- `docs/levantamentos/L-003-uso-rod-tcc.md`
- `docs/institucional/normas/ROD-Resolucao-35-2016-CS-IFS.pdf` (PDF original)

---

## L-004 — Especificação MCP e Estado da Arte (2026)

**Status:** ✅ Concluído

**Descrição:**
Levantamento exaustivo do ecossistema MCP em agosto de 2026: evolução arquitetural, trade-offs de linguagens, modelos de segurança (SMCP), mecanismos de transporte, e referencial teórico para fundamentação acadêmica.

**O que foi coberto:**
- Evolução stateful → stateless (SEP-2575, SEP-2567, SEP-2322, SEP-2260, SEP-2243, SEP-2549, SEP-414).
- Benchmark comparativo Go vs. TypeScript vs. Python vs. Java.
- Análise STDIO vs. HTTP Streamable vs. CLI.
- Segurança: Supply Chain, Tool Poisoning, Shadowing, SMCP.
- Governança: Anthropic → AAIF/Linux Foundation.
- Referências para fundamentação acadêmica do TCC.

**Artefato existente:**
- `docs/levantamentos/L-004-estado-da-arte-mcp.md` (37KB — relatório exaustivo em documento único)

---

## L-005 — MCP Apps (SEP-1865) e MRTR

**Status:** ✅ Concluído

**Descrição:**
Levantamento das especificações SEP-1865 (MCP Apps) e MRTR (Multi Round-Trip Requests), incluindo a documentação oficial de como construir MCP Apps.

**Artefatos existentes:**
- [`docs/levantamentos/L-005-mcp-apps-e-mrtr.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-005-mcp-apps-e-mrtr.md) *(síntese e rastreabilidade)*
- `docs/referencias-externas/SEP-1865-mcp-apps.md` (60KB — spec completa)
- `docs/referencias-externas/SEP-2322-mrtr.md` (14KB — spec MRTR)
- `docs/referencias-externas/guia-build-mcp-app.md` (21KB — guia oficial "Build an MCP App")
- `docs/referencias-externas/guia-create-mcp-app.md` (8KB)

---

## L-006 — Formulário Oficial da CRE/IFS

**Status:** ✅ Concluído

**Descrição:**
Levantamento da estrutura do formulário oficial de requerimento da Coordenadoria de Registro Escolar do IFS (modelo de 2 páginas).

**O que foi analisado:**
- Estrutura do PDF: identificação do discente, checkboxes de tipos de requerimento, campo de justificativa, despacho.
- Campos que podem ser preenchidos automaticamente via dados do MCP/SUAP.
- Debug da estrutura interna do PDF para uso com `pdf-lib`.

**Artefatos existentes:**
- [`docs/levantamentos/L-006-formulario-oficial-cre.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-006-formulario-oficial-cre.md) *(ficha técnica e mapeamento SUAP/CRE)*
- `docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf` (formulário original)
- `legacy/antigo-mcp-suap/archive/debug_pdf.py`, `pdf_debug.txt`
- `docs/arquitetura/spec-poc-tcc.md` (seção 3, modelagem estrutural do documento)

---

## L-007 — Panorama de Frameworks TypeScript para MCP

**Status:** ✅ Concluído  
**Data:** Setembro de 2026

**Descrição:**
Análise comparativa detalhada de quatro frameworks TypeScript para servidores MCP: SDK Oficial (`@modelcontextprotocol/sdk`), `mcp-use`, `FastMCP TypeScript` e `mcp-handler`.

**Artefato existente:**
- `docs/levantamentos/L-007-panorama-frameworks-typescript-mcp.md`

---

## L-008 — Levantamento Técnico de GenAI: Modelos Gemini 3, SDK `@google/genai` e Governança do Free Tier

**Status:** ✅ Concluído (Homologado no Marco 2)  
**Data:** 10 de Novembro de 2026

**Descrição:**
Levantamento técnico e empírico sobre a depreciação do Gemini 2.5, a parametrização da família Gemini 3 na SDK `@google/genai` (`v2.32.0`) e o mapeamento de cotas do Free Tier do Google AI Studio para viabilizar a Coleta Principal ($N=204$ ensaios, correspondendo a 410–550 requisições HTTP) com custo financeiro R$ 0,00.

**O que foi apurado e consolidado:**
- **Parâmetros Estocásticos e Contratos (`L-008.1`):** Comprovação empírica de que `temperature: 0.0` gera erro `400 Bad Request` no Gemini 3, substituído por `thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }`, `seed: 42`, `store: false` e geração automática de schemas via `z.toJSONSchema()` (`parametersJsonSchema`).
- **Limites do Free Tier e Escolha do Modelo Invariante (`L-008.2`):** `gemini-3.5-flash-lite` oferece **500 RPD / 15 RPM** (concluindo $N=204$ em 1 a 2 dias), enquanto `gemini-3.6-flash` limita-se a **20 RPD / 15 RPM** (o que exigiria ~25–27 dias).
- **Segregação Contratual B2C vs. API (`L-008.3`):** Demonstração de que a assinatura de consumidor "Google AI Pro para Estudantes" não altera limites da Developer API, ratificando o uso estrito do Free Tier oficial.

**Evidências e Artefatos Existentes:**
- Guia Mestre: [`docs/levantamentos/L-008-genai/README.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/README.md)
- Documentos Analíticos: `01-sondagem-parametros-gemini3.md`, `02-cotas-e-governanca-free-tier.md`, `03-esclarecimento-plano-google-ai-pro.md`
- Evidências Primárias: `evidencias/sondagem-api-2026-11-09.json`, `evidencias/dump-cotas-ai-studio-bruto.txt`
- Referências Oficiais Google: `referencias-oficiais-google/`
- ADRs Subsidiadas: [`D-030`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [`D-033`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md), [`D-034`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)

---

## L-009 — Entrevista Despadronizada Focalizada com Coordenação de BSI e CRE

- **Status:** ✅ Concluído e Anonimizado (LGPD)
- **Data da Coleta:** 10 a 18 de junho de 2026 | **Anonimização Documental:** 16 de novembro de 2026
- **Artefato:** [`L-009-entrevista-coordenacao-bsi-cre.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md)

**O que foi levantado:**
- Confirmação do formulário oficial da CRE em papel A4 ([`L-006`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-006-formulario-oficial-cre.md)) como documento padrão de solicitação discente no campus.
- Validação do ROD (`Res. nº 35/2016/CS/IFS` e atualizações) como única fonte regulamentar vigente para trancamento, desistência e exame de proficiência, sem portarias locais paralelas.
- Delimitação explícita de exclusões de escopo (`OUT-01` a `OUT-04`): segunda chamada e atestados médicos, análise docente de equivalência externa de ementas, tramitação interna no SUAP/SIPAC e retificações retroativas de matrizes curriculares (competência CRA/DGI).
- **Tratamento LGPD:** Nomes próprios de servidores entrevistados e contato telefônico foram substituídos por papéis institucionais anonimizados (`Representante da CRE (Anonimizada LGPD)` e `Coordenador de BSI (Anonimizado LGPD)`), preservando na íntegra o conteúdo normativo e operacional.

---

## Suíte Modular de Especificação de Requisitos (`v3.0`)

Consolidada em 16 de novembro de 2026 com base em Wiegers & Beatty (2013), Lakatos & Marconi (2003) e Severino (2017):

- **Especificação Mestre de Requisitos (`v3.0`):** [`levantamento-de-requisitos.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md) — visão do produto, escopo (`OUT-01` a `OUT-05`), elicitação, `12 RF` (*EARS*) e `8 RNF` mapeados 1:1 à Tabela 14-1 (p. 263, *Planguage*).
- **Catálogo de Regras de Negócio:** [`catalogo-regras-negocio.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/catalogo-regras-negocio.md) — `19` regras do ROD (`ROD-TRANC-01..10`, `ROD-PROF-01..09`), `RN-TEMP-01` dinâmica e instâncias de calendário `2026.1`/`2026.2`, além dos limites numéricos de fronteira (Tabela 9-2, p. 174 e Tabela 9-4, p. 175–176).
- **Matriz de Rastreabilidade e ADRs:** [`matriz-rastreabilidade-e-adrs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/matriz-rastreabilidade-e-adrs.md) — `39 ADRs` organizadas em 5 eixos lógicos, `6 Restrições Experimentais` (`RE-01` a `RE-06`), RTM bidirecional completa e apontamentos futuros para sincronização LaTeX (`.tex` preservados intactos nesta etapa).
