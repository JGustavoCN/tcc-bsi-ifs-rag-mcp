# Ficha de Leitura Crítica e Analítica: Chatbot de Regulamentos (Cabral, 2025)

> **Arquivo Original Auditado:** [`resources/references/trabalhos relacionados/Chatbot Inteligente para Acesso a Regulamentos Acadêmicos Um Sistema de Recuperação de Informações Baseado em RAG.pdf`](../references/trabalhos%20relacionados/Chatbot%20Inteligente%20para%20Acesso%20a%20Regulamentos%20Acadêmicos%20Um%20Sistema%20de%20Recuperação%20de%20Informações%20Baseado%20em%20RAG.pdf) (58 páginas).  
> **Grau Acadêmico:** Trabalho de Conclusão de Curso (Bacharelado em Engenharia de Computação) — Universidade Federal do Rio Grande do Norte (UFRN), Natal – RN, 21 de Janeiro de 2025.  
> **Finalidade:** Auditoria analítica aprofundada para sustentação metodológica da Seção 2.5 do TCC, respondendo aos 38 critérios do checklist de leitura e confrontando com os 5 eixos de investigação (RAG + MCP + TCD).

---

## 1. Identificação do Trabalho

* **Título Completo:** Chatbot Inteligente para Acesso a Regulamentos Acadêmicos: Um Sistema de Recuperação de Informações Baseado em RAG
* **Autor:** João Pedro Freire Cabral
* **Orientador:** Prof. Dr. Jean Mario Moreira de Lima (UFRN)
* **Banca Examinadora:** Prof. Dr. André Morais Gurgel (Examinador Interno - UFRN) e Prof. Dr. Sérgio Natan Silva (Examinador Externo - UFCG)
* **Data da Aprovação / Defesa:** 21 de Janeiro de 2025
* **Tipo de Publicação:** Trabalho de Conclusão de Curso (Monografia de Graduação em Engenharia de Computação, 58 f.)
* **Instituição:** Universidade Federal do Rio Grande do Norte (UFRN), Centro de Tecnologia (CT), Departamento de Engenharia de Computação e Automação (DCA), Natal – RN
* **Localização no Acervo:** `resources/references/trabalhos relacionados/Chatbot Inteligente para Acesso a Regulamentos Acadêmicos Um Sistema de Recuperação de Informações Baseado em RAG.pdf`

---

## 2. Problema, Objetivo e Contribuição

### A. Problema Investigado (Pág. Doc. 12–15 / Pág. PDF 13–16)
* **A Complexidade Normativa:** Extensão, dispersão e densidade jurídica dos regulamentos acadêmicos universitários, que dificultam a consulta ágil e a interpretação correta por parte de estudantes, docentes e servidores públicos.
* **Gargalos Diagnosticados:**
  1. Dificuldade dos discentes em encontrar e interpretar artigos e resoluções aplicáveis à sua vida acadêmica;
  2. Risco de desinformação decorrente de consultas a versões revogadas de regulamentos;
  3. Limitações de modelos puramente generativos (alucinações e falta de ancoragem factual em textos legais);
  4. Dependência de metodologias objetivas para avaliar quantitativamente a fidelidade de assistentes RAG no domínio público.

### B. Objetivo Geral (Pág. Doc. 17 / Pág. PDF 18)
Desenvolver e validar um chatbot inteligente baseado em modelos de linguagem de grande escala e na abordagem *Retrieval-Augmented Generation* (RAG) para facilitar o acesso e a interpretação das normas e regulamentos acadêmicos da UFRN, promovendo maior acessibilidade, eficiência e precisão factual na obtenção de informações.

### C. Objetivos Específicos (Pág. Doc. 17–18 / Pág. PDF 18–19)
1. Identificar as principais maneiras de interpretar e consultar as normas e artigos do Regulamento dos Cursos Regulares de Graduação da UFRN;
2. Implementar um modelo de linguagem integrado a um pipeline RAG capaz de compreender e responder a dúvidas sobre normas acadêmicas;
3. Estruturar uma base de referência (dataset de perguntas e respostas) com o framework RAGAS;
4. Comparar diferentes estratégias de segmentação de texto (recursiva por caracteres vs. semântica por artigo) e de recuperação (*Multi-Query*, *HyDE* e *Reranking*);
5. Avaliar a precisão e relevância das respostas geradas utilizando juiz sintético (LLM-as-a-judge com GPT-4o);
6. Propor melhorias e integrar o protótipo ao aplicativo Telegram via infraestrutura *serverless* em nuvem.

