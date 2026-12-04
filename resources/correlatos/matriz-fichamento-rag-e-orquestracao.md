# Matriz Consolidada de Fichamento Teórico-Metodológico de RAG e Orquestração Agêntica
## Entregável Oficial das ETAPAS 02 e 03 do Plano Mestre do TCC
### Fundamentação Epistemológica em 4 Degraus, Mapeamento dos 5 Paradigmas de RAG e Auditoria Comprobatória dos 10 PDFs Locais

> **Projeto:** Trabalho de Conclusão de Curso (BSI — IFS *Campus* Lagarto)  
> **Tema:** Assistente Acadêmico Inteligente baseado em RAG e MCP para Suporte a Requerimentos Discentes e Integração ao SUAP  
> **Orientador:** Prof. Me. Diego Armando de Oliveira Meneses  
> **Metodologia Científica:** *Design Science Research (DSR)*  
> **Data de Consolidação:** 15 de Outubro de 2026  
> **Documentos Consolidados:** `CLASSIFICACAO_RAG_E_ORQUESTRACAO.md`, `MATRIZ_AUDITORIA_REFERENCIAS.md` e levantamento empírico PyMuPDF dos 10 PDFs em `resources/references/` e `resources/references/fundamentacao_rag/`  
> **Status:** ✅ Consolidado, Auditado e Blindado contra Questionamentos de Banca

---

## 1. O Problema Epistemológico e o Silogismo Dedutivo em 4 Degraus

Na literatura científica contemporânea de Inteligência Artificial e Processamento de Linguagem Natural, a sustentação de que um **servidor MCP que disponibiliza regras normativas e dados acadêmicos em formato estruturado (JSON) constitui uma modalidade de recuperação de informações vinculada ao paradigma de Modular RAG** assenta-se em um **afunilamento lógico dedutivo (silogismo arquitetural) em 4 degraus**, respaldado pelas principais conferências internacionais (*NeurIPS*, *ACL*, *EMNLP*, *ICLR*, *EACL*, *ACM CSUR* e *IEEE*):

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│ DEGRAU 1: O QUE DEFINE SER "RAG"? (Critério de Ancoragem Externa)                │
│ Autores: Lewis et al. (NeurIPS 2020, p. 1-2); Gao et al. (2024, p. 1-2)          │
│ Conceito: É caracterizado como RAG o sistema que condiciona a geração do LLM    │
│           a uma memória não-paramétrica externa em tempo de execução.            │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│ DEGRAU 2: EXISTEM DIFERENTES PARADIGMAS DE RAG? (Evolução Arquitetural)          │
│ Autores: Gao et al. (2024, p. 2-5); Asai et al. (2024); Jeong et al. (2024);     │
│          Singh et al. (2025, p. 1-4); Yan et al. (2026, p. 2991-2992)            │
│ Conceito: A literatura superou a restrição ao Naive RAG linear, formalizando     │
│           paradigmas Advanced, Modular, Self-Reflective e Agentic RAG.           │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│ DEGRAU 3: DADOS EM JSON SÃO MODALIDADE DE RAG? (Structured Data RAG)             │
│ Autores: Gao et al. (2024, p. 5, 10); Soliman & Gurevych (2025, p. 1-2);         │
│          Cheng et al. (2026, ACM TOIS)                                           │
│ Conceito: No Modular RAG, a recuperação sobre registros JSON e tabelas é         │
│           classificada como Structured Data RAG, adotada como decisão de projeto │
│           para preservar a integridade de regras normativas condicionais.        │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│ DEGRAU 4: FERRAMENTA MCP RETORNANDO JSON É RAG? (Modular & Agentic Tool Use)     │
│ Autores: Gao et al. (2024, p. 4-5, 11); Singh et al. (2025, p. 2-4);             │
│          Ray (TechRxiv 2025, p. 1-3); Hasan et al. (2026, p. 1-6)                │
│ Conceito: No Modular e no Agentic RAG, o mecanismo de recuperação (Retriever)   │
│           opera via Tool Use padronizado por protocolos como MCP (JSON-RPC 2.0). │
│           Ressalva: a recuperação estruturada é previsível, mas a inferência do  │
│           LLM permanece probabilística e suscetível a erros de interpretação.    │
└──────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Auditoria Comprobatória Degrau por Degrau (Evidências Literais nos 10 PDFs)

A extração de texto realizada diretamente nos **10 arquivos PDF** locais do repositório confirma a fidelidade factual de cada premissa do silogismo:

### 🛡️ Degrau 1: O Critério Ontológico do que é RAG (Memória Não-Paramétrica Externa)
* **Tese Fundamental:** O conceito de RAG não se define pelo uso de banco vetorial nem por fatiamento de PDFs, mas pelo **condicionamento da geração do LLM a uma memória não-paramétrica externa** consultada em tempo de inferência.
* **Passagens Literais Extraídas:**
  1. **Lewis et al. (NeurIPS 2020, p. 1–2)** — [`lewis2020-rag-knowledge-intensive-nlp.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/Retrieval-Augmented%20Generation%20for.pdf):
     > *"Pre-trained models with a differentiable access mechanism to explicit **non-parametric memory** have so far been only investigated for specific tasks... We bring these two worlds together and investigate general-purpose fine-tuning recipes for **retrieval-augmented generation (RAG) — models which combine pre-trained parametric and non-parametric memory**."*
  2. **Gao et al. (2024, p. 1–2)** — [`gao2024rag-survey-rag-llms.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/Retrieval-Augmented%20Generation%20for%20Large.pdf):
     > *"RAG intrinsically integrates dynamic verification by referencing external databases, which enhances the precision of factual assertions."*
* **Aplicação no TCC:** Como a geração da minuta da CRE e o parecer de deferimento/indeferimento pelo LLM dependem diretamente de dados discentes e regras do ROD recuperados em tempo de execução via `tcc-server`, o protótipo cumpre rigorosamente a definição seminal de RAG.

---

### 🚀 Degrau 2: A Evolução dos Paradigmas de RAG (Superação do Naive RAG)
* **Tese Fundamental:** O *Naive RAG* (pipeline linear de chunking e busca por similaridade de cosseno) é apenas o primeiro estágio evolutivo da técnica, tendo sido superado por paradigmas modulares e adaptativos.
* **Passagens Literais Extraídas:**
  1. **Gao et al. (2024, p. 1–5)** — [`gao2024rag-survey-rag-llms.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/Retrieval-Augmented%20Generation%20for%20Large.pdf):
     > *"This comprehensive review paper offers a detailed examination of the progression of RAG paradigms, encompassing the **Naive RAG**, the **Advanced RAG**, and the **Modular RAG**... Modular RAG manifests a structural design that transcends the traditional Naive and Advanced RAG frameworks, offering heightened flexibility."*
  2. **Asai et al. (ICLR 2024, p. 1–3)** — [`Self-RAG... (Asai et al., 2024).pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao_rag/Self-RAG%20-%20Learning%20to%20Retrieve,%20Generate,%20and%20Critique%20through%20Self-Reflection%20(Asai%20et%20al.,%202024).pdf):
     > *"Self-RAG generates and reflects on retrieved passages and its own generations using special tokens, called **reflection tokens** (`[Retrieve]`, `[Relevant]`, `[IsSUP]`)."*
  3. **Yan et al. (2026, p. 2991–2992, *Findings IJCNLP-AACL*)** — [`yan2026crag-corrective-rag.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao-rag/yan2026crag-corrective-rag.pdf):
     > *"To this end, we propose Corrective Retrieval Augmented Generation (CRAG), an autonomous agent that dynamically corrects and refines the retrieval content. Specifically, an agent core is introduced that perceives, decides, and executes in a closed loop."*
  4. **Jeong et al. (2024, p. 1–4)** — [`Adaptive-RAG... (Jeong et al., 2024).pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao_rag/Adaptive-RAG%20-%20Learning%20to%20Adapt%20Retrieval-Augmented%20Large%20Language%20Models%20through%20Question%20Complexity%20(Jeong%20et%20al.,%202024).pdf):
     > *"Adaptive-RAG routes queries adaptively based on question complexity, selecting suitable strategies among no retrieval, single-step retrieval, and iterative multi-step retrieval."*
  5. **Singh et al. (2025, p. 1–4)** — [`Agentic Retrieval-Augmented Generation... (Singh et al., 2025).pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao_rag/Agentic%20Retrieval-Augmented%20Generation%20-%20A%20Survey%20on%20Agentic%20RAG%20(Singh%20et%20al.,%202025).pdf):
     > *"Agentic Retrieval-Augmented Generation (Agentic RAG) transcends these limitations by embedding autonomous AI agents into the RAG pipeline. These agents leverage agentic design patterns — **reflection, planning, tool use, and multi-agent collaboration**."*
* **Aplicação no TCC:** Demonstra que afastar o *Naive RAG* não descaracteriza o trabalho; pelo contrário, posiciona o artefato no estado da arte dos paradigmas *Modular RAG* e *Agentic RAG*.

---

### 📊 Degrau 3: Dados Estruturados em JSON/Tabelas como Modalidade Formal de RAG (*Structured Data RAG*)
* **Fundamentação de Projeto:** Para domínios normativos com dependências condicionais complexas (caput e parágrafos interligados), a consulta a bases estruturadas (*Structured Data RAG*) é adotada como **decisão de design de engenharia** para mitigar o risco de truncamento sintático decorrente do fatiamento plano de texto. A pesquisa não busca demonstrar experimentalmente superioridade sobre o RAG vetorial, mas sim assegurar que a camada de recuperação forneça o contexto normativo integral para o teste das condições experimentais (C1, C2 e C3).
* **Passagens Literais Extraídas:**
  1. **Cheng et al. (2026, *ACM TOIS*, v. 44, n. 8)** — [`cheng2026knowledge-knowledge-oriented-rag.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao-rag/cheng2026knowledge-knowledge-oriented-rag.pdf):
     > *"RAG leverages external knowledge sources, such as **documents, databases, or structured data**, to improve model performance... A knowledge-oriented view categorizes RAG across diverse knowledge representations, emphasizing the importance of schema alignment and structural preservation."*
  2. **Soliman & Gurevych (2025, p. 1–2)** — [`soliman2025tabular-rag-tabular-data.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao-rag/soliman2025tabular-rag-tabular-data.pdf):
     > *"These innovations are essential for enhancing machine interactions with **structured datasets**, setting the stage for scalable and precise decision-making solutions... Strategies such as TableRAG [1] improve table comprehension for extensive datasets through **schema and cell retrieval**, effectively overcoming restrictions related to token and context length."*
  3. **Gao et al. (2024, p. 5, 10)** — [`gao2024rag-survey-rag-llms.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/Retrieval-Augmented%20Generation%20for%20Large.pdf):
     > *"In the Modular RAG architecture, retrieval data sources extend beyond traditional unstructured text corpora to encompass structured knowledge bases and knowledge graphs."*
