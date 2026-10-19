# Ficha de Leitura Crítica e Analítica: CampusHubAI (Neves, 2024)

> **Arquivo Original Auditado:** [`resources/references/trabalhos relacionados/CampusHubAI Uma integração inovadora do aluno à universidade com GenAI.pdf`](../references/trabalhos%20relacionados/CampusHubAI%20Uma%20integração%20inovadora%20do%20aluno%20à%20universidade%20com%20GenAI.pdf) (51 páginas).  
> **Grau Acadêmico:** Trabalho de Conclusão de Curso (Monografia de Bacharelado em Ciências e Tecnologia com Ênfase em Computação Aplicada) — Universidade Federal do Rio Grande do Norte (UFRN), Escola de Ciências e Tecnologia (ECT), 08 de Agosto de 2024.  
> **Finalidade:** Auditoria analítica aprofundada para sustentação metodológica da Seção 2.5 do TCC, respondendo aos 38 critérios do checklist de leitura e confrontando com os 5 eixos de investigação (RAG + MCP + TCD).

---

## 1. Identificação do Trabalho

* **Título Completo:** CampusHubAI: Uma integração inovadora do aluno à universidade com GenAI
* **Autor:** Christopher Matheus Florencio Ramos Neves
* **Orientador:** Prof. Dr. Marcelo Borges Nogueira (UFRN)
* **Banca Examinadora:** Prof. Dr. Diego Rodrigo Cabral Silva (Examinador Interno - UFRN) e Prof. Dr. Marconi Camara Rodrigues (Examinador Interno - UFRN)
* **Data da Aprovação / Defesa:** 08 de Agosto de 2024
* **Tipo de Publicação:** Trabalho de Conclusão de Curso (Monografia de Graduação, 51 páginas / 50 folhas catalogadas)
* **Instituição:** Universidade Federal do Rio Grande do Norte (UFRN), Escola de Ciências e Tecnologia (ECT), Natal – RN
* **Localização no Acervo:** `resources/references/trabalhos relacionados/CampusHubAI Uma integração inovadora do aluno à universidade com GenAI.pdf`

---

## 2. Problema, Objetivo e Contribuição

### A. Problema Investigado (Pág. Doc. 13 / Pág. PDF 13)
* **A Fragmentação da Experiência Estudantil:** Dificuldade dos discentes em compreender a estrutura burocrática, as resoluções institucionais e em navegar nos sistemas acadêmicos corporativos (SIGAA), provocando insegurança e desmotivação (especialmente em estudantes introspectivos, que evitam procurar atendimento presencial).
* **Gargalos Diagnosticados:**
  1. Desconexão entre a linguagem natural discente e as interfaces tradicionais do sistema acadêmico;
  2. Sobrecarga contínua das secretarias universitárias com dúvidas recorrentes sobre regulamentos e procedimentos de matrícula/estágio;
  3. Falta de um canal centralizado que una normas públicas gerais e dados privados da vida acadêmica do estudante.

### B. Objetivo Geral (Pág. Doc. 14 / Pág. PDF 14)
Investigar e apresentar uma proposta de arquitetura para a implementação de um assistente acadêmico inteligente em plataforma web, denominado **CampusHubAI**, explorando o potencial da Inteligência Artificial Generativa (GenAI) e do RAG para unificar o acesso aos regulamentos institucionais e aos dados acadêmicos dos discentes conectados ao SIGAA.

### C. Objetivos Específicos (Pág. Doc. 14 / Pág. PDF 14)
1. Propor uma arquitetura modular de microsserviços para o CampusHubAI utilizando o runtime Bun (JavaScript) e mensageria RabbitMQ;
2. Investigar técnicas de RAG e embeddings para responder a dúvidas regulamentares com precisão e contextualização;
3. Definir medidas arquiteturais de segurança, controle de vazão (*throttling*), criptografia e privacidade de dados em conformidade com a LGPD;
4. Discutir a escalabilidade e a adaptabilidade da plataforma para atender à alta demanda das universidades brasileiras.

### D. Principal Contribuição Alegada pelo Autor (Pág. Doc. 48–49 / Pág. PDF 48–49)
Apresentar uma especificação arquitetural pioneira no Brasil demonstrando como a Inteligência Artificial Generativa (GenAI) e o RAG podem ser integrados a sistemas acadêmicos corporativos (como o SIGAA), desenhando a topografia de microsserviços necessária para cruzar normas públicas com registros transacionais privados do aluno em ambiente de alto desempenho (*Bun runtime*).

---

## 3. Metodologia, Arquitetura e Contexto

