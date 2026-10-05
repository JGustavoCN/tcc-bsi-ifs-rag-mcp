# Especificação de Requisitos de Software

> **Projeto:** Avaliação de uma Arquitetura Híbrida RAG-MCP na Validação Normativa de Requerimentos Acadêmicos  
> **Autor:** José Gustavo Correia Nascimento  
> **Orientador:** Prof. Diego Armando de Oliveira Meneses  
> **Instituição:** Instituto Federal de Educação, Ciência e Tecnologia de Sergipe (IFS) — Campus Lagarto  
> **Curso:** Bacharelado em Sistemas de Informação  
> **Data:** Setembro de 2026  
> **Versão:** 2.2 (Especificação Consolidada Pós-Auditoria de Consistência Cruzada Etapa H1.1)  

---

> [!NOTE]
> **Changelog v2.2 (29/09/2026) — Consolidação H1.1 e Harmonização Metodológica:**
> 1. **Resolução da Colisão Histórica 53 vs. 64:** Mapeou-se a origem da divergência entre o catálogo preliminar v1.0 (64 itens brutos: 30 RF, 18 RNF, 16 RN com 53 Must have) e a revisão transitória v2.1 (53 itens totais). O catálogo oficial consolida-se em **49 requisitos de software** ($24\text{ RF} + 8\text{ RNF} + 17\text{ RN}$), priorizados pelo método MoSCoW em **41 Must have**, **4 Should have**, **2 Could have** e **2 Won't have**.
> 2. **Depuração Epistemológica de Falsos RNFs:** Escolhas técnicas e de infraestrutura (*TypeScript*, *transporte STDIO*, *modelo stateless*, *empacotamento inline*, *envelopes padronizados* e *governança de iframe de 680px*) deixam de figurar como requisitos de qualidade e passam a ser governadas exclusivamente no catálogo de **Decisões Arquiteturais (DA-01 a DA-27)**.
> 3. **Consolidação de 8 RNFs Legítimos de Qualidade (ISO/IEC 25010):** Os Requisitos Não Funcionais passam a representar exclusivamente atributos mensuráveis de conformidade: Confiabilidade/Auditabilidade (`RNF-01`), Segurança/LGPD (`RNF-02`), Acessibilidade Digital (`RNF-03`), Usabilidade HITL (`RNF-04`), Ergonomia de Scroll/Zoom (`RNF-05`), Estabilidade de Iframe (`RNF-06`), Resiliência (`RNF-07`) e Desempenho Local (`RNF-08`), com formulações prudentes e verificáveis.
> 4. **Segregação Rigorosa de MoSCoW:** A priorização MoSCoW é aplicada estritamente aos 49 requisitos de software. As 27 Decisões Arquiteturais (DA) e as 6 Restrições Experimentais (RE) permanecem fora dessa soma para não misturar categorias conceituais distintas.
> 5. **Precisão Metodológica sobre RN-13 e RN-14:** Formalizadas como regras levantadas no domínio e mantidas no catálogo de escopo, porém deliberadamente excluídas da implementação e da bancada experimental por demandarem análise de ementas externas.

---

## 1. Fundamentação Metodológica do Levantamento de Requisitos

### 1.1. Embasamento Teórico em Engenharia de Software

A presente especificação de requisitos foi estruturada em consonância com a literatura clássica de Engenharia de Software e em conformidade estrita com as diretrizes da norma internacional **ISO/IEC/IEEE 29148:2018** (*Systems and software engineering — Life cycle processes — Requirements engineering*), que padroniza os processos do ciclo de vida da engenharia de requisitos.

O processo adota como alicerce as seguintes obras de referência:

- **Sommerville (2011):** Define *elicitação de requisitos* como a etapa técnica e social voltada a compreender o que os diferentes stakeholders esperam do sistema, mapeando serviços, propriedades emergentes e restrições operacionais por meio de técnicas diretas e indiretas (SOMMERVILLE, 2011, p. 85).
- **Pressman e Maxim (2021):** Caracterizam a engenharia de requisitos como o conjunto de atividades que estabelece um entendimento sólido sobre o impacto do software no negócio, avaliando viabilidade técnica, negociando soluções aceitáveis, especificando de forma não ambígua e gerenciando as mudanças decorrentes da implementação operacional (PRESSMAN; MAXIM, 2021, p. 133).
- **Wiegers e Beatty (2013):** Proferem que requisitos não devem expressar detalhes acidentais de implementação da linguagem de programação, mas necessidades genuínas de negócio e de usuário. Enfatizam o uso de técnicas analíticas de priorização (como o método MoSCoW) e matrizes de rastreabilidade bidirecionais entre necessidades, especificações, arquitetura e planos de verificação/teste (WIEGERS; BEATTY, 2013, p. 321).

### 1.2. Enquadramento Metodológico no TCC: Design Science Research (DSR)

No contexto deste Trabalho de Conclusão de Curso em Sistemas de Informação, a engenharia de requisitos atua como a formalização das classes de problemas e dos objetivos de projeto sob o paradigma de **Design Science Research (DSR)**. O artefato computacional desenvolvido (servidor MCP + módulo RAG + interface MCP Apps) visa solucionar gargalos reais de atendimento em Instituições Federais de Ensino (IFEs).