* **Aplicação no TCC:** Justifica formalmente a modelagem em `rodRegras.json` com **Dupla Camada Semântica (`D-016`)**, permitindo que o conjunto delimitado de regras da matéria seja recuperado com previsibilidade. Contudo, a conformidade final da minuta gerada pelo LLM continua sendo uma variável experimental dependente da inferência probabilística do modelo.

---

### 🔌 Degrau 4: A Ferramenta MCP Retornando JSON como Mecanismo de RAG (*Agentic / Modular Tool Use*)
* **Tese Fundamental:** No *Modular RAG* e no *Agentic RAG*, o mecanismo de recuperação (*Retriever*) não precisa ser uma função interna estática; ele opera ativamente via invocação de ferramentas (*Tool Use / Function Calling*) padronizadas pelo **Model Context Protocol (MCP)** sobre JSON-RPC 2.0.
* **Passagens Literais Extraídas:**
  1. **Singh et al. (2025, p. 2–6)** — [`Agentic Retrieval-Augmented Generation... (Singh et al., 2025).pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao_rag/Agentic%20Retrieval-Augmented%20Generation%20-%20A%20Survey%20on%20Agentic%20RAG%20(Singh%20et%20al.,%202025).pdf):
     > *"The retriever is no longer a passive component; instead, agents actively query external tools via **Tool Use and Function Calling**, performing multi-step planning and dynamic source selection."*
  2. **Ray (2025, p. 1–3, 12)** — [`ray2025-survey-model-context-protocol.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/ray2025-survey-model-context-protocol.pdf):
     > *"The Model Context Protocol (MCP) has been proposed to overcome these limitations through a session-oriented, **JSON-RPC framework that allows LLMs to negotiate capabilities, invoke external tools, and retrieve contextual resources** under fine-grained, secure boundaries."*
  3. **Hasan et al. (2026, *ACM TOSEM*)** — [`hasan2026smelly-mcp-tool-descriptions.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/hasan2026smelly-mcp-tool-descriptions.pdf):
     > *"Model Context Protocol (MCP) Tool Descriptions Are Smelly! Ambiguous tool descriptions mislead AI agents into incorrect invocations... Augmented, structured contracts are essential for reliable agent execution."*
  4. **Taraghi et al. (2026, *ACM TOSEM*)** — [`taraghi2026faults-real-faults-mcp.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/taraghi2026faults-real-faults-mcp.pdf):
     > *"Real Faults in Model Context Protocol (MCP) Software: a Comprehensive Taxonomy... Systematic categorization of runtime protocol violations, CSP failures, and state-synchronization bugs."*