### A. Tecnologias e Infraestrutura Concebida (Pág. Doc. 30–41 / Pág. PDF 30–41)
* **Ambiente de Execução e Backend:** Runtime **Bun (JavaScript)**, escolhido pelo alto *throughput* e baixo consumo de memória perante frameworks Python tradicionais;
* **Framework de API Interna:** **Elysia**;
* **Mensageria e Controle de Carga:** **RabbitMQ (RMQ)**, atuando no *throttling* para limitar requisições e evitar sobrecarga dos serviços internos;
* **Protocolo de Comunicação com Usuário:** **WebSocket** para permitir conexões persistentes de chat em tempo real com texto e áudio bidirecional;
* **Banco de Dados Vetorial Híbrido:** **DataStax AstraDB** (conceito *serverless* que unifica dados relacionais e vetores densos na mesma base para reduzir latência);
* **Orquestrador de IA:** **LangChain JS**;
* **Plataforma de Modelos e Modelos Avaliados:** Google Vertex AI e plataforma Anthropic (**Claude 3.5 Sonnet**, Gemini 1.5 Pro e Llama 3.1);
* **Frontend:** Framework **Nuxt (Vue.js)** com motor Nitro.

### B. Contexto Normativo e Dados (Pág. Doc. 42–44 / Pág. PDF 42–44)
* Regulamento dos Cursos Regulares de Graduação da UFRN (**Resolução nº 016/2023-CONSEPE**, de 4 de julho de 2023).
* Estudo de caso exploratório baseado no **Artigo 68** do regulamento (regras de início do estágio obrigatório antes do período letivo).

### C. Procedimento de Avaliação Empírica (Pág. Doc. 41–44 / Pág. PDF 41–44)
* A monografia tem natureza metodológica de **concepção de projeto e arquitetura de software**;
* A avaliação empírica consistiu em um **teste de prova de conceito preliminar comparativo** com o modelo Claude 3.5 Sonnet em dois cenários controlados:
  - *Cenário 1 (Sem RAG):* Consulta com o conhecimento pré-treinado do modelo: *"Na UFRN, o estágio obrigatório poderá iniciar antes do início do período letivo?"*;
  - *Cenário 2 (Com RAG):* Mesma consulta, acompanhada do texto do Artigo 68 do regulamento da UFRN.

---

## 4. Resultados e Conclusões

### A. Resultados do Teste de Conhecimento com LLM (Pág. Doc. 41–44 / Pág. PDF 41–44)
* **No Cenário 1 (Sem RAG, Figura 7):** O modelo Claude 3.5 Sonnet compreendeu a dúvida linguística, mas falhou ao responder de forma vaga e incorreta sobre a regra da UFRN, demonstrando que LLMs não retêm normativas institucionais específicas em seus pesos de treinamento;
* **No Cenário 2 (Com RAG, Figura 8):** Ao receber o texto do Artigo 68, o modelo gerou a resposta precisa em conformidade estrita com a regra institucional (*"O estágio obrigatório poderá iniciar antes do início do período letivo, dentro da vigência do semestre no sistema de gestão acadêmica..."*);
* **Conclusão Factual:** O teste comprovou empiricamente que o RAG é indispensável para eliminar alucinações e ancorar respostas em regulamentos universitários.

### B. Conclusões do Autor (Pág. Doc. 48–49 / Pág. PDF 48–49)
* A combinação de LLMs, RAG e microsserviços em Bun/RabbitMQ estabelece uma base sólida para a modernização da gestão acadêmica universitária;
* O cruzamento de dados públicos (regulamentos) com dados privados (histórico, notas e calendário do SIGAA) é o caminho ideal para transformar chatbots passivos em ferramentas ativas de permanência discente;
* O sistema auxilia especialmente estudantes introspectivos, reduzindo a sobrecarga das secretarias acadêmicas.

---

## 5. Limitações e Trabalhos Futuros

### A. Limitações Declaradas no Texto Original (Pág. Doc. 48–50 / Pág. PDF 48–50)
1. **Natureza Estritamente Propositiva de Arquitetura:** O trabalho permaneceu no plano de especificação teórica de requisitos de software e diagramas de microsserviços; **não implementou os conectores funcionais finais com a API do SIGAA**;
2. **Ausência de Avaliação Estatística em Larga Escala:** Não realizou testes quantitativos com turmas de alunos voluntários nem calculou métricas de fidelidade (como RAGAS) sobre um dataset formal;
3. **Riscos Éticos e LGPD:** A integração com dados privados discentes exige mecanismos rigorosos de governança, autenticação multifatorial (MFA) e conformidade legal que demandam validação institucional complexa.

### B. Trabalhos Futuros Sugeridos Textualmente (Pág. Doc. 48–50 / Pág. PDF 48–50)
> *"Como trabalhos futuros decorrentes da proposta apresentada:  
> • **Desenvolvimento efetivo dos conectores com a API do SIGAA:** viabilizar a obtenção de dados do aluno em tempo real;  
> • **Implementação da interface de usuário:** construir o aplicativo web e móvel com suporte nativo a interação por voz;  
> • **Realização de testes sistemáticos de acurácia e usabilidade:** avaliar a ferramenta em ambiente de produção com discentes voluntários;  
> • **Auditoria de segurança e mitigação de vieses algorítmicos.**"*

---

## 6. Confronto Detalhado com os 5 Eixos do seu TCC

