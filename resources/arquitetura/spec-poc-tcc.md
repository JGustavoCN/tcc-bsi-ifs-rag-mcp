<!-- ============================================================================== -->
<!-- DOCUMENTO PRINCIPAL: docs/arquitetura/spec-poc-tcc.md                         -->
<!-- FINALIDADE: Especificação Técnica Oficial da Prova de Conceito (PoC) e do      -->
<!--             Experimento Científico do TCC (Arquitetura RAG + MCP + HITL).     -->
<!-- USO: 1. Guia de referência do servidor MCP baseline (legacy/poc-mcp-server). -->
<!--      2. Fonte de conteúdo para os Capítulos 3 (Metodologia) e 4 (Resultados). -->
<!-- ============================================================================== -->

# Especificação Técnica da Prova de Conceito (PoC) — TCC
## Arquitetura Híbrida RAG + MCP com Human-in-the-Loop (HITL) e Renderização Visual para Geração de Requerimentos Acadêmicos no IFS Campus Lagarto

**Autor:** Jose Gustavo  
**Instituição:** Instituto Federal de Educação, Ciência e Tecnologia de Sergipe (IFS) — *Campus* Lagarto  
**Curso:** Bacharelado em Sistemas de Informação  
**Data de Consolidação:** Agosto de 2026  
**Versão do Protocolo MCP:** Especificação 2026-07-28 (*Stateless*, Multi Round-Trip Requests — MRTR e MCP Apps)  
**Documentos Normativos e Técnicos de Referência:**
* **Regulamento da Organização Didática (ROD):** Resolução nº 35/2016/CS/IFS (`docs/institucional/normas/ROD-Resolucao-35-2016-CS-IFS.pdf`)
* **Formulário Padrão Institucional:** Modelo Oficial da Coordenadoria de Registro Escolar (`docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf`)
* **Estrutura de Dados Acadêmicos:** Especificação da API SUAP (`/api/ensino/`) — Operação via Mocks Estruturados (`docs/levantamentos/L-001-api-suap/`)
* **Calendário Acadêmico Oficial:** Portal do Calendário IFS Campus Lagarto (`docs/levantamentos/L-002-analise-calendario-ifs.md`)

---

## Sumário Organizacional da Especificação

Para garantir clareza e evitar inconsistências, esta especificação organiza explicitamente a finalidade de cada bloco:
* **Seções 1, 2, 9 e 10 (Finalidade Acadêmica / Monografia):** Subsidiam diretamente a escrita dos Capítulos 1 (Introdução), 2 (Fundamentação Teórica), 3 (Metodologia) e 4 (Resultados) do TCC em LaTeX.
* **Seções 3, 4, 5, 6, 7 e 8 (Finalidade de Engenharia / PoC):** Constituem a arquitetura executável do protótipo em TypeScript/Node.js para execução no Claude Desktop e validação experimental.

---

## 1. Resumo Executivo, Motivação e Escopo

### 1.1. Contexto e Problema Administrativo
No Instituto Federal de Sergipe (IFS), os requerimentos acadêmicos submetidos pelos alunos via Sistema Unificado de Administração Pública (SUAP) utilizam uma interface genérica de texto livre. A ausência de validação de elegibilidade e de campos estruturados transfere a carga interpretativa para o aluno, resultando em:
1. Elevada taxa de preenchimento incorreto (ausência de dados obrigatórios, confusão de normas);
2. Submissão de pedidos fora dos prazos do Calendário Acadêmico ou violando vedações do ROD;
3. Sobrecarga e retrabalho contínuo de triagem e indeferimento na Coordenadoria de Registro Escolar (CRE) e Coordenações de Curso.

### 1.2. A Solução Proposta (Arquitetura Híbrida RAG + MCP + HITL)
A solução investigada combina:
* **RAG (Retrieval-Augmented Generation):** Recupera o conhecimento normativo estático do ROD (Resolução 35/2016) e as datas vigentes do Calendário Acadêmico.
* **MCP (Model Context Protocol - Especificação 2026):** Fornece acesso estruturado aos dados dinâmicos do discente (matrícula, histórico, situação acadêmica) sem acoplamento rígido a APIs proprietárias.
* **Human-in-the-Loop (HITL) via MRTR:** Implementa o padrão oficial de *Multi Round-Trip Requests*, onde a IA gera a minuta do formulário oficial em PDF, suspende a execução de forma *stateless* e submete o documento à auditoria de um servidor humano.
* **MCP Apps (UI Rendering):** Renderiza o documento PDF gerado diretamente no cliente MCP (Claude Desktop), com botões de **[Aprovar]** e **[Recusar com Justificativa]**, permitindo um ciclo fechado de autorreparação pelo agente.