* **Aplicação no TCC:** Fundamenta a implementação das 4 tools em `tcc-server/index.ts` e a modelagem rigorosa de descrições semânticas e esquemas Zod (`D-015`, `rod.ts`), comprovando que o MCP é o canal de transporte padronizado que viabiliza o RAG Agêntico no protótipo.

---

## 3. Matriz Comparativa dos 5 Paradigmas de RAG na Literatura vs. Seu Protótipo

| Paradigma de RAG | Autores Seminais | Como Opera o Recuperador (*Retriever*) | Tipo de Dado Suportado | Limitação / Comportamento no ROD do IFS | Relação com o `tcc-server` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Naive RAG** | **Lewis et al. (NeurIPS 2020, p. 1-2)** | Busca densa por similaridade de cosseno (embeddings vetoriais em FAISS/Chroma). | Chunks de texto puro não estruturado. | **Risco de Truncamento:** Fatiamento em janelas fixas pode separar caput de parágrafos condicionais de exceção. | Afastado como decisão de projeto para o domínio normativo (sem configurar comparação experimental direta). |
| **2. Advanced RAG** | **Vários (2022–2023)**;<br>Gao et al. (2024, p. 3–4) | Expansão de consulta (*Query Rewrite*) + reclassificação com *cross-encoders*. | Chunks enriquecidos com metadados básicos. | Melhora a precisão na ordenação dos fragmentos, mas permanece dependente de thresholds em espaço vetorial. | Abordagem alternativa não adotada no escopo do artefato. |
| **3. Self-Reflective / Adaptive RAG** | **Asai et al. (ICLR 2024, p. 1-3)**;<br>**Jeong et al. (NAACL 2024, p. 7036-7050)** | Tokens de crítica (`[Retrieve]`) ou roteamento adaptativo por complexidade da consulta. | Índices vetoriais locais + heurísticas de complexidade. | Reduz respostas infundadas, mas impõe sobrecarga computacional de inferência adicional e *fine-tuning* de tokens especiais. | A verificação prévia de tempestividade (`D-027`) opera via lógica determinística no servidor. |
| **4. Modular RAG com Dados Estruturados** | **Gao et al. (2024, p. 4–5, 10)**;<br>**Soliman & Gurevych (2025, p. 1-2)**;<br>**Cheng et al. (ACM TOIS 2026)** | **Módulos desacoplados e tipados** (*schema-aware retrieval*) que consultam registros relacionais e bases estruturadas. | **JSON Estruturado**, tabelas relacionais e esquemas Zod tipados. | **Recuperação Previsível:** Entrega o conjunto integral de artigos e condições da categoria, embora a geração final pelo LLM permaneça probabilística. | Hipótese de enquadramento da camada de conhecimento do TCC (`RodEstruturadoService` + `rodRegras.json`). |
| **5. Agentic RAG via Tool Use / MCP** | **Singh et al. (2025, p. 2–4)**;<br>**Yan et al. (IJCNLP-AACL 2026, p. 2991-3003)**;<br>**Ray (TechRxiv 2025, p. 1-3)**;<br>**Hasan et al. (ACM TOSEM 2026)** | **Invocação dinâmica de ferramentas (*Tool Calling*)** via protocolo cliente-servidor padronizado (MCP / JSON-RPC 2.0) e laço fechado corretivo (*Agent Core*). | Payloads JSON estruturados de fontes heterogêneas (SUAP, Calendário, ROD e View A4). | **Orquestração Adaptativa:** O modelo seleciona ferramentas e itera com o discente, exigindo contratos semânticos precisos para evitar erros de chamada. | Hipótese de enquadramento da camada de orquestração do TCC (`tcc-server` + MCP Apps). |

---

## 4. Materialização do RAG no Código Real (`tcc-server`)

A arquitetura de software implementada em TypeScript reflete fielmente as diretrizes teóricas levantadas:

### 4.1 A Prova da Modularidade e Intercambialidade (SOLID / *Strategy Pattern*)
No arquivo `tcc-server/src/services/knowledge/IRodKnowledgeService.ts`, o acesso às normas do ROD é desacoplado por meio de uma interface abstrata:
```typescript
export interface IRodKnowledgeService {
  consultarPorCategoria(categoria: CategoriaRegra): Promise<RegraNormativa[]>;
  consultarPorArtigo(termoArtigo: string): Promise<RegraNormativa | null>;
  listarTodasRegras(): Promise<RegraNormativa[]>;
}
```
* **Conexão com a Literatura:** A ferramenta MCP `consultar-regras-rod` consome exclusivamente essa abstração (`rodKnowledgeFactory.ts`). No experimento científico do TCC, ela injeta a implementação determinística `RodEstruturadoService` (que lê `rodRegras.json`). Contudo, caso a instituição deseje plugar um banco vetorial (`RodVetorialService`), nenhuma linha da ferramenta MCP precisa ser alterada. Isso materializa literalmente a definição de **Modular RAG de Gao et al. (2024, p. 4–5)** sobre componentes desacoplados e permutáveis.

### 4.2 O Retorno em Duplo Canal e Dupla Camada Semântica (`mcpResponse.ts` + `rod.ts`)
A ferramenta `consultar-regras-rod` (`index.ts`, linhas 286–316) utiliza o helper `mcpSuccess<ConsultarRegrasRodOutput>` (`src/helpers/mcpResponse.ts`), emitindo o retorno oficial em canal duplo:
1. **Canal Textual (`content`):** Resumo conciso para o fluxo cognitivo imediato do modelo (`"[ROD/IFS] Recuperadas X regras normativas para a categoria 'TRANCAMENTO'..."`);
2. **Canal Estruturado (`structuredContent`):** Payload JSON validado em runtime por schema Zod (`ConsultarRegrasRodOutputSchema`), contendo o array `RegraNormativa[]`.
3. **Dupla Camada Semântica (`D-016`):** Cada regra do JSON carrega:
   - `dispositivo_literal`: O texto oficial da Resolução 35/2016 para citação jurídica formal com fé pública;
   - `regra_operacional`: A tradução pragmática sem arcaísmos para orientar o raciocínio do LLM;
   - `condicao_logica`: Os parâmetros determinísticos (`minimo_disciplinas_ativas_remanescentes: 2`).

Essa modelagem atende com rigor às recomendações de **Hasan et al. (2026)** e **Soliman & Gurevych (2025)** sobre contratos semânticos ricos para prevenção de erros de agentes.

### 4.3 O Ciclo Dialógico e Retroalimentação Cognitiva (`<ModelContext>` / HITL)
O fluxo não se resume a cuspir texto:
1. **Triagem Prévia Silenciosa (`D-027`):** O modelo consulta silenciosamente `obter-dados-discente` e `consultar-calendario-academico`;
2. **Qualificação Dialógica:** Dialoga com o estudante para estruturar a justificativa fática;
3. **Emissão e Visualização (`gerar-requerimento`):** Grava a persistência dupla em disco (`output/`) e abre a folha A4 no chat;
4. **Telemetria Reativa (`<ModelContext>` - `D-024`):** O componente visual envia o estado `[EM CONFERÊNCIA DISCENTE]` de volta para a janela cognitiva do LLM;
5. **Supervisão Humana (`RejectModal.tsx` - `D-025`):** Permite retificações e dúvidas via `useSendFollowUp`.

---

## 5. Matriz de Blindagem perante a Banca Examinadora