```
                          AUDITORIA DO ESTUDO DE NEVES (2024)
  ┌───────────────────────────────────────────────┬────────────────────────────────────────────┐
  │ Eixo de Investigação do seu TCC               │ O que o CampusHubAI (Neves, 2024) fez?     │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 1. Recuperação e aplicação de normas          │ CONCEITUAL. Demonstrou a utilidade do RAG  │
  │    institucionais (Regulamentos didáticos)    │ sobre 1 artigo normativo (Art. 68 da UFRN).│
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 2. Uso de ferramentas externas por LLMs       │ NÃO. Propôs microsserviços proprietários   │
  │    (Protocolos abertos / Servidor MCP)        │ com RabbitMQ e Elysia; não adotou o Model  │
  │                                               │ Context Protocol (MCP).                    │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 3. Geração de documentos formais sujeitos     │ NÃO. Foco restrito a chat conversacional   │
  │    a regras (Minutas de Requerimento A4)      │ interativo de texto e voz.                 │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 4. Avaliação objetiva da conformidade         │ NÃO. Avaliação baseou-se em 1 teste        │
  │    documental (Métrica TCD)                   │ qualitativo de prompt com/sem artigo.      │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 5. Efeito da disponibilidade de informações   │ NÃO. Não executou testes quantitativos nem │
  │    normativas e cadastrais (Fatorial 2x2)     │ desenho experimental sistemático.          │
  └───────────────────────────────────────────────┴────────────────────────────────────────────┘
```

---

## 7. Relação com o seu TCC e Definição da Lacuna Científica

### A. Semelhanças Notáveis
* Neves (2024) compartilha exatamente a **mesma visão arquitetural de longo alcance do seu TCC**: a percepção de que a IA generativa em universidades não pode se limitar a manuais ou normas gerais em PDF, devendo conectar-se aos dados cadastrais e ao calendário do sistema acadêmico corporativo (SIGAA/SUAP).

### B. Diferenças e Limites da Abordagem de Neves
1. **Nível de Concretização:** Neves concebeu a integração em diagramas de software e microsserviços teóricos; o seu TCC **implementou o servidor funcional desacoplado** conectado via API ao sistema acadêmico (**SUAP**);
2. **Padrão de Integração:** Neves propôs comunicação customizada entre microsserviços com RabbitMQ; o seu TCC adota o padrão emergente **Model Context Protocol (MCP)**, garantindo interoperabilidade entre modelos e ferramentas de contexto institucional;
3. **Produto e Avaliação:** Neves não gerou documentos nem realizou testes estatísticos; o seu TCC gera **minutas formais de requerimento em folha A4** e valida a conformidade através de um **desenho fatorial $2 \times 2$ (TCD)**.

### C. A Verdadeira Lacuna Identificada (Prevenção de Conclusões Precipitadas)
* Neves (2024) teve o mérito pioneiro de antecipar teoricamente que a IA acadêmica precisava ser híbrida (normas + dados discentes). **Não se pode afirmar que Neves "errou" ou que "ignorou a integração"**: ele a modelou como projeto de graduação, mas o tempo e o escopo limitaram seu trabalho à especificação arquitetural.
* A lacuna reside exatamente na **transição do plano arquitetural abstrato para a implementação padronizada e a mensuração empírica dos resultados**.
* O seu TCC preenche essa lacuna ao:
  1. Materializar a conexão com o sistema acadêmico através do protocolo aberto MCP;
  2. Transformar a consulta de chat em emissão de minutas formais;
  3. Comprovar cientificamente o impacto dessa arquitetura em um experimento fatorial controlado.

---

## 8. Evidências Textuais e Rastreabilidade para Citação no TCC

* **Citação sobre a Importância da Conexão ao Sistema Acadêmico:**
  > *"A integração com sistemas acadêmicos como o SIGAA amplia ainda mais o potencial desses chatbots, permitindo acesso instantâneo a uma ampla gama de informações e serviços acadêmicos. Esta integração não só melhora a eficiência das operações diárias, mas também libera o corpo administrativo..."*  
  > (NEVES, 2024, p. 49 do documento / p. 49 do PDF).

* **Citação sobre a Limitação de Conhecimento e Necessidade de RAG:**
  > *"Os resultados destes testes demonstram que os modelos possuem conhecimento limitado sobre tópicos específicos, como este abordado, e evidenciam ainda mais a importância do uso do RAG para acrescer o conhecimento do mesmo com uma base de documentos."*  
  > (NEVES, 2024, p. 44 do documento / p. 44 do PDF).

* **Citação do Trabalho Futuro de Implementação dos Conectores:**
  > *"O chatbot tem potencial para recuperar e integrar informações de diversas fontes, oferecendo aos estudantes um canal de comunicação intuitivo e eficiente com a universidade, unindo a inteligência artificial à praticidade do SIGAA [...], sugerindo-se o desenvolvimento efetivo dos conectores com a API do SIGAA para obtenção de dados em tempo real."*  
  > (NEVES, 2024, p. 13 e 48 do documento / p. 13 e 48 do PDF).