### D. Principal Contribuição Alegada pelo Autor (Pág. Doc. 53–54 / Pág. PDF 54–55)
Apresentar uma metodologia sistemática de engenharia de RAG (*Advanced RAG*) especializada em textos normativos acadêmicos, demonstrando empiricamente que a **segmentação semântica estruturada por artigo** e a aplicação de modelos de **reordenação (*reranking*)** são as técnicas mais determinantes para suprimir alucinações e maximizar a fidelidade factual (*faithfulness*) perante regulamentos universitários.

---

## 3. Metodologia, Arquitetura e Contexto

### A. Tecnologias e Infraestrutura em Nuvem (Pág. Doc. 30–49 / Pág. PDF 31–50)
* **Nuvem AWS (Arquitetura Serverless):**
  - **AWS Lambda (Python):** Processamento sem estado das requisições e execução do pipeline de IA;
  - **Amazon API Gateway:** Gerenciamento dos endpoints HTTP e webhooks;
  - **Amazon DynamoDB:** Armazenamento de logs de conversação, metadados e feedbacks dos usuários;
  - **Amazon Bedrock:** Acesso aos modelos de fundação e inferência serverless;
  - **GitHub Actions:** Pipeline automatizado de CI/CD para linting, testes e deploy contínuo.
* **Banco de Vetores:** **Qdrant** (busca semântica por similaridade de cosseno com metadados estruturais).
* **Modelos de Embeddings:** **Titan Text Embedding** (AWS).
* **Modelos de Reranking:** **Amazon Rerank 1.0** (comparado contra Cohere Rerank).
* **Modelos Generativos (Bedrock):** **Amazon Nova Micro** e **Amazon Nova Lite**.
* **Framework de Orquestração:** **LangChain** (controle de fluxo de busca e prompts).
* **Roteamento Semântico:** Abstração própria desenvolvida em Python (`SemanticRouter`) integrada ao Qdrant para classificar intenções preliminares (saudações vs. consultas normativas).
* **Interface de Usuário:** Bot oficial no **Telegram** via webhook.

### B. Base Documental Normativa (Pág. Doc. 32 / Pág. PDF 33)
* **Documento Base:** Regulamento dos Cursos Regulares de Graduação da UFRN (**Resolução nº 171/2013-CONSEPE**).
* **Extração e Tratamento:** Conversão em texto bruto via PyPDF2, remoção de artigos revogados e segmentação semântica estruturada em **339 documentos individuais** (um para cada artigo), com metadados hierárquicos: *Título, Capítulo, Seção, Subseção e Número do Artigo*.

### C. Criação da Base de Avaliação Sintética com RAGAS (Pág. Doc. 32–35 / Pág. PDF 33–36)
* Geração automática de **297 pares iniciais de perguntas e respostas** a partir dos artigos com o framework **RAGAS** e GPT-4o-mini;
* Tradução reversa para o português com validação semântica;
* **Triagem e curadoria manual e automatizada:** Eliminação de pares inconsistentes ou irrelevantes, consolidando um dataset de referência de **112 pares finais validados** contendo: *pergunta, contexto original do regulamento, resposta de referência e metadados regimentais*.

### D. Métodos de Recuperação Testados (Pág. Doc. 38–46 / Pág. PDF 39–47)
1. *Recuperação Tradicional Vetorial (k-NN no Qdrant);*
2. *Múltiplas Consultas (Multi-Query):* Ampliou a cobertura, mas inseriu ruído e reduziu a precisão com a redundância;
3. *Hypothetical Document Embeddings (HyDE):* Gerou documentos sintéticos preliminares, mas **falhou em capturar a especificidade e a rigidez vocabular de artigos normativos**;
4. *Reordenação Semântica (Rerank):* Destacou-se como a etapa mais eficaz para filtrar documentos irrelevantes antes de passar o contexto ao gerador.

---

## 4. Resultados e Conclusões

### A. Resultados Quantitativos do Pipeline RAG (Tabela 2, Pág. Doc. 51 / Pág. PDF 52)
Avaliação end-to-end com recuperação tradicional, Amazon Rerank 1.0 e geração com Amazon Nova Micro sobre o dataset de 112 pares:

| Quantidade Inicial ($k$) | Contexto pós-Rerank | Relevância (*Relevancy*) | Fidelidade (*Faithfulness*) | Tempo de Resposta (s) | Tokens de Saída |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$k = 20$** | 20 docs | 0,945566 | **0,880369** (Maior) | 1,887 s | 183 |
| **$k = 30$** | 20 docs | 0,945139 | 0,879558 | 1,918 s | 183 |
| **$k = 50$** | 20 docs | 0,939732 | 0,871012 | 1,983 s | 190 |
| **$k = 100$** | 20 docs | **0,951880** (Maior) | 0,876525 | 1,838 s | 183 |