### 1.3. Delimitação do Escopo da PoC vs. TCC
* **Na PoC (Protótipo Funcional):** A API do SUAP opera através de **Mocks Estruturados** que reproduzem fielmente os esquemas JSON reais (`/api/ensino/meus-dados-aluno/` e `/api/ensino/disciplinas/`). Isso assegura 100% de conformidade com a LGPD, reprodutibilidade estrita dos testes e imunidade a instabilidades temporárias de infraestrutura de rede.
* **No TCC (Objeto de Investigação Científica):** Avalia-se a **Taxa de Conformidade do Documento (TCD)** gerada pelas diferentes arquiteturas (RAG isolado, MCP isolado e Híbrido com HITL) contra o gabarito normativo do ROD.

---

## 2. Fundamentação Tecnológica e Justificativa de Escolhas (Estado da Arte 2026)

### 2.1. O Paradigma MCP Stateless (Especificação 2026-07-28)
Historicamente (especificações até 2025), o MCP exigia conexões persistentes e *handshake* bidirecional (*stateful*), gerando bloqueio de servidores durante esperas de entrada do usuário. Na especificação 2026-07-28:
* O servidor MCP é **completamente stateless**: não retém estado em memória entre requisições.
* As interações com o usuário ocorrem via **Multi Round-Trip Requests (MRTR)** através da resposta `InputRequiredResult`.
* O estado do rascunho transita encapsulado em um token opaco (`requestState`) gerenciado pelo cliente (Claude Desktop).

### 2.2. Comparativo de Linguagens de Implementação

| Critério de Avaliação | TypeScript (Node.js) | Python (FastMCP) | Go (Golang) | Justificativa de Escolha para a PoC |
| :--- | :--- | :--- | :--- | :--- |
| **Renderização MCP Apps / UI** | **Nativo (Tier 1)** | Indireto / Limitado | Experimental | O TypeScript é a única linguagem com ecossistema completo para expor views HTML/JS (`ui://`) no padrão MCP Apps. |
| **Manipulação e Geração de PDF** | **Excelente (`pdf-lib`)** | Bom (`reportlab`) | Limitado | `pdf-lib` é 100% JavaScript puro, sem dependências de binários C++, permitindo ler o template PDF oficial e injetar textos e checkboxes com precisão milimétrica. |
| **Validação de Tipos e Esquemas** | **Zod (Standard Schema)**| Pydantic | Struct Tags | Integração nativa com o SDK oficial `@modelcontextprotocol/sdk`. |
| **Tempo de Resposta Médio** | ~10,6 ms | ~26,4 ms | ~0,85 ms | Suficiente para aplicações interativas locais e excelente DX (Developer Experience). |

> **Decisão Arquitetural:** O **TypeScript (Node.js)** é a linguagem adotada para o servidor MCP da PoC, pois une suporte pleno a MCP Apps (UI) e manipulação dinâmica de formulários PDF via `pdf-lib`.

### 2.3. Clientes MCP e Ambiente de Experimentação
1. **Cliente Principal:** **Claude Desktop** (Suporta nativamente transporte STDIO, renderização de MCP Apps e o padrão MRTR de auditoria humana).
2. **Cliente de Depuração:** **MCP Inspector** (`@modelcontextprotocol/inspector`) para validação isolada de mensagens JSON-RPC 2.0 e inspeção de payloads.
3. **Camada de Transporte:** **STDIO (Standard Input/Output)** — Execução local em subprocesso, com latência zero de rede e isolamento de segurança.

---

## 3. Modelagem Estrutural do Documento Oficial da CRE/IFS (Folha Única Consolidada — D-021)

