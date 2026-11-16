# D-005 — Estratégia de RAG para o Regulamento da Organização Didática (ROD) e Fundamentação Teórica

**Status:** ✅ Adotada (RAG Estruturado com Camada de Abstração)  
**Data:** Setembro de 2026  
**Autores/Contexto:** Arquitetura do módulo de conhecimento normativo do `tcc-server` (TCC IFS Campus Lagarto)  

---

## 1. Contexto e Motivação no Setor Público

Na administração pública educacional, a validação de atos acadêmicos (como trancamentos e aproveitamentos) exige rigor documental e estrita observância ao princípio da legalidade. Modelos de Linguagem (LLMs) genéricos, quando operam de forma puramente probabilística (*zero-shot*), são suscetíveis a alucinações, omissão de dispositivos regulamentares e imprecisão na citação de artigos normativos.

Para mitigar esses riscos, a arquitetura adota o paradigma **RAG (Retrieval-Augmented Generation)**, fundamentado nas diretrizes do **Guia de Inteligência Artificial do Governo Digital (Gov.br)** para sistemas do setor público. O fluxo opera em três etapas bem definidas:
1. **Recuperação (Busca Inteligente):** O sistema localiza os dispositivos normativos estritos aplicáveis à demanda discente no Regulamento da Organização Didática (ROD - Resolução nº 35/2016/CS/IFS) e no Calendário Acadêmico oficial.
2. **Aumento de Contexto:** Os artigos e prazos recuperados são injetados de forma estruturada no contexto de execução do LLM.
3. **Geração Fundamentada e Auditoria:** O modelo gera a minuta de deferimento/indeferimento citando os artigos exatos, apresentando-a para validação humana (*Human-in-the-Loop*) antes de qualquer efeito administrativo.

Essa abordagem atende aos **Três Pilares de Valor da IA Governamental**:
* **Precisão Técnica:** Elimina generalizações ou suposições sobre regras acadêmicas;
* **Conformidade Normativa:** Subordina a resposta do agente exclusivamente às normas vigentes do IFS;
* **Transparência e Auditabilidade:** Fornece rastreabilidade direta do artigo, parágrafo e alínea que fundamentou a decisão.

---

## 2. Análise Comparativa das Abordagens de RAG

| Critério de Avaliação | Alternativa A: RAG Vetorial / Semântico | Alternativa B: RAG Estruturado / Tipado *(Adotada)* | Alternativa C: RAG Híbrido (BM25 + Vetores) |
| :--- | :--- | :--- | :--- |
| **Mecanismo de Recuperação** | Embeddings densos e similaridade de cosseno em banco vetorial (Chroma/Pinecone). | Consulta indexada por categoria e artigos com chaves estritas em TypeScript/JSON. | Combinação linear de busca esparsa léxica (palavras-chave) com similaridade vetorial densa. |
| **Determinismo** | Estatístico / Probabilístico (sujeito a ruído de chunking e distância métrica). | **100% Determinístico** (garante o retorno exato do conjunto de artigos necessários). | Híbrido / Probabilístico. |
| **Risco de Falso Negativo Normativo** | **Médio/Alto:** A busca semântica pode trazer artigos correlatos mas omitir parágrafos de exceção críticos (ex.: §2º do Art. 24). | **Nulo:** O conjunto delimitado de artigos que rege o requerimento é injetado integralmente. | Baixo/Médio (depende da calibragem de pesos do reranker). |
| **Complexidade e Infraestrutura** | Alta: exige pipeline de embeddings, banco vetorial e gestão de chaves externas. | **Mínima:** Execução local atômica, zero dependências externas de rede ou custo de API. | Muito Alta: orquestrador BM25 + Vector DB + Cross-Encoder Reranker. |
| **Adequação ao Escopo do TCC** | Desnecessariamente complexo para escopo de 2 requerimentos delimitados. | **Ideal para o Experimento:** Garante isolamento perfeito das variáveis científicas. | Excessivo para a fase atual de prototipação e demonstração. |

---

## 3. Decisão Justificada para o TCC

Adotar a **Alternativa B: RAG Estruturado / Tipado** isolado por uma **Camada de Abstração (*Strategy Pattern*)**.