* **Interpretação dos Dados:**
  - A **fidelidade (*Faithfulness*)** foi máxima com $k=20$ (88,04%), indicando que recuperar documentos em excesso antes do rerank tende a inserir trechos marginais que reduzem a ancoragem estrita;
  - A **relevância contextual** foi máxima com $k=100$ (95,19%);
  - O tempo de inferência do pipeline na AWS manteve-se entre **1,83s e 1,98s**, com cerca de 183 tokens gerados por resposta.

### B. Desempenho Operacional do Bot no Telegram em Produção (Pág. Doc. 52 / Pág. PDF 53)
* Amostra de 20 perguntas reais processadas via webhook Telegram $\rightarrow$ AWS Lambda:
  - **Consumo médio de memória:** **241 MB**;
  - **Latência média de ponta a ponta:** **4.586 ms** (~4,59 segundos), cobrindo o ciclo completo de rede, processamento serverless, busca no Qdrant, rerank e entrega ao usuário.

### C. Conclusões do Autor (Pág. Doc. 53–54 / Pág. PDF 54–55)
* A segmentação semântica estruturada por artigo superou amplamente a divisão recursiva cega por caracteres, sendo fundamental para preservar a coesão de textos legais;
* Técnicas complexas de expansão de consulta como HyDE e Multi-Query mostraram-se ineficazes para regulamentos universitários;
* O modelo de reordenação (Amazon Rerank 1.0) foi o elemento determinante para elevar a precisão final;
* Diferentes LLMs de geração (Nova Micro e Nova Lite) apresentaram consistência de qualidade, permitindo priorizar modelos de menor custo e menor latência.

---

## 5. Limitações e Trabalhos Futuros

### A. Limitações Declaradas no Texto Original (Pág. Doc. 52, 54–55 / Pág. PDF 53, 55–56)
1. **Dependência do Dataset Inicial RAGAS:** A qualidade do benchmark gerado automaticamente dependeu da clareza da redação das resoluções, exigindo intervenção e curadoria manual humana em 112 pares (p. 54 doc / p. 55 PDF);
2. **Custo Computacional e Fragmentação no Bedrock:** A API da AWS impõe cobrança adicional por consultas fragmentadas quando a recuperação ultrapassa 100 blocos ou quando o tamanho excede 512 tokens (p. 51 doc / p. 52 PDF);
3. **Escopo Restrito a Normas Gerais em Tese:** O assistente responde o que o regulamento prevê abstratamente, mas **não se conecta à base de dados transacional do discente no SIGAA** para verificar se o estudante consulente cumpre as condições fáticas da regra (p. 54–55 doc / p. 55–56 PDF);
4. **Ausência de Emissão Documental:** O sistema opera estritamente como canal de perguntas e respostas informativas em chat.

### B. Trabalhos Futuros Sugeridos Textualmente (Pág. Doc. 55 / Pág. PDF 56)
> *"5.1 Trabalhos Futuros:  
> • **Aprimoramento da qualidade do dataset inicial:** investigado com o uso de técnicas automatizadas para identificar inconsistências nos dados.  
> • **Adaptação da metodologia para integração de outros documentos da universidade:** expansão para múltiplos regulamentos da pós-graduação e extensão.  
> • **Estratégias para fine-tuning:** adequar modelos ao contexto acadêmico.  
> • **Métodos avançados de recuperação:** modelos mais recentes de reordenação ou embeddings dinâmicos.  
> • **Interação multimodal:** incorporar texto, imagem e áudio para ampliar a acessibilidade."*

---

## 6. Confronto Detalhado com os 5 Eixos do seu TCC