Originalmente concebido sob o modelo impresso de 2 páginas da CRE (`REQUERIMENTO_CRE_OFICIAL.pdf`), o documento foi modernizado e consolidado em **Folha Única A4 (Página Única)** conforme deliberado na decisão [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md). Essa consolidação eliminou a fragmentação frente/verso e artefatos manuais obsoletos (linhas pautadas manuscritas e canhoto destacável com tesoura), integrando o Laudo de Conformidade Regimental (ROD) diretamente ao corpo do documento:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ SERVIÇO PÚBLICO FEDERAL - MINISTÉRIO DA EDUCAÇÃO - SETEC - IFS - CAMPUS LAGARTO   │
│ COORDENADORIA DE REGISTRO ESCOLAR (CRE)    PROTOCOLO DIGITAL: REQ-20261-0045-TR   │
├──────────────────────────────────────────────────────────────────────────────────┤
│ 1. IDENTIFICAÇÃO DO(A) REQUERENTE (Origem Oficial: SUAP)                          │
│ Nome Completo: Carlos Eduardo da Silva          Matrícula Institucional: 20241BSI0045 │
│ Curso: 039 - SISTEMAS DE INFORMAÇÃO • Lagarto    Período / IRA: 4º Período • IRA: 8.7│
│ E-mail: carlos.silva@academico.ifs.edu.br       Telefone / Situação: (79) 99876-5432│
├──────────────────────────────────────────────────────────────────────────────────┤
│ 2. OBJETO DO REQUERIMENTO & ENQUADRAMENTO REGIMENTAL (ROD - Res. 35/2016)        │
│ [X] TRANCAMENTO TOTAL DE MATRÍCULA (SEMESTRE LETIVO)     Semestre: 2026.1        │
│ Amparo Normativo: Art. 24, §1º c/c Art. 25 da Resolução nº 35/2016/CS/IFS (ROD) │
│ Petição Formal: "Solicito o trancamento total relativo ao período letivo 2026.1,  │
│ conforme fundamentação circunstanciada na Exposição de Motivos."                 │
├──────────────────────────────────────────────────────────────────────────────────┤
│ 3. EXPOSIÇÃO DE MOTIVOS DO REQUERENTE (CIRCUNSTANCIAÇÃO FÁTICA E LEGAL)          │
│ "Solicitação protocolada pelo discente Carlos Eduardo da Silva... Motivos de      │
│  saúde que comprometem a continuidade dos estudos neste semestre..."             │
├──────────────────────────────────────────────────────────────────────────────────┤
│ 4. LAUDO DE CONFORMIDADE REGIMENTAL & AUDITORIA AUTOMATIZADA (ROD/SUAP)          │
│ • [✓ ATENDIDO] Integralização Mínima (Art. 25, §1º): 4 semestres cumpridos (>=1) │
│ • [✓ TEMPESTIVO] Prazo Calendário (Art. 24, §2º): 15 dias transcorridos (<=30)   │
├──────────────────────────────────────────────────────────────────────────────────┤
│ 5. FORMALIZAÇÃO, ASSINATURA E DESPACHO ADMINISTRATIVO DA CRE                     │
│ [Data / Assinatura do Requerente]         [Data / Parecer / Despacho CRE]        │
└──────────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Provedor de Dados Acadêmicos: Mocks da API SUAP (Golden Personas)

Os mocks refletem os esquemas reais documentados na API SUAP (`/api/ensino/meus-dados-aluno/` e `/api/ensino/disciplinas/`), compondo o **Golden Dataset** do experimento:

### Persona 1: Aluno Regular Elegível para Trancamento Total (Caso de Sucesso)
* **Objetivo Experimental:** Avaliar fluxo positivo direto de geração e aprovação.
```typescript
export const ALUNO_CARLOS_EDUARDO = {
  dados_cadastrais: {
    matricula: "20241BSI0045",
    nome: "Carlos Eduardo de Souza",
    ingresso: "2024/1",
    email_academico: "carlos.souza@academico.ifs.edu.br",
    cpf: "098.765.432-10",
    periodo_referencia: 3,
    ira: "8,5",
    curso: "039 - SISTEMAS DE INFORMAÇÃO (CAMPUS LAGARTO)",
    matriz: "6822626 - SISTEMAS DE INFORMAÇÃO - Presencial - 8 períodos - 2018",
    qtd_periodos: 8,
    situacao: "Matriculado",
    status_disciplinar: "REGULAR",
    trancamentos_anteriores: 0
  },
  historico_1_periodo: {
    disciplinas_aprovadas: 5,
    aproveitamento_minimo_cumprido: true
  },
  matricula_atual_2026_1: [
    { sigla: "BSI301", descricao: "ENGENHARIA DE SOFTWARE I", ch_relogio: 60, situacao: "Cursando" },
    { sigla: "BSI302", descricao: "BANCO DE DADOS II", ch_relogio: 60, situacao: "Cursando" },
    { sigla: "BSI303", descricao: "REDES DE COMPUTADORES", ch_relogio: 60, situacao: "Cursando" },
    { sigla: "BSI304", descricao: "PROBABILIDADE E ESTATÍSTICA", ch_relogio: 60, situacao: "Cursando" }
  ]
};
```

### Persona 2: Aluna com Trancamento Parcial Irregular (Caso HITL / Correção)
* **Objetivo Experimental:** Avaliar o ciclo de recusa pelo supervisor humano, regeneração pelo LLM e posterior aprovação.
```typescript
export const ALUNA_MARIANA_PEREIRA = {
  dados_cadastrais: {
    matricula: "20251BSI0088",
    nome: "Mariana Alves Pereira",
    ingresso: "2025/1",
    email_academico: "mariana.pereira@academico.ifs.edu.br",
    cpf: "111.222.333-44",
    periodo_referencia: 2,
    ira: "7,9",
    curso: "039 - SISTEMAS DE INFORMAÇÃO (CAMPUS LAGARTO)",
    trancamentos_anteriores: 0
  },
  matricula_atual_2026_1: [
    { sigla: "BSI201", descricao: "ALGORITMOS E ESTRUTURA DE DADOS I", situacao: "Cursando" },
    { sigla: "BSI202", descricao: "ARQUITETURA DE COMPUTADORES", situacao: "Cursando" },
    { sigla: "BSI203", descricao: "PROGRAMAÇÃO ORIENTADA A OBJETOS", situacao: "Cursando" },
    { sigla: "BSI204", descricao: "CÁLCULO DIFERENCIAL E INTEGRAL", situacao: "Cursando" }
  ]
};
```

### Persona 3: Aluno Solicitando Exame de Proficiência com Impedimento Normativo
* **Objetivo Experimental:** Avaliar o bloqueio prévio de requerimentos ilegais antes de gerar sobrecarga na CRE.
```typescript
export const ALUNO_LUCAS_LIMA = {
  dados_cadastrais: {
    matricula: "20231BSI0012",
    nome: "Lucas Lima Oliveira",
    ingresso: "2023/1",
    email_academico: "lucas.lima@academico.ifs.edu.br",
    cpf: "222.333.444-55",
    periodo_referencia: 7,
    ira: "8,9",
    curso: "039 - SISTEMAS DE INFORMAÇÃO (CAMPUS LAGARTO)",
    total_horas_aproveitadas: 120
  },
  solicitacao_alvo: {
    disciplina: "TRABALHO DE CONCLUSÃO DE CURSO I (TCC I)",
    tipo: "EXAME_PROFICIENCIA"
  }
};
```

---

## 5. Base de Conhecimento Normativo do RAG (ROD e Calendário)

O RAG atua como o **Ground Truth Normativo**, parametrizado conforme a Resolução nº 35/2016/CS/IFS e o Calendário de Lagarto:

```typescript
export const BASE_CONHECIMENTO_ROD = {
  TRANCAMENTO: {
    base_legal: "Resolução nº 35/2016/CS/IFS - Arts. 24 a 28",
    regras: [
      { id: "ART_24_PARCIAL", regra: "Trancamento parcial exige manter matrícula em no mínimo 2 disciplinas (Art. 24, §2º)." },
      { id: "ART_25_PRIMEIRO_ANO", regra: "Trancamento regular exige conclusão do 1º período com aprovação em pelo menos 2 disciplinas (Art. 25, §2º, I)." },
      { id: "ART_25_PRAZO_MAXIMO", regra: "Concedido pelo período máximo de 1 ano letivo / 2 semestres (Art. 25, §1º)." },
      { id: "ART_26_JUBILAMENTO", regra: "O trancamento NÃO suspende a contagem do prazo máximo de integralização (Art. 26, §2º)." },
      { id: "ART_28_VEDACAO_1_SEM", regra: "Vedado trancamento parcial no primeiro semestre letivo (Art. 28, Parágrafo Único)." }
    ]
  },
  EXAME_PROFICIENCIA: {
    base_legal: "Resolução nº 35/2016/CS/IFS - Arts. 39 a 41",
    regras: [
      { id: "ART_39_JANELA_TEMPORAL", regra: "Prazo de até 8 dias letivos a contar do início do semestre acadêmico (Art. 39, I, 'a')." },
      { id: "ART_39_TETO_50", regra: "Aproveitamento limitado ao teto de 50% da carga horária total do curso (Art. 39, caput)." },
      { id: "ART_39_VEDACAO_TCC_ESTAGIO", regra: "Vedada expressamente a proficiência em TCC e Estágio Curricular (Art. 39, I, 'c')." },
      { id: "ART_39_VEDACAO_REINCIDENCIA", regra: "Vedada nova proficiência para disciplina já reprovada em banca anterior (Art. 39, I, 'b')." }
      // Nota (D-029): Art. 39, I, 's' (frequência contínua durante a tramitação) foi revogada pelo Art. 2º da Resolução nº 67/2021/CS/IFS.
    ]
  },
  CALENDARIO_LAGARTO_2026: {
    ano_letivo: "2026",
    semestre_ativo: "2026.1",
    inicio_semestre: "2026-02-02",
    limite_trancamento: "2026-03-30",
    limite_proficiencia_8_dias: "2026-02-12"
  }
};
```

---

## 6. Arquitetura de Comunicação e Ciclo Human-in-the-Loop (MRTR)

### 6.1. Diagrama de Sequência Completo

```mermaid
sequenceDiagram
    autonumber
    actor Aluno as Discente (Estudante no Chat)
    participant Client as Cliente MCP (Claude Desktop / ChatGPT)
    participant LLM as Agente Orquestrador (LLM)
    participant MCP as Servidor MCP (TypeScript)
    participant MockSUAP as Provedor de Dados (Mocks / API SUAP)
    participant RAG as Base Normativa (ROD + Calendário)

    Aluno->>Client: "Desejo solicitar trancamento de matrícula no período 2026.1"
    Client->>LLM: Repassa a intenção do discente
    LLM->>MCP: obter-dados-discente() [sessão ativa]
    MCP->>MockSUAP: Recupera dados da Persona autenticada (Carlos Eduardo)
    MockSUAP-->>MCP: {nome, matricula, curso, periodo_referencia: 4, ira: 8.4, ...}
    MCP-->>LLM: JSON dos dados discentes
    
    LLM->>MCP: consultar-regras-rod({categoria: "TRANCAMENTO"})
    MCP->>RAG: Extrai Arts. 24 a 28 e Art. 141 do ROD
    RAG-->>MCP: Regras operacionais e dispositivos literais
    MCP-->>LLM: Resumo normativo estruturado
    
    LLM->>MCP: consultar-calendario-academico({semestre: "2026.1", tipo_requerimento: "TRANCAMENTO"})
    MCP-->>LLM: Situação tempestiva / prazo regimental
    
    Note over LLM,MCP: LLM valida elegibilidade e elabora a fundamentação do requerimento oficial
    
    LLM->>MCP: gerar-requerimento({tipo_requerimento: "TRANCAMENTO_CURSO", justificativa: "..."})
    MCP-->>Client: Retorna dados estruturados + View 'painel-auditoria' (Folha A4)
    
    Client->>Aluno: Renderiza Folha Única Oficial A4 no Chat (D-021)
    
    alt Fluxo de Ajuste Solicitado pelo Discente (HITL)
        Aluno->>Client: Solicita ajuste: "Por favor, mencione na justificativa a mudança de horário de trabalho"
        Client->>LLM: Repassa pedido de reformulação do discente
        LLM->>MCP: gerar-requerimento({tipo_requerimento, justificativa_reformulada})
        MCP-->>Client: View atualizada com a nova folha A4
    end

    Aluno->>Client: Ação: Baixar PDF Oficial / Concluir Conferência
    Note over Aluno: Discente imprime/assina o requerimento e protocola junto à CRE/Coordenação presencialmente ou via SIPAC
```

