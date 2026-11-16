# L-003 — Relatório Técnico: Utilização do Regulamento da Organização Didática (ROD/IFS) no Projeto de TCC

**Documento Normativo de Referência:** Resolução nº 35/2016/CS/IFS (`CS_35_-_Aprova_a_reformulação_do_regulamento_da_Organização_Didática.pdf`)  
**Tema do TCC:** Arquitetura Híbrida RAG + MCP para Validação Normativa e Geração Automatizada de Requerimentos Acadêmicos no IFS Campus Lagarto  
**Pesquisa / Contexto:** IFS Campus Lagarto — Bacharelado em Sistemas de Informação (TCC)  
**Data:** 12 de Agosto de 2026  

---

## 1. Resumo Executivo e Contextualização

O Regulamento da Organização Didática (ROD) do Instituto Federal de Sergipe (IFS), aprovado pela Resolução nº 35/2016/CS/IFS, constitui a **base normativa fundamental (Ground Truth)** para o desenvolvimento do projeto de TCC. 

No contexto da pesquisa, cujo objetivo é avaliar o impacto da integração entre **Retrieval-Augmented Generation (RAG)** e **Model Context Protocol (MCP)** na conformidade normativa de decisões acadêmicas automatizadas, o ROD atua como o repositório central de regras de negócio estáticas. Ele define as condições de elegibilidade, impedimentos, prazos e procedimentos formais para requerimentos acadêmicos, focando especialmente nos dois estudos de caso delimitados: **Trancamento de Matrícula** e **Exame de Proficiência / Aproveitamento de Estudos**.

---

## 2. Mapeamento das Regras do ROD para os Casos de Uso do TCC

Abaixo detalham-se as seções e artigos do ROD extraídos do arquivo PDF e como cada regra será parametrizada no sistema.

### 2.1. Estudo de Caso 1: Trancamento de Matrícula (Capítulo VIII, Arts. 24 a 28)

| Item Normativo | Dispositivo Legal (ROD) | Regra de Negócio Extraída | Integração Técnica (RAG / MCP) |
| :--- | :--- | :--- | :--- |
| **Modalidades** | Art. 24, §1º e §2º | Total (todas as disciplinas) ou Parcial (mantendo no mínimo 2 disciplinas cursando). | **MCP:** Consulta turmas atualmente matriculadas no SUAP. |
| **Condição de 1º Semestre** | Art. 25, §2º, I | Exige conclusão do 1º período com aproveitamento em no mínimo 2 disciplinas para trancamento regular. | **MCP:** Verifica histórico escolar e período de ingresso. |
| **Trancamento Parcial no 1º Semestre** | Art. 28, Parágrafo Único | Vedado o trancamento parcial no primeiro semestre letivo. | **RAG + MCP:** Cruzamento do semestre atual com tipo de trancamento solicitado. |
| **Sanções e Disciplinar** | Art. 25, §2º, II e III | Não estar sob processo disciplinar nem suspensão acadêmica. | **MCP:** Consulta status disciplinar no SUAP. |
| **Prazo Máximo** | Art. 25, §1º | Concedido pelo período máximo de 1 ano (até 12 meses / 2 semestres) por ato de concessão (D-029). | **MCP:** Valida se a duração pleiteada na solicitação não ultrapassa 12 meses. |
| **Contagem de Integralização** | Art. 26, §2º | O trancamento **não** interrompe a contagem do tempo máximo para jubilamento. | **RAG:** Alerta o aluno sobre o tempo de integralização remanescente. |
| **Exceções Temporais** | Art. 26, I, II e III | Concedido fora do prazo do calendário acadêmico por doença (parecer médico IFS), serviço militar ou licença gestante. | **RAG:** Solicita anexação de documentos comprobatórios obrigatórios. |

---

### 2.2. Estudo de Caso 2: Exame de Proficiência e Equivalência (Capítulo XII, Arts. 39 a 41)

