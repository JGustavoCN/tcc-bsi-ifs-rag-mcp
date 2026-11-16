# Planejamento Operacional: Seção de Trabalhos Relacionados (Seção 2.5)

> **Status Atual:** Redigida, Fichada e 100% Compilada no LaTeX (`02-referencial.tex`).  
> **Guia Metodológico Completo:** Consulte [`resources/guias/guia-secao-trabalhos-relacionados.md`](../guias/guia-secao-trabalhos-relacionados.md) para a fundamentação com citações diretas de Lakatos & Marconi (2003) e Severino (2007).  
> **Matriz de Fichamento Analítico:** Consulte [`resources/correlatos/matriz-fichamento-trabalhos-relacionados.md`](./matriz-fichamento-trabalhos-relacionados.md).

---

## 1. Roteiro e Eixos Tecnológicos da Seção 2.5

1. **Parágrafo de Abertura:**
   - Delimitação do escopo: assistentes conversacionais no setor público educacional (IFEs).
   - Apresentação dos três eixos tecnológicos (Árvores/PLN clássico $\rightarrow$ RAG em documentos estáticos $\rightarrow$ RAG híbrido e propostas de integração a sistemas).

2. **Eixo 1 — Regras e PLN Clássico:**
   - **Feitoza (2021) — Cecílio (UFPB):** Árvore de decisão em plataforma *no-code*; modelagem teórica sem testes empíricos com discentes (COVID-19); indicação de integração com o SIGAA como trabalho futuro.
   - **Silva (2022) — Yuri (IFES):** Rede neural densa com NLTK sobre intenções em JSON; vocabulário restrito; indicação de expansão para a CRA e o Regulamento Didático (ROD).

3. **Eixo 2 — RAG em Documentos Estáticos:**
   - **Oliveira (2025) — PLUTO (UFAL):** RAG com `pgvector` e GPT-4o-mini sobre manuais do SIGAA; atuação passiva e estática (não sabe a situação cadastral do discente).
   - **Cabral (2025) — Chatbot de Regulamentos (UFRN):** RAG avançado com *reranker* e RAGAS sobre normas de graduação; atua sobre regras em tese, sem conexão com dados discentes.

4. **Eixo 3 — RAG Híbrido e Propostas de Conexão:**
   - **Honorato e Alves (2026) — MINERVA (IFPB):** RAG híbrido com Google Sheets API; indicação expressa de integração direta com o sistema acadêmico HIFPB como perspectiva futura prioritária.
   - **Neves (2024) — CampusHubAI (UFRN):** Concepção de microsserviços integrando IA e SIGAA; permaneceu na especificação de requisitos sem implementação funcional nem testes empíricos.

5. **Quadro Comparativo Estruturado (`tab:trabalhos_relacionados`):**
   - Comparação sob 5 dimensões: autor, paradigma, base de dados, acesso a sistemas acadêmicos e método de avaliação.

6. **Síntese Dialética de 3 Lacunas:**
   - Lacuna 1: Predominância de consultas normativas puramente abstratas;
   - Lacuna 2: Barreira da integração funcional com sistemas acadêmicos corporativos;
   - Lacuna 3: Métricas restritas à percepção subjetiva de usabilidade ou similaridade textual, sem avaliar conformidade documental.

7. **Posicionamento e Contribuição do seu TCC:**
   - Modular RAG (ROD) + Servidor MCP (SUAP) avaliado via Taxa de Conformidade do Documento (TCD) em desenho fatorial $2 \times 2$.

---

## 2. Validação de Compilação e Integridade

* Arquivo LaTeX: [`src/capitulos/02-referencial.tex`](../src/capitulos/02-referencial.tex#L93-L138)
* Auditoria: `.\make.bat check` aprovado com **0 Erros, 0 Avisos e 0 Sugestões de Estilo**.
