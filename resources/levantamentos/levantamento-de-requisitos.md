# Especificação de Requisitos do Sistema (`v3.0`) — Assistente Acadêmico Inteligente Baseado em MCP e MCP Apps

**Versão:** 3.0 (Baseline Consolidada — Reestruturação Modular)  
**Data:** 16 de novembro de 2026  
**Projeto:** Trabalho de Conclusão de Curso (TCC II) — Bacharelado em Sistemas de Informação (IFS Campus Lagarto)  
**Referencial Metodológico:** Wiegers & Beatty (2013, Caps. 1, 5, 7, 9, 10, 11, 14, 15, 16 e 29), Lakatos & Marconi (2003, Caps. 8 e 9) e Severino (2017, Caps. 3 e 4)

> **Arquitetura Documental Modular (Wiegers & Beatty, 2013, Cap. 10, p. 191–192):** Esta especificação mestre concentra visão de negócio, fronteiras de escopo, atividades de elicitação, requisitos funcionais (`RF-01` a `RF-12`) e atributos de qualidade não funcionais (`RNF-01` a `RNF-08`). Os catálogos normativos e de engenharia acompanham este documento em dois artefatos dedicados:  
> - **Regras de Negócio e Regras Temporais (`ROD` e Calendário Acadêmico):** [`catalogo-regras-negocio.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/catalogo-regras-negocio.md)  
> - **Decisões Arquiteturais (`D-001` a `D-039`), Restrições Experimentais (`RE-01` a `RE-06`) e Matriz de Rastreabilidade Bidirecional:** [`matriz-rastreabilidade-e-adrs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/matriz-rastreabilidade-e-adrs.md)

---

### Histórico Evolutivo da Especificação

| Versão | Data | Síntese da Evolução |
| :---: | :---: | :--- |
| **`1.0`** | Set/2026 | Levantamento preliminar de escopo, análise inicial do SUAP (`L-001`), calendário acadêmico (`L-002`) e normas do ROD (`L-003`). |
| **`2.1`** | Out–Nov/2026 | Incorporação da bancada fatorial controlada, interface visual A4 da CRE, ciclo de revisão humana, coleta piloto (`N = 8`), coleta principal (`N = 204`) e integração ao vivo com o SUAP. |
| **`3.0`** | **16/11/2026** | Reestruturação modular alinhada à taxonomia de Wiegers & Beatty (2013): separação formal entre requisitos de software (`12 RF` + `8 RNF = 20`), catálogo de regras de negócio, restrições experimentais e matriz bidirecional; integração da entrevista focalizada com coordenação de BSI e CRE (anonimizada conforme LGPD); e especificação dos `RNFs` 1:1 com a **Tabela 14-1** (16 atributos: 8 selecionados e 8 excluídos) segundo os 5 passos de Brosseau e *Planguage*. |

---

## 1. Objetivos de Negócio, Visão do Produto e Escopo

### 1.1. Declaração da Visão do Produto (Moore, 2002 apud Wiegers & Beatty, 2013, Cap. 5, p. 87)

> **Para** estudantes dos cursos superiores do IFS Campus Lagarto que precisam requerer trancamento de matrícula, trancamento de componente curricular ou exame extraordinário de proficiência sem indeferimento por desconhecimento regulamentar ou perda de prazo, **o** Assistente Acadêmico Baseado em MCP **é** um sistema de apoio à triagem normativa e emissão documental **que** consulta o prontuário institucional, verifica dispositivos vigentes do Regulamento da Organização Didática (ROD) e prazos do calendário acadêmico, exibe a minuta em folha única A4 para revisão humana e gera o documento final em PDF. **Diferentemente** da consulta manual isolada a documentos estáticos ou de modelos conversacionais genéricos sem contexto institucional, **o sistema** fundamenta cada análise em fontes determinísticas auditáveis e protege os dados pessoais do estudante.

### 1.2. Objetivos de Negócio (`ON-01` a `ON-03`, Wiegers & Beatty, 2013, Cap. 5, p. 78–86)

| ID | Objetivo de Negócio | Critério de Êxito Associado |
| :--- | :--- | :--- |
| **`ON-01`** | Reduzir erros normativos, citações de dispositivos revogados e pedidos intempestivos na preparação de requerimentos discentes para a Coordenadoria de Registro Escolar (CRE). | Elevação mensurável da Taxa de Conformidade do Documento (`TCD Final`: `35,29%` em `C1` → `86,76%` em `C4`) e redução da Taxa de Falha Crítica (`TFC`: `47,06%` em `C3` → `11,76%` global e `0,00%` em Trancamento em `C4`). |
| **`ON-02`** | Entregar ao discente uma minuta pré-auditada e visualmente fiel ao formulário oficial da CRE em página única A4, com revisão humana prévia à entrega. | Paridade visual em `1` página A4 com [`L-006`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-006-formulario-oficial-cre.md) e validação ponta a ponta no Claude Desktop e com sessão real do SUAP (`Teste 1`). |
| **`ON-03`** | Garantir confidencialidade de credenciais e anonimização de dados sensíveis no autoatendimento discente com custo operacional zero na bancada científica. | Zero exposição de senha, token JWT ou CPF completo nos registros de ferramentas e execução integral do protocolo experimental (`N = 8` e `N = 204`) na cota gratuita oficial. |