### Justificativa Metodológica:
1. **Conformidade Normativa Estrita:** No contexto do experimento científico do TCC, a Taxa de Conformidade do Documento (TCD) mede se o modelo citou os artigos corretos e identificou impedimentos legais. O RAG Estruturado elimina a variável de confusão estatística da busca vetorial, assegurando que o LLM receba sempre a verdade fundamental (*Ground Truth*) do regulamento institucional.
2. **Isolamento de Variáveis Experimentais:** Para comparar cientificamente as 3 condições do experimento (RAG isolado vs. MCP isolado vs. Híbrido), a base de conhecimento precisa ser idêntica e determinística em todas as execuções.
3. **Desacoplamento via Interface:** O agente MCP não acessa o arquivo de dados diretamente. Ele interage com uma interface abstrata (`IRodKnowledgeService`), garantindo que, se no futuro a instituição desejar plugar um banco vetorial completo cobrindo todo o acervo de portarias do IFS, **nenhuma linha do servidor MCP precisará ser modificada**.

---

## 4. Arquitetura da Camada de Abstração

```mermaid
flowchart TD
    Tool["Tool MCP: consultar-regras-rod (index.ts)"]
    Factory["rodKnowledgeFactory.ts (getRodKnowledgeService)"]
    Interface["<<interface>> IRodKnowledgeService"]
    Estruturado["RodEstruturadoService.ts (Base Oficial Determinística)"]
    Vetorial["RodVetorialService.ts (Extensão Futura / Banco Vetorial)"]

    Tool --> Factory
    Factory --> Interface
    Interface <|.. Estruturado
    Interface <|.. Vetorial
```

### 4.1. Contrato da Interface ([`IRodKnowledgeService.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/knowledge/IRodKnowledgeService.ts))
Define os métodos de consulta que a ferramenta MCP consome:
* `consultarPorTipo(tipo: "TRANCAMENTO" | "PROFICIENCIA" | "GERAL"): Promise<RegraNormativa[]>`
* `consultarPorArtigo(termoArtigo: string): Promise<RegraNormativa | null>`
* `listarTodasRegras(): Promise<RegraNormativa[]>`

### 4.2. Escopo Normativo Codificado
A base inicial abrange integralmente os dois núcleos regulamentares do TCC:
* **Núcleo de Trancamento de Matrícula (Arts. 24 a 28 e Art. 141):** Modalidades total e parcial, exigência de carga mínima de 2 matérias, vedação no 1º semestre, limite temporal de 1 ano letivo, contagem contínua para jubilamento e impedimento disciplinar.
* **Núcleo de Aproveitamento de Estudos e Proficiência (Arts. 39 a 41):** Teto máximo de 50% de integralização por aproveitamento, prazo decadencial de até 8 dias letivos do início do semestre, vedação expressa para TCC e Estágio, proibição de reincidência para mesma disciplina e exigência de aprovação com nota mínima 6,0.

---

## 5. Consequências e Rastreabilidade

* **Para o Servidor (`tcc-server`):** O servidor ganha uma segunda ferramenta MCP oficial (`consultar-regras-rod`), com schemas Zod estritos e retornos padronizados via `mcpSuccess` e `mcpError`.
* **Para a Escrita da Monografia do TCC:** O Capítulo de Metodologia e Fundamentação Teórica poderá citar os princípios de IA no Setor Público do Governo Digital e justificar formalmente o RAG Estruturado como escolha arquitetural voltada à confiabilidade jurídica e reprodutibilidade científica.
* **Evidências no Repositório:**
  - Decisão Formal: [`docs/decisoes/D-005-estrategia-rag-regras-rod.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-005-estrategia-rag-regras-rod.md)
  - Interface Abstrata: [`tcc-server/src/services/knowledge/IRodKnowledgeService.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/knowledge/IRodKnowledgeService.ts)
  - Serviço Estruturado: [`tcc-server/src/services/knowledge/RodEstruturadoService.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/knowledge/RodEstruturadoService.ts)
  - Factory: [`tcc-server/src/services/knowledge/rodKnowledgeFactory.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/knowledge/rodKnowledgeFactory.ts)
  - Contratos Zod: [`tcc-server/src/types/rod.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/rod.ts)
  - Tool MCP: [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts)
