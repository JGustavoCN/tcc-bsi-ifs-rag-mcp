# D-016 — Dupla Camada Semântica e Desacoplamento da Base de Regras do ROD em JSON

**Status:** ✅ Adotada  
**Data:** 22/09/2026  
**Contexto Metodológico:** Fase 3 — Implementação do Servidor MCP Oficial (`tcc-server`) / Validação Normativa do ROD  
**Componentes Afetados:** `src/data/rodRegras.json`, `src/types/rod.ts`, `src/services/knowledge/RodEstruturadoService.ts`, `index.ts`

---

## 1. Contexto e Motivação

No Regulamento da Organização Didática (ROD - Resolução nº 35/2016/CS/IFS), as normas para atos acadêmicos — como **Trancamento de Matrícula** (Arts. 24 a 28, Art. 121 e Art. 141) e **Aproveitamento de Estudos / Proficiência** (Arts. 39 a 41) — apresentam dois desafios centrais quando expostas a modelos de linguagem (LLMs):

1. **Vocabulário Jurídico Formal e Arcaico:** Expressões como *"dar-se-á quando o discente requerer"*, *"admitida a extrapolação de até cinquenta por cento da duração total"* ou remissões cruzadas de parágrafos geram ambiguidades de interpretação quando o LLM analisa requerimentos operacionais práticos.
2. **Exigência de Citação Literal para Fé Pública Administrativa:** O parecer técnico emitido pela Coordenadoria de Registro Escolar (CRE) não pode se limitar a dizer "você não tem matérias suficientes". Ele exige fundamentação jurídica estrita, citando expressamente o artigo, parágrafo ou alínea exatos para garantir validade jurídica e direito de ampla defesa do discente.

Inicialmente, os dispositivos normativos haviam sido inseridos de forma hardcoded dentro da classe TypeScript `RodEstruturadoService.ts`. Essa abordagem inicial misturava dados institucionais com lógica de aplicação, dificultando a inspeção da base de regras pela banca examinadora, poluindo o código e impedindo a rastreabilidade imediata do texto oficial.

---

## 2. Decisão Arquitetural

Adotar duas diretrizes fundamentais para a base de conhecimento normativo do projeto:

### 2.1. Desacoplamento Físico em JSON Canônico (`src/data/rodRegras.json`)
A base de regras do ROD foi extraída integralmente das classes de serviço TypeScript e consolidada em um arquivo JSON independente (`tcc-server/src/data/rodRegras.json`).
- O serviço `RodEstruturadoService` atua estritamente como mecanismo de consulta e filtro (implementando `IRodKnowledgeService`), importando a base JSON tipada.
- A base é validada programaticamente em tempo de compilação e execução via esquemas Zod (`RegraNormativaSchema`).

### 2.2. Adoção da Dupla Camada Semântica em Cada Regra
Cada dispositivo normativo cadastrado é dotado de duas camadas semânticas complementares, além de metadados de rastreabilidade:

```json
{
  "id": "ROD-TRANC-02",
  "artigo": "Art. 24, §2º e Art. 28",
  "capitulo": "Capítulo VIII - Do Trancamento de Matrícula",
  "secao": "Trancamento Parcial",
  "pagina_rod": 13,
  "enunciado": "Carga Mínima Remanescente no Trancamento Parcial",
  "dispositivo_literal": "§ 2º o trancamento parcial dar-se-á quando o estudante requerer trancamento de disciplinas e mantiver matrícula em pelo menos duas disciplinas da matriz curricular do curso.",
  "regra_operacional": "Para trancar matérias isoladas, o discente é obrigado a permanecer matriculado e cursando no mínimo duas disciplinas no semestre vigente.",
  "condicao_logica": {
    "minimo_disciplinas_ativas_remanescentes": 2
  },
  "tipo": "TRANCAMENTO"
}
```

* **`dispositivo_literal` (Camada Jurídica):** O texto exato (*verbatim*), auditado contra o PDF oficial da Resolução nº 35/2016/CS/IFS, utilizado pelo LLM para transcrever citações formais e conferir fé pública ao parecer da CRE.
* **`regra_operacional` (Camada Cognitiva/Operacional):** Tradução humana direta, precisa e desprovida de termos arcaicos, explicando ao modelo a regra pragmática de validação.
* **`pagina_rod` (Rastreabilidade Probatória):** Página física impressa no regulamento oficial, permitindo auditoria visual imediata pelo servidor da CRE.
* **`condicao_logica` (Camada Computacional):** Dicionário de parâmetros estruturados permitindo que ferramentas algorítmicas validem condições booleanas e numéricas de forma determinística.

---

## 3. Impacto no TCC e na Avaliação Científica

| Aspecto | Antes (Hardcoded em TypeScript) | Com D-016 (JSON + Dupla Camada) | Ganho para a Monografia / Nota |
| :--- | :--- | :--- | :--- |
| **Transparência Acadêmica** | Regras emaranhadas em classes de código. | Arquivo JSON limpo e auditado. | Permite anexar a base completa como **Apêndice da Monografia**, comprovando a metodologia de curadoria documental. |
| **Taxa de Conformidade (TCD)** | Modelo suscetível a erros de interpretação do juridiquês arcaico. | A `regra_operacional` guia o raciocínio e o `dispositivo_literal` fornece a citação. | Aumento mensurável da TCD no experimento empírico comparativo. |
| **Fé Pública do Parecer** | Citações parafraseadas ou incompletas. | Citações literais precisas de artigos e páginas (`pagina_rod`). | Atendimento rigoroso ao princípio da legalidade administrativa (Gov.br). |
| **Manutenibilidade de Software** | Alterar artigo exigia recompilar código TypeScript. | Alteração declarativa direta no JSON. | Aderência aos princípios SOLID (Separação de Preocupações e Aberto/Fechado). |

---

## 4. Metodologia de Auditoria e Verificação Literal (Loop de Conferência)

Para assegurar que o JSON não contivesse truncamentos, alucinações ou termos distorcidos, foi executado um **loop de auditoria programática** comparando o `dispositivo_literal` com o PDF original (`docs/institucional/normas/ROD-Resolucao-35-2016-CS-IFS.pdf`) utilizando PyMuPDF (`fitz`):

1. **Varrer e Indexar Páginas Oficiais:** Leitura automatizada das páginas 12, 13, 16, 17, 18, 19, 41, 53 e 54 do regulamento.
2. **Conferência Lexical e Atômica:** Verificação de todos os 19 dispositivos (10 de Trancamento e 9 de Proficiência/Equivalência).
3. **Validação Estrutural:** Execução de testes de contrato com `safeParse` do Zod (`RegraNormativaSchema`), confirmando integridade de 100% dos registros.

---

## 5. Relação com Outras Decisões

* **[D-005](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-005-estrategia-rag-regras-rod.md):** Fundamenta a escolha do RAG Estruturado / Tipado em oposição a RAGs vetoriais estocásticos ou Hierarchical RAGs.
* **[D-012](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md):** Estabelece a agregação de contexto acadêmico discente.
* **[D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md):** Padroniza as respostas MCP (`mcpSuccess`/`mcpError`), consumidas pela ferramenta `consultar-regras-rod`.