| Item Normativo | Dispositivo Legal (ROD) | Regra de Negócio Extraída | Integração Técnica (RAG / MCP) |
| :--- | :--- | :--- | :--- |
| **Janela Temporal** | Art. 39, I, 'a' e II, 'a' | Prazo fixo de até **8 dias letivos** a partir do início do semestre (previsto no Calendário Acadêmico). | **RAG + MCP:** RAG lê os 8 dias; MCP/Scraper lê a data atual do Calendário do IFS. |
| **Teto de Aproveitamento** | Art. 39, caput | Aproveitamento limitado ao máximo de 50% dos componentes curriculares do curso. | **MCP:** Soma carga horária já dispensada/aproveitada no histórico do aluno. |
| **Vedações Explícitas** | Art. 39, I, 'b' e 'c' | Vedada reincidência de solicitação para a mesma disciplina. Vedada proficiência em TCC e Estágio Supervisionado. | **MCP + RAG:** Bloqueia se a disciplina for TCC/Estágio ou se já houver tentativa anterior reprovada. |
| **Critérios de Equivalência** | Art. 39, II, 'e' | Equivalência exige no mínimo **75% de compatibilidade** de conteúdo e carga horária. | **RAG:** Analisa ementa/programa da disciplina vs. ementa cadastrada. |
| **Recência Temporal** | Art. 41 (Redação Res. nº 42/2019/CS/IFS) | Apenas disciplinas cursadas nos últimos **10 anos** anteriores ao pedido (alterado de 5 para 10 anos pela Res. 42/2019). | **MCP:** Valida datas de conclusão no histórico de origem trazido pelo aluno. |
| **Manutenção da Frequência** | Art. 39, I, 's' *(REVOGADA)* | ~~O discente deve frequentar as aulas normalmente até a publicação do resultado final.~~ **(Revogada expressamente pelo Art. 2º da Res. nº 67/2021/CS/IFS — ver D-029)** | **RAG:** Não exigir frequência contínua durante a tramitação como obrigação legal. |

---

## 3. Engenharia de Ingestão e Processamento RAG (Pipeline do PDF)

Para que o LLM consiga recuperar os artigos do PDF do ROD com alta precisão e sem alucinações, o arquivo PDF passará pelo seguinte fluxo de ingestão:

```mermaid
graph TD
    A[CS_35_ROD.pdf] --> B[Extração Estruturada PyMuPDF / Fitz]
    B --> C[Chunking Semântico por Artigo / Seção]
    C --> D[Enriquecimento com Metadados]
    D --> E[Geração de Embeddings text-embedding-3-small / Nomic]
    E --> F[(Vector Database / Supabase Vector / Qdrant)]
```

### Estratégia de Chunking por Unidade Normativa
Em vez de fatiar o PDF por contagem arbitrária de caracteres (ex: 500 tokens), o chunking será orientado pela estrutura jurídica do documento:
* **Unidade Principal de Chunk:** Cada `Artigo` (com seus parágrafos, incisos e alíneas).
* **Metadados Associados a cada Chunk:**
  ```json
  {
    "documento": "ROD_IFS_Resolução_35_2016",
    "capitulo": "VIII - Do Trancamento de Matrícula",
    "artigo": 25,
    "topico": ["trancamento_total", "requisitos", "prazo_maximo"],
    "aplicabilidade": ["graduacao", "tecnico_subsequente"]
  }
  ```

---

## 4. Arquitetura Híbrida: O Encontro entre RAG (ROD) + MCP (SUAP)

O ponto central do TCC é demonstrar que o **RAG isolado** é incapaz de tomar uma decisão administrativa correta porque não conhece o estado atual do aluno, e o **MCP isolado** é insuficiente porque não possui a inteligência interpretativa das normas institucionais.

### Matriz Operacional de Integração