### 1.3. Estratégia de Priorização e Faixas de Escopo (Wiegers & Beatty, 2013, Cap. 5, p. 89–90; Cap. 16, p. 318–321)

Adota-se triagem inicial ***In or Out*** (`Cap. 16, p. 318`) seguida de **escala em três níveis com particionamento iterativo do topo** (`Cap. 16, p. 319–320`), evitando as limitações de priorização sem critério explícito apontadas pelos autores (`p. 320–321`):

| Faixa de Prioridade | Definição Operacional na Especificação | Requisitos Alocados |
| :--- | :--- | :--- |
| **`Alta-TCD`** | Núcleo indispensável à recuperação factual, consulta normativa, cálculo paramétrico de prazos, auditoria dos cinco blocos cognitivos e emissão estruturada avaliados na coleta fatorial controlada (`N = 8` e `N = 204`). | `RF-01`, `RF-02`, `RF-03`, `RF-04`, `RF-05`, `RNF-01`, `RNF-02`, `RNF-04` |
| **`Alta-PROT`** | Capacidades do protótipo interativo completo (triagem dialógica proativa, interface visual A4 embutida, revisão humana HITL, exportação PDF dual, chaveamento dual Mock/SUAP JWT e roteiro demonstrativo) operantes na Release 1.0. | `RF-06`, `RF-07`, `RF-08`, `RF-09`, `RNF-03`, `RNF-05`, `RNF-06`, `RNF-07`, `RNF-08` |
| **`Média-FUT`** | Extensões previstas para evolução pós-TCC (`Cap. 5, Seção 2.3 — Scope of subsequent releases`), documentadas arquiteturalmente sem implementação operacional completa na Release 1.0. | `RF-10`, `RF-11`, `RF-12` |

### 1.4. Exclusões Explícitas de Escopo (`OUT-01` a `OUT-05`, Wiegers & Beatty, 2013, Cap. 5, p. 89; Cap. 11, p. 216)

Em conformidade com a entrevista focalizada com a coordenação de BSI e a CRE ([`L-009`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md)) e o levantamento do calendário ([`L-002`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md)), os itens abaixo permanecem fora da Release 1.0:

| ID | Item Excluído da Release 1.0 | Justificativa de Fronteira e Fonte |
| :--- | :--- | :--- |
| **`OUT-01`** | Análise automatizada de pedidos de segunda chamada de avaliações ou leitura ótica (OCR) e validação médico-jurídica de atestados médicos externos. | Demanda perícia documental externa e juízo administrativo-sanitário fora da auditoria determinística do ROD; delimitado em [`L-009`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md#L97-L98). |
| **`OUT-02`** | Análise semântica automatizada de equivalência entre ementas cursadas em outras instituições (`ROD-PROF-08` e `ROD-PROF-09` permanecem apenas no catálogo informativo). | Exige parecer pedagógico comparativo por docente da área; confirmado como fora de escopo em [`L-009`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md#L97-L98). |
| **`OUT-03`** | Protocolo eletrônico automático ou roteamento administrativo direto dentro do SUAP da CRE para coordenações de curso. | O sistema atua como assistente preparatório pré-protocolo, gerando minuta e PDF A4 conferidos para entrega pelos canais oficiais ([`L-009`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md#L126-L130)). |
| **`OUT-04`** | Reestruturação de matriz curricular, matrícula em turmas ou quebra administrativa de pré-requisitos fora das hipóteses ordinárias do ROD. | Competência administrativa da CRA/DGI no Campus Aracaju, não resolvida na CRE local ([`L-009`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md#L115-L120)). |
| **`OUT-05`** | Consulta direta em tempo real a processos disciplinares no SIPAC (`D-013`) e listagem granular de feriados municipais ausentes na API do calendário (`L-002`). | A API estudantil do SUAP não expõe ocorrências disciplinares do SIPAC (delegadas ao despacho da CRE na folha A4) nem eventos festivos diários ([`L-002`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md)). |

---

## 2. Fontes e Atividades de Elicitação

Seguindo a divisão de Wiegers & Beatty (2013, Cap. 7, p. 121–136; Cap. 15, p. 295–297) combinada à taxonomia metodológica de Lakatos & Marconi (2003, Cap. 9) e Severino (2017, Caps. 3 e 4):

### 2.1. Atividades Facilitadas (*Facilitated Elicitation*)

| Atividade e Técnica | Fundamentação Metodológica | Artefato ou Evidência | Contribuição para a Especificação |
| :--- | :--- | :--- | :--- |
| **Experiência problematizadora e observação assistemática** | Severino (2017, Seção 4.1, PDF p. 155); Lakatos & Marconi (2003, Seção 9.3.1.1, p. 192) | Vivência discente no BSI (IFS Campus Lagarto) | Identificação dos gargalos práticos no autoatendimento discente no SUAP ("caixa de texto vazia"), perda de prazos semestrais e necessidade de conferência humana antes da geração final. |
| **Entrevista despadronizada focalizada com coordenação de BSI e CRE** | Lakatos & Marconi (2003, Seção 9.3.2.2, p. 196–197); Wiegers & Beatty (2013, Cap. 7, p. 121–122) | [`L-009-entrevista-coordenacao-bsi-cre.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md) *(anonimizada sob LGPD)* | Coletada de 10 a 18/06/2026; validou o formulário `L-006`, confirmou inexistência de portarias locais paralelas ao ROD, justificou o caráter opinativo com supervisão humana (`RF-08`, `RNF-01`) e fundamentou `OUT-01` a `OUT-04`. |

### 2.2. Atividades Independentes (*Independent Elicitation*)

| Atividade e Técnica | Levantamento Vinculado | Contribuição para a Especificação |
| :--- | :--- | :--- |
| **Pesquisa documental normativa e institucional** | [`L-003`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-003-uso-rod-tcc.md) e [`L-006`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-006-formulario-oficial-cre.md) | Extração dos Arts. 24–28, 39–41, 121 e 141 do ROD (`Res. nº 35/2016/CS/IFS` e resoluções modificativas `23/2019`, `42/2019` e `67/2021`) e engenharia estrutural do formulário oficial da CRE em folha única A4 (`D-021`). |
| **Análise de sistemas existentes e interfaces** | [`L-001`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md) e [`L-002`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md) | Mapeamento de 11 rotas estudantis do SUAP (`L-001`) e endpoints complementares (`/api/rh/meus-dados/`, `/api/ifs/ensino/diarios/`, `/api/ensino/meu-calendario-academico/`), diagnóstico de lacunas (`D-013`), cruzamento curricular sem RAG (`D-017`) e parametrização `2026.1`/`2026.2`. |
| **Especificações técnicas abertas e modelos de IA** | [`L-004`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-004-estado-da-arte-mcp.md), [`L-005`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-005-mcp-apps-e-mrtr.md), [`L-007`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-007-panorama-frameworks-typescript-mcp.md) e [`L-008`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/README.md) | Adoção de MCP (`2026-07-28`), MCP Apps (`SEP-1865`), MRTR (`SEP-2322`), WCAG 2.2 AA (`D-023`), `mcp-use v2` e parametrização da família Gemini 3 no Free Tier oficial. |
| **Pesquisa bibliográfica e prototipação de redução de risco** | [`02-referencial.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/02-referencial.tex), [`01-teste-integracao-real-e-claude-desktop.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md) | Levantamento de seis trabalhos correlatos em IFEs brasileiras e validação iterativa de protótipos (*electronic proof-of-concept* em `legacy/` e *evolutionary UI* em `tcc-server/`, conforme Wiegers & Beatty, 2013, Cap. 15, p. 295–297). |

### 2.3. Classes de Usuários (Wiegers & Beatty, 2013, Cap. 6 e Cap. 10, Seção 2.2)

- **Discente Requerente (Usuário Primário):** Estudante autenticado do IFS Campus Lagarto que solicita pré-auditoria normativa e minuta oficial; na bancada controlada, representado pelas seis *golden personas* sintéticas (`P1` a `P6`, [`D-006`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md)).
- **Coordenação de Curso e Equipe da CRE (Destinatários Institucionais):** Servidores que recebem o documento A4 contendo amparo literal, painel de regras auditadas, campo binário de conferência disciplinar no SIPAC (`D-013`) e espaço de despacho.
- **Pesquisador Avaliador (Operador Experimental):** Executa os ensaios fatoriais (`N = 8` e `N = 204`), auditorias forenses e validação ao vivo com sessão real do SUAP.

---

## 3. Fronteira Taxonômica e Síntese Quantitativa (Wiegers & Beatty, 2013, Cap. 1, Tabela 1-1 e Fig. 1-1)

| Categoria Taxonômica | Quantidade | Localização Canônica |
| :--- | :---: | :--- |
| **Requisitos Funcionais (`RF`)** | `12` (`9` na Release 1.0 + `3` planejados em `Média-FUT`) | Seção 4 deste documento |
| **Requisitos Não Funcionais (`RNF`)** | `8` (mapeados 1:1 com atributos da Tabela 14-1) | Seção 5 deste documento |
| **Total de Requisitos de Software (`RF + RNF`)** | **`20`** | Seções 4 e 5 deste documento |
| **Regras de Negócio (`ROD` + `RN-TEMP-01`)** | `20` (`19` regras ROD + `1` regra temporal dinâmica) | [`catalogo-regras-negocio.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/catalogo-regras-negocio.md) |
| **Decisões Arquiteturais (`D-001` a `D-039`)** | `39` (organizadas em 5 eixos temáticos lógicos) | [`matriz-rastreabilidade-e-adrs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/matriz-rastreabilidade-e-adrs.md) |
| **Restrições Experimentais (`RE-01` a `RE-06`)** | `6` *(requisitos de projeto/protocolo, Cap. 1, p. 14)* | [`matriz-rastreabilidade-e-adrs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/matriz-rastreabilidade-e-adrs.md) |
| **Exclusões Explícitas de Escopo (`OUT-01` a `OUT-05`)** | `5` *(Limitações, Cap. 5, p. 89)* | Seção 1.4 deste documento |

> **Nota de Consolidação (`v2.1 → v3.0`):** Na versão anterior (`v2.1`), atributos de schema (`RF-03..06`) e subcomponentes internos de UI React (`RF-15..20`) estavam fragmentados em 24 `RF`s, somados indevidamente a decisões (`DA`) e restrições (`RE`) numa tabela única de 86 itens. Nesta baseline `v3.0`, cada microcomponente e contrato interno foi rebaixado ao nível de projeto/ADR em [`matriz-rastreabilidade-e-adrs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/matriz-rastreabilidade-e-adrs.md), preservando integralmente o comportamento observável do sistema nos 12 `RF`s abaixo.

---

## 4. Requisitos Funcionais (`RF-01` a `RF-12`)

Todos os requisitos abaixo seguem sintaxe *EARS* (*Easy Approach to Requirements Syntax*), voz ativa, verbo mandatório único (`deve`) e abstração estrita de código/UI interna (Wiegers & Beatty, 2013, Cap. 10, p. 189; Cap. 11, p. 207–216, Tabela 11-2):

| ID | Título | Faixa | Especificação Funcional Verificável (*EARS*) | Regras e ADRs |
| :--- | :--- | :---: | :--- | :--- |
| **`RF-01`** | **Agregação e Enriquecimento do Contexto Discente** | `Alta-TCD` | **Quando** a consulta de contexto estudantil for acionada sem parâmetro de matrícula na sessão autenticada, o sistema **deve** retornar matrícula, nome, CPF mascarado, curso, campus, período atual, semestre de referência, IRA, e-mail acadêmico, contagem de aprovações no primeiro período, trancamentos anteriores, carga horária integralizada e lista de componentes matriculados classificados por categoria curricular, sinalizando campos não disponibilizados pela fonte institucional (`celular` e situação disciplinar). | [`D-012`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md), [`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md), [`D-017`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md) |
| **`RF-02`** | **Recuperação Normativa do ROD em Dupla Camada** | `Alta-TCD` | **Quando** uma consulta normativa for solicitada por categoria de requerimento ou dispositivo, o sistema **deve** recuperar as regras aplicáveis do ROD com citação literal do artigo, explicação operacional atomizada, parâmetros lógicos estruturados e indicação explícita quando o dispositivo estiver revogado (`ROD-PROF-07`). | `ROD-TRANC-01..10`, `ROD-PROF-01..09`, [`D-005`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-005-estrategia-rag-regras-rod.md), [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [`D-029`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md) |
| **`RF-03`** | **Validação Temporal Paramétrica por Calendário** | `Alta-TCD` | **Quando** for solicitada verificação de tempestividade para trancamento, exame de proficiência ou consulta geral, o sistema **deve** obter os marcos letivos do Campus Lagarto para o semestre aplicável, computar a diferença em dias frente à data de referência e classificar a solicitação como tempestiva ou intempestiva segundo `RN-TEMP-01`. | `RN-TEMP-01`, `ROD-TRANC-06`, `ROD-PROF-02`, [`D-018`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) |
| **`RF-04`** | **Auditoria de Impedimentos e Emissão Estruturada da Minuta** | `Alta-TCD` | **Quando** a geração do requerimento for acionada após coleta dos dados disponíveis no contexto ativo, o sistema **deve** validar a minuta estruturada em cinco blocos na perspectiva do discente requerente, registrar parecer opinativo preliminar (`PARECER_FAVORAVEL_ADMISSIVEL`, `PARECER_DESFAVORAVEL_IMPEDIDO` ou `PENDENCIA_DADOS_OU_DOCUMENTOS`) com os dispositivos auditados e retornar saída dual para raciocínio conversacional e renderização documental. | `ROD-TRANC-01..10`, `ROD-PROF-01..06`, `RN-TEMP-01`, [`D-015`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md), [`D-022`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md), [`D-036`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-036-unificacao-perspectiva-discente-minuta-requerimento.md), [`D-037`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md) |
| **`RF-05`** | **Exportação Documental em Folha Única A4 e Registro de Execução** | `Alta-TCD` | **Quando** a minuta estruturada for concluída, o sistema **deve** produzir representação oficial padronizada em folha única A4 no formato da CRE com gravação persistida dos artefatos de saída (`JSON` e `PDF`) e registrar trilha estruturada das execuções realizadas para auditoria técnica e experimental. | [`D-007`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md), [`D-021`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md), [`D-030`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [`D-038`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md) |
| **`RF-06`** | **Triagem Dialógica Proativa Pré-Emissão** | `Alta-PROT` | **Se** a solicitação discente em atendimento interativo omitir modalidade, componente curricular ou justificativa fática exigida para enquadramento ou exceções regulamentares (`ROD-TRANC-06`), o sistema **deve** formular perguntas objetivas de esclarecimento antes de acionar a emissão conclusiva da minuta. | `ROD-TRANC-06`, [`D-027`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md) |
| **`RF-07`** | **Painel Interativo em Folha Única A4 e Exportação pelo Cliente** | `Alta-PROT` | **Quando** a minuta for gerada em cliente compatível com extensão visual MCP, o sistema **deve** apresentar o formulário institucional da CRE em página única A4 acompanhado da lista de critérios normativos auditados, controles de ampliação e opção de download direto do PDF em sincronia com o servidor. | [`D-004`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-004-adocao-mcp-apps-interface-visual.md), [`D-007`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md), [`D-021`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md), [`D-023`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) |
| **`RF-08`** | **Supervisão Humana e Refinamento Categorizado (*HITL*)** | `Alta-PROT` | **Enquanto** a minuta estiver aberta para conferência na interface visual, o sistema **deve** permitir ao discente aprovar o documento ou selecionar uma entre três intenções de retorno ao diálogo (retificação da minuta, esclarecimento normativo ou explicação de impedimento), mantendo o modelo informado sobre o estado da tela. | [`D-024`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md), [`D-025`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md) |
| **`RF-09`** | **Operação Dual Mock/SUAP Real e Roteiro Demonstrativo** | `Alta-PROT` | **Antes** da inicialização do servidor, o sistema **deve** permitir alternar por configuração entre base simulada determinística e integração autenticada via JWT ao SUAP mantendo contratos idênticos, além de oferecer roteiro parametrizado de demonstração em cinco etapas no cliente conversacional. | [`D-006`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md), [`D-014`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md), [`D-028`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md), [`D-039`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md) |
| **`RF-10`** | **Expansão de Ferramentas MCP sobre Endpoints do SUAP (`L-001`)** *(Planejado)* | `Média-FUT` | **Em** evoluções posteriores à Release 1.0, o sistema **deve** incorporar ferramentas MCP dedicadas às demais rotas discentes catalogadas em `L-001` para habilitar simulador de aprovação, auditor de atividades complementares e recomendador de matrícula. | [`L-001`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md#L39-L60) |
| **`RF-11`** | **Ampliação do RAG Institucional Multi-Documento** *(Planejado)* | `Média-FUT` | **Em** evoluções posteriores à Release 1.0, o sistema **deve** ampliar a base normativa para consultas cruzadas sobre o ROD integral, Projetos Pedagógicos de Curso (PPCs), regulamentos de atividades complementares, estágios e editais institucionais. | [`D-005`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-005-estrategia-rag-regras-rod.md), [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [`06-conclusao.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/06-conclusao.tex#L12) |
| **`RF-12`** | **Cache Persistente em Disco e Seleção Multi-Campus** *(Planejado)* | `Média-FUT` | **Em** evoluções posteriores à Release 1.0, o sistema **deve** persistir snapshots locais com política *Stale-While-Revalidate* para contingência prolongada da API do SUAP e selecionar calendários letivos específicos por campus do IFS. | [`D-018`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md), [`D-019`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-019-estrategia-resiliencia-cache-fallback-servicos-externos.md), [`L-002`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md) |

---

## 5. Requisitos Não Funcionais segundo Wiegers & Beatty (2013, Cap. 14)

A especificação de qualidade segue os **cinco passos de Brosseau** (`Cap. 14, p. 264–267`) aplicados sobre a taxonomia exata de **16 atributos da Tabela 14-1 (`p. 263`)**: 10 atributos **externos** (*Availability, Installability, Integrity, Interoperability, Performance, Reliability, Robustness, Safety, Security, Usability*) e 6 atributos **internos** (*Efficiency, Modifiability, Portability, Reusability, Scalability, Verifiability*).

### 5.1. Passos 1 e 2 — Seleção 1:1 da Tabela 14-1 e Justificativa dos 8 Atributos Excluídos

Foram selecionados **8 atributos críticos** (`7 externos + 1 interno: Portability`) em correspondência biunívoca (`RNF-01` a `RNF-08`), registrando a justificativa de corte dos outros **8 atributos reais da Tabela 14-1** (eliminando metas redundantes ou sem medição no recorte atual):

| Atributo da Tabela 14-1 Excluído | Tipo (Tab. 14-1) | Justificativa de Exclusão na Release 1.0 (Wiegers & Beatty, 2013, Cap. 14, Passo 2, p. 264) |
| :--- | :---: | :--- |
| **`Availability`** | Externo | Execução local sob demanda em estação do usuário, sem acordo de operação contínua em nuvem; o próprio texto alerta contra metas ilusórias de disponibilidade sem SLA operacional (`p. 268`). Tratamento de indisponibilidade externa é coberto em `RNF-05` (*Robustness*). |
| **`Installability`** | Externo | Implantação restrita a ambiente experimental de pesquisa e demonstração local supervisionada, sem instalador empacotado para distribuição em massa (`p. 269`). |
| **`Reliability`** | Externo | Ocorrências funcionais sobre fluxos determinísticos e controle de falhas em rede já são medidas diretamente por `Safety` (`TFC` na coleta `N = 204`), `Integrity` (validação tipada/calibração `N = 8`) e `Robustness` (tratamento de exceções HTTP e timeouts), dispensando métrica isolada de MTBF contínuo (`p. 274–275`). |
| **`Efficiency`** | Interno | Consumo de recursos de CPU/memória em execução mono-usuário local é refletido indiretamente nos orçamentos de latência em `RNF-06` (*Performance*, `p. 273 e 281`). |
| **`Modifiability`** | Interno | Inclui manutenibilidade, flexibilidade e extensibilidade (`Tabela 14-4, p. 282`); assegurada por práticas arquiteturais de desacoplamento em código (`D-002`, `D-014`, `D-016`), sem métrica empírica de tempo médio de mudança nesta etapa. |
| **`Reusability`** | Interno | Interfaces de provedores (`IAlunoDataProvider`, `IRodKnowledgeService`, `ICalendarioDataProvider`) sustentam o desacoplamento experimental sem meta comercial de reuso entre múltiplos produtos (`p. 284–285`). |
| **`Scalability`** | Interno | Operação mono-sessão local em cliente conversacional desktop não demanda dimensionamento concorrente multi-tenant nesta versão (`p. 285–286`). |
| **`Verifiability`** | Interno | Garantida transversalmente pelos contratos tipados Zod, suíte `test:pipeline`, gabarito `fixtures-tcd-v0.2.json` e matriz RTM (`Cap. 29`), não constituindo requisito isolado de tempo de execução (`p. 286–287`). |

### 5.2. Passo 3 — Priorização (`Fig. 14-1`, p. 265) e Análise de Compromissos (*Trade-offs*, `Fig. 14-2`, p. 289–290)

Aplicando os princípios de priorização por pares (`Fig. 14-1, p. 265`) e a matriz de relações positivas/negativas entre atributos (`Fig. 14-2, p. 289`), estabelece-se a precedência estrita:

> **`RNF-01 (Safety)` > `RNF-02 (Integrity)` > `RNF-04 (Security)` > `RNF-05 (Robustness)` > `RNF-03 (Usability)` > `RNF-07 (Interoperability)` > `RNF-08 (Portability)` > `RNF-06 (Performance)`**

- **`Safety` e `Integrity` prevalecem sobre `Performance`:** conforme `Fig. 14-2` (`p. 289–290`), validações normativas, dupla canalização textual e revisão humana adicionam turnos de interação e latência, mas são mandatórias para conter falsos deferimentos e alucinações jurídicas.
- **`Integrity` prevalece sobre `Performance` e disponibilidade aparente:** diante de falha nos endpoints principais do perfil real do estudante no SUAP, o servidor interrompe a operação via `mcpError` em vez de misturar silenciosamente o usuário logado com uma persona simulada (`D-014`).
- **`Security` prevalece sobre `Usability` na entrada de credenciais:** tokens e credenciais residem apenas no `.env` local de backend (`D-014`), dispensando entrada de senhas no chat.

### 5.3. Passos 4 e 5 — Especificação em *Planguage* (`RNF-01` a `RNF-08`, p. 266–288)

Conforme Wiegers & Beatty (2013, p. 266 e 287–288), por se tratar de sistema que envolve saídas não determinísticas de LLM (`p. 287`), cada requisito utiliza os descritores de *Planguage* (`TAG`, `AMBITION`, `SCALE`, `METER`, `GOAL`, `FAIL`), evitando metas absolutas irreais (`p. 268`) ou tetos arbitrários sem base fática:

#### `RNF-01` — Segurança Decisória e Proteção contra Falsos Deferimentos (`TAG: Quality.Safety.DecisionGuard`)
- **Declaração:** O sistema **deve** prevenir emissão de recomendação favorável diante de impedimento objetivo do ROD ou intempestividade sem exceção legal e condicionar a entrega administrativa à revisão discente em fluxo interativo.
- **`AMBITION`:** Proteger discente e instituição contra requerimentos indevidamente instruídos ou protocolados com falso amparo legal.
- **`SCALE`:** Taxa de Falha Crítica (`TFC`) nos ensaios experimentais controlados e exigência de confirmação explícita no ciclo interativo HITL.
- **`METER`:** Confronto cego da bancada experimental (`N = 204`) contra `fixtures-tcd-v0.2.json` e inspeção do fluxo interativo na view `painel-auditoria`.
- **`GOAL`:** Na arquitetura completa (`C4`), atingir `TFC = 0,00%` nos cenários de Trancamento de Matrícula (`0/30` observado) e manter redução substancial sobre `C3` (`11,76%` global em `C4` contra `47,06%` em `C3`), com caráter estritamente opinativo (`D5`) em `100%` das minutas interativas.
- **`FAIL`:** Ocorrência de falso deferimento em Trancamento sob `C4` ou supressão da marcação opinativa preliminar na folha A4.

#### `RNF-02` — Integridade de Contratos, Dados e Paridade Documental (`TAG: Quality.Integrity.Parity`)
- **Declaração:** O sistema **deve** manter integridade entre os dados do prontuário discente, a base vigente do ROD, a voz narrativa do requerente (`D-036`) e o formulário em folha única A4 oficial da CRE.
- **`AMBITION`:** Assegurar rastreabilidade fiel entre norma jurídica, fato acadêmico e documento gerado sem erros materiais ou duplicação de páginas.
- **`SCALE`:** Quantidade de erros estáticos de tipo, índice de concordância humana na calibração piloto, acurácia de fundamentação (`K_just`) sob fator normativo ativo e contagem de páginas por PDF emitido.
- **`METER`:** Execução de `npm run typecheck`, `npm run test:pipeline`, calibração piloto (`N = 8`), coleta principal (`N = 204`) e inspeção dos PDFs gerados.
- **`GOAL`:** `0` erros de compilação/contrato Zod, `100,00%` de concordância piloto (`32/32` critérios; `16/16` sinalizadores), `K_just = 100,00%` em `C2` e `C4` (`102/102` observado) e `1` página A4 exata por requerimento emitido.
- **`FAIL`:** Quebra de validação de contrato em execução, citação de regra revogada como ativa ou emissão de formulário fragmentado em duas páginas.

#### `RNF-03` — Usabilidade e Acessibilidade da Interface Visual (`TAG: Quality.Usability.Accessibility`)
- **Declaração:** A interface visual embutida e o PDF gerado **devem** observar critérios da especificação **WCAG 2.2 Nível AA** para contraste cromático, áreas táteis mínimas, operação por teclado, regiões de notificação e legibilidade sem emojis informais em artefatos oficiais.
- **`AMBITION`:** Permitir que o estudante navegue, revise e acione retorno HITL sem atrito visual nem perda de contexto conversacional.
- **`SCALE`:** Razão de contraste em texto principal, dimensão mínima dos alvos táteis móveis, suporte a teclado/Escape no modal, atributos ARIA de estado e ausência de emojis nos PDFs oficiais.
- **`METER`:** Revisão técnica dos componentes React e folhas CSS da view `painel-auditoria` (`D-023`) e inspeção dos PDFs gerados no piloto e no Claude Desktop.
- **`GOAL`:** Contraste `#0c326f` sobre branco superior a `4,5:1` (`12,8:1` calculado em `D-023`), alvos interativos com `min-height/min-width >= 44 px`, `0` emojis nos documentos da CRE e retorno HITL categorizado em 3 intenções sem perda de dados.
- **`FAIL`:** Controle interativo inacessível por teclado, quebra de legibilidade em impressão monocromática ou presença de emojis no documento oficial.

#### `RNF-04` — Segurança da Informação e Conformidade com Privacidade (`TAG: Quality.Security.LGPD`)
- **Declaração:** O sistema **deve** mascarar o CPF discente em saídas de ferramentas e documentos conforme a **LGPD (Lei nº 13.709/2018)**, manter credenciais e tokens JWT restritos ao arquivo `.env` local (fora de respostas MCP, logs de saída e controle de versão) e restringir origens permitidas por CSP na interface visual.
- **`AMBITION`:** Evitar exposição de dados pessoais reais ou credenciais institucionais ao modelo de linguagem ou ao repositório versionado.
- **`SCALE`:** Ocorrências de CPF completo sem máscara, senha, token de acesso ou identificador pessoal não anonimizado de terceiros em envelopes MCP, logs e arquivos rastreados no Git.
- **`METER`:** Auditoria programática (`git grep`) nos arquivos versionados e inspeção dos artefatos de `Teste 1` em [`01-claude-desktop/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/).
- **`GOAL`:** `0` vazamentos de CPF integral, credencial ou token nas respostas ao modelo e nos artefatos públicos do repositório.
- **`FAIL`:** Qualquer ocorrência de token JWT, senha ou dado pessoal identificável sem máscara em saída MCP exposta ou arquivo versionado.

#### `RNF-05` — Robustez diante de Falhas Externas (`TAG: Quality.Robustness.FaultHandling`)
- **Declaração:** O sistema **deve** limitar requisições externas ao SUAP com timeout de `15.000 ms` e renovação automática de JWT em erro `401`, absorver falhas em rotas secundárias de perfil sem substituir o discente autenticado por mock em erro crítico, aplicar fallback para base canônica no calendário remoto e aguardar até `20.000 ms` na inicialização da ponte local.
- **`AMBITION`:** Impedir travamentos indefinidos ou quedas não tratadas do servidor MCP diante de instabilidades de rede ou expiração de sessão.
- **`SCALE`:** Proporção de falhas externas previstas convertidas em resposta estruturada (`mcpError`) ou fallback explícito sem queda de processo.
- **`METER`:** Execução ao vivo de `test:suap-real`, inspeção de `SuapAuthClient.ts`, `SuapHttpCalendarioDataProvider.ts`, `claude-stdio-bridge.mjs` e suíte `test:pipeline`.
- **`GOAL`:** `0` exceções não capturadas derrubando o processo servidor diante de expiração de token ou falha em rota externa e preservação de isolamento total entre identidade real e mock em erro dos endpoints principais do aluno.
- **`FAIL`:** Queda abrupta do servidor por erro HTTP não tratado ou retorno silencioso de persona mockada no lugar do discente autenticado em produção.

#### `RNF-06` — Desempenho e Orçamento de Latência (`TAG: Quality.Performance.Latency`)
- **Declaração:** O servidor MCP **deve** responder consultas locais determinísticas em patamar compatível com uso interativo, reutilizar cache em memória por `30.000 ms` nas consultas HTTP ao SUAP e concluir requisições externas dentro do timeout configurado de `15.000 ms`.
- **`AMBITION`:** Evitar bloqueio percebido na sessão conversacional do cliente hospedeiro sem comprometer as verificações determinísticas.
- **`SCALE`:** Tempo decorrido (`ms`) por chamada de ferramenta no servidor MCP e latência total por ensaio na camada conversacional/LLM.
- **`METER`:** Logs de tempo do servidor no `Teste 1` ([`01-teste-integracao-real-e-claude-desktop.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md)) e telemetria bruta em [`metricas-consolidadas-204.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json).
- **`GOAL`:** Ferramentas locais em mock abaixo de `200 ms` (observados `23–111 ms`, PDF `126 ms` e sync `68 ms`), consultas ao SUAP real abaixo de `2.000 ms` na primeira carga (`1.225 ms` perfil; `260 ms` calendário) e abaixo de `200 ms` em cache (`97 ms` observados), mantendo latência média ponta a ponta com LLM abaixo de `10.000 ms` (`4.746–7.124 ms` medidos em `N = 204`).
- **`FAIL`:** Violação reiterada do timeout de `15.000 ms` em rede normal ou degradação acima de `500 ms` em operações puramente locais no servidor.

#### `RNF-07` — Interoperabilidade com Protocolo MCP e API SUAP (`TAG: Quality.Interoperability.Standards`)
- **Declaração:** O servidor **deve** aderir ao contrato aberto do *Model Context Protocol* (`Streamable HTTP` com ponte `STDIO`) e à extensão visual `SEP-1865` (`ui://`), além de consumir as rotas REST oficiais mapeadas do SUAP sob o mesmo modelo de dados interno.
- **`AMBITION`:** Permitir integração padronizada entre clientes MCP hospedeiros e o ecossistema institucional sem adaptações proprietárias no protocolo.
- **`SCALE`:** Taxa de reconhecimento sem rejeição das primitivas MCP expostas (`4` ferramentas, `1` view e `1` prompt) e paridade de campos entre provedor real e simulado.
- **`METER`:** Handshake e chamadas em lote registrados no Claude Desktop, Manufact Inspector e execução ao vivo em `https://suap.ifs.edu.br`.
- **`GOAL`:** Operação integral das `4` ferramentas, `1` interface visual e `1` prompt parametrizado nos clientes de referência e compatibilidade completa do `AlunoSUAPSchema` nos modos `mock` e `suap`.
- **`FAIL`:** Rejeição de esquema JSON-RPC durante `tools/list`, `prompts/get` ou `resources/read`, ou divergência de campos exigidos entre SUAP real e mock.

#### `RNF-08` — Portabilidade e Autocontenção Local (`TAG: Quality.Portability.SelfContained`)
- **Declaração:** A aplicação **deve** empacotar sua interface visual como bundle estático inline autocontido para execução local em Node.js sem dependência de CDNs externas ou compilação nativa específica em tempo de execução.
- **`AMBITION`:** Viabilizar execução offline determinística em bancadas experimentais e clientes desktop com política restritiva de *iframe sandbox*.
- **`SCALE`:** Quantidade de requisições externas de código, estilos ou ícones necessárias para renderizar a view empacotada dentro do cliente hospedeiro.
- **`METER`:** Execução de `npm run build` (`mcp-use build --inline`) e abertura da view em ambiente local sob CSP restritiva.
- **`GOAL`:** `0` dependências remotas obrigatórias de interface em runtime após build `--inline` no ambiente Windows + Node.js (`>= 22.22.2`).
- **`FAIL`:** Bloqueio de renderização da view por falha de rede externa ou violação de CSP em cliente local.