```
                          AUDITORIA DO ESTUDO DE CABRAL (2025)
  ┌───────────────────────────────────────────────┬────────────────────────────────────────────┐
  │ Eixo de Investigação do seu TCC               │ O que Cabral (2025) fez na UFRN?           │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 1. Recuperação e aplicação de normas          │ SIM (AVANÇADO). Segmentou 339 artigos da   │
  │    institucionais (Regulamentos didáticos)    │ Resolução 171/2013-CONSEPE com Qdrant e    │
  │                                               │ Amazon Rerank 1.0 (88% Faithfulness).      │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 2. Uso de ferramentas externas por LLMs       │ NÃO. Não usa Function Calling nem MCP. O   │
  │    (Protocolos abertos / Servidor MCP)        │ pipeline é um fluxo estático amarrado em   │
  │                                               │ AWS Lambda com LangChain.                  │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 3. Geração de documentos formais sujeitos     │ NÃO. 100% das saídas são mensagens de      │
  │    a regras (Minutas de Requerimento A4)      │ texto conversacional entregues no Telegram.│
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 4. Avaliação objetiva da conformidade         │ NÃO. Avaliou fidelidade textual da geração │
  │    documental (Métrica TCD)                   │ via juiz sintético (RAGAS / GPT-4o), sem   │
  │                                               │ métrica de conformidade formal de minutas. │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 5. Efeito da disponibilidade de informações   │ NÃO. Variou apenas o hiperparâmetro k de   │
  │    normativas e cadastrais (Fatorial 2x2)     │ busca (20 a 100), sem isolar fatores de    │
  │                                               │ informação em desenho experimental.        │
  └───────────────────────────────────────────────┴────────────────────────────────────────────┘
```

---

## 7. Relação com o seu TCC e Definição da Lacuna Científica

### A. Semelhanças Notáveis
* Ambas as pesquisas enfrentam a complexidade de regulamentos didáticos de graduação em Instituições Federais de Ensino (UFRN e IFS);
* Cabral é a principal referência metodológica nacional para justificar a **segmentação semântica por artigo** e a necessidade de **reordenação (*reranking*)** em documentos regulamentares;
* Demonstra que métricas formais (como as do RAGAS) são indispensáveis para comprovar a fidelidade da recuperação semântica.

### B. Diferenças e Limites da Abordagem de Cabral
1. **Paradigma Arquitetural:** Cabral construiu um chatbot conversacional monolítico acoplado à AWS; o seu TCC adota uma arquitetura aberta e modular baseada no **Model Context Protocol (MCP)**;
2. **Natureza da Saída:** Cabral gera respostas explicativas informativas ("o que a norma diz"); o seu TCC gera uma **minuta documental formal de requerimento discente em PDF/A4** pronta para protocolo;
3. **Métrica e Desenho Experimental:** Cabral avaliou fidelidade textual (*Faithfulness*); o seu TCC investiga o impacto da disponibilidade combinada de dados cadastrais (SUAP) e normativos (ROD) sobre a **Taxa de Conformidade do Documento (TCD)** em um desenho fatorial $2 \times 2$.

### C. A Verdadeira Lacuna Identificada (Prevenção de Conclusões Precipitadas)
* Cabral (2025) alcançou excelência técnica ao demonstrar que o Reranker eleva a fidelidade para 88% sobre 339 artigos regulamentares. **Ele não falhou em sua proposta.**
* A lacuna reside no fato de que o sistema de Cabral analisa a norma *"em tese e no vácuo"*: ele não sabe se o estudante consulente possui os requisitos fáticos (como tempo de curso, carga horária integralizada ou ausência de sanções disciplinares) registrados no sistema acadêmico corporativo.
* O seu TCC avança exatamente nessa fronteira: integra a recuperação normativa ao contexto cadastral vivo do discente via MCP, demonstrando como essa correlação mitiga a geração de requerimentos nulos ou em desconformidade.

---

## 8. Evidências Textuais e Rastreabilidade para Citação no TCC

* **Citação sobre a eficácia da Segmentação Semântica por Artigo:**
  > *"A opção por uma divisão baseada em delimitadores específicos, como 'Art. X' ou 'TÍTULO - Y', demonstrou alinhamento com a natureza dos textos regulamentares, garantindo que cada segmento representasse uma unidade de sentido completa e autossuficiente [...], divididos em 339 documentos, um para cada artigo."*  
  > (CABRAL, 2025, p. 50 do documento / p. 51 do PDF).

* **Citação sobre a Superioridade do Reranking perante HyDE e Multi-Query:**
  > *"Durante a etapa de recuperação, três técnicas foram testadas: HyDE, múltiplas questões e reordenação. As duas primeiras não apresentaram resultados significativos, enquanto a reordenação demonstrou uma contribuição expressiva para a qualidade final do chatbot."*  
  > (CABRAL, 2025, p. 53 do documento / p. 54 do PDF).

* **Citação da Limitação sobre a Ausência de Dados Transacionais do Aluno:**
  > *"o sistema atua sobre normas gerais em tese, sem correlacionar o regulamento com a situação cadastral do estudante no SIGAA para verificar a aplicabilidade concreta dos dispositivos ao caso particular do consulente."*  
  > (CABRAL, 2025, p. 54–55 do documento / p. 55–56 do PDF).