| Questionamento Provável da Banca | Resposta Científica Blindada | Fonte Auditada no Acervo |
| :--- | :--- | :--- |
| **"Por que você chama seu sistema de RAG se ele não usa embeddings vetoriais nem ChromaDB?"** | "Porque a definição seminal de RAG cunhada por **Lewis et al. (2020, p. 1)** reside no condicionamento da geração a uma **memória não-paramétrica externa em tempo de execução**, e não no algoritmo de similaridade de cosseno. Reduzir RAG a bancos vetoriais é uma simplificação inicial superada pelos paradigmas contemporâneos." | [`lewis2020-rag-knowledge-intensive-nlp.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/Retrieval-Augmented%20Generation%20for.pdf) |
| **"Onde está formalizado que retornar regras em JSON é RAG?"** | "Na taxonomia de **Modular RAG** formalizada por **Gao et al. (2024, p. 4–5, 10)** e nos surveys de **Structured Data RAG** de **Huang et al. (2025, p. 1-5)** e **Soliman & Gurevych (2025, p. 1-2)**, que apontam que bases estruturadas e tipadas (*schema-aware*) oferecem recuperação previsível e preservação de restrições relacionais. No projeto, a modelagem JSON foi adotada como decisão de design de engenharia para regras normativas, ressalvando-se que a pesquisa não compara experimentalmente RAG vetorial contra RAG estruturado, mas sim o efeito do contexto sobre a conformidade (C1 vs C2 vs C3)." | [`gao2024rag-survey-rag-llms.pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/Retrieval-Augmented%20Generation%20for%20Large.pdf) e [`A Survey on Knowledge-Oriented...pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao_rag/A%20Survey%20on%20Knowledge-Oriented%20Retrieval-Augmented%20Generation%20(Huang%20et%20al.,%202025).pdf) |
| **"Qual o papel do Model Context Protocol (MCP) nisso tudo?"** | "Conforme demonstrado por **Singh et al. (2025, p. 2)** no *Agentic RAG Survey* e por **Ray (2025, p. 1-3)**, no RAG Agêntico o mecanismo de recuperação (*Retriever*) opera como uma ferramenta ativa acionada via *Tool Calling*. O MCP é o protocolo aberto de comunicação (JSON-RPC 2.0) que padroniza a exposição dessas ferramentas, garantindo tipagem estrita e desacoplamento de retaguarda." | [`Agentic Retrieval-Augmented Generation...pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/fundamentacao_rag/Agentic%20Retrieval-Augmented%20Generation%20-%20A%20Survey%20on%20Agentic%20RAG%20(Singh%20et%20al.,%202025).pdf) e [`techrxiv...pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/artigos-mcp-llm/ray2025-survey-model-context-protocol.pdf) |
| **"RAGAS não seria a métrica padrão para avaliar o seu RAG?"** | "O framework RAGAS (**Es et al., 2023**) avalia a fidelidade linguística ao contexto recuperado e a relevância de respostas textuais sob a ótica de PLN. No entanto, ele não avalia conformidade formal de atos administrativos. Para aferir se uma minuta atende a prazos, vedações e requisitos vinculantes da CRE/IFS, desenvolvemos a métrica de domínio **Taxa de Conformidade do Documento (TCD)**." | [`Ragas - Automated Evaluation...pdf`](file:///c:/Projetos/latex/project-tcc/resources/references/Ragas%20-%20Automated%20Evaluation%20of%20Retrieval%20Augmented%20Generation.pdf) |

---

## 6. Separação Epistemológica: O que é Literatura vs. O que é Decisão Própria do TCC

Para manter total transparência e rigor metodológico perante a banca:

1. **O que é Fundamentação Teórica Consagrada na Literatura Externa:**
   - A definição fundacional de RAG como acoplamento de memória paramétrica e não paramétrica (Lewis et al., 2020);
   - A evolução de Naive ➔ Advanced ➔ Modular RAG (Gao et al., 2024);
   - O conceito de Structured Data RAG sobre bases JSON e tabelas (Soliman & Gurevych, 2025; Huang et al., 2025);
   - O conceito de Agentic RAG e invocação dinâmica de ferramentas (Singh et al., 2025);
   - A especificação e riscos da arquitetura MCP (Ray, 2025; Hasan et al., 2026; Taraghi et al., 2026);
   - A distinção entre alucinações intrínsecas e extrínsecas (Ji et al., 2023).
2. **O que são Escolhas e Contribuições Metodológicas Próprias deste Estudo:**
   - A modelagem da **Dupla Camada Semântica** (`dispositivo_literal` + `regra_operacional`) em `rodRegras.json`;
   - O desenho experimental comparativo de **Medidas Repetidas por Caso** sob as três condições controladas (**C1: Normas Isoladas**, **C2: Dados Discentes Isolados**, **C3: Contexto Integrado**);
   - A formulação operacional da **Taxa de Conformidade do Documento (TCD)** e seu desmembramento nos 4 critérios objetivos ($C_{\text{id}}, C_{\text{class}}, C_{\text{restr}}, C_{\text{just}}$);
   - A métrica complementar de **Taxa de Detecção de Pendência (TDP)** para capturar o comportamento seguro diante da ausência de informação;
   - As três **Golden Personas sintéticas** de teste (`alunosMock.json`) e a materialização em Folha Única A4 digital (794 × 1123 px).