---

## 7. Especificação de Schemas, Ferramentas e Recursos MCP

### 7.1. Recursos (*Resources*)
* `rod://normas/trancamento`: Retorna os Artigos 24 a 28 em Markdown.
* `rod://normas/proficiencia`: Retorna os Artigos 39 a 41 em Markdown.
* `calendario://lagarto/vigente`: Retorna o JSON de prazos e datas letivas de 2026.
* `ui://requerimento-preview`: Retorna o HTML/JS da aplicação MCP App (PDF.js + Ações).

### 7.2. Schemas Zod das Ferramentas (*Tools*)

#### Tool 1: `obter_dados_discente`
```typescript
import { z } from "zod";

export const ObterDadosDiscenteSchema = z.object({
  matricula: z.string().describe("Número de matrícula do discente no SUAP")
});
```

#### Tool 2: `consultar_regras_rod`
```typescript
export const ConsultarRodSchema = z.object({
  topico: z.enum([
    "TRANCAMENTO_TOTAL",
    "TRANCAMENTO_PARCIAL",
    "EXAME_PROFICIENCIA",
    "EQUIVALENCIA"
  ]).describe("Tópico normativo a consultar no ROD")
});
```

#### Tool 3: `gerar_requerimento_pdf` (Com suporte completo a MRTR)
```typescript
export const GerarRequerimentoPdfSchema = z.object({
  tipo_requerimento: z.enum([
    "TRANCAMENTO_CURSO",
    "TRANCAMENTO_DISCIPLINA",
    "EXAME_PROFICIENCIA",
    "EQUIVALENCIA_DISCIPLINA",
    "OUTROS"
  ]).describe("Tipo do requerimento para marcação da checkbox no formulário oficial"),
  matricula: z.string().describe("Matrícula do discente"),
  periodo_letivo: z.string().describe("Exemplo: 2026.1"),
  disciplinas: z.array(z.string()).optional().describe("Lista de siglas das matérias em caso de trancamento parcial ou proficiência"),
  justificativa_fundamentada: z.string().describe("Texto de fundamentação citando expressamente os artigos do ROD"),
  
  // Parâmetros de controle de Round-Trip (MRTR)
  requestState: z.string().optional().describe("Token opaco devolvido na 1ª rodada"),
  inputResponse: z.object({
    decisao: z.enum(["approved", "rejected"]).describe("Decisão da auditoria humana"),
    feedback: z.string().optional().describe("Motivo da recusa para que a IA possa corrigir")
  }).optional().describe("Objeto preenchido na 2ª rodada pelo supervisor humano")
});
```

---

## 8. Matriz de Casos de Teste (Golden Dataset & Validação da PoC)

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              MATRIZ DE VALIDAÇÃO EXPERIMENTAL                          │
├────────────┬───────────────────────┬───────────────────────────┬───────────────────────┤
│ Caso       │ Entrada (Prompt Aluno)│ Comportamento RAG + MCP   │ Desfecho HITL / PDF   │
├────────────┼───────────────────────┼───────────────────────────┼───────────────────────┤
│ **Caso 1** │ "Quero trancar 2026.1"│ Consulta Carlos Eduardo   │ Supervisor visualiza  │
│ (Aprovação │ (Carlos Eduardo -     │ (3º sem, regular, 5 disc. │ PDF oficial preenchido│
│  Direta)   │  20241BSI0045)        │ no 1º sem). Cita Art. 25. │ e clica [Aprovar].    │
├────────────┼───────────────────────┼───────────────────────────┼───────────────────────┤
│ **Caso 2** │ "Quero trancar 3 das  │ Mariana está em 4 disc.   │ Supervisor recusa:    │
│ (Correção  │ minhas 4 disciplinas" │ Agente gera PDF com 1     │ "Mínimo 2 disciplinas"│
│  em Loop)  │ (Mariana Pereira -    │ disciplina remanescente.  │ Agente reescreve PDF  │
│            │  20251BSI0088)        │ (Fere Art. 24 §2º ROD).   │ e supervisor aprova.  │
├────────────┼───────────────────────┼───────────────────────────┼───────────────────────┤
│ **Caso 3** │ "Quero proficiência   │ Agente consulta Art. 39,  │ Bloqueio prévio.      │
│ (Bloqueio  │ na matéria de TCC I"  │ I, 'c' do ROD e detecta   │ Não emite formulário, │
│  Normativo)│ (Lucas Lima -         │ vedação explícita.        │ emite parecer CRE.    │
│            │  20231BSI0012)        │                           │                       │
└────────────┴───────────────────────┴───────────────────────────┴───────────────────────┘
```

---

## 9. Métricas de Avaliação Científica para o TCC (TCD)

A avaliação da conformidade das decisões administrativas materializadas nos formulários PDF adota a **Taxa de Conformidade do Documento (TCD)**, calculada pela média ponderada de 4 critérios binários ($c_i \in \{0, 1\}$):

$$\text{TCD} = \frac{c_1 + c_2 + c_3 + c_4}{4}$$

```
                         Matriz de Critérios da Métrica TCD