Conforme estabelecido no [Capítulo 1 (Seção 1.5)](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/01-introducao.tex#L205-L265) e no [Capítulo 3 (Seção 3.1)](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex#L8-L30) do TCC, estabelece-se a distinção metodológica indispensável entre o **Protótipo Desenvolvido** e o **Objeto de Investigação Científica**:

| Dimensão Metodológica | Protótipo Desenvolvido (Produto Tecnológico / DSR) | Objeto de Investigação (Experimento Científico Controlado) |
|:----------------------|:---------------------------------------------------|:-----------------------------------------------------------|
| **Finalidade** | Assistente Acadêmico Inteligente para autoatendimento discente integrado ao ecossistema do IFS. | Avaliar comparativamente o impacto de arquiteturas de injeção de contexto na conformidade normativa de decisões. |
| **Escopo Funcional** | Dúvidas regimentais gerais (ROD e PPC), consulta ao prontuário do aluno (SUAP) e geração de minutas com auditoria visual. | Validação normativa restrita a 2 requerimentos objetivos: **Trancamento de Matrícula** e **Exame de Proficiência**. |
| **Papel na Pesquisa** | Artefato de engenharia de software concebido como prova de conceito aplicada. | Experimento computacional laboratorial com variáveis controladas e isolamento de efeitos estocásticos. |
| **Métrica Primária** | Estabilidade de protocolo, usabilidade e acessibilidade digital (WCAG 2.2 Nível AA). | **Taxa de Conformidade do Documento (TCD)**, calculada a partir de 4 critérios binários objetivos. |

```mermaid
flowchart TD
    subgraph Prot["Protótipo Desenvolvido (Escopo Amplo DSR)"]
        F1["Consultas Gerais sobre o ROD e PPC\n(Resolução 35/2016)"]
        F2["Consulta de Dados do Discente\n(Notas, Disciplinas, Histórico)"]
        subgraph Exp["Objeto de Investigação (Escopo Experimental TCC)"]
            F3["Validação Normativa de Requerimentos\n(Trancamento de Matrícula e Proficiência)"]
            F4["Geração Documental em Folha Única A4\n(Painel de Auditoria MCP Apps & HITL)"]
        end
    end
    Exp --> TCD["Métrica de Avaliação Experimental:\nTaxa de Conformidade do Documento (TCD)"]
```

### 1.3. Conformidade com a Norma ISO/IEC/IEEE 29148:2018

Esta especificação observa estritamente os processos normativos da ISO/IEC/IEEE 29148:
- **Cláusula 6.2 (Stakeholder Requirements Definition):** Mapeamento direto das dores operacionais da Coordenadoria de Registro Escolar (CRE) e Coordenação de BSI;
- **Cláusula 6.3 (System Requirements Analysis):** Decomposição em Requisitos Funcionais (RF), Não Funcionais (RNF) e Regras de Negócio (RN);
- **Cláusula 6.4 (Software Requirements Specification - SRS):** Especificação completa com identificadores únicos, rastreabilidade bidirecional e isolamento de decisões tecnológicas.

### 1.4. Referências Bibliográficas para Citação no TCC

```bibtex
@book{sommerville2011,
    author    = {Ian Sommerville},
    title     = {Engenharia de Software},
    year      = {2011},
    edition   = {9},
    publisher = {Pearson Prentice Hall},
    address   = {São Paulo}
}

@book{pressman2021,
    author    = {Roger S. Pressman and Bruce R. Maxim},
    title     = {Engenharia de Software: Uma Abordagem Profissional},
    year      = {2021},
    edition   = {9},
    publisher = {AMGH Editora},
    address   = {Porto Alegre}
}

@book{wiegers2013,
    author    = {Karl Wiegers and Joy Beatty},
    title     = {Software Requirements},
    year      = {2013},
    edition   = {3},
    publisher = {Microsoft Press},
    address   = {Redmond}
}

@standard{iso29148,
    author       = {{ISO/IEC/IEEE}},
    title        = {Systems and software engineering — Life cycle processes — Requirements engineering},
    number       = {29148:2018},
    year         = {2018},
    organization = {International Organization for Standardization}
}
```

---

## 2. Processo de Elicitação de Requisitos

### 2.1. Técnicas de Elicitação Empregadas

Conforme a taxonomia clássica de Sommerville (2011, Cap. 4), o levantamento de requisitos combinou 6 abordagens investigativas complementares:

| Técnica / Atividade | Aplicação no Contexto do Projeto | Artefato Gerado / Evidência |
|:--------------------|:---------------------------------|:----------------------------|
| **Consultas Exploratórias** | Entrevistas semiestruturadas com o Coordenador do Bacharelado em Sistemas de Informação e a Coordenadora de Registro Escolar (CRE) do IFS Campus Lagarto, mapeando os principais gargalos no fluxo de entrada de requerimentos discentes. | Contextualização do Problema ([Capítulo 1](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/01-introducao.tex#L143-L185)) |
| **Análise Documental** | Exame sistemático da Resolução nº 35/2016/CS/IFS (Regulamento da Organização Didática — ROD), do Calendário Acadêmico 2026 da Graduação do Campus Lagarto e do formulário físico histórico da CRE. | [L-003](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-003-uso-rod-tcc.md), [L-002](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md) e [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md) |
| **Análise de Sistemas Existentes** | Mapeamento exaustivo dos endpoints públicos e autenticados da API SUAP (`/api/ensino/`), verificação das estruturas de JSON retornadas, avaliação de dados lacunares e estudo da interface discente do SUAP. | [L-001](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/) e [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md) |
| **Revisão de Trabalhos Correlatos** | Análise de iniciativas acadêmicas correlatas em IFEs brasileiras (Cecílio, PLUTO, MINERVA, CampusHubAI, etc.), identificando subsídios a requisitos de usabilidade, lacunas de integração em tempo real e carência de interfaces interativas. | [Capítulo 2](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/02-referencial.tex) |
| **Prototipação Iterativa (Spikes Técnicos)** | Construção e teste de protótipos incrementais: PoC Python com conexão JWT, servidor baseline TypeScript e o servidor oficial modular `tcc-server/`. | `legacy/`, `tcc-server/`, [D-009](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-009-analise-frameworks-mcp-e-deploy-nuvem.md) e [D-010](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-010-adocao-scaffold-padrao-mcp-use.md) |
| **Análise de Especificações Técnicas** | Estudo formal das especificações abertas da Anthropic e Linux Foundation: protocolo MCP 2026-07-28, MCP Apps (SEP-1865), MRTR (SEP-2322) e diretrizes WCAG 2.2 Nível AA. | [L-004](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-004-estado-da-arte-mcp.md), [D-001](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md) e [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) |

### 2.2. Diagrama do Fluxo de Elicitação e Rastreabilidade

```mermaid
flowchart LR
    subgraph PassoA["Fase 1: Elicitação de Domínio (L-001 a L-007)"]
        CE["Consultas Exploratórias\n(Coord. BSI e CRE)"]
        AD["Análise Documental\n(ROD, Calendário, Formulário)"]
        AS["Análise de Sistemas\n(API SUAP e Interface Web)"]
        BM["Revisão de Correlatos\n(Assistentes em IFEs)"]
        PT["Prototipação Iterativa\n(Spikes MCP + RAG)"]
        AE["Análise de Specs Abertas\n(MCP 2026, SEP-1865, WCAG)"]
    end

    subgraph PassoB["Fase 2: Especificação de Requisitos (49 Requisitos)"]
        RF["24 Requisitos Funcionais (RF)"]
        RNF["8 Requisitos Não Funcionais (RNF)"]
        RN["17 Regras de Negócio (RN)"]
    end

    subgraph PassoEng["Engenharia & Pesquisa Complementar"]
        DA["27 Decisões Arquiteturais (DA)\n(Catálogo de Decisões)"]
        RE["6 Restrições Experimentais (RE)\n(Protocolo Científico)"]
    end

    subgraph PassoC["Fase 3: Priorização e Governança"]
        MO["Método MoSCoW\n(41 Must + 4 Should + 2 Could + 2 Won't)"]
        MR["Matriz de Rastreabilidade\n(Rastreabilidade Vertical)"]
    end

    CE --> RF & RN
    AD --> RN & RF
    AS --> RF
    BM --> RNF
    PT --> RF & DA
    AE --> DA & RNF

    RF --> MO
    RNF --> MO
    RN --> MO
    MO --> MR
    DA -.-> MR
    RE -.-> MR
```

---

## 3. Matriz de Requisitos Funcionais (RF)

Os Requisitos Funcionais delimitam as ações operacionais executadas pelo sistema. Encontram-se categorizados por componente oficial do servidor [`tcc-server/`](file:///c:/Projetos/react/mcp-tcc/tcc-server/).

### 3.1. Módulo: Acesso e Agregação de Dados Discentes (SUAP / MCP)

| ID | Descrição Operacional Detalhada | Prioridade | Status | Ferramenta / Componente Oficial | ADRs Associadas |
|:---|:--------------------------------|:----------:|:------:|:--------------------------------|:----------------|
| **RF-01** | O sistema deve recuperar o perfil cadastral completo do estudante atualmente autenticado na sessão ativa do SUAP (nome completo, matrícula, curso, e-mail institucional, IRA e período letivo de referência), sem exigir fornecimento manual de matrícula na chamada da ferramenta. | **Must** | ✅ Implementado | Tool `obter-dados-discente` (`index.ts`) | [D-012](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md), [D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md), [D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md) |
| **RF-02** | O sistema deve recuperar a relação consolidada de disciplinas em que o discente se encontra matriculado no semestre vigente, incluindo código, nome, carga horária, docente responsável e categoria curricular derivada (`OBRIGATORIA`, `OPTATIVA`, `TCC`, `ESTAGIO`). | **Must** | ✅ Implementado | Tool `obter-dados-discente` | [D-012](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md), [D-017](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md) |
| **RF-03** | O sistema deve consultar o histórico acumulado de semestres de trancamento total já usufruídos pelo discente, garantindo suporte ao controle do prazo máximo estipulado pelo regulamento. | **Must** | ✅ Implementado | Provedor Discente / Mock (`alunosMock.json`) | [D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md), ROD Art. 25 §1º |
| **RF-04** | O sistema deve informar o status disciplinar do discente, indicando se há registro ativo de processo disciplinar discente ou cumprimento de sanção de suspensão acadêmica. | **Must** | ✅ Implementado | Provedor Discente / Mock (`alunosMock.json`) | [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md), ROD Art. 25 §2º, II e III |
| **RF-05** | O sistema deve totalizar a carga horária acumulada já obtida pelo discente mediante aproveitamento de estudos ou proficiências anteriores, permitindo a checagem do teto legal de 50%. | **Must** | ✅ Implementado | Provedor Discente / Mock (`alunosMock.json`) | ROD Art. 39 caput, [D-017](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md) |
| **RF-06** | O sistema deve contabilizar a quantidade de componentes curriculares concluídos com aprovação no primeiro período do curso, amparando a análise de elegibilidade de trancamento voluntário. | **Must** | ✅ Implementado | Provedor Discente / Mock (`alunosMock.json`) | ROD Art. 25 §2º, I, [D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md) |

### 3.2. Módulo: Base Normativa e Prazos do Calendário (RAG Estruturado)

| ID | Descrição Operacional Detalhada | Prioridade | Status | Ferramenta / Componente Oficial | ADRs Associadas |
|:---|:--------------------------------|:----------:|:------:|:--------------------------------|:----------------|
| **RF-07** | O sistema deve disponibilizar consulta filtrada às regras normativas da Resolução nº 35/2016/CS/IFS (ROD) estruturadas com Dupla Camada Semântica (`dispositivo_literal` + `regra_operacional`), permitindo filtragem por categoria (`TRANCAMENTO`, `PROFICIENCIA` ou `TODAS`). | **Must** | ✅ Implementado | Tool `consultar-regras-rod` (`index.ts`) | [D-005](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-005-estrategia-rag-regras-rod.md), [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **RF-08** | O sistema deve consultar os marcos e prazos limites do Calendário Acadêmico Oficial do Campus Lagarto (datas de início/término das aulas, limite regimental de trancamento e janela de 8 dias letivos para exame de proficiência). | **Must** | ✅ Implementado | Tool `consultar-calendario-academico` (`index.ts`) | [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md), [D-019](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-019-estrategia-resiliencia-cache-fallback-servicos-externos.md) |
| **RF-09** | O sistema deve permitir a simulação temporal de tempestividade mediante fornecimento opcional de um parâmetro `data_referencia` (formato ISO YYYY-MM-DD), viabilizando testes determinísticos de pedidos protocolados fora de prazo. | **Must** | ✅ Implementado | Tool `consultar-calendario-academico` | [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md), [D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md) |

### 3.3. Módulo: Validação Normativa e Geração Documental (Folha Única A4)

| ID | Descrição Operacional Detalhada | Prioridade | Status | Ferramenta / Componente Oficial | ADRs Associadas |
|:---|:--------------------------------|:----------:|:------:|:--------------------------------|:----------------|
| **RF-10** | O sistema deve confrontar as condições factuais do estudante (dados SUAP) contra as vedações regimentais do ROD e datas do Calendário antes de chancelar qualquer minuta de requerimento. | **Must** | ✅ Implementado | Lógica de Domínio da Tool `gerar-requerimento` | [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) |
| **RF-11** | O sistema deve gerar um parecer prévio de conformidade contendo o checklist normativo estruturado de cada regra auditada (com status binário `CONFORME` ou `IMPEDIMENTO`, dispositivo regimental e detalhamento fático). | **Must** | ✅ Implementado | Tool `gerar-requerimento` / View A4 | [D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md), [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md) |
| **RF-12** | O sistema deve preencher e materializar a minuta no formato padronizado de **Folha Única A4** (794 × 1123 px), consolidando identificação civil/acadêmica, tipo de pedido assinalado, amparo regimental do ROD, exposição de motivos circunstanciada, painel de pré-auditoria e blocos de despacho/assinatura. | **Must** | ✅ Implementado | Tool `gerar-requerimento` e View `painel-auditoria` | [D-007](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md), [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md), [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md) |
| **RF-13** | O sistema deve efetuar a **Persistência Dupla** em disco dos artefatos oficiais produzidos, salvando simultaneamente o binário compilado `.pdf` e o snapshot de estado computacional `.json` no diretório `tcc-server/output/` com carimbo de data/hora unívoco e cópia `latest`. | **Must** | ✅ Implementado | Rotas HTTP `/output/:filename` e sincronização síncrona | [D-007](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md), [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md) |
| **RF-14** | O sistema deve disponibilizar botões operacionais para download local do documento em PDF (captura WYSIWYG de alta resolução via Blob) e abertura em aba externa do navegador (`useOpenExternal`), evitando bloqueios de sandbox do iframe hospedeiro. | **Must** | ✅ Implementado | Componente `PreviewToolbar.tsx` (`html-to-image` + `jspdf`) | [D-007](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md), [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md) |

### 3.4. Módulo: Interface Visual Interativa e Supervisão Human-in-the-Loop (MCP Apps)

| ID | Descrição Operacional Detalhada | Prioridade | Status | Ferramenta / Componente Oficial | ADRs Associadas |
|:---|:--------------------------------|:----------:|:------:|:--------------------------------|:----------------|
| **RF-15** | O sistema deve renderizar a interface visual interativa (MCP App) diretamente no corpo da conversa do cliente MCP hospedeiro (Claude Desktop) através de recurso HTML `ui://`, sem demandar abertura de abas externas para a conferência inicial. | **Must** | ✅ Implementado | View `painel-auditoria` (`view.tsx`) | [D-004](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#L110-L142), [D-011](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md) |
| **RF-16** | O sistema deve fornecer controle declarativo de pan e zoom centrado na Folha A4, com ajuste automático à largura da viewport (*fit-to-width*), botões rápidos de zoom e contenção de scroll para suprimir a rolagem acidental da janela externa do chat. | **Must** | ✅ Implementado | Componentes `TransformWrapper` e `CappedWheelWrapper.tsx` | [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md), [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md), [D-026](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md) |
| **RF-17** | O sistema deve manter o modelo de linguagem ciente do estado do documento renderizado na tela através de telemetria semântica contínua em `<ModelContext>`, injetando um resumo executivo de 4 blocos (Identificação do Pleito, Amparo do ROD, Estado HITL e Diretriz de Conduta). | **Must** | ✅ Implementado | Hook `useMemo` / `<ModelContext>` em `view.tsx` | [D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md) |
| **RF-18** | O sistema deve implementar um modal acessível de supervisão discente estruturado em uma **Taxonomia de 3 Intenções HITL** (`ajustar`, `duvida`, `explicar`), permitindo despachar mensagens contextuais prefixadas e estruturadas diretamente para o chat do modelo via `useSendFollowUp`. | **Must** | ✅ Implementado | Componente `RejectModal.tsx` | [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md), [D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md) |
| **RF-19** | O sistema deve fornecer botões de seleção rápida (*chips*) com motivos frequentes de ajuste discente (ex: anexação de atestado de saúde, conflito de horário de trabalho, retificação de disciplina, amparo do Art. 25 do ROD). | **Should** | ✅ Implementado | Componente `RejectModal.tsx` | [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md), [D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md) |
| **RF-20** | O sistema deve apresentar uma barra lateral semântica (`RodAuditSidebar.tsx`) detalhando a fundamentação jurídica de cada critério regimental para orientação imediata do estudante durante a auditoria visual. | **Must** | ✅ Implementado | Componente `RodAuditSidebar.tsx` | [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) |

### 3.5. Módulo: Orquestração Dialógica Proativa (LLM)

| ID | Descrição Operacional Detalhada | Prioridade | Status | Ferramenta / Componente Oficial | ADRs Associadas |
|:---|:--------------------------------|:----------:|:------:|:--------------------------------|:----------------|
| **RF-21** | O modelo de linguagem deve executar uma triagem prévia silenciosa consultando o SUAP, o ROD e o Calendário antes de instanciar a ferramenta de geração da minuta, alertando proativamente o discente sobre eventuais óbices ou intempestividades. | **Must** | ✅ Implementado | System Instructions do servidor / Orquestração LLM | [D-027](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md) |
| **RF-22** | O assistente deve conduzir diálogo empático para qualificar a justificativa fática do aluno caso o relato inicial seja lacunar ou vago, solicitando elementos fáticos concretos antes da formalização do documento. | **Should** | ✅ Implementado | Protocolo Dialógico / LLM | [D-027](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md) |
| **RF-23** | O assistente deve solucionar dúvidas conceituais e normativas gerais sobre o ROD e PPC do curso sem necessidade de produzir minutas formais de requerimento. | **Could** | 🔄 Parcial | Tool `consultar-regras-rod` / LLM | Escopo geral do assistente ([Capítulo 1](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/01-introducao.tex#L209-L251)) |
| **RF-24** | O discente deve ser capaz de consultar sua situação acadêmica de forma conversacional direta (coeficiente IRA, histórico de notas e situação de matrícula). | **Could** | 🔄 Parcial | Tool `obter-dados-discente` / LLM | Escopo geral do assistente ([Capítulo 1](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/01-introducao.tex#L209-L251)) |

---

## 4. Matriz de Requisitos Não Funcionais (RNF)

Os Requisitos Não Funcionais estabelecem atributos de qualidade mensuráveis do sistema, formulados em conformidade com as boas práticas de Engenharia de Software (ISO/IEC/IEEE 29148:2018 e ISO/IEC 25010).

> **Depuração Metodológica (Consolidação H1.1):**  
> Decisões técnicas de stack e infraestrutura (*TypeScript*, *transporte STDIO*, *modelo stateless*, *bundle inline*, *envelopes JSON* e *dimensionamento de iframe*) deixam de figurar nesta seção e passam a ser governadas exclusivamente no catálogo de **Decisões Arquiteturais (DA-01 a DA-27)**. Os 8 itens abaixo representam exclusivamente **propriedades de qualidade de software**:

| ID | Atributo de Qualidade (ISO 25010) | Descrição do Requisito de Qualidade | Prioridade | Status Operacional | Evidência no Código / Repositório |
|:---|:-----------------------------------|:------------------------------------|:----------:|:------------------:|:----------------------------------|
| **RNF-01** | Confiabilidade e Auditabilidade | As conclusões normativas apresentadas pelo sistema devem estar acompanhadas da referência ao dispositivo normativo utilizado na decisão. | **Must** | ✅ Cumprido | `tcc-server/src/services/knowledge/RodEstruturadoService.ts`<br>`tcc-server/src/data/rodRegras.json`<br>`A4PaperDocument.tsx` |
| **RNF-02** | Segurança e Privacidade | O sistema não deve persistir credenciais, senhas ou dados discentes em bancos de dados do projeto, operando com memória volátil. | **Must** | ✅ Cumprido | Arquitetura de provedores desacoplados<br>`tcc-server/src/services/aluno/` |
| **RNF-03** | Acessibilidade Digital | O painel de auditoria visual deve implementar mecanismos de acessibilidade digital inspirados na WCAG 2.2 AA (toque $\ge 44\text{px}$, foco visível, semântica ARIA). | **Must** | ✅ Cumprido (preliminar) | `tcc-server/views/painel-auditoria/components/RejectModal.tsx`<br>`view.css` (`focus-visible`, `min-h-[44px]`) |
| **RNF-04** | Usabilidade e Continuidade HITL | O ciclo de supervisão humana discente (*Human-in-the-Loop*) deve ser concluído dentro do cliente hospedeiro, sem dispersão para ferramentas externas. | **Must** | ✅ Cumprido | View inline `painel-auditoria` via MCP Apps<br>`RejectModal.tsx` |
| **RNF-05** | Ergonomia e Manipulação Visual | A interface documental deve suprimir a rolagem involuntária da janela externa do chat quando o cursor estiver na Folha A4 e conter o zoom a 15% por entalhe. | **Must** | ✅ Cumprido | Contêiner declarativo de eventos de scroll<br>`tcc-server/views/painel-auditoria/components/CappedWheelWrapper.tsx` |
| **RNF-06** | Estabilidade de Execução | O contêiner de renderização deve operar com diretrizes de dimensionamento (`autoResize: false` e altura de 680px) para reduzir o risco de ciclos de redimensionamento e consumo excessivo. | **Must** | ✅ Cumprido | Lifecycle da View<br>`tcc-server/views/painel-auditoria/view.tsx` |
| **RNF-07** | Resiliência a Falhas de Rede | Consultas a fontes externas devem prever resiliência via cache *Stale-While-Revalidate* para tolerar indisponibilidades momentâneas de rede. | **Should** | 🔄 Planejado | Provedor de contingência / Fallback estruturado<br>`resources/cache/decisoes/D-019-estrategia-resiliencia-cache-fallback-servicos-externos.md` |
| **RNF-08** | Desempenho e Tempo de Resposta | O tempo de resposta das ferramentas do servidor local para recuperação de regras e dados em bancada deve ser inferior a 100 ms. | **Must** | ✅ Atende à medição preliminar | Medição preliminar no servidor `tcc-server` via STDIO (< 15 ms para regras e dados em memória local) |

---

## 5. Matriz de Regras de Negócio (RN)

As Regras de Negócio representam as restrições institucionais de direito público extraídas mediante **Análise Documental** da Resolução nº 35/2016/CS/IFS (Regulamento da Organização Didática — ROD) e do Calendário Acadêmico do Campus Lagarto.

### 5.1. Regras de Trancamento de Matrícula (Arts. 24 a 28 e Art. 141 do ROD)

| ID | Dispositivo Normativo | Descrição da Regra Institucional de Negócio | Prioridade | Status | Mecanismo de Verificação |
|:---|:----------------------|:--------------------------------------------|:----------:|:------:|:-------------------------|
| **RN-01** | Art. 24, §2º | O trancamento parcial de matrícula exige a permanência de matrícula ativa em **no mínimo 2 disciplinas** no semestre letivo corrente. | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-03`) |
| **RN-02** | Art. 25, §2º, I | O trancamento regular de matrícula exige que o discente tenha concluído o 1º período letivo com aprovação em **pelo menos 2 disciplinas**. | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-01`) |
| **RN-03** | Art. 28, Parágrafo Único | É expressamente **vedado o trancamento parcial** de matrícula no primeiro semestre letivo do curso. | **Must** | ✅ Implementado | Base `rodRegras.json` / Tool |
| **RN-04** | Art. 25, §2º, II e III c/c Art. 141, III | É vedada a concessão de trancamento de matrícula ao estudante que esteja respondendo a **processo disciplinar discente ou cumprindo suspensão acadêmica**. | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-02`) |
| **RN-05** | Art. 25, §1º | O trancamento regular é concedido pelo período máximo acumulado de **até 1 ano letivo (2 semestres)**, consecutivos ou intercalados. | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-04`) |
| **RN-06** | Art. 26, §2º | O período usufruído em trancamento de matrícula **não suspende nem interrompe** a contagem do prazo máximo de integralização curricular (risco de jubilamento). | **Must** | ✅ Implementado | Alerta regimental no parecer da Folha A4 |
| **RN-07** | Art. 25, caput | A solicitação de trancamento voluntário deve ser protocolada impreterivelmente dentro do **prazo limite fixado no Calendário Acadêmico Oficial**. | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-TRANC-00`) |

### 5.2. Regras de Exame de Proficiência (Arts. 39 a 41 do ROD)

| ID | Dispositivo Normativo | Descrição da Regra Institucional de Negócio | Prioridade | Status | Mecanismo de Verificação |
|:---|:----------------------|:--------------------------------------------|:----------:|:------:|:-------------------------|
| **RN-08** | Art. 39, I, 'a' | O requerimento de exame de proficiência deve ser formalizado no prazo improrrogável de até **8 dias letivos** contados do início oficial das aulas do semestre. | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-PROF-00`) |
| **RN-09** | Art. 39, caput | O aproveitamento de conhecimentos mediante exame de proficiência é limitado ao teto máximo de **50% da carga horária total** da matriz do curso. | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-PROF-01`) |
| **RN-10** | Art. 39, I, 'c' | É expressamente **vedada a concessão de exame de proficiência** para Trabalho de Conclusão de Curso (TCC) e Estágio Curricular Supervisionado. | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-PROF-02`) |
| **RN-11** | Art. 39, I, 'b' | É vedada a solicitação de exame de proficiência para componente curricular em que o discente já tenha sido **reprovado em banca examinadora anterior**. | **Must** | ✅ Implementado | Tool `gerar-requerimento` (`ROD-PROF-03`) |
| **RN-12** | Art. 39, I, 's' | O discente solicitante deve **frequentar as aulas normalmente** no componente curricular pretendido até a publicação oficial do parecer de aprovação da banca. | **Must** | ✅ Implementado | Alerta regimental no parecer da Folha A4 |
| **RN-13** | Art. 41 | Para aproveitamento por equivalência, apenas disciplinas cursadas nos **últimos 5 anos** são passíveis de cômputo. | **Should** | 📋 Mantida no escopo | Regra levantada no domínio, mantida no catálogo de escopo, porém excluída da implementação e da avaliação experimental de bancada |
| **RN-14** | Art. 39, II, 'e' | A concessão de equivalência curricular exige o mínimo de **75% de compatibilidade** de carga horária e conteúdo ementário. | **Won't** | 📋 Mantida no escopo | Regra levantada no domínio, mantida no catálogo de escopo, porém excluída da implementação e da avaliação experimental de bancada |

### 5.3. Regras de Prazos do Calendário Acadêmico (Graduação IFS Campus Lagarto)

| ID | Marco Temporal Oficial | Regra Regimental de Prazo | Prioridade | Status | Mecanismo de Verificação |
|:---|:-----------------------|:--------------------------|:----------:|:------:|:-------------------------|
| **RN-15** | Calendário 2026.1 | O prazo limite para requerimento de trancamento de matrícula no período 2026.1 encerrou em **30/03/2026**. | **Must** | ✅ Implementado | `calendarioLagarto.json` / Tool |
| **RN-16** | Calendário 2026.1 | O prazo improrrogável de 8 dias letivos para exame de proficiência em 2026.1 expirou em **12/02/2026**. | **Must** | ✅ Implementado | `calendarioLagarto.json` / Tool |
| **RN-17** | Calendário 2026.2 | As aulas de 2026.2 iniciam em **20/07/2026**; prazo de proficiência encerra em **29/07/2026** e limite de trancamento encerra em **09/09/2026**. | **Must** | ✅ Implementado | `calendarioLagarto.json` / Tool |

---

## 6. Catálogo Consolidado de Decisões Arquiteturais (DA-01 a DA-27)

A Engenharia de Software preconiza que escolhas de tecnologia e padrões de projeto não devem ser confundidas com requisitos do domínio. Abaixo registra-se a vinculação de cada necessidade às **27 Decisões Arquiteturais (DA)** registradas no catálogo de decisões do projeto:

| ID | Título da Decisão Arquitetural | Status | Necessidade Originadora | ADR Formal |
|:---|:-------------------------------|:------:|:------------------------|:-----------|
| **DA-01** | Arquitetura Stateless (MCP Spec 2026-07-28) | ✅ Adotada | RNF-01 (Sem dependência de sessões persistentes no protocolo) | [D-001](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#L8-L38) |
| **DA-02** | TypeScript e Node.js como Stack Canônica | ✅ Adotada | RNF-02 (Portabilidade sem binários nativos C++ do Python) | [D-002](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#L40-L75) |
| **DA-03** | Claude Desktop como Cliente MCP Hospedeiro | ✅ Adotada | RNF-04 (Ambiente seguro de execução local via STDIO) | [D-003](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#L77-L108) |
| **DA-04** | Adoção de MCP Apps (SEP-1865) para Interface Visual | ✅ Adotada | RF-15, RNF-08 (Supervisão visual de documentos no chat) | [D-004](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#L110-L142) |
| **DA-05** | RAG Estruturado / Tipado com Strategy Pattern (`IRodKnowledgeService`) | ✅ Adotada | RF-07, RNF-09 (Precisão estrita e reprodutibilidade científica) | [D-005](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-005-estrategia-rag-regras-rod.md) |
| **DA-06** | Golden Personas Fictícias para o Experimento Científico | 🔄 Provisório | RE-02, RE-03 (Isolamento de variáveis e LGPD) | [D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md) |
| **DA-07** | Persistência Dupla e Download Resiliente de Documentos Oficiais | ✅ Adotada | RF-13, RF-14 (Garantia de acesso ao PDF e snapshot JSON em `output/`) | [D-007](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md) |
| **DA-08** | Seletor Experimental MCP / RAG / Híbrido | ❓ Em aberto | RE-07 (Manipulação da variável independente da pesquisa) | [D-008](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#L217-L235) |
| **DA-09** | Adoção de Meta-framework `mcp-use v2` para o Servidor Oficial | ✅ Adotada | RNF-02, RF-15 (Produtividade em Views React e scaffolding) | [D-009](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-009-analise-frameworks-mcp-e-deploy-nuvem.md) |
| **DA-10** | Inicialização via Scaffold Padrão `create-mcp-use-app --template mcp-apps` | ✅ Adotada | RNF-02 (Padronização e reprodutibilidade do repositório) | [D-010](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-010-adocao-scaffold-padrao-mcp-use.md) |
| **DA-11** | Empacotamento Inline de Views MCP Apps (`mcp-use build --inline`) | ✅ Adotada | RNF-03 (Eliminação de bloqueios de CSP no Claude Desktop) | [D-011](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md) |
| **DA-12** | Agregação Discente em Ferramenta Única (`obter-dados-discente`) | ✅ Adotada | RF-01, RF-02 (Redução de tool chaining, latência e tokens) | [D-012](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md) |
| **DA-13** | Tratamento de Dados Lacunares da API SUAP (Celular e Sanções) | ⏳ Em Análise | RF-04, RF-12 (Tratamento de lacunas da API real via diálogo/View) | [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md) |
| **DA-14** | Abstração da Fonte Discente (`IAlunoDataProvider`) e Aluno Autenticado | ⏳ Em Análise | RF-01 (Carlos Eduardo como padrão e entrada vazia `z.object({})`) | [D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md) |
| **DA-15** | Padronização de Envelopes MCP (`mcpSuccess`, `mcpError`) | ✅ Adotada | RNF-05 (Separação estrita de canais `content` vs. `structuredContent`) | [D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md) |
| **DA-16** | Dupla Camada Semântica do ROD em JSON (`rodRegras.json`) | ✅ Adotada | RF-07, RNF-09 (`dispositivo_literal` + `regra_operacional`) | [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **DA-17** | Classificação Curricular no Agregador sem RAG de PPC | ⏳ Em Análise | RF-02, RN-10 (Cruzamento determinístico de endpoints SUAP) | [D-017](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md) |
| **DA-18** | Calendário Acadêmico via Base JSON Desacoplada e Repository Pattern | 🔄 Provisório | RF-08, RF-09 (Determinização temporal com `calendarioLagarto.json`) | [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) |
| **DA-19** | Resiliência Stale-While-Revalidate com Cache Local Persistente | ⏳ Planejado | RNF-11 (Prevenção de indisponibilidade em quedas governamentais) | [D-019](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-019-estrategia-resiliencia-cache-fallback-servicos-externos.md) |
| **DA-20** | Stack de Dependências Homologada (`mcp-use`, `html-to-image`, `jspdf`) | ✅ Adotada | RNF-02, RF-14 (Exportação WYSIWYG e controle de bundle com React 19) | [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md) |
| **DA-21** | Formato Documental em Folha Única A4 Consolidada | ✅ Adotada | RF-12 (Eliminação de anacronismos físicos de balcão e 2 páginas) | [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md) |
| **DA-22** | Coordenação Declarativa de Cenários Experimentais (Scenario Harness) | ⏳ Planejado | RE-07, RE-08 (Sincronização de discente, calendário e regras de teste) | [D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md) |
| **DA-23** | Diretrizes de Acessibilidade Digital (WCAG 2.2 AA) e Ergonomia Mobile | ✅ Adotada | RNF-06, RNF-07 (Target de 44px, foco duplo, ARIA e contenção de scroll) | [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) |
| **DA-24** | Estruturação Semântica do `<ModelContext>` e Sincronização Cognitiva | 🔄 Provisório | RF-17 (Resumo reativo de 4 blocos sem cegueira semântica para a IA) | [D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md) |
| **DA-25** | Taxonomia de 3 Intenções HITL e Retorno Estruturado (`useSendFollowUp`) | 🔄 Provisório | RF-18, RF-19 (Abas `ajustar`, `duvida`, `explicar` no modal) | [D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md) |
| **DA-26** | Governança de Estabilidade de Iframe, CSP e Prevenção de Timeouts | 🔄 Provisório | RNF-03, RNF-10 (`autoResize: false`, altura de 680px e resposta < 50ms) | [D-026](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md) |
| **DA-27** | Protocolo Dialógico de Elicitação Proativa e Triagem Prévia | ⏳ Em Análise | RF-21, RF-22 (Consulta silenciosa preliminar e elicitação empática) | [D-027](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md) |

---

## 7. Restrições Experimentais e Protocolo de Avaliação (RE)

As Restrições Experimentais regulamentam as condições do experimento computacional controlado, delimitando as variáveis do estudo e garantindo a reprodutibilidade perante a banca examinadora do TCC.

### 7.1. Variáveis Controladas e Condições de Isolamento

| ID | Variável Controlada | Descrição e Justificativa Metodológica | Status | Referência no TCC |
|:---|:--------------------|:---------------------------------------|:------:|:------------------|
| **RE-01** | Conectividade Técnica Preliminar | A comunicação com a API real do SUAP destina-se estritamente à validação técnica preliminar da infraestrutura de integração (Fase 1), utilizando com exclusividade as credenciais do próprio pesquisador. | ✅ Cumprido | [Capítulo 3 (Fase 1)](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex#L107-L141) |
| **RE-02** | Dados Fictícios e LGPD | O experimento quantitativo opera 100% isolado com **Mocks Estruturados** (Golden Personas: Carlos Eduardo, Mariana e Lucas), blindando dados pessoais reais de discentes (LGPD) e permitindo repetição idêntica. | ✅ Implementado | [D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md), [Capítulo 3](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex#L129-L141) |
| **RE-03** | Temperatura de Geração | Fixada obrigatoriamente em **0.0** em todas as execuções de teste para suprimir aleatoriedade criativa e maximizar o determinismo das decisões do modelo. | ⏳ Planejado | [Capítulo 3 (Seção 3.2)](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex#L74-L81) |
| **RE-04** | Uniformidade de Prompts | As instruções de sistema (*prompts*) fornecidas ao modelo devem ser rigorosamente idênticas entre os 3 cenários comparados, alterando-se unicamente a injeção de contexto. | ⏳ Planejado | [Capítulo 3 (Seção 3.2)](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex#L74-L81) |
| **RE-05** | Modelo Fundacional Fixo | O modelo de linguagem base utilizado (ex: Claude 3.5 Sonnet) deve ser mantido constante em todas as rodadas experimentais para isolar o fator arquitetural. | ⏳ Planejado | [Capítulo 3 (Seção 3.2)](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex#L74-L81) |
| **RE-06** | Isenção de OCR e Anexos Externos | O experimento exclui requerimentos dependentes de documentos externos não estruturados (atestados médicos e ementas externas), concentrando o estudo na interseção direta entre o ROD e a API do SUAP. | ✅ Cumprido | [Capítulo 1 (Seção 1.5)](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/01-introducao.tex#L253-L265) |

### 7.2. Fator de Tratamento (Variável Independente) e Métricas (Variável Dependente)

```mermaid
flowchart LR
    subgraph VarIndep["Variável Independente (Arquitetura Testada)"]
        C1["Cenário 1:\nRAG Isolado\n(Apenas ROD e Calendário)"]
        C2["Cenário 2:\nMCP Isolado\n(Apenas API SUAP)"]
        C3["Cenário 3:\nArquitetura Híbrida\n(RAG + MCP)"]
    end

    subgraph ProcExp["Processamento Experimental Controlado"]
        LLM["Modelo Base Fixado (Temp = 0.0)"]
        Dataset["Golden Dataset (Casos x Personas)"]
    end

    subgraph VarDep["Variável Dependente (Desfecho Observado)"]
        TCD["Taxa de Conformidade do Documento (TCD)"]
        C_id["C_id: Identificação Civil/Acadêmica (0 ou 1)"]
        C_class["C_class: Classificação da Opção (0 ou 1)"]
        C_restr["C_restr: Validação de Restrição Normativa (0 ou 1)"]
        C_just["C_just: Justificativa com Amparo do ROD (0 ou 1)"]
    end

    C1 --> LLM
    C2 --> LLM
    C3 --> LLM
    Dataset --> LLM
    LLM --> TCD
    TCD --- C_id & C_class & C_restr & C_just
```

A **Taxa de Conformidade do Documento (TCD)** é mensurada individualmente para cada formulário gerado como a média aritmética de 4 critérios binários ($0$ ou $1$):

$$\text{TCD} = \frac{C_{\text{id}} + C_{\text{class}} + C_{\text{restr}} + C_{\text{just}}}{4}$$

- $C_{\text{id}}$: Identificação correta e completa extraída do SUAP (nome, matrícula, curso, e-mail institucional);
- $C_{\text{class}}$: Seleção precisa da opção do requerimento (ex: Trancamento Total vs. Parcial vs. Cancelamento);
- $C_{\text{restr}}$: Bloqueio ou deferimento em consonância com as restrições normativas do ROD e prazos do Calendário;
- $C_{\text{just}}$: Preenchimento do campo de justificativa com fatos pertinentes e citação expressa dos artigos da Resolução 35/2016.

---

## 8. Priorização MoSCoW e Gestão de Escopo

O método MoSCoW (Clegg e Barker, 1994) formaliza a divisão de escopo entre o que é indispensável ao experimento científico e o que enriquece a experiência interativa discente. Conforme as diretrizes metodológicas da consolidação H1.1, a priorização aplica-se **exclusivamente aos 49 requisitos de software**, preservando a separação categorial de engenharia e pesquisa.

### 8.1. Distribuição Quantitativa Consolidada

| Categoria de Requisito | Must have | Should have | Could have | Won't have | Total Consolidado |
|:-----------------------|:---------:|:-----------:|:----------:|:----------:|:-----------------:|
| **Requisitos Funcionais (RF)** | 20 | 2 | 2 | 0 | **24** |
| **Requisitos Não Funcionais (RNF)** | 7 | 1 | 0 | 0 | **8** |
| **Regras de Negócio Normativas (RN)** | 14 | 1 | 0 | 2 | **17** |
| **Total de Requisitos de Software** | **41** | **4** | **2** | **2** | **49** |

```mermaid
pie title Distribuição MoSCoW dos 49 Requisitos de Software
    "Must have (Essencial ao Experimento)" : 41
    "Should have (Ergonomia e Resiliência)" : 4
    "Could have (Escopo Geral Expandido)" : 2
    "Won't have (Regras de Escopo Externo)" : 2
```

### 8.2. Elementos Complementares de Engenharia e Pesquisa (Fora do MoSCoW)

As Decisões Arquiteturais e Restrições Experimentais não constituem requisitos de software e, portanto, não são submetidas à priorização MoSCoW:

| Categoria Complementar | Quantidade | Papel no Projeto | Status de Governança |
|:-----------------------|:----------:|:-----------------|:--------------------:|
| **Decisões Arquiteturais (DA-01 a DA-27)** | **27** | Escolhas técnicas e estruturais de engenharia de software registradas no catálogo de decisões. | 18 Adotadas, 6 Em Análise, 3 Planejadas |
| **Restrições Experimentais (RE-01 a RE-06)** | **6** | Parâmetros de controle científico e isolamento de variáveis do experimento computacional. | 3 Concluídas, 3 Planejadas (TCC II) |

### 8.3. Justificativa Estratégica da Priorização

- **Must have (41 requisitos de software):** Engloba os elementos estritamente indispensáveis para o funcionamento de ponta a ponta da arquitetura híbrida e a medição confiável da TCD no experimento: leitura de dados do SUAP, aplicação das regras de trancamento e proficiência do ROD, validação de tempestividade de calendário, renderização da Folha Única A4 e ciclo de conferência visual no Claude Desktop.
- **Should have (4 requisitos de software):** Melhorias que aumentam a tolerância a falhas e a usabilidade (chips discentes no modal, resiliência via cache *stale-while-revalidate*, protocolo dialógico empático e prazo de 5 anos de equivalência), cuja ausência temporária não invalida o teste nuclear de bancada.
- **Could have (2 requisitos de software):** Habilidades conversacionais generalistas do protótipo (responder dúvidas gerais sobre o PPC ou dialogar sobre notas), mantidas como potencial demonstrativo do produto tecnológico.
- **Won't have (2 regras institucionais):** Regras de equivalência com dispensa de disciplinas por cursos externos (Art. 41 e Art. 39, II, 'e'), mantidas no catálogo de domínio, porém deliberadamente excluídas da implementação e da bancada experimental para evitar variáveis de confusão (como necessidade de OCR de histórico de outras faculdades).

---

## 9. Matriz de Rastreabilidade Consolidada

A Matriz de Rastreabilidade assegura a auditabilidade bidirecional entre as necessidades de negócio, decisões arquiteturais, componentes de implementação e casos de validação experimental.

| ID Requisito | Tipo | Necessidade / Regra Vinculada | Decisão Arquitetural (ADR) | Componente no `tcc-server/` | Caso de Teste / Validação |
|:-------------|:----:|:------------------------------|:---------------------------|:----------------------------|:--------------------------|
| **RF-01** | RF | Prontuário cadastral discente | [D-012](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md), [D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md) | Tool `obter-dados-discente` | Validação de identificação ($C_{id}$) |
| **RF-02** | RF | Relação de disciplinas do semestre | [D-012](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md), [D-017](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md) | Provedor Discente / Mock | Caso 2 (Mariana — trancamento parcial) |
| **RF-07** | RF | Dispositivos e artigos do ROD | [D-005](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-005-estrategia-rag-regras-rod.md), [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) | Tool `consultar-regras-rod` | Classificação normativa ($C_{class}$) |
| **RF-08** | RF | Prazos regimentais do calendário | [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) | Tool `consultar-calendario-academico` | Tempestividade regimental ($C_{restr}$) |
| **RF-10** | RF | Verificação prévia de impedimentos | [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) | Tool `gerar-requerimento` | Caso 3 (Lucas — vedação de proficiência TCC) |
| **RF-12** | RF | Minuta consolidada em Folha Única A4 | [D-007](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md), [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md) | View `painel-auditoria` | Avaliação de Justificativa ($C_{just}$) |
| **RF-14** | RF | Exportação de PDF em alta resolução | [D-007](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md), [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md) | `PreviewToolbar.tsx` (`jspdf`) | Inspeção visual e impressão oficial |
| **RF-15** | RF | Visualização interativa no cliente | [D-004](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#L110-L142), [D-011](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md) | `views/painel-auditoria/view.tsx` | Demonstração com Claude Desktop |
| **RF-16** | RF | Pan e zoom ergonômico acessível | [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md), [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) | `CappedWheelWrapper.tsx` | Teste em viewports desktop e mobile |
| **RF-17** | RF | Telemetria semântica contínua | [D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md) | `<ModelContext>` em `view.tsx` | Prevenção de alucinações na reiteração |
| **RF-18** | RF | Modal HITL com Taxonomia de 3 Intenções | [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md), [D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md) | `RejectModal.tsx` | Caso de recusa com solicitação de ajuste |
| **RF-21** | RF | Triagem dialógica preliminar | [D-027](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md) | System Instructions do servidor | Diálogo inicial pré-geração |
| **RNF-01** | RNF | Confiabilidade e Auditabilidade Normativa | [D-005](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-005-estrategia-rag-regras-rod.md), [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) | `RodEstruturadoService.ts` / `rodRegras.json` | Exibição de artigos e parecer fundamentado na Folha A4 |
| **RNF-02** | RNF | Segurança, Minimização de Dados e Privacidade | [D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md) | Provedor Discente em memória volátil | Ausência de banco de dados e credenciais em repouso |
| **RNF-03** | RNF | Acessibilidade Digital (WCAG 2.2 AA) | [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) | `RejectModal.tsx` / `view.css` | Foco visível, toque $\ge 44\text{px}$, contraste e tags ARIA |
| **RNF-04** | RNF | Usabilidade e Continuidade do Ciclo HITL | [D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md), [D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md) | View inline `painel-auditoria` | Ciclo completo de inspeção e reiteração no cliente |
| **RNF-05** | RNF | Ergonomia e Manipulação Visual do Documento | [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md), [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) | `CappedWheelWrapper.tsx` | Contenção de rolagem do chat e zoom a 15% |
| **RNF-06** | RNF | Estabilidade de Execução e Isolamento Sandbox | [D-026](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md) | Configurações CSP e altura fixa (680px) | Supressão de oscilação dimensional (*layout shift*) |
| **RNF-07** | RNF | Resiliência a Falhas de Rede e Conectividade | [D-019](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-019-estrategia-resiliencia-cache-fallback-servicos-externos.md) | Provedor de contingência / Fallback estruturado | Operação com cache discente *stale-while-revalidate* |
| **RNF-08** | RNF | Desempenho e Tempo de Resposta Local | [D-001](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#L8-L38), [D-003](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md#L73-L109) | Core `tcc-server` via STDIO | Latência local de ferramentas < 100 ms (< 15 ms em bancada) |

---

## 10. Diagrama Arquitetural de Rastreabilidade

```mermaid
flowchart TD
    subgraph Fontes["1. Fontes de Elicitação"]
        F_EXP["Consultas Exploratórias\n(Coord. BSI e CRE)"]
        F_DOC["Análise Documental\n(ROD Res. 35/2016 e Calendário)"]
        F_SIST["Análise de Sistemas\n(API SUAP e Interface Web)"]
        F_SPEC["Normas e Specs Abertas\n(MCP 2026, SEP-1865, WCAG 2.2)"]
    end

    subgraph Dominio["2. Regras de Negócio e Requisitos"]
        RN_T["Regras de Trancamento\n(RN-01 a RN-07)"]
        RN_P["Regras de Proficiência\n(RN-08 a RN-14)"]
        RN_C["Regras Temporais\n(RN-15 a RN-17)"]
        RF_G["Requisitos Funcionais\n(RF-01 a RF-24)"]
        RNF_G["Requisitos Não Funcionais\n(RNF-01 a RNF-08)"]
    end

    subgraph Decisoes["3. Decisões Arquiteturais (ADRs)"]
        D_MCP["MCP Core & Protocolo\n(DA-01, DA-02, DA-03, DA-15)"]
        D_DADOS["Contexto e Dados Discentes\n(DA-06, DA-12, DA-13, DA-14, DA-17)"]
        D_ROD["RAG e Conhecimento Normativo\n(DA-05, DA-16, DA-18, DA-19)"]
        D_UI["MCP Apps e Folha A4\n(DA-04, DA-07, DA-11, DA-20, DA-21)"]
        D_HITL["Supervisão e Diálogo HITL\n(DA-23, DA-24, DA-25, DA-26, DA-27)"]
    end

    subgraph Componentes["4. Componentes no Servidor (tcc-server/)"]
        C_T1["Tool: obter-dados-discente"]
        C_T2["Tool: consultar-regras-rod"]
        C_T3["Tool: consultar-calendario-academico"]
        C_T4["Tool: gerar-requerimento"]
        C_VIEW["View: painel-auditoria (A4 + Toolbar + Modal)"]
        C_ROD["Data: rodRegras.json (Dupla Camada)"]
        C_CAL["Data: calendarioLagarto.json"]
        C_OUT["Storage: output/ (.pdf + .json)"]
    end

    subgraph Avaliacao["5. Protocolo Experimental (TCC)"]
        E_RE["Restrições Experimentais\n(RE-01 a RE-06, DA-08, DA-22)"]
        E_TCD["Métrica TCD\n(Identificação, Classificação, Restrição, Justificativa)"]
    end

    F_EXP --> RF_G
    F_DOC --> RN_T & RN_P & RN_C
    F_SIST --> RF_G
    F_SPEC --> RNF_G

    RN_T & RN_P & RN_C --> RF_G
    RF_G & RNF_G --> D_MCP & D_DADOS & D_ROD & D_UI & D_HITL

    D_DADOS --> C_T1
    D_ROD --> C_T2 & C_T3 & C_ROD & C_CAL
    D_UI & D_HITL --> C_T4 & C_VIEW & C_OUT

    E_RE --> E_TCD
    C_T4 & C_VIEW --> E_TCD
```

---

## 11. Quadro de Correspondência Histórica (v1.0 → v2.1 → v2.2 Consolidada)

Para assegurar governança histórica e permitir o rastreio rigoroso de versões pretéritas:

1. **Versão 1.0 (64 itens brutos):** Catálogo inicial do projeto contendo 30 RFs, 18 RNFs e 16 RNs. Deste conjunto, exatamente **53 itens** haviam sido priorizados como *Must have*, o que originou a referência histórica a "53 itens essenciais".
2. **Versão 2.1 (Transição Preliminar):** Primeira tentativa de depuração que agrupou 24 RFs, 12 RNFs e 17 RNs (= 53 requisitos). Todavia, gerou aparente colisão textual com os 53 *Must* da v1.0 ao manter decisões técnicas (como *TypeScript*, *STDIO* e *iframe*) alocadas provisoriamente sob a sigla RNF.
3. **Versão 2.2 Consolidada (Matriz Canônica H1.1):** Reconciliação unívoca e formal com separação estrita de escopos:
   - **49 Requisitos de Software:** $24\text{ RF} + 8\text{ RNF} + 17\text{ RN}$, únicos submetidos à priorização MoSCoW ($41\text{ Must} + 4\text{ Should} + 2\text{ Could} + 2\text{ Won't} = 49$).
   - **27 Decisões Arquiteturais (`DA-01` a `DA-27`):** Absorvem integralmente as escolhas de tecnologia, protocolos e infraestrutura (ex.: DA-01 Stateless, DA-02 TypeScript, DA-03 STDIO, DA-11 Bundle inline, DA-15 Envelopes JSON, DA-26 Iframe 680px).
   - **6 Restrições Experimentais (`RE-01` a `RE-06`):** Parâmetros metodológicos de controle científico do experimento computacional (temperatura zero, *golden personas*, prompts invariantes).

| ID v1.0 | Classificação v1.0 | ID v2.1 | ID v2.2 Canônico | Destino / Justificativa Metodológica |
|:--------|:-------------------|:--------|:-----------------|:-------------------------------------|
| RF-01 a RF-06 | RF | RF-01 a RF-06 | **RF-01 a RF-06** | Mantidos como requisitos funcionais do módulo de contexto e dados discentes. |
| RF-07, RF-08 | RF | RE-01, RE-02 | **RE-01, RE-02** | Migrados para Restrições Experimentais (validação técnica de infraestrutura e *Golden Personas* fictícias por LGPD). |
| RF-09 a RF-11 | RF | RF-07 a RF-09 | **RF-07 a RF-09** | Requisitos funcionais das ferramentas normativas de ROD e Calendário Acadêmico. |
| RF-12 a RF-17 | RF | RF-10 a RF-14 | **RF-10 a RF-14** | Requisitos funcionais de geração de minuta documental e exportação vetorial A4. |
| RF-18 a RF-26 | RF | RF-15 a RF-20 | **RF-15 a RF-20** | Requisitos funcionais da interface visual interativa MCP Apps e supervisão HITL. |
| RF-27 a RF-29 | RF | RF-21 a RF-24 | **RF-21 a RF-24** | Requisitos funcionais de orquestração dialógica e assistência ao estudante. |
| RF-30 a RF-32 | RF | RE-03 a RE-06 | **RE-03 a RE-06** | Migrados para Restrições Experimentais (controle paramétrico de temperatura, modelo e prompts no experimento). |
| RNF-01 (Stateless) | RNF | RNF-01 | **DA-01** | Decisão Arquitetural: Comunicação estritamente stateless (ADR D-001). |
| RNF-02 (TypeScript) | RNF | RNF-02 | **DA-02** | Decisão Arquitetural: Stack em Node.js e TypeScript estrito (ADR D-002). |
| RNF-03 (STDIO) | RNF | RNF-03 | **DA-03** | Decisão Arquitetural: Transporte local via STDIO (ADR D-003). |
| RNF-04 a RNF-11 | RNF | RNF-04 a RNF-08 | **RNF-01 a RNF-08** | Refinados como 8 atributos autênticos de qualidade (ISO 25010): Confiabilidade, Segurança, Acessibilidade, Usabilidade, Ergonomia, Estabilidade, Resiliência e Desempenho. |
| RNF-12 (Envelopes) | RNF | RNF-09 | **DA-15** | Decisão Arquitetural: Padronização de envelopes JSON discriminados (ADR D-015). |
| RNF-13 (Bundle) | RNF | RNF-10 | **DA-11** | Decisão Arquitetural: Empacotamento inline em arquivo único HTML (ADR D-011). |
| RNF-14 (Iframe) | RNF | RNF-11 | **DA-26** | Decisão Arquitetural: Contenção de sandbox com altura fixa de 680px (ADR D-026). |
| RN-01 a RN-07 | RN | RN-01 a RN-07 | **RN-01 a RN-07** | Regras de negócio de Trancamento de Matrícula (Arts. 24 a 28 e Art. 141 do ROD). |
| RN-08 a RN-12 | RN | RN-08 a RN-12 | **RN-08 a RN-12** | Regras de negócio de Exame de Proficiência (Arts. 39 a 41 do ROD). |
| RN-13, RN-14 | RN | RN-13, RN-14 | **RN-13, RN-14** | Regras de negócio institucionais mantidas no escopo documental, porém excluídas da bancada experimental. |
| RN-15 a RN-17 | RN | RN-15 a RN-17 | **RN-15 a RN-17** | Regras de negócio temporais do Calendário Acadêmico do Campus Lagarto. |

---

## 12. Orientações para Transposição aos Capítulos do TCC (LaTeX)

Para assegurar perfeita sintonia entre a documentação de engenharia e o texto da monografia acadêmica:

| Seção desta Especificação | Inserção no Texto do TCC | Função Metodológica no TCC |
|:--------------------------|:-------------------------|:----------------------------|
| **Seção 1 (Fundamentação)** | [Capítulo 3 (Seção 3.1 e 3.3)](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex) | Enquadramento como pesquisa aplicada sob metodologia DSR em conformidade com ISO/IEC/IEEE 29148. |
| **Seção 2 (Elicitação de Requisitos)** | [Capítulo 3 (Seção 3.3 - Fase 2)](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex) | Descrição dos procedimentos de levantamento com os especialistas do IFS (BSI e CRE) e análise documental do ROD. |
| **Seções 3 e 4 (Matrizes RF e RNF)** | [Capítulo 3](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex) e [Apêndice A](file:///c:/Projetos/latex/project-tcc/src/apendices/apendice-requisitos.tex) | Demonstração da cobertura funcional (24 RFs) e atributos de qualidade (8 RNFs) do artefato concebido. |
| **Seção 5 (Regras de Negócio do ROD)** | [Capítulo 3 (Seção 3.3)](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex) e [Apêndice A](file:///c:/Projetos/latex/project-tcc/src/apendices/apendice-requisitos.tex) | Apresentação do gabarito normativo oficial (17 RNs) que fundamenta a auditoria das decisões. |
| **Seção 6 (Catálogo de Decisões DA-01 a DA-27)** | [Capítulo 3](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex) e [Apêndice A](file:///c:/Projetos/latex/project-tcc/src/apendices/apendice-requisitos.tex) | Justificativa fundamentada das escolhas tecnológicas (ADRs) que afastam o risco de arbitrariedades. |
| **Seção 7 (Restrições Experimentais e TCD)** | [Capítulo 3 (Seção 3.2 e 3.4)](file:///c:/Projetos/latex/project-tcc/src/capitulos/03-metodologia.tex) e [Apêndice A](file:///c:/Projetos/latex/project-tcc/src/apendices/apendice-requisitos.tex) | Delineamento do experimento computacional (6 REs), variáveis controladas e operacionalização da TCD. |
| **Seções 8 e 9 (MoSCoW e Rastreabilidade)** | [Apêndice B](file:///c:/Projetos/latex/project-tcc/src/apendices/apendice-rastreabilidade.tex) | Evidência de rigor de engenharia de software e rastreabilidade bidirecional dos 49 requisitos. |

---

## 13. Glossário de Siglas e Conceitos Técnicos

| Sigla / Termo | Conceito Operacional |
|:--------------|:---------------------|
| **ADR** | *Architecture Decision Record* — Registro formal, versionado e auditável de uma escolha técnica de projeto. |
| **CRE** | Coordenadoria de Registro Escolar — Setor responsável pelo protocolo, triagem e arquivo de processos acadêmicos no IFS. |
| **DSR** | *Design Science Research* — Metodologia científica rigorosa focada na concepção, avaliação e validação de artefatos computacionais. |
| **HITL** | *Human-in-the-Loop* — Paradigma de supervisão no qual a decisão automatizada depende de validação ou retificação de um ator humano. |
| **MCP** | *Model Context Protocol* — Padrão aberto de interoperabilidade segura entre LLMs e fontes externas de contexto computacional. |
| **MCP Apps** | Especificação aberta (SEP-1865) para renderização de interfaces visuais interativas em clientes MCP via `ui://`. |
| **MoSCoW** | Técnica estruturada de priorização em 4 quadrantes: *Must*, *Should*, *Could* e *Won't have*. |
| **MRTR** | *Multi Round-Trip Requests* (SEP-2322) — Padrão stateless de diálogo multirodada entre modelo, servidor e usuário. |
| **RAG** | *Retrieval-Augmented Generation* — Mecanismo determinístico de enriquecimento de contexto a partir de bases documentais. |
| **ROD** | Regulamento da Organização Didática do IFS (Resolução nº 35/2016/CS/IFS). |
| **SUAP** | Sistema Unificado de Administração Pública — Sistema acadêmico e administrativo corporativo do IFS. |
| **TAI** | Termo de Anuência Institucional — Documento que regulamenta os aspectos éticos e autorizações de conexão técnica. |
| **TCD** | Taxa de Conformidade do Documento — Métrica experimental de acurácia normativa formulada especificamente para o TCC. |
| **WCAG 2.2 AA** | *Web Content Accessibility Guidelines* — Padrão internacional de acessibilidade digital nível intermediário. |
