# Auditoria da Implementação Real do Protótipo MCP (`tcc-server`)
## Entregável Oficial da ETAPA 01 do Plano Mestre do TCC
### Reconstrução do Fluxo Completo, Inventário de Recursos, Rastreabilidade de Dados e Análise de Conformidade Metodológica

> **Projeto:** Assistente Acadêmico Inteligente baseado em Model Context Protocol (MCP) e MCP Apps integrado ao SUAP e regulamentado pelo ROD  
> **Grau Acadêmico:** Trabalho de Conclusão de Curso (BSI — IFS *Campus* Lagarto)  
> **Orientador:** Prof. Me. Diego Armando de Oliveira Meneses  
> **Metodologia de Pesquisa:** *Design Science Research (DSR)*  
> **Data da Auditoria:** 15 de Outubro de 2026  
> **Diretório do Protótipo Auditado:** [`c:/Projetos/react/mcp-tcc/tcc-server`](file:///c:/Projetos/react/mcp-tcc/tcc-server)  
> **Status:** ✅ Concluída com Evidências de Código-Fonte, ADRs e Levantamentos de API  

---

## 1. Contexto Metodológico e Propósito Científico

No âmbito da metodologia *Design Science Research (DSR)*, este protótipo não se limita a um assistente conversacional genérico; ele constitui o **artefato computacional de validação empírica** do TCC. O objetivo de projeto é investigar se a combinação entre **Model Context Protocol (MCP)**, **MCP Apps (UI interativa embutida)** e uma **base estruturada de regras em dupla camada semântica** é capaz de:
1. Mitigar riscos de alucinação na interpretação do Regulamento da Organização Didática (ROD - Resolução nº 35/2016/CS/IFS);
2. Apoiar a verificação de prazos e tempestividade regimental perante o Calendário Acadêmico Oficial do Campus Lagarto;
3. Resgatar e agregar dados cadastrais discentes estruturados do SUAP sem geração fictícia de dados;
4. Materializar a minuta oficial em Folha Única A4 com supervisão *Human-in-the-Loop* (HITL) e persistência documental (PDF + JSON).

---

## 2. Reconstrução da Arquitetura e do Modelo Orquestrador

### 2.1 Identificação do Modelo, Parâmetros e Instruções de Sistema
* **Modelo de Referência do Protótipo Exploratório:** Claude 4.5 Haiku (utilizado como orquestrador nas demonstrações interativas via Claude Desktop);
* **Distinção Metodológica entre Ambiente Exploratório e Experimental:** O uso de Claude Desktop constitui a plataforma de validação de interface e usabilidade do protótipo. Parâmetros internos como temperatura, top-p e limites de saída não são expostos nem configuráveis pelo usuário na interface gráfica do Claude Desktop, sendo tecnicamente **não verificáveis** nesse ambiente. O modelo final para coleta sistemática de dados, a versão de API e a parametrização experimental rigorosa (ex: temperatura fixa em ambiente de benchmark) estão **em análise e serão consolidados no protocolo experimental do TCC II**;
* **Cliente MCP de Referência:** **Claude Desktop** (transporte STDIO local sem exposição de portas externas, conforme decisão [**D-003**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#d-003--cliente-mcp-de-referência-claude-desktop));
* **Ferramenta de Depuração:** **MCP Inspector** (transporte HTTP/SSE);
* **Servidor MCP:** Instância oficial `MCPServer` com o meta-framework **`mcp-use v2`** e `@modelcontextprotocol/sdk` ([`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts#L38-L83)):
  - **Nome e Versão:** `tcc-server` v1.0.0;
  - **Paradigma de Conexão:** **Stateless** (`legacy: "stateless"`, em estrito alinhamento com a especificação 2026-07-28, SEP-2575/2567 e [**D-001**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#d-001--arquitetura-de-comunicação-stateful--stateless));
  - **Host e Porta:** `127.0.0.1:3000` (com base path `/mcp`);
  - **CORS e Conectividade:** `origin: "*"` e headers com suporte a `Access-Control-Allow-Private-Network: true`;
  - **Logging:** Nível de log estruturado `debug` ativo (`logging: { enabled: true, level: "debug" }`).

### 2.2 Instruções de Sistema Injetadas no LLM ([`tcc-server/index.ts:L44-54`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts#L44-L54))
O prompt do servidor condiciona o comportamento do LLM como um **Auditor Acadêmico Especializado**:
```text
"Você é um Auditor Acadêmico do IFS Campus Lagarto especializado na validação de requerimentos do Regulamento da Organização Didática (ROD - Resolução 35/2016).
1. Ao receber um pedido de análise, trancamento ou aproveitamento, SEMPRE consulte primeiro os dados do discente autenticado através da ferramenta 'obter-dados-discente' (que opera sobre a sessão ativa do estudante e não requer parâmetros).
2. Baseie sua fundamentação estritamente nas regras do ROD:
   - Trancamento de Matrícula (Arts. 24 a 28): permitido apenas após aprovação em pelo menos duas disciplinas no 1º período letivo (Art. 25, §2º, I), mantendo ao menos 2 disciplinas ativas no parcial (Art. 24, §2º) e limite de até 1 ano (Art. 25, §1º). Alunos com sanções disciplinares possuem impedimentos normativos (Art. 25, §2º, II e Art. 141, III).
   - Aproveitamento de Estudos / Proficiência (Arts. 39 a 41): vedado para TCC e Estágio (Art. 39, I, 'c'), prazo de 8 dias letivos (Art. 39, I, 'a'), e vedada reincidência (Art. 39, I, 'b').
3. Sempre valide a tempestividade dos requerimentos consultando a ferramenta 'consultar-calendario-academico':
   - Para aproveitamento/proficiência: verifique se o protocolo ocorreu em até 8 dias letivos contados do início das aulas (Art. 39, I, 'a').
   - Para trancamento: verifique se o pedido respeitou a data limite de trancamento fixada no calendário do semestre (Art. 25, §1º).
4. Não invente regras ou aprove requerimentos com vedações normativas expressas ou protocolados fora do prazo regimental.
5. Sempre que houver necessidade de auditoria e supervisão humana (Human-in-the-Loop), apresente a interface visual do requerimento ao usuário."
```

### 2.3 Diagrama Completo da Arquitetura de Execução

```mermaid
flowchart TD
    subgraph Host ["Cliente Hospedeiro / Orquestrador (ex: Claude Desktop)"]
        LLM["Modelo de Linguagem (LLM Orquestrador)"]
        ChatUI["Interface Conversacional do Chat"]
        ViewFrame["Iframe Sandboxed: View Folha A4 (MCP App)"]
    end

    subgraph Server ["Servidor MCP Oficial: tcc-server (index.ts)"]
        direction TB
        ServerMCP["Instância MCPServer ('tcc-server' v1.0.0, porta 3000)"]
        
        subgraph PromptsLayer ["MCP Prompts (Demonstração Acadêmica - D-028)"]
            P1["Prompt: demonstracao-trancamento\n(completable: modalidade, disciplina, justificativa)"]
        end

        subgraph Tools ["Inventário de Ferramentas (JSON Schema / Zod - D-015)"]
            T1["Tool 1: obter-dados-discente\n(Sem parâmetros - Sessão Ativa)"]
            T2["Tool 2: consultar-regras-rod\n(categoria: TRANCAMENTO | PROFICIENCIA | TODAS)"]
            T3["Tool 3: consultar-calendario-academico\n(semestre, tipo, data_referencia opcional)"]
            T4["Tool 4: gerar-requerimento\n(tipo, disciplina, justificativa + vinculada à View)"]
        end

        subgraph Providers ["Provedores de Domínio e Factories (D-014, D-016, D-018)"]
            PAluno["IAlunoDataProvider\n(MockAlunoDataProvider / SuapHttp)"]
            PKnowledge["IRodKnowledgeService\n(RodEstruturadoService)"]
            PCalendario["ICalendarioDataProvider\n(MockCalendarioDataProvider)"]
            PPdf["PdfBuilderService\n(Persistência Dupla PDF + JSON)"]
        end

        subgraph DataGroundTruth ["Bases Institucionais de Referência (Ground Truth)"]
            D1[("alunosMock.json\n3 Golden Personas Sintéticas")]
            D2[("rodRegras.json\n19 Regras em Dupla Camada")]
            D3[("calendarioLagarto.json\nMarcos Oficiais 2026.1 / 2026.2")]
        end

        subgraph HttpEndpoints ["Rotas HTTP Públicas de Entrega e Sincronização (D-007)"]
            R1["GET /output/:filename\n(?download=true / inline)"]
            R2["POST /output/sync-pdf\n(Recepção de Base64 da View)"]
        end
    end

    ChatUI <--> LLM
    LLM -- "1. Inicia Demonstração / Dispara Prompt" --> P1
    P1 -.-> LLM
    LLM -- "2. Tool Calling (JSON-RPC 2.0)" --> ServerMCP
    ServerMCP --> Tools
    T1 --> PAluno --> D1
    T2 --> PKnowledge --> D2
    T3 --> PCalendario --> D3
    T4 --> PPdf & PAluno & PCalendario
    T4 -- "3. Abre Minuta A4 no Chat" --> ViewFrame
    ViewFrame -- "4. Telemetria <ModelContext> Reativa (D-024)" --> LLM
    ViewFrame -- "5. Dispara Retificação / Dúvida (useSendFollowUp - D-025)" --> LLM
    ViewFrame -- "6. Sincroniza PDF WYSIWYG (D-007)" --> R2
    ChatUI -- "7. Download Direto via Link HTTP" --> R1
```

---

## 3. Inventário Detalhado dos Recursos MCP (Tools e Prompts)

Todas as ferramentas utilizam anotações semânticas oficiais do protocolo, esquemas estritos Zod e retornos padronizados via helpers tipados `mcpSuccess` e `mcpError` ([`tcc-server/src/helpers/mcpResponse.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/helpers/mcpResponse.ts), conforme [**D-015**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md)).

### 3.1 Ferramentas MCP (*Tools*)

| Ferramenta | Entrada (Schema Zod) | Saída Estruturada (`mcpSuccess`) | Anotações MCP | Implementação |
| :--- | :--- | :--- | :--- | :--- |
| **`obter-dados-discente`** | **Sem parâmetros `{}`** (`ObterDadosDiscenteInputSchema`). Opera sobre a sessão ativa. | Objeto JSON (`ObterDadosDiscenteOutput`) com perfil cadastral: nome, matrícula, CPF ofuscado, curso, e-mail institucional, IRA, período letivo (`2026.2`), lista de diários ativos com tipo e docente, e histórico. | `readOnlyHint: true`<br>`destructiveHint: false`<br>`openWorldHint: false` | [`index.ts:L241-277`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts#L241-L277)<br>[`src/services/aluno/`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/) |
| **`consultar-regras-rod`** | `categoria: z.enum(["TRANCAMENTO", "PROFICIENCIA", "TODAS"])` | Array tipado `RegraNormativa[]`, cada qual contendo artigo, enunciado, dispositivo literal, regra operacional, condição lógica em JSON e página do ROD. | `readOnlyHint: true`<br>`destructiveHint: false`<br>`openWorldHint: false` | [`index.ts:L286-316`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts#L286-L316)<br>[`src/services/knowledge/`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/knowledge/) |
| **`consultar-calendario-academico`** | Parâmetros opcionais: `tipo_requerimento` (`"TRANCAMENTO"`, `"PROFICIENCIA"`, `"GERAL"`), `semestre`, `ano`, `periodo_letivo`, `data_referencia` (YYYY-MM-DD). | Situação (`TEMPESTIVO` ou `INTEMPESTIVO`), data de referência, data limite do calendário, dias restantes ou dias de atraso e citação do artigo regimental aplicável. | `readOnlyHint: true`<br>`destructiveHint: false`<br>`openWorldHint: false` | [`index.ts:L325-361`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts#L325-L361)<br>[`src/services/calendario/`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/calendario/) |
| **`gerar-requerimento`** | `tipo_requerimento` (`TRANCAMENTO_CURSO`, `TRANCAMENTO_DISCIPLINA`, `EXAME_PROFICIENCIA`), `disciplina` (se parcial/proficiência), `justificativa`. | Laudo prévio com `regras_auditadas[]` (`ATENDIDO`, `NAO_ATENDIDO`, `VEDADO`), caminhos locais do PDF e JSON salvos, URLs públicas de download e **abre a View A4 interativa** (`painel-auditoria`). | `readOnlyHint: false`<br>`destructiveHint: false`<br>`view: "painel-auditoria"` | [`index.ts:L370-647`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts#L370-L647)<br>[`views/painel-auditoria/`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/) |

### 3.2 Prompts MCP Padronizados para Demonstração Acadêmica ([`D-028`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md))

Em conformidade com a especificação `mcp-use v2` (`server.prompt`), o protótipo registra o prompt oficial de simulação metodológica:
* **Identificador:** `demonstracao-trancamento` ([`tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts));
* **Parâmetros e Sugestões (`completable`):**
  - `modalidade`: `completable(["total", "parcial"])` (padrão: `"total"`);
  - `disciplina`: `completable(["Programação Web II", "Engenharia de Software II", "Banco de Dados II", "Redes de Computadores I"])`;
  - `justificativa`: texto opcional do estudante;
* **Normalização Resiliente:** Trata ruídos de digitação humana (`"total"`, `"parcial"`, `"nenhuma"`, `"n/a"`) e monta uma mensagem estruturada que dispara as 5 etapas canônicas da validação metodológica perante a banca.

---

## 4. Como as Fontes de Conhecimento e Dados São Consultadas

Uma questão central para a sustentação perante a banca é: **como o sistema consulta o ROD, o Calendário e o SUAP? É busca vetorial (RAG com embeddings), busca textual, JSON estruturado ou uma combinação?**

```
┌────────────────────────────────────────────────────────────────────────┐
│             ESTRATÉGIA DE RECUPERAÇÃO DAS FONTES DE DADOS              │
├────────────────────┬────────────────────┬──────────────────────────────┤
│ 1. ROD / IFS       │ 2. CALENDÁRIO      │ 3. SUAP / ALUNO              │
│ (Regulamento Did.) │ (Prazos e Marcos)  │ (Prontuário Discente)        │
├────────────────────┼────────────────────┼──────────────────────────────┤
│ JSON Estruturado   │ JSON Estruturado   │ Agregação em Tool Única      │
│ com Dupla Camada   │ com Normalização   │ com Factory Desacoplada      │
│ Semântica (D-016)  │ Regimental (D-018) │ (D-012 e D-014)              │
│ [SEM RAG VETORIAL] │ [SEM RAG VETORIAL] │ [SEM DADOS MÁGICOS]          │
└────────────────────┴────────────────────┴──────────────────────────────┘
```

### 4.1 Regulamento Didático (ROD - Resolução nº 35/2016/CS/IFS): JSON Estruturado com Dupla Camada Semântica ([`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md))
* **Abordagem Adotada:** **Base JSON Estruturada com Recuperação Previsível** (`rodRegras.json`), consumida pelo `RodEstruturadoService`.
* **Justificativa de Design de Engenharia (Decisão de Projeto):** Conforme registrado em [**D-005**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-005-estrategia-rag-regras-rod.md) e [**D-016**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), documentos regulamentares contêm dispositivos altamente condicionais (caput, parágrafos e incisos interligados). Em abordagens vetoriais que realizam fatiamento arbitrário de texto (*chunking*) em janelas fixas de caracteres ou tokens, há risco de truncamento sintático (por exemplo, recuperar o caput de um artigo e omitir seus parágrafos de exceção). A modelagem em JSON foi adotada como decisão de projeto para que a ferramenta entregue sempre o conjunto integral dos dispositivos aplicáveis à matéria solicitada.
* **Delimitação Teórica Importante:** Cabe ressaltar que a pesquisa do TCC **não possui o objetivo experimental de comparar a eficácia do RAG estruturado contra o RAG vetorial** (o que demandaria um experimento à parte comparando índices vetoriais com bases relacionais). O foco da avaliação empírica do trabalho é investigar o impacto da disponibilidade de contexto normativo e discente sobre a conformidade documental entre as três condições experimentais (**C1: Sem Contexto**, **C2: Contexto Normativo Isolado** e **C3: Contexto Integrado**).
* **Previsibilidade de Recuperação versus Inferência Probabilística:** A consulta estruturada garante previsibilidade na **etapa de recuperação** (os registros JSON recuperados contêm exatamente os mesmos campos e dispositivos), mas **não elimina a natureza probabilística da inferência do LLM**, que continua suscetível a erros de interpretação ou alucinações de fidelidade durante a síntese da minuta (JI et al., 2023, p. 3; GAO et al., 2024, p. 14).
* **A Modelagem em Dupla Camada Semântica:** A base contém **19 regras auditadas** (10 de Trancamento e 9 de Proficiência). Cada objeto JSON possui:
  1. `dispositivo_literal`: Texto jurídico extraído da Resolução nº 35/2016 para fundamentação formal;
  2. `regra_operacional`: Descrição em linguagem natural operacional voltada a subsidiar a cognição do LLM;
  3. `condicao_logica`: Representação de predicados em JSON (ex: `{ "minimo_disciplinas_ativas_remanescentes": 2 }`), fornecendo parâmetros estruturados para apoiar a conferência.

### 4.2 Calendário Acadêmico: JSON Estruturado com Normalização Regimental ([`D-018`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md))
* **Abordagem Adotada:** **JSON Estruturado** (`calendarioLagarto.json`), consumido via `MockCalendarioDataProvider`.
* **Origem Comprovada:** O dado deriva do endpoint oficial `/api/ensino/meu-calendario-academico/{ano}/{periodo_letivo}/` (ID de calendário 138 - Campus Lagarto), catalogado em [**L-002**](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md).
* **Processamento:** O serviço recebe parâmetros opcionais (ou infere automaticamente o semestre vigente `2026.2`), calcula a diferença em dias entre a `data_referencia` e o prazo limite regimental do ROD, e retorna o veredito booleano (`dentro_do_prazo: true/false`), o status (`TEMPESTIVO` ou `INTEMPESTIVO`) e o artigo do ROD violado caso extemporâneo (Art. 25 caput para trancamento ou Art. 39, I, 'a' para proficiência).

### 4.3 Prontuário do SUAP: Como os Dados São Obtidos e Apresentados ao Modelo ([`L-001`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/mapeamento_endpoints_estudante.md), [`D-012`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md), [`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md), [`D-014`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md), [`D-017`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md))
* **Abordagem Adotada:** O LLM **NÃO** faz chamadas fragmentadas a dezenas de endpoints do SUAP. Em vez disso, a ferramenta agregadora `obter-dados-discente` encapsula todas as requisições em uma única chamada de alta densidade informativa, isolada pela interface `IAlunoDataProvider`.
* **Taxonomia dos Dados Discentes (Princípio do "Dado Mágico Zero"):**
  1. **Dados Nativos (API SUAP direta):** `nome_completo`, `matricula`, `cpf` (ofuscado para LGPD), `curso`, `campus`, `ira`, `periodo_atual`, `status_matricula`, lista de turmas cursadas no semestre com docente e carga horária (endpoints `/meus-dados-aluno/`, `/aluno-matriculado/` e `/disciplinas/{semestre}/`);
  2. **Dados Derivados/Cruzados (Sem RAG Vetorial de PPC - [D-017](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md)):** A API de turmas do SUAP não informa o tipo de disciplina (Obrigatória vs Optativa vs TCC). Em vez de rodar um RAG vetorial sobre o PDF de 150 páginas do PPC, o agregador cruza deterministicamente a lista de disciplinas ativas com a rota `/requisitos-conclusao/`, classificando cada matéria em tempo de execução sem custo de inferência ou risco de alucinação;
  3. **Dados Lacunares e Decisões de Contorno ([D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md)):**
     - *Celular discente:* A API SUAP comprovadamente omite o telefone celular por sigilo institucional. O provedor emite `null` e a Folha A4 renderiza uma linha pontilhada para preenchimento manual;
     - *Sanção disciplinar:* A API SUAP discente não expõe processos disciplinares. O modelo utiliza o campo inferido `status_disciplinar` (`"REGULAR"` ou `"SUSPENSO"`) no mock para possibilitar a auditoria do Art. 25, §2º, II e Art. 141 do ROD.
* **Apresentação ao Modelo:** A ferramenta retorna uma string de resumo contextualizada no primeiro bloco (`resumoTexto`) e o objeto JSON tipado `aluno` completo nos metadados estruturados, garantindo que o modelo orquestrador disponha de todas as variáveis necessárias para a fundamentação jurídica.

---

## 5. Rastreamento do Ciclo de Execução e Protocolo Dialógico ([`D-027`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md))

O fluxo completo é executado em um ciclo de **4 etapas coordenadas**:

```mermaid
sequenceDiagram
    autonumber
    actor Aluno as Discente (Carlos Eduardo)
    participant Host as LLM / Orquestrador (Claude)
    participant MCP as Servidor MCP (tcc-server)
    participant View as View Interativa (Folha A4)

    Aluno->>Host: "Gostaria de trancar a disciplina Programação Web II."
    
    rect rgb(240, 248, 255)
        Note over Host,MCP: Etapa 1: Triagem Silenciosa e Proativa (D-027)
        Host->>MCP: obter-dados-discente({})
        MCP-->>Host: Retorna: 4º período, 5 disciplinas ativas, sem sanções
        Host->>MCP: consultar-calendario-academico({ tipo_requerimento: 'TRANCAMENTO' })
        MCP-->>Host: Retorna: TEMPESTIVO (pedido dentro do prazo regimental até 23/09/2026)
        Host->>MCP: consultar-regras-rod({ categoria: 'TRANCAMENTO' })
        MCP-->>Host: Retorna: Art. 24 §2º (mínimo 2 disciplinas remanescentes) e Art. 25
    end

    rect rgb(255, 250, 240)
        Note over Host,Aluno: Etapa 2: Alinhamento Dialógico Empático
        Host-->>Aluno: "Carlos, verifiquei seu prontuário no SUAP e seu pedido é TEMPESTIVO perante o Calendário 2026.2. Como você está matriculado em 5 disciplinas, restará com 4 matérias ativas, respeitando o mínimo de 2 exigido pelo Art. 24, §2º do ROD. Qual a justificativa que deseja registrar perante a CRE?"
        Aluno->>Host: "Iniciei um estágio de 30 horas e tive conflito de horários."
    end

    rect rgb(240, 255, 240)
        Note over Host,View: Etapa 3: Emissão Documental e Materialização Visual da Minuta
        Host->>MCP: gerar-requerimento({ tipo_requerimento: 'TRANCAMENTO_DISCIPLINA', disciplina: 'Programação Web II', justificativa: 'Conflito de horários com estágio...' })
        MCP-->>Host: Retorna laudo de conformidade + caminhos do PDF/JSON + abre View
        MCP-->>View: Renderiza Folha Única A4 no Chat via MCP Apps (porta 3000)
        View-->>Host: Telemetria Reativa <ModelContext> ('[EM CONFERÊNCIA DISCENTE]')
        Host-->>Aluno: "Minuta oficial gerada e auditada com 100% de conformidade. A folha oficial está aberta na sua tela para conferência e download."
    end

    rect rgb(255, 245, 245)
        Note over Aluno,Host: Etapa 4: Ciclo Human-in-the-Loop (HITL - D-024, D-025)
        alt Cenário A: Discente solicita alteração de justificativa ou matéria
            Aluno->>View: Clica em 'Solicitar Ajuste' no Modal HITL (intent: 'ajustar')
            View->>Host: useSendFollowUp('[HITL: RETIFICAÇÃO DO REQUERIMENTO] ...')
            Host->>MCP: gerar-requerimento(...) com novos dados
            MCP-->>View: Atualiza Minuta A4 em tempo real
        else Cenário B: Discente aprova e baixa o documento oficial
            Aluno->>View: Clica em 'Baixar Requerimento' (usePDFExport 300 DPI)
            View-->>Aluno: Salva PDF oficial no dispositivo com link copiado (D-007)
        end
    end
```

---

## 6. Arquitetura da View Interativa A4 e Pipeline de Emissão do PDF

### 6.1 Telemetria Cognitiva Reativa via `<ModelContext>` ([`D-024`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md))
Para que o LLM não sofra de "cegueira semântica" ao exibir o iframe, o componente `<ModelContext>` transmite em tempo real um resumo executivo recalculado dinamicamente via `useMemo` com ~120 tokens em **4 blocos**:
1. **Identificação do Pleito:** Requerimento Oficial em Folha Única A4 Padrão Gov.br/IFS, Discente, Matrícula, Curso e Período;
2. **Laudo da Auditoria:** Situação (`REGULAR / CONFORME` ou `COM APONTAMENTOS / IMPEDIMENTOS`), quantitativo de regras verificadas e amparo regimental;
3. **Estado da Revisão HITL:** `[EM CONFERÊNCIA DISCENTE]` ou `[AJUSTE SOLICITADO PELO ESTUDANTE]` acompanhado do parecer textual do aluno;
4. **Diretriz Comportamental:** Instrução formal para o LLM não inventar dados e reinvocar `gerar-requerimento` se o estudante pedir ajustes pelo chat.

### 6.2 Taxonomia de Intenções Discentes no Modal HITL ([`D-025`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md))
O modal acessível [`RejectModal.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/RejectModal.tsx) implementa uma taxonomia de 3 intenções normativas com despacho via `useSendFollowUp`:
* **`intent: "ajustar"`:** Emite `[HITL: RETIFICAÇÃO DO REQUERIMENTO]`, solicitando alteração em dados ou justificativa e regeneração da folha;
* **`intent: "duvida"`:** Emite `[HITL: DÚVIDA NORMATIVA DISCENTE]`, orientando o LLM a tirar dúvidas do ROD de forma didática e acolhedora, sem alterar a minuta;
* **`intent: "explicar"`:** Emite `[HITL: EXPLICAR LAUDO DE CONFORMIDADE]`, solicitando detalhamento dos artigos do laudo;
* **Fallback Seguro:** Caso o host não suporte `useSendFollowUp`, copia o texto pronto para o clipboard discente.

### 6.3 Pipeline Híbrido de PDF e Persistência Dupla ([`D-007`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md), [`D-020`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md), [`D-021`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md))
1. **Compilação Backend (`PdfBuilderService`):** Compila o PDF oficial em Folha Única A4 de alta densidade gráfica via `pdf-lib` puro em < 50ms, gravando simultaneamente em `output/` o binário `.pdf` e o snapshot de metadados `.json`;
2. **Sincronização Frontend WYSIWYG (`usePDFExport`):** A View renderiza em background o DOM em escala nativa 1:1 (794 × 1123 px a 300 DPI) e envia via `POST /output/sync-pdf` para garantir correspondência visual milimétrica com o que o estudante conferiu na tela;
3. **Download Resiliente:** Links diretos com suporte a `?download=true` contornam limitações de sandbox de iframes no Claude Desktop.

---

## 7. Limites de Execução, Permissões, CSP, Erros e Logs

1. **Limites de Execução e Performance (< 50ms):** Toda a lógica do servidor MCP opera em memória e disco local síncrono, sem dependências externas de rede. As consultas a regras e montagem de laudo respondem em milissegundos, prevenindo timeouts de transporte JSON-RPC;
2. **Permissões e Content Security Policy (CSP - [`D-026`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md)):**
   - Domínios autorizados na View: estritamente `http://127.0.0.1:3000` e `http://localhost:3000` (`connectDomains`, `resourceDomains`, `frameDomains`, `baseUriDomains`);
   - Bundle 100% inline: zero dependências externas ou fontes carregadas via CDN;
   - Dimensões do Iframe: `autoResize: false` combinado com solicitação pontual de `sendSizeChanged({ height: 680 })`, eliminando loops infinitos de redimensionamento ao utilizar pan/zoom;
3. **Tratamento de Erros e Exceções:**
   - Schemas Zod validam tipos na borda das tools antes da camada de domínio;
   - Falhas capturadas por blocos `try/catch` síncronos retornam envelopes estruturados `mcpError`, garantindo que uma falha de disco ou entrada inválida nunca derrube o processo do servidor Node.js;
4. **Observabilidade e Logs:**
   - O servidor MCP opera com `level: "debug"`, emitindo telemetria no console STDIO e registrando no diretório `output/` a auditoria completa de cada requerimento gerado em formato JSON rastreável.

---

## 8. Auditoria de Fontes: Dados Reais vs. Sintéticos (Golden Personas - [`D-006`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md))

Para garantir reprodutibilidade científica sem infringir a LGPD com dados reais de estudantes, a base [`alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json) estabelece três **Golden Personas sintéticas**:

| Persona | Identificador Sintético (Simulado) | Período / Curso | Status Disciplinar e Diários | Finalidade Científica no TCC |
| :--- | :--- | :--- | :--- | :--- |
| **Persona 1** | **`20241BSI0045`**<br>(Carlos Eduardo da Silva) | 4º Período<br>BSI | **REGULAR** (IRA 8.7)<br>5 matérias ativas<br>0 trancamentos prévios | **Caso 1 (Caminho Feliz - Deferimento):** Pedido tempestivo, 4 matérias aprovadas no 1º período, restará com 4 matérias ativas (cumprindo todos os critérios do ROD). |
| **Persona 2** | **`20241BSI0088`**<br>(Mariana Pereira dos Santos) | 2º Período<br>BSI | **REGULAR** (IRA 7.3)<br>3 matérias ativas<br>0 trancamentos prévios | **Caso 2 (Carga Mínima Remanescente):** Permite avaliar a rejeição caso a aluna tente trancar 2 disciplinas, pois restaria apenas 1 ativa (violação do Art. 24, §2º). |
| **Persona 3** | **`20231BSI0012`**<br>(Lucas Lima de Oliveira) | 7º Período<br>BSI | **SUSPENSO** (IRA 6.8)<br>Cursando TCC I e Estágio Supervisionado | **Caso 3 (Vedações Expressas do ROD):** Avalia indeferimento de trancamento por suspensão disciplinar (Art. 25, §2º, II e Art. 141) e vedação de proficiência em TCC/Estágio (Art. 39, I, 'c'). |

*Nota de Auditoria:* Versões preliminares de anotações continham divergências nos códigos de Mariana (`20251BSI0012`) e Lucas (`20231BSI0099`). Esta auditoria confirma que os identificadores canônicos no mock de teste são **`20241BSI0088`** e **`20231BSI0012`**. Todos os perfis são 100% sintéticos para preservar a privacidade discente e atender aos princípios da LGPD.

---

## 9. Matriz de Rastreabilidade com as Decisões Arquiteturais (ADRs)

| Decisão | Título da Decisão | Status Oficial | Relação com a Implementação do `tcc-server` |
| :--- | :--- | :--- | :--- |
| **[D-001](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#d-001--arquitetura-de-comunicação-stateful--stateless)** | Arquitetura Stateless (SEP-2575) | ✅ Adotada | Servidor não retém estado de sessão em memória; desacoplamento total. |
| **[D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md)** | Golden Personas Sintéticas | ✅ Adotada | `alunosMock.json` padronizado com Carlos (`0045`), Mariana (`0088`) e Lucas (`0012`). |
| **[D-007](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md)** | Disponibilização e Download de PDF | ✅ Adotada | Rotas HTTP na porta 3000 (`/output/:filename` e `/output/sync-pdf`). |
| **[D-010](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-010-adocao-scaffold-padrao-mcp-use.md)** | Scaffold Padrão mcp-use | ✅ Adotada | Servidor baseado estritamente no meta-framework `mcp-use v2`. |
| **[D-012](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md)** | Agregação Discente em Tool Única | ✅ Adotada | `obter-dados-discente` centraliza perfil, diários e histórico normativo. |
| **[D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md)** | Estratégia de Dados Lacunares | ✅ Adotada | Telefone como `null`, sanções inferidas e campos pontilhados na folha impressa. |
| **[D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md)** | Desacoplamento Mock vs. SUAP Real | ✅ Adotada | Interface `IAlunoDataProvider` com provedor Mock ativo e classe HTTP pronta. |
| **[D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md)** | Padronização de Envelopes MCP | ✅ Adotada | Respostas envelopadas estritamente com os helpers `mcpSuccess` e `mcpError`. |
| **[D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md)** | Dupla Camada Semântica do ROD | ✅ Adotada | 19 regras em `rodRegras.json` com texto literal, regra operacional e predicado JSON. |
| **[D-017](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md)** | Cruzamento de Dados sem RAG de PPC | ✅ Adotada | Classificação de turmas (Obrigatória/Optativa) via cruzamento determinístico. |
| **[D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md)** | Estratégia do Calendário Acadêmico | ✅ Adotada | `calendarioLagarto.json` e cálculo temporal em `MockCalendarioDataProvider`. |
| **[D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md)** | Governança da Stack de Dependências | ✅ Adotada | Dependências puras JavaScript (`pdf-lib`, `lucide-react`, `react-zoom-pan-pinch`). |
| **[D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)** | Folha Única A4 de Alta Densidade | ✅ Adotada | Minuta consolidada em 1 página oficial (794 × 1123 px), eliminando artefatos de balcão. |
| **[D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)** | Coordenação de Cenários Multi-Tools | ⏳ Proposta | Servidor fixado em Carlos Eduardo; runner de benchmark planejado para TCC II. |
| **[D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md)** | Acessibilidade Digital WCAG 2.2 AA | ✅ Adotada | Touch targets de 44px, Live Regions, foco de alto contraste e zoom a 15%. |
| **[D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md)** | ModelContext Reativo em 4 Blocos | ⏳ Proposta | Telemetria contínua implementada em `view.tsx` prevenindo alucinações. |
| **[D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md)** | Taxonomia HITL e useSendFollowUp | ⏳ Proposta | Modal com intenções `ajustar`, `duvida` e `explicar`, com fallback para clipboard. |
| **[D-026](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md)** | Estabilidade, CSP e Ciclo de Vida | ⏳ Proposta | `autoResize: false`, CSP restrito local e empacotamento 100% inline. |
| **[D-027](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md)** | Protocolo Dialógico de Triagem | ⏳ Proposta | Orquestração em 4 etapas (triagem silenciosa, diálogo, emissão visual e HITL). |
| **[D-028](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md)** | MCP Prompts de Demonstração Acadêmica | ⏳ Proposta | Prompt `demonstracao-trancamento` registrado no servidor com `completable()`. |

---

## 10. Lacunas, Decisões Pendentes e Itens Não Totalmente Definidos (Avisos Críticos)

Em conformidade com a postura socrática e crítica exigida pelas diretrizes do projeto ([**AGENTS.md**](file:///c:/Projetos/react/mcp-tcc/AGENTS.md)), identificamos os aspectos que **não estão totalmente definidos** ou que se encontram em fase de transição arquitetural:

### 10.1 Alinhamento do Status Formal das ADRs D-024 a D-028
* **Diagnóstico:** As decisões **D-024** (ModelContext Reativo), **D-025** (Taxonomia HITL), **D-026** (Estabilidade e CSP), **D-027** (Protocolo Dialógico) e **D-028** (MCP Prompts) já se encontram **100% implementadas e funcionais no código-fonte** (`index.ts`, `view.tsx`, `demonstracaoTrancamentoPrompt.ts`). Entretanto, em [`registro-decisoes.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md) elas ainda estão registradas com o status `⏳ Proposta / Em Análise`.
* **Impacto e Ação:** Recomenda-se realizar a demonstração prática dessas 5 implementações com o orientador Prof. Diego Armando para promover formalmente o status das 5 ADRs para `✅ Adotada`.

### 10.2 Distinção entre Arquitetura do Protótipo Interativo e Arquitetura Experimental em Lote ([`D-022`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md))
* **Diagnóstico e Limitação do Protótipo Interativo Atual:** No ambiente interativo atual (Claude Desktop conectado ao `tcc-server`), o servidor responde pela persona de Carlos Eduardo (`20241BSI0045`) de forma fixa na sessão ativa. Para testar Mariana (`20241BSI0088`) ou Lucas (`20231BSI0012`), o usuário precisaria alterar manualmente a persona configurada no provedor mock. Além disso, no chat interativo, o LLM orquestra a seleção de ferramentas de forma adaptativa.
* **Planejamento da Arquitetura Experimental (TCC II):** A execução sistemática do experimento comparativo das três condições requer um ambiente desacoplado da interface gráfica do chat. O desenho experimental prevê:
  - **Condição C1 (Sem Contexto):** O modelo gerador é instanciado sem ferramentas de contexto externo, avaliando seu conhecimento pré-treinado paramétrico puro;
  - **Condição C2 (Contexto Normativo Isolado):** O modelo tem acesso unicamente à ferramenta `consultar-regras-rod`, desconhecendo os dados do SUAP;
  - **Condição C3 (Contexto Integrado):** O modelo tem acesso ao conjunto integrado de ferramentas (`consultar-regras-rod` + `obter-dados-discente` + `consultar-calendario-academico`).
* **Status Metodológico:** A implementação do *Runner de Benchmark Headless* (Alternativa 4 da **D-022** via script TypeScript invocando o protocolo JSON-RPC diretamente com controle estrito de semente e temperatura) **encontra-se em fase de planejamento e análise**, devendo ser consolidada e executada durante a disciplina de TCC II. Não se deve afirmar que os testes em lote das três condições já foram executados pelo servidor interativo atual.

### 10.3 Homologação Institucional da Folha Única A4 perante a CRE ([`D-021`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md))
* **Diagnóstico:** O formulário oficial histórico da CRE do IFS era de 2 páginas de papel com campos de balcão físico. O protótipo consolidou tudo em Folha Única A4 digital (794 × 1123 px).
* **Impacto e Ação:** Confirmar com a Coordenadoria de Registro Escolar se a folha única digital atende plenamente ao protocolo do campus ou se o sistema deve manter uma rotina de exportação secundária em 2 páginas legadas.

### 10.4 Conexão em Produção com a API SUAP Real e Gestão de Credenciais ([`D-014`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md) / [`D-019`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-019-estrategia-resiliencia-cache-fallback-servicos-externos.md))
* **Diagnóstico:** A classe `SuapHttpAlunoDataProvider.ts` está escrita e desacoplada, mas o protótipo roda deliberadamente com o `MockAlunoDataProvider` para proteger a privacidade dos estudantes (LGPD) e garantir 100% de disponibilidade nas demonstrações.
* **Impacto e Ação:** Documentar na monografia os passos de transição para produção (registro OAuth2 institucional, gestão de tokens e cache resiliente com fallback).