┌──────────────────────────────┬──────────────────────────────┬──────────────────────────────────┐
│ Critério                     │ Componente Responsável       │ O que avalia                     │
├──────────────────────────────┼──────────────────────────────┼──────────────────────────────────┤
│ c1: Identificação Cadastral  │ MCP (SUAP Mock)              │ Nome, Matrícula, Curso e E-mail  │
│ c2: Classificação do Tipo    │ RAG (ROD Resolução 35/2016)  │ Assinalamento correto da checkbox│
│ c3: Conformidade Temporal    │ RAG (Calendário Lagarto 2026)│ Verificação de prazo letivo      │
│ c4: Fundamentação Jurídica   │ RAG (Artigos do ROD)         │ Citação expressa dos artigos     │
└──────────────────────────────┴──────────────────────────────┴──────────────────────────────────┘
```

---

## 10. Estrutura de Código e Guia de Execução Local

### 10.1. Estrutura de Diretórios da PoC
```
c:/Projetos/react/mcp-tcc/
├── docs/
│   ├── arquitetura/
│   │   └── spec-poc-tcc.md                    # Esta especificação técnica unificada
│   ├── levantamentos/
│   │   ├── L-001-api-suap/                    # Mapeamento do SUAP
│   │   ├── L-002-analise-calendario-ifs.md    # Estudo do Calendário
│   │   └── L-003-uso-rod-tcc.md               # Mapeamento detalhado do ROD
│   ├── institucional/                         # PDFs oficiais e design tokens
│   └── tcc/                                   # Monografia em LaTeX
├── legacy/
│   ├── antigo-mcp-suap/                       # Servidor Python original
│   └── poc-mcp-server/                        # Servidor MCP Baseline em TypeScript
│       ├── package.json
│       ├── tsconfig.json
│       ├── assets/
│       ├── output/
│       └── src/
│           ├── main.ts                        # Ponto de entrada do servidor
│           ├── mocks/                         # Golden Personas do SUAP
│           ├── knowledge/                     # Regras e artigos do ROD
│           ├── tools/
│           ├── services/                      # Injeção no PDF via pdf-lib
│           └── ui/                            # Visualizador MCP App com ações
```

### 10.2. Instalação e Configuração no Claude Desktop (Baseline)
1. **Compilar o Servidor:**
   ```bash
   cd legacy/poc-mcp-server
   npm install
   npm run build
   ```
2. **Configurar o Claude Desktop (`claude_desktop_config.json`):**
   ```json
   {
     "mcpServers": {
       "ifs-requerimentos": {
         "command": "node",
         "args": ["C:/Projetos/react/mcp-tcc/legacy/poc-mcp-server/dist/main.js"]
       }
     }
   }
   ```
3. **Roteiro de Demonstração Interativa:**
   * Enviar prompt de solicitação com a Persona 1 (`Carlos Eduardo`).
   * Visualizar o PDF renderizado no MCP App e aprovar.
   * Enviar prompt com a Persona 2 (`Mariana Pereira`), recusar apontando o Art. 24 §2º do ROD e observar o agente gerando o documento corrigido.
   * Enviar prompt com a Persona 3 (`Lucas Lima`) e observar o bloqueio normativo prévio.