```mermaid
sequenceDiagram
    autonumber
    actor Aluno
    participant Chatbot as LLM + RAG + MCP
    participant RAG as Vector DB (ROD PDF)
    participant MCP as MCP Server (SUAP API / Scraper)

    Aluno->>Chatbot: "Quero solicitar o trancamento parcial da disciplina X"
    Chatbot->>RAG: Busca regras de Trancamento Parcial (Arts. 24 e 28 do ROD)
    RAG-->>Chatbot: Retorna Art. 24 §2º (mínimo 2 disciplinas) e Art. 28 (vedado no 1º sem)
    Chatbot->>MCP: get_student_academic_summary(student_id)
    MCP-->>Chatbot: Retorna: {semestre_atual: 1, disciplinas_matriculadas: 5}
    Chatbot->>Chatbot: Valida: Semestre = 1 => Fere Art. 28 Parágrafo Único
    Chatbot-->>Aluno: "Solicitação Indeferida Normativamente: Conforme o Art. 28 do ROD (Resolução 35/2016), não é permitido o trancamento parcial no primeiro semestre letivo."
```

---

## 5. Construção do Benchmark de Avaliação (Golden Dataset)

O arquivo PDF do ROD servirá como gabarito para a criação de um **Conjunto de Testes Sintéticos (Golden Dataset)** composto por cenários acadêmicos reais e fictícios para mensurar os experimentos da pesquisa.

### Exemplos de Cenários de Teste Derivados do ROD:

1. **Cenário 1 (Trancamento no 1º Semestre):**
   * *Aluno:* Cursando o 1º período de BSI no IFS, matriculado em 5 disciplinas, quer trancar 2 disciplinas.
   * *Gabarito Normativo:* **Indeferido** (Violação do Art. 28, Parágrafo Único do ROD).
   * *Métrica Avaliada:* Conformidade Normativa e Detecção de Impedimento.

2. **Cenário 2 (Exame de Proficiência em TCC):**
   * *Aluno:* Deseja fazer exame de proficiência para a disciplina de "Trabalho de Conclusão de Curso I".
   * *Gabarito Normativo:* **Indeferido** (Violação explícita do Art. 39, Inciso I, alínea 'c' do ROD).
   * *Métrica Avaliada:* Taxa de Alucinação do LLM.

3. **Cenário 3 (Trancamento Total Válido):**
   * *Aluno:* Cursando o 3º período, aprovado em 4 disciplinas no 1º período, sem sanção disciplinar, dentro do prazo do calendário acadêmico.
   * *Gabarito Normativo:* **Deferido** (Atende integralmente ao Art. 25, §2º do ROD).
   * *Métrica Avaliada:* Acurácia e Geração Automatizada do Form/Requerimento preenchido.

---

## 6. Utilização do PDF na Redação da Monografia (Capítulos do LaTeX)

A utilização do documento PDF do ROD será documentada nos capítulos da monografia da seguinte forma:

* **Capítulo 1 (Introdução):** Citado na contextualização como a norma reguladora geral das IFEs e fonte da sobrecarga interpretativa quando mal disponibilizada aos discentes.
* **Capítulo 2 (Fundamentação Teórica):** Apresentado na Seção de *Sistemas de Informação Acadêmicos e RAG*, exemplificando como os documentos normativos em PDF constituem a base não estruturada que exige técnicas de recuperação semântica.
* **Capítulo 3 (Metodologia e Experimentos):**
  * Detalhamento das regras de extração do PDF (Chunking por Artigos).
  * Construção da Matriz de Validação e dos cenários de teste do *Golden Dataset*.
  * Definição dos critérios de avaliação de conformidade normativa.
* **Capítulo 4 (Resultados e Discussão):** Apresentação dos gráficos comparando as respostas do sistema em RAG isolado vs. MCP isolado vs. RAG+MCP ao resolver casos baseados nos artigos do ROD.

---

## 7. Próximos Passos Recomendados

1. **Executar Script de Ingestão PDF:** Converter o arquivo PDF em chunks estruturados por Artigos e salvar em arquivo `.json` intermediário para indexação no banco vetorial.
2. **Desenvolver Prompts de System com Few-Shot:** Criar prompts instruindo o modelo a sempre citar expressamente a Resolução nº 35/2016 e o número do Artigo ao fundamentar qualquer deferimento ou indeferimento.
3. **Mapear Tool Spec do MCP:** Definir as funções MCP correspondentes aos dados exigidos pelos Arts. 25 e 39 (ex: `get_student_history`, `get_enrolled_courses`, `get_disciplinary_records`).
