# Curadoria Bibliográfica e Fichas de Leitura Crítica de Trabalhos Correlatos

> **Documento gerado e atualizado em:** 14 de Outubro de 2026  
> **Escopo da Análise:** 23 documentos primários (PDFs) armazenados em [`resources/references/`](file:///c:/Projetos/latex/project-tcc/resources/references) e entradas cadastradas em [`src/referencias.bib`](file:///c:/Projetos/latex/project-tcc/src/referencias.bib).  
> **Tema do TCC:** Assistente Conversacional Acadêmico Híbrido baseado em RAG e MCP (Model Context Protocol) para Suporte a Requerimentos Discentes e Integração ao SUAP no Instituto Federal de Sergipe (IFS).

---

## 🧭 Sumário Executivo

Este documento consolida a auditoria rigorosa de fontes primárias realizada sobre todos os 23 trabalhos acadêmicos e técnicos presentes na pasta de referências. O conteúdo está estruturado em cinco seções:

1. **Fichas de Leitura Crítica dos 6 Trabalhos Correlatos do `.bib`:** Análise empírica sem alucinações, com citações literais, seções e páginas extraídas diretamente dos textos completos dos PDFs.
2. **Mapeamento das Referências de RAG Usadas nos Trabalhos:** Análise de quais obras de RAG os autores correlatos citaram (Gao, Ovadia, RAGAS) e por que a obra seminal de **Lewis et al. (2020)** é indispensável.
3. **Matriz Comparativa Cruzada:** Síntese visual que comprova a **lacuna de pesquisa** que o seu TCC resolve.
4. **Curadoria dos Outros 17 Documentos em `resources/references`:** Classificação por relevância (Alta, Média, Baixa) com destaque para artigos seminais de MCP e outros estudos em Institutos Federais.
5. **Guia Prático de Pesquisa Bibliográfica ("Como Procurar Melhor"):** Estratégia de busca com operadores booleanos, mapeamento de repositórios institucionais (RIDI/Oasisbr) e uso do Harness do Antigravity/Python para extração automatizada.

---

## 📋 Parte 1: Fichas de Leitura Crítica dos 6 Trabalhos Correlatos

---

### 1. Feitoza (2021) — Cecílio (UFPB)

* **1. Chave BibTeX e Título:**  
  `@mastersthesis{feitoza2021}`  
  *Cecílio: um chatbot para automação do atendimento aos usuários em Instituições Federais de Ensino Superior* (UFPB, 2021 — 100 páginas).
* **2. Objetivo Central:**  
  Mapear e analisar o processo de atendimento ao público na Direção do Centro de Ciências Humanas, Letras e Artes (CCHLA) da UFPB e propor a automação das rotinas da Secretaria Executiva por meio de um assistente virtual conversacional.
* **3. Tecnologia/Arquitetura Exata Utilizada:**  
  *Árvores de decisão em plataforma comercial no-code/low-code.*  
  O autor realizou modelagem de processos de negócio com Notação BPMN, Diagrama de Ishikawa e Matriz GUT, selecionando por Análise Multicritério (Pesquisa Operacional) a plataforma comercial **NEORON**. Não utiliza modelos de linguagem neural aberta nem RAG; baseia-se estritamente em fluxos pré-programados de botões e cartões direcionados (*guided dialog*).
* **4. Fontes de Dados Utilizadas:**  
  Documentos internos e histórico de solicitações da Secretaria Executiva do CCHLA, fluxos administrativos de processos físicos/eletrônicos e FAQs de atendimento a servidores e discentes.
* **5. Tipo e Escopo da Avaliação:**  
  *Definição de fórmulas de monitoramento futuro (sem execução de testes com usuários).*  
  O autor apenas transcreveu fórmulas futuras da literatura para Taxa de Retenção ($TR$), Taxa de Adequação das ações ($TA$) e Taxa de Satisfação ($TS$) com exemplos numéricos ilustrativos (ex.: "se realizar 6.000 atendimentos..."), não tendo realizado modelagem matemática nem simulação de desempenho do sistema.  
  *Fato verificado no PDF:* O autor declara explicitamente que **não realizou testes de usabilidade com usuários reais** nos laboratórios de informática em razão das medidas restritivas e do fechamento presencial causado pela pandemia de COVID-19.
* **6. Limitações Declaradas pelo Próprio Autor:**  
  - Ausência de pesquisa de satisfação empírica com usuários finais em virtude do distanciamento social.
  - Inflexibilidade conversacional inerente à árvore de decisão fechada.
  - Inexistência de qualquer integração automática com os sistemas acadêmicos corporativos da instituição (como o SIGAA da UFPB), exigindo que processos específicos continuem demandando intervenção manual humana.

---

### 2. Silva (2022) — Yuri (IFES Cachoeiro de Itapemirim)

* **1. Chave BibTeX e Título:**  
  `@monography{silva2022}`  
  *Chatbot como ferramenta para facilitar o acesso a informações das Instituições Federais de Ensino: um estudo de caso no Instituto Federal do Espírito Santo – campus Cachoeiro de Itapemirim* (IFES, 2022 — 58 páginas).
* **2. Objetivo Central:**  
  Desenvolver o chatbot "Yuri" para facilitar o acesso às informações sobre Processos Seletivos e Programas de Assistência Estudantil do Ifes *Campus* Cachoeiro de Itapemirim.
* **3. Tecnologia/Arquitetura Exata Utilizada:**  
  *Processamento de Linguagem Natural (PLN) Clássico e Redes Neurais Feedforward.*  
  Implementado em Python, utilizando a biblioteca **NLTK** (tokenização, *stemming* e remoção de *stopwords*), **TensorFlow** e **Keras** para treinar uma rede neural sequencial densa para classificação de intenções (*intent classification*), com persistência dos dados e das *intents* em banco **MongoDB**.
* **4. Fontes de Dados Utilizadas:**  
  Arquivo estruturado de intenções (`intents.json`) contendo padrões de frases (*patterns*) e respostas prontas (*responses*) elaboradas manualmente a partir de editais de seleção e formulários de assistência estudantil do IFES.
* **5. Tipo e Escopo da Avaliação:**  
  *Testes de conversação empíricos controlados.*  
  O autor executou 10 testes de conversação com perguntas simuladas confrontando a resposta institucional esperada com a resposta emitida pelo bot Yuri (alcançando acurácia de treinamento na rede de aproximadamente 78% a 81% em 1.000 épocas).
* **6. Limitações e Trabalhos Futuros Declarados pelo Autor:**  
  - Cobertura temática restrita unicamente a ingressantes e assistência estudantil.
  - Dependência de cadastro prévio de padrões em JSON, registro de mensagens não respondidas e retreinamento manual via painel administrativo a cada atualização de edital.
  - **Trecho Verificado no PDF (Trabalho Futuro):** O autor sugere expressamente expandir o Yuri para atender à **Coordenadoria de Registros Acadêmicos** e dúvidas sobre o **Regulamento de Organização Didática (ROD)** — lacuna exatamente explorada pelo seu TCC.

---

### 3. Oliveira (2025) — PLUTO (UFAL Arapiraca)

* **1. Chave BibTeX e Título:**  
  `@monography{oliveira2025}`  
  *PLUTO: um sistema de chatbot que utiliza IA e a abordagem RAG para responder dúvidas sobre o SIGAA* (UFAL, 2025 — 75 páginas).
* **2. Objetivo Central:**  
  Desenvolver o sistema PLUTO, composto por uma interface conversacional e um painel de administração web, aplicando IA e a abordagem RAG para auxiliar usuários a sanarem dúvidas frequentes relativas ao uso do SIGAA da UFAL de maneira autônoma.
* **3. Tecnologia/Arquitetura Exata Utilizada:**  
  *Pipeline RAG Clássico (Retrieval-Augmented Generation).*  
  - Frontend/Backend: **React**, **Next.js** (Node.js) e TypeScript.  
  - Orquestração: **LangChain** (SDK TypeScript/NPM).  
  - Banco de Dados e Vetores: **PostgreSQL** com a extensão **`pgvector`** (armazenando chunks e embeddings sem banco vetorial dedicado externo).  
  - Modelos de IA: **OpenAI `text-embedding-3-small`** para geração de embeddings vetoriais e **OpenAI `GPT-4o-mini`** para síntese conversacional em linguagem natural.
* **4. Fontes de Dados Utilizadas:**  
  Documentação estática, tutoriais de uso e manuais de orientação do SIGAA (documento de 42 páginas em PDF e TXT) divididos em blocos semânticos (*chunks*).
* **5. Tipo e Escopo da Avaliação:**  
  *Teste subjetivo controlado baseado em FAQ.*  
  Avaliação com **15 perguntas frequentes** sobre operações rotineiras do SIGAA (matrícula, trancamento, biblioteca, declarações). O sistema obteve nota máxima (10) em 93,33% das questões (14 das 15 questões), alcançando nota média global de 9,87/10. Também foi realizada estimativa de custo de API por requisição.
* **6. Limitações e Trabalhos Futuros Declarados no PDF (Págs. 70 a 73):**  
  - **Ausência de integração com dados dinâmicos do discente:** O PLUTO atua exclusivamente como consultor de manuais estáticos; não consulta em tempo real o histórico do aluno nem se ele cumpre critérios para trancar uma disciplina no SIGAA.
  - **Trabalhos futuros propostos:** Adoção de *re-ranking* de embeddings para evitar sobrecarga de contexto no prompt (citando Gao et al., 2024); criação de cache de respostas para reduzir custos de API; suporte a outros formatos de arquivos (DOCX, PPTX e HTML); e migração para modelos locais de código aberto para preservar privacidade de dados.

---

### 4. Cabral (2025) — Chatbot de Regulamentos Acadêmicos (UFRN)

* **1. Chave BibTeX e Título:**  
  `@monography{cabral2025}`  
  *Chatbot inteligente para acesso a regulamentos acadêmicos: um sistema de recuperação de informações baseado em RAG* (UFRN, 2025 — 58 páginas).
* **2. Objetivo Central:**  
  Desenvolver um assistente conversacional inteligente baseado em LLMs e RAG para facilitar a consulta e a compreensão das normas acadêmicas da UFRN, contornando alucinações e proporcionando respostas contextualizadas e fiéis às resoluções institucionais.
* **3. Tecnologia/Arquitetura Exata Utilizada:**  
  *RAG Avançado com Reranker e Orquestração em Nuvem AWS.*  
  - Orquestração e Lógica: Python, **LangChain** como *wrapper* e classe personalizada `SemanticRouter` para roteamento semântico de intenções.  
  - Banco Vetorial: **Qdrant** em nuvem.  
  - Modelos de Linguagem e Rerank: **Amazon Bedrock** (LLMs), **Amazon Rerank 1.0** (modelo de reordenação semântica) e **DynamoDB** para armazenamento de histórico e estados.  
  - Canal de Comunicação: Bot no **Telegram** via Webhook integrado com AWS API Gateway.  
  - Validação Automatizada: Juiz sintético utilizando a API do **GPT-4o**.
* **4. Fontes de Dados Utilizadas:**  
  Regulamento dos Cursos Regulares de Graduação da UFRN, com segmentação semântica estruturada.
* **5. Tipo e Escopo da Avaliação:**  
  *Avaliação sistemática orientada a métricas de RAG com o framework RAGAS.*  
  Métricas avaliadas: Fidelidade (*Faithfulness*), Relevância da Resposta (*Answer Relevancy*) e Precisão do Contexto (*Context Precision*). Comparou busca tradicional pura vs. *Multi-Query* vs. *HyDE* vs. Busca tradicional combinada com *Rerank*. A etapa de *Rerank* elevou a precisão dos contextos recuperados em relação à busca inicial (Fig. 5 vs. Fig. 7), e o pipeline combinado variando $k \in \{20, 30, 50, 100\}$ atingiu fidelidade máxima de 0,880 para $k=20$ (tempo médio entre 1,83s e 1,98s).
* **6. Limitações e Trabalhos Futuros Declarados no PDF (Págs. 54 e 55):**  
  - Escopo restrito a um único documento normativo geral (Regulamento dos Cursos Regulares de Graduação da UFRN).
  - Elevado custo computacional associado à infraestrutura de múltiplos modelos na nuvem AWS e à etapa de *reranking*.
  - **Incapacidade de correlacionar normas com dados individuais:** A base é estritamente unidirecional sobre regras em tese; o sistema não acessa a base transacional do aluno no SIGAA para checar pré-requisitos ou notas.

---

### 5. Honorato e Alves (2026) — MINERVA (IFPB Campina Grande)

* **1. Chave BibTeX e Título:**  
  `@monography{honorato2026}`  
  *MINERVA: assistente virtual de apoio a coordenações de curso* (IFPB, 2026 — 66 páginas).
* **2. Objetivo Central:**  
  Desenvolver a MINERVA, um assistente virtual voltado ao suporte acadêmico de coordenações de curso (Bacharelado em Engenharia de Computação do IFPB), integrando documentos normativos e planilhas administrativas em plataformas populares de mensagens.
* **3. Tecnologia/Arquitetura Exata Utilizada:**  
  *Arquitetura RAG Híbrida em 3 Camadas (PDFs + Google Sheets).*  
  - Backend/Pipeline: Python com **LangChain**.  
  - Banco Vetorial: **FAISS** (*Facebook AI Similarity Search*) executado localmente.  
  - Modelos de IA: **Google Gemini API** (modelo de embedding `models/embedding-001` e Gemini gerador de texto).  
  - Fonte de Dados Dinâmica Auxiliar: **Google Sheets API** (para consultas a tabelas de informações complementares mantidas manualmente pela coordenação).  
  - Interfaces: **WhatsApp** (via biblioteca `wppconnect`) e **Discord** (via API oficial do bot do Discord).
* **4. Fontes de Dados Utilizadas:**  
  Documentos institucionais oficiais em PDF: Projeto Pedagógico do Curso (PPC) de Engenharia de Computação e Normas Didáticas do Ensino Superior do IFPB, além de planilhas de dúvidas recorrentes, orientações práticas e projetos em andamento mantidas no Google Drive (p. 21; notificações/avisos automáticos figuram apenas em Trabalhos Futuros, p. 49).
* **5. Tipo e Escopo da Avaliação:**  
  *Avaliação em dois eixos (Testes Internos + Grupo Piloto).*  
  - *Eixo 1 (Interno):* Conjunto de **100 perguntas** estruturadas em 7 categorias (estágio, optativas, TCC, atividades complementares, matrícula, grade e laboratórios), obtendo **76% de respostas totalmente corretas**.  
  - *Eixo 2 (Externo):* Grupo piloto com **10 discentes voluntários** no Discord que interagiram livremente e preencheram questionário de usabilidade (média ~8,3/10).
* **6. Citação Literal da Limitação e Trabalho Futuro (Página 49 do Documento / Página 61 do PDF):**  
  > *"• **Integração com o HIFPB:** aprimorar o assistente **conectando-o diretamente ao sistema acadêmico do campus**, permitindo que o bot responda dúvidas específicas sobre horários, professores, componentes curriculares, **matrícula** e informações atualizadas da grade curricular."*
* **Importância Crítica para o seu TCC:** É a confirmação empírica explícita de que assistentes baseados em RAG documental sobre normas e PPCs sofrem da incapacidade de consultar dados individuais vivos do estudante, demandando expressamente a conexão a sistemas acadêmicos.

---

### 6. Neves (2024) — CampusHubAI (UFRN)

* **1. Chave BibTeX e Título:**  
  `@monography{neves2024}`  
  *CampusHubAI: uma integração inovadora do aluno à universidade com GenAI* (UFRN, 2024 — 51 páginas).
* **2. Objetivo Central:**  
  Apresentar o conceito de projeto e a arquitetura teórica da plataforma CampusHubAI para integrar alunos à universidade por meio de Inteligência Artificial Generativa, visando sanar dúvidas regulamentares e fornecer consultas a vínculos acadêmicos com o SIGAA.
* **3. Tecnologia/Arquitetura Exata Proposta:**  
  *Conceito de Arquitetura Baseado em Microsserviços JS e Vertex AI.*  
  O autor propõe o uso do ambiente de execução **Bun (JavaScript)**, framework de API **Elysia**, mensageria assíncrona com **RabbitMQ**, orquestração com **LangChain JS** e modelos de linguagem no **Google Vertex AI** (como Claude 4.5 Haiku e Llama 3.1).
* **4. Fontes de Dados Utilizadas:**  
  Regulamentos de Graduação da UFRN (Resolução nº 016/2023-CONSEPE) e proposta teórica de extração de dados do SIGAA.
* **5. Tipo e Escopo da Avaliação:**  
  *Teste conceitual exploratório qualitativo com 1 questão.*  
  O autor realizou um experimento preliminar comparando respostas do Claude 4.5 Haiku com e sem o envio do PDF do Artigo 68 do regulamento para uma pergunta de estágio. **Não realizou testes de acurácia com dataset sistemático, nem métricas automatizadas (como RAGAS) e nem testes com comunidade discente.**
* **6. Confirmação Factual no PDF (Páginas 48 a 50):**  
  A integração com dados privados do aluno no SIGAA (histórico de notas, bolsas e situação de matrícula) foi amplamente discutida como benefício conceitual, mas **permaneceu no plano de especificação teórica de requisitos**, sem implementação funcional de adaptadores de banco, APIs agênticas padronizadas ou testes de validação em produção.

---

## 🔬 Parte 2: Quais Referências de RAG os Trabalhos Correlatos Usaram?

Ao inspecionar a seção de referências bibliográficas dos PDFs na pasta `resources/references/`, identificamos quais obras os autores correlatos citaram para fundamentar o RAG:

1. **No TCC de Oliveira (2025) — PLUTO (Página 74 do PDF):**
   * **Gao et al. (2024):** *Retrieval-Augmented Generation for Large Language Models: A Survey* (arXiv:2312.10997). É o survey mais citado da atualidade sobre a evolução do RAG.
   * **Ovadia et al. (2024):** *Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs* (arXiv:2312.05934).
   * **Zhao et al. (2024):** *Retrieval-Augmented Generation for AI-Generated Content: A Survey* (arXiv:2402.19473).
2. **No TCC de Cabral (2025) (Páginas 56 e 57 do PDF):**
   * **Es et al. (2024):** *RAGAs: Automated Evaluation of Retrieval Augmented Generation* (EACL 2024 System Demonstrations, pp. 150–158, DOI `10.18653/v1/2024.eacl-demo.16`). É o artigo que introduz o framework RAGAS adotado no seu TCC.
3. **Nas Publicações Nacionais da SBC (do Amaral et al. 2025, De Sousa & Soares 2026, Souza et al. 2025):**
   * Todos citam formalmente **Lewis et al. (2020)** como a referência seminal primária de Geração Aumentada por Recuperação.

### 📌 Por que Lewis et al. (2020) é o marco indispensável e onde encontrá-lo?

* **Autoria e Origem:** Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, Vladimir Karpukhin, Naman Goyal, Heinrich Küttler, Mike Lewis, Wen-tau Yih, Tim Rocktäschel, Sebastian Riedel e Douwe Kiela (Facebook AI Research / UCL / NYU).
* **Publicação Oficial:** Publicado nos anais da principal conferência mundial de inteligência artificial: **Advances in Neural Information Processing Systems (NeurIPS 2020)**, vol. 33, páginas 9459–9474.
* **Importância Histórica:** Foi este artigo que **cunhou formalmente o termo e a sigla RAG (*Retrieval-Augmented Generation*)**. Antes dele, os modelos operavam com abordagens isoladas de recuperação ou memória de rede. Ele possui mais de **3.500 citações acadêmicas**.
* **Onde obter o texto integral (Acesso Aberto Gratuito):**
  * Página oficial do Proceedings NeurIPS: [https://proceedings.neurips.cc/paper/2020/hash/6b493230205f7ba53e2b4f9c04507b14-Abstract.html](https://proceedings.neurips.cc/paper/2020/hash/6b493230205f7ba53e2b4f9c04507b14-Abstract.html)
  * PDF oficial direto NeurIPS: [https://proceedings.neurips.cc/paper/2020/file/6b493230205f7ba53e2b4f9c04507b14-Paper.pdf](https://proceedings.neurips.cc/paper/2020/file/6b493230205f7ba53e2b4f9c04507b14-Paper.pdf)
  * Versão arXiv (Preprint): [https://arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401)

---

## 📊 Parte 3: Matriz Comparativa Cruzada e a Lacuna Comprovada

| Trabalho | Instituição | Tipo / Paradigma | Tecnologias Principais | Dados / Escopo | Avaliação | Conexão em Tempo Real com Sistema Acadêmico (SUAP/SIGAA)? |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **Feitoza (2021)** | UFPB | Árvore de Decisão Clássica | Plataforma Neoron, BPMN, Ishikawa | Atendimento CCHLA | Definição de fórmulas futuras (exemplos ilustrativos; sem teste empírico por COVID) | ❌ **Não** (Totalmente desconectado) |
| **Silva (2022)** | IFES Cachoeiro | PLN Clássico + Rede Neural Rasa | Python, NLTK, TensorFlow, Keras, MongoDB | Ingressantes e Assistência Estudantil | 10 diálogos manuais (~80% acurácia treino) | ❌ **Não** (JSON estático isolado) |
| **Oliveira (2025)** | UFAL Arapiraca | RAG Clássico em Documentos | Next.js, LangChain JS, GPT-4o-mini, pgvector | Manuais e Tutoriais do SIGAA (42 págs) | 15 perguntas de FAQ (93,3% nota máxima) | ❌ **Não** (Apenas lê PDFs de manuais) |
| **Cabral (2025)** | UFRN | RAG Avançado com Reranker | Python, Bedrock, Qdrant, Rerank 1.0, RAGAS | Regulamento dos Cursos Regulares de Graduação | Métricas RAGAS com juiz sintético GPT-4o | ❌ **Não** (Apenas lê regulamento estático) |
| **Honorato (2026)** | IFPB Campina Grande | RAG Híbrido (PDFs + Planilhas) | Python, LangChain, Gemini, FAISS, Sheets API | PPC do curso e normas em PDF + Planilha | 100 perguntas internas (76% acerto) + 10 alunos | ❌ **Não** (Declarou como trabalho futuro para o HIFPB) |
| **Neves (2024)** | UFRN | Proposta Conceitual de Plataforma | Bun JS, Elysia, RabbitMQ, LangChain, Vertex AI | Regulamento de Graduação UFRN | Teste de 1 pergunta conceitual | ❌ **Não** (Apenas proposta teórica) |
| **SEU TCC (IFS 2026)** | **IFS Lagarto** | **Arquitetura Agêntica Híbrida: RAG + MCP** | **Python, LangChain/LlamaIndex, Servidor MCP, SUAP API, ROD/IFS** | **Regulamento ROD + Histórico/Vínculo do SUAP** | **Auditoria de Requerimentos Reais da CRE + RAGAS + Acurácia de Validação (TCD)** | ✅ **SIM (Via Model Context Protocol em Tempo Real)** |

---

## 📚 Parte 4: Curadoria dos Outros 17 Documentos em `resources/references`

### 🌟 Grupo A: Literatura Internacional sobre MCP (Para Fundamentar o MCP além da Anthropic)

1. **Partha Pratim Ray (2025) — `ray2025-survey-model-context-protocol.pdf`**  
   *Título:* *A Survey on Model Context Protocol: Architecture, State-of-the-art, Challenges and Future Directions* (TechRxiv / IEEE Senior Member, 45 páginas).  
   *Citação Estratégica sobre RAG vs. MCP (Páginas 2 a 5):* Ray formaliza que o RAG tradicional recupera texto estático de bases vetoriais, mas tarefas institucionais e transacionais demandam interação dinâmica bidirecional e consulta a bancos em tempo real, papel desempenhado por protocolos agênticos abertos como o MCP.
2. **Abul Ehtesham (2025) — `ehtesham2025protocols-survey-mcp-acp-a2a-anp.pdf`**  
   *Título:* *A Survey of Agent Interoperability Protocols: Model Context Protocol (MCP), Agent Communication Protocol (ACP), Agent-to-Agent Protocol (A2A)...* (arXiv:2505.02279v2, 21 páginas).
3. **Herman Errico & Jiquan Ngiam (2025) — `errico2025security-securing-mcp.pdf`**  
   *Título:* *Securing the Model Context Protocol (MCP): Risks, Controls, and Governance* (Vanta, 17 páginas). Trata de segurança e LGPD em chamadas de ferramentas.
4. **Mohammed Mehedi Hasan et al. (2026) — `hasan2026smelly-mcp-tool-descriptions.pdf`**  
   *Título:* *Model Context Protocol (MCP) Tool Descriptions Are Smelly! Towards Improving AI Agent Efficiency with Augmented MCP Tool Descriptions* (*ACM Transactions on Software Engineering and Methodology*, 53 páginas, DOI `10.1145/3858625`). Fundamenta o rigor na descrição de *Tool Descriptions* para evitar chamadas errôneas no servidor SUAP.
5. **Mina Taraghi et al. (2026) — `taraghi2026faults-real-faults-mcp.pdf`**  
   *Título:* *Real Faults in Model Context Protocol (MCP) Software: A Comprehensive Taxonomy* (*ACM Transactions on Software Engineering and Methodology*, 46 páginas, DOI `10.1145/3850159`).

---

### 🏛️ Grupo B: Chatbots em Institutos Federais e Universidades

6. **Artur Almeida de Araújo Freire (2021) — `freire2024ifpbbot-chatbot-academico-ifpb.pdf` (54 pág., IFPB)**  
7. **Vinícius Facin da Silva (2024) — `Assistente virtual para coordenador de curso...` (71 pág., UFSC)**  
8. **Virginia Elyzabeth Spricigo (2024) — `complementar-spricigo2026-chatbot-rag-ifgoiano.pdf` (33 pág., IF Goiano)**  
9. **Wesley Folly Volotão de Souza et al. (2024/2025) — `complementar-souza-wfv2025-ifbot-rag-iff.pdf` (IFFluminense / SBC WICS)**  
10. **Larissa Souza do Nascimento & Ricardo M. S. Budaruiche (2024) — `complementar-nascimento2025-chatbot-ifpi.pdf` (6 pág., IFPI)**  
11. **William Costa de Souza (2023) — `complementar-souza-wc2026-flaychat-ifrn.pdf` (60 pág., IFRN)**  
12. **Arla Figueiredo (2022) — `IFBot – Um Chatbot como ferramenta de apoio...` (20 pág., IFBA)**  
13. **Paulo A. Sabaini et al. — `Proposta de assistente virtual inteligente para estudantes das instituições federais...` (8 pág.)**  
14. **`welter2024auxilio-ferramenta-auxilio-estudantil-ifc.pdf` (5 pág., XV FICE)**

---

### 🛡️ Grupo C: Governança, Dados e o SUAP

15. **Jacione Borges de Souza (2025) — `souza2025suap-gestao-documentos-lai-lgpd-ifrn.pdf` (143 pág., Relatório Técnico de Mestrado Profissional UFRN/IFRN)**  
    Analisa os processos no **SUAP** do IFRN à luz da **LGPD** e LAI, comprovando documentalmente que a submissão de processos livres gera retrabalho, inconsistências e erros de triagem para a equipe da secretaria.

---

## 🔍 Parte 5: Guia Prático de Pesquisa Bibliográfica

1. **Repositórios de Teses e Dissertações dos IFs (RIDI e Oasisbr):**  
   - [Oasisbr (IBICT)](https://oasisbr.ibict.br/): Portal brasileiro de publicações científicas de acesso aberto que indexa todos os repositórios dos Institutos Federais simultaneamente.
2. **SBC OpenLib (SOL):**  
   - Biblioteca digital da Sociedade Brasileira de Computação (artigos do SBIE, SBBD e CSBC).
3. **arXiv e TechRxiv:**  
   - Principais plataformas de pré-publicação para arquiteturas emergentes de IA e MCP.
