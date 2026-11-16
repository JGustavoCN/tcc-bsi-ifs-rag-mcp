# D-017 — Estratégia de Derivação e Cruzamento de Dados no Agregador Discente: Classificação Curricular sem RAG de PPC

**Status:** ✅ Adotada  
**Data:** 23/09/2026 | **Consolidação TCD:** Outubro de 2026  
**Contexto Metodológico:** Fase 3 — Implementação do Servidor MCP Oficial (`tcc-server`) / Integração de Dados do SUAP  
**Componentes Afetados:** `src/data/alunosMock.json`, `src/types/aluno.ts`, `src/services/aluno/MockAlunoDataProvider.ts`, `docs/levantamentos/L-001-api-suap/`

---

## 1. Contexto do Problema

A decisão [**D-012**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md) estabeleceu que o servidor MCP expõe uma ferramenta única (`obter-dados-discente`), e a decisão [**D-013**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md) mapeou as 3 lacunas estritas da API (celular, sanção disciplinar e histórico prévio de proficiência).

Contudo, a auditoria minuciosa da estrutura do payload [`src/data/alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json) confrontada com os endpoints reais da API SUAP ([`docs/levantamentos/L-001-api-suap/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap)) identificou uma questão de domínio não documentada:

> **O endpoint de diários/disciplinas do semestre ([`/api/ensino/disciplinas/{semestre}/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/disciplinas-semestre.md)) NÃO retorna o campo `"tipo": "OBRIGATORIA" | "OPTATIVA" | "TCC" | "ESTAGIO"`.**  
> Ele entrega apenas `id`, `descricao`, `sigla`, `ch_total_relogio`, `situacao` e arrays de notas.

Entretanto, essa classificação curricular é **estritamente necessária** para que o assistente valide o Art. 39, I, 'c' do ROD (*"É vedada a solicitação de exame de proficiência para trabalho de conclusão de curso e estágio supervisionado"*).

---

## 2. Alternativas Avaliadas

### Alternativa 1: Indexar a Matriz do PPC via RAG Vetorial/Estruturado
* **Como funcionaria:** O sistema manteria um módulo de RAG indexando as tabelas curriculares do PDF do Projeto Pedagógico do Curso (PPC de BSI - 150 páginas). A cada disciplina matriculada, o LLM ou o servidor buscaria a ementa do PPC para checar se a disciplina é obrigatória, optativa ou TCC.
* **Desvantagens:**
  1. **Complexidade Acidental Severa:** Introduz um pipeline adicional de embeddings/chunking para resolver uma propriedade relacional determinística;
  2. **Sobrecarga de Latência e Tokens:** Obriga o LLM a realizar buscas semânticas adicionais para cada disciplina da grade;
  3. **Risco de Falsos Negativos:** Variações de nomenclatura entre o PPC e o nome cadastrado no SUAP podem gerar falhas de casamento.

### Alternativa 2: Cruzamento de Endpoints da API SUAP + Heurística Canônica de Matriz *(Adotada / Em Análise)*
* **Como funcionaria:** O agregador de domínio do backend combina as respostas dos endpoints que o SUAP já disponibiliza nativamente:
  1. **Endpoint [`/api/ensino/requisitos-conclusao/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/requisitos-conclusao.md):** O SUAP já separa a matriz do curso do aluno em blocos relacionais estruturados:
     - `regulares_obrigatorios`
     - `regulares_optativos`
     - `eletivos`
     - `tcc`
     - `atividades_complementares`
  2. **Identificação Canônica de Componentes Críticos:** Disciplinas de TCC e Estágio possuem terminologias e códigos de matriz inequívocos no SUAP (ex: `"Trabalho de Conclusão de Curso I/II"`, `"Estágio Curricular Supervisionado"`). O agregador classifica esses nós diretamente com as tags `TCC` e `ESTAGIO`.
  3. **Demais Disciplinas:** Classificadas como `OBRIGATORIA` (ou `OPTATIVA` conforme o bloco de integralização do SUAP).
* **Vantagens:**
  1. **Dispensa RAG de PPC:** Elimina a necessidade de carregar matrizes de PPC via RAG apenas para saber a categoria da matéria;
  2. **100% Determinístico:** A API do SUAP é a fonte primária da verdade da vida acadêmica;
  3. **Alinhamento com o Modelo de Dados:** Permite que o objeto [`AlunoSUAP`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts) entregue as disciplinas já tipadas de forma transparente para o LLM e para a View MCP Apps.

---

## 3. Decisão Adotada e Histórico de Evolução

### 3.1. Proposta Inicial (Setembro/2026)
Durante a modelagem inicial da agregação de dados do aluno ([D-012](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md)), avaliou-se se seria necessário indexar o documento em PDF do Projeto Pedagógico do Curso (PPC de BSI - 150 páginas) para que a IA identificasse quais matérias eram TCC ou Estágio. A proposta inicial rejeitou o RAG de PPC por complexidade acidental, propondo a inferência relacional determinística.

### 3.2. Consolidação Definitiva (Outubro/2026)
Com a formalização dos 17 casos em [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json) e a refatoração do contrato cognitivo da IA ([D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)), a decisão foi **plenamente adotada**:
1. **Classificação Curricular no Agregador:** O campo `tipo` das disciplinas matriculadas é um **dado enriquecido/derivado pela camada de agregação do servidor**, através do cruzamento entre `/api/ensino/disciplinas/{semestre}/` e `/api/ensino/requisitos-conclusao/`;
2. **Rejeição Definitiva do RAG de PPC:** O conhecimento normativo do sistema restringe-se estritamente às **normas institucionais do ROD (Resolução nº 35/2016 com resoluções modificativas de D-029)** e ao **Calendário Acadêmico Oficial (D-018)**;
3. **Fidelidade nas Fixtures Experimentais:** Em [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json), os casos como `PROF-03` e `PROF-04` (persona `P3` Lucas) recebem as matérias devidamente etiquetadas como `TCC` e `ESTAGIO`, permitindo que o LLM identifique o impedimento peremptório do Art. 39, I, 'c' do ROD sem ruídos estocásticos de busca em PDF.

### 3.3. Implementação e Validação em Produção na API Real do SUAP (Novembro/2026)
Durante o Teste 1 de Produção (`npm run test:suap-real` — [01-teste-integracao-real-e-claude-desktop.md](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md)), a regra de derivação foi executada ao vivo dentro de [`SuapHttpAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts) sobre a matrícula real do discente pesquisador no semestre `2026.2`, classificando com 100% de precisão `GRAD.2530 - EMPREENDEDORISMO` como `OBRIGATORIA` e `GRAD.4040 - TRABALHO DE CONCLUSÃO DE CURSO II` como `TCC` sem qualquer consulta a PDFs do PPC.

---

## 4. Impacto Metodológico no TCC

* **Validade Interna do Experimento:** Ao evitar o uso de RAG vetorial para a matriz do PPC, eliminamos uma fonte de aleatoriedade no experimento. A classificação de disciplinas permanece puramente determinística.
* **Conformidade com o Modelo em Camadas:** O LLM recebe a grade já sanitizada e categorizada, focando sua capacidade cognitiva estritamente na **análise da conformidade com as regras do ROD**.

---

## 5. Evidências e Referências

- Mapeamento de Endpoints do SUAP: [`docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md)
- Endpoint Requisitos de Conclusão: [`docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/requisitos-conclusao.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/requisitos-conclusao.md)
- Decisão D-012 (Agregação de Contexto): [`docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md)
- Base de Dados Simulada: [`tcc-server/src/data/alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json)
