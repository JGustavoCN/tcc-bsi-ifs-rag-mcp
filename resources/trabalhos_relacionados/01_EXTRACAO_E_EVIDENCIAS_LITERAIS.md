# Repositório de Evidências e Trechos Literais Extraídos dos PDFs

> **Projeto:** TCC — Bacharelado em Sistemas de Informação (IFS *Campus* Lagarto)  
> **Tema:** Assistente Conversacional Acadêmico Híbrido baseado em RAG e MCP para Suporte a Requerimentos Discentes e Integração ao SUAP  
> **Origem dos Dados:** Extração direta e automatizada dos PDFs armazenados em [`resources/references/trabalhos relacionados/`](../references/trabalhos relacionados/)  
> **Rigor Metodológico:** Diretrizes de leitura analítica e fichamento de Lakatos & Marconi (2003) e Severino (2007)

---

## Sumário

1. [Trabalhos Centrais (Núcleo Comparativo da Seção 2.5)](#1-trabalhos-centrais-núcleo-comparativo-da-seção-25)
   - [TR-01: Feitoza (2021) — Cecílio (UFPB)](#tr-01-feitoza-2021--cec%C3%ADlio-ufpb)
   - [TR-02: Silva (2022) — Yuri (IFES Cachoeiro de Itapemirim)](#tr-02-silva-2022--yuri-ifes-cachoeiro-de-itapemirim)
   - [TR-03: Neves (2024) — CampusHubAI (UFRN)](#tr-03-neves-2024--campushubai-ufrn)
   - [TR-04: Oliveira (2025) — PLUTO (UFAL Arapiraca)](#tr-04-oliveira-2025--pluto-ufal-arapiraca)
   - [TR-05: Cabral (2025) — Chatbot de Regulamentos (UFRN)](#tr-05-cabral-2025--chatbot-de-regulamentos-ufrn)
   - [TR-06: Honorato e Alves (2026) — MINERVA (IFPB Campina Grande)](#tr-06-honorato-e-alves-2026--minerva-ifpb-campina-grande)
2. [Trabalhos Nacionais Complementares em IFEs e Universidades](#2-trabalhos-nacionais-complementares-em-ifes-e-universidades)
   - [TC-01: Artur Freire (2024) — IFPBBOT (IFPB Cajazeiras)](#tc-01-artur-freire-2024--ifpbbot-ifpb-cajazeiras)
   - [TC-02: Vinícius Facin da Silva (2025) — Assistente de Coordenação (UFSC Blumenau)](#tc-02-vin%C3%ADcius-facin-da-silva-2025--assistente-de-coordena%C3%A7%C3%A3o-ufsc-blumenau)
   - [TC-03: Wesley Souza et al. (2024/2025) — IFBot com RAG (IFFluminense)](#tc-03-wesley-souza-et-al-20242025--ifbot-com-rag-iffluminense)
   - [TC-04: Jacione Borges de Souza (2024) — Gestão Documental e LGPD no SUAP (UFRN/IFRN)](#tc-04-jacione-borges-de-souza-2024--gest%C3%A3o-documental-e-lgpd-no-suap-ufrnifrn)
   - [TC-05: Raquel Gomes Welter et al. (2023) — Auxílio Estudantil (IFC Camboriú)](#tc-05-raquel-gomes-welter-et-al-2023--aux%C3%ADlio-estudantil-ifc-cambori%C3%BA)
   - [TC-06: Paulo A. Sabaini et al. (2022/2025) — IFBot e Assistente Soberano (IFES/IFPA)](#tc-06-paulo-a-sabaini-et-al-20222025--ifbot-e-assistente-soberano-ifesifpa)
   - [TC-07: William Costa de Souza (2026) — Flaychat (IFRN Nova Cruz)](#tc-07-william-costa-de-souza-2026--flaychat-ifrn-nova-cruz)

---

## 1. Trabalhos Centrais (Núcleo Comparativo da Seção 2.5)

### TR-01: Feitoza (2021) — Cecílio (UFPB)

* **Arquivo Original:** `CECÍLIO UM CHATBOT PARA AUTOMAÇÃO DO ATENDIMENTO AOS USUÁRIOS EM INSTITUIÇÕES FEDERAIS DE ENSINO SUPERIOR.pdf` (100 páginas).
* **Referência ABNT:** FEITOZA, Felipe Ramos. *Cecílio: um chatbot para automação do atendimento aos usuários em Instituições Federais de Ensino Superior*. 2021. 100 f. Dissertação (Mestrado Profissional em Gestão nas Organizações Aprendentes) — Universidade Federal da Paraíba, João Pessoa, 10 de Agosto de 2021.
* **Orientador:** Prof. Dr. Miguel Maurício Isoni. **Examinadores:** Prof. Dr. Wagner Junqueira de Araújo (UFPB), Prof. Dr. Guilherme Ataíde Dias (UFPB) e Prof. Dr. Cid Gonçalves Filho (FUMEC/MG).

#### A. Resumo e Problema (Pág. Doc. 7, 12–13 / Pág. PDF 7, 15–16):
* **Sobrecarga burocrática em secretarias universitárias:** Fila de atendimentos presenciais e telefônicos na Secretaria Executiva do CCHLA/UFPB para demandas simples e repetitivas, agravada pelo distanciamento social imposto pela pandemia da COVID-19.
* **Objetivo Geral (p. 15 doc / p. 18 PDF):** Mapear e analisar o processo de atendimento ao público na Direção do CCHLA e propor a automação de etapas realizadas pela Secretaria Executiva através do desenvolvimento do Chatbot Cecílio na plataforma NEORON, baseado em árvores de decisão.

#### B. Metodologia e Arquitetura (Pág. Doc. 16–19, 48–58 / Pág. PDF 19–22, 51–61):
* **Mapeamento de Processos e Diagnóstico:** Notação BPMN (*Bizagi Modeler*), Diagrama de Ishikawa e Matriz GUT;
* **Seleção Multicritério de Plataformas:** Análise de 10 ferramentas comerciais do Mapa de Bots da Mobile Time (*Botmaker, Callflex, Takeblip, Hubspot, NEORON*, etc.) sob 4 critérios: custo de licença (C1), criação da base de conhecimento (C2), construção de fluxos (C3) e gestão de resultados (C4);
* **Plataforma Adotada:** **NEORON** (*no-code* gratuito com interface visual de blocos);
* **Paradigma Conversacional:** Diálogos estritamente guiados por **árvores de decisão e botões de navegação**, sem PLN neural aberto, embeddings ou IA generativa;
* **Encaminhamento de Demandas Acadêmicas:** Roteamento passivo exibindo links externos da Secretaria Integrada de Atendimento à Graduação (SIAG) e do **SIGAA da UFPB** (p. 62 doc / p. 65 PDF).

#### C. Resultados Apresentados (Pág. Doc. 79–80 / Pág. PDF 82–83):
* **Formalização Matemática de Indicadores de Desempenho:**
  - **Taxa de Retenção de Atendimento ($TR_t$):**  
    $$TR_t = \frac{QA_t - QAT_t}{QA_t} \times 100$$  
    *Simulação:* Em 6.000 atendimentos mensais com 200 transferências para servidores humanos, $TR_t = \mathbf{96,7\%}$;
  - **Taxa de Acertos ($TA_t$):**  
    $$TA_t = \frac{QAC_t}{QA_t} \times 100$$  
    *Simulação:* Em 5.000 atendimentos com 4.800 ações identificadas corretamente, $TA_t = \mathbf{96,0\%}$;
  - **Taxa de Satisfação ($TS$):**  
    $$TS = \frac{QAP_t}{QA_t} \times 100$$  
    *Simulação:* Em 7.000 atendimentos com 6.850 avaliações positivas, $TS = \mathbf{97,9\%}$.

#### D. Limitações Declaradas (Pág. Doc. 81 / Pág. PDF 84):
* **Inviabilidade de Testes Empíricos de Campo:** O fechamento físico da UFPB e as restrições sanitárias da COVID-19 impossibilitaram a execução de testes de usabilidade com discentes reais nos laboratórios do CCHLA;
* **Ausência de Pesquisa de Percepção:** O estudo não pôde aplicar instrumentos de avaliação subjetiva direta aos usuários;
* **Rigidez de Árvores de Decisão:** Incapacidade de compreender consultas formuladas livremente fora das opções pré-programadas em botões;
* **Atuação como Roteador Passivo:** O assistente não autentica o estudante, não acessa o banco do SIGAA e não emite documentos acadêmicos formais.

#### E. Trabalhos Futuros Literais (Pág. Doc. 81–82 / Pág. PDF 84–85):
> *"Como sugestões para próximos trabalhos, esperamos a realização de estudos dos aspectos em que a utilização de chatbots no serviço público possa alterar o comportamento dos servidores e a percepção dos usuários relativamente à qualidade do atendimento ofertado a partir das contribuições com os avanços da IA em trazer a possibilidade de uma melhor IHM com a redução de reclamações e a consequente maior motivação ao trabalho."*  
> (No corpo do texto, nas páginas 62/65 e 89/90, ressalta-se a necessidade de investigar a tramitação automática e a integração aos sistemas corporativos institucionais).

---

### TR-02: Silva (2022) — Yuri (IFES Cachoeiro de Itapemirim)

* **Arquivo Original:** `resources/references/trabalhos relacionados/CHATBOT COMO FERRAMENTA PARA FACILITAR O ACESSO A INFORMAÇÕES DAS INSTITUIÇÕES FEDERAIS DE ENSINO UM ESTUDO DE CASO NO INSTITUTO FEDERAL DO ESPÍRITO SANTO - CAMPUS CACHOEIRO DE ITAPEMIRIM.pdf` (58 páginas).
* **Referência ABNT:** SILVA, Mario Henrique da. *Chatbot como ferramenta para facilitar o acesso a informações das Instituições Federais de Ensino: um estudo de caso no Instituto Federal do Espírito Santo – campus Cachoeiro de Itapemirim*. 2022. 56 f. Trabalho de Conclusão de Curso (Bacharelado em Sistemas de Informação) — Instituto Federal do Espírito Santo, Campus Cachoeiro de Itapemirim, Cachoeiro de Itapemirim, 2022.
* **Orientador:** Prof. Dr. Eros Estevão de Moura. **Aprovação:** 14 de Dezembro de 2022 (Folha de Aprovação TCC nº 12/2022 - CAI-CCTI, Protocolo nº 23151.005117/2022-75).

#### A. Resumo e Problema (Pág. Doc. 12–14 / Pág. PDF 14–16):
* **Sobrecarga de Atendimento e Vagas Ociosas:** Vagas recorrentemente não preenchidas em processos seletivos do IFES por desinformação e barreiras no acesso a editais complexos regidos pela LDB e políticas afirmativas.
* **Desconhecimento da Assistência Estudantil:** Discentes em vulnerabilidade socioeconômica deixavam de solicitar auxílios essenciais (Decreto Federal nº 7.234/2010 e Resolução CS/IFES nº 19/2011) por desconhecimento dos critérios e editais.
* **Canais Manuais Ineficientes:** Acúmulo de mensagens não respondidas pela equipe de servidores no canal institucional de WhatsApp do campus.
* **Pergunta Norteadora (p. 13 doc / p. 15 PDF):**
  > *"Diante dessa problemática, como um estudo de caso, questiona-se: como o Ifes poderia aperfeiçoar sua forma de comunicação com o cidadão, de modo a atendê-lo 24 horas por dia, facilitando o acesso às informações disponíveis sobre processo seletivo e Política de Assistência Estudantil?"*
* **Objetivo Geral (p. 14 doc / p. 16 PDF):** Desenvolver uma solução no formato de assistente virtual (Chatbot Yuri) para facilitar o acesso contínuo às informações sobre Processos Seletivos e Programas de Assistência Estudantil no IFES Campus Cachoeiro de Itapemirim.

#### B. Metodologia e Arquitetura Técnica (Pág. Doc. 31–38 / Pág. PDF 33–40):
* **Stack Tecnológica:** Python 3, NLTK para processamento textual (tokenização, remoção de pontuação e stemmatização morfológica para português), TensorFlow 2 e Keras para rede neural artificial, e MongoDB para armazenamento de mensagens e intents.
* **Base de Conhecimento:** Estruturada no arquivo `intents.json` e MongoDB contendo `tag`, `patterns` (exemplos de entrada), `responses` (respostas estáticas pré-redigidas) e variáveis `context_set`/`context_filter` para controle elementar de fluxo.
* **Topologia e Hiperparâmetros da Rede Neural Sequencial (Keras):**
  - Modelo: `Sequential()` multicamadas supervisionado;
  - Camada de Entrada: `Dense(128, activation='relu', input_shape=(len(train_x[0]),))`;
  - Regularização 1: `Dropout(0.5)`;
  - Camada Oculta: `Dense(64, activation='relu')`;
  - Regularização 2: `Dropout(0.5)`;
  - Camada de Saída: `Dense(len(train_y[0]), activation='softmax')`;
  - Otimizador: `SGD(learning_rate=0.01, momentum=0.0, nesterov=False)`;
  - Função de Perda: `categorical_crossentropy`; métrica: `['accuracy']`;
  - Treinamento: 1.000 épocas (`epochs=1000`) com tamanho de lote de 5 amostras (`batch_size=5`).
* **Painel Administrativo:** Desenvolvido em Flask/HTML/CSS/JS, contendo telas para inclusão de intents, listagem dos dados de treinamento, visualização de mensagens não respondidas enviadas por usuários e botão para disparo de novo ciclo de retreinamento da rede neural.

#### C. Resultados Apresentados (Pág. Doc. 38, 45–53 / Pág. PDF 40, 47–55):
* **Convergência da Rede Neural (Log do Treino):**
  - Época 997: `loss: 0.4415 - accuracy: 0.7121`;
  - Época 998: `loss: 0.4059 - accuracy: 0.8182`;
  - Época 999: `loss: 0.4047 - accuracy: 0.7879`;
  - Época 1000: `loss: 0.4516 - accuracy: 0.8182` (**acurácia final de 81,82%** no treino).
* **Validação Empírica (13 Testes de Conversação nos Quadros 3 a 15):**
  - *Bloco Autoral (Quadros 3 a 7):* Respondeu satisfatoriamente a dúvidas baseadas nos Editais nº 83/2022, 84/2022 e 03/2022 (cursos ofertados, regra de que apenas a última inscrição é válida, requisito de renda inferior a 1,5 salário mínimo para assistência estudantil, 5 tipos de auxílios e trâmite interno pelo serviço social);
  - *Bloco da Comunidade via WhatsApp (Quadros 8 a 15):* Respondeu horários de aulas noturnas e matutinas (07h às 12h20), link do edital (`ifes.edu.br/ps2023`), procedimentos de isenção, gratuidade dos cursos e valores das taxas (R$ 85,00 para cursos integrados e R$ 65,00 para concomitantes/subsequentes);
  - *Desempenho Frente a Humanos (Quadros 14 e 15):* O Yuri respondeu com precisão e forneceu links diretos para dúvidas sobre a lista de contemplados no auxílio e valor do auxílio alimentação (R$ 200,00) que haviam sido deixadas sem resposta pela equipe humana no WhatsApp institucional.

#### D. Limitações Declaradas e Epistemológicas (Pág. Doc. 52–53 / Pág. PDF 54–55):
* **Respostas Estáticas Pré-Fabricadas:** Respostas pré-redigidas fixadas no JSON; não possui capacidade de geração livre ou contextualizada;
* **Fragilidade a Variações Sintáticas:** Sentenças que fujam substancialmente dos padrões treinados falham na classificação e caem como mensagens não respondidas;
* **Gargalo de Manutenção Operacional:** Qualquer nova diretriz ou edital exige cadastramento manual de novos pares pergunta-resposta no painel e retreinamento completo de 1.000 épocas da rede neural;
* **Ausência de Avaliação Estatística em Corpus Desacoplado:** Não foram calculadas métricas estatísticas formais (Precisão, Revocação e F1-Score) em partição cega de teste;
* **Desconexão com Sistemas Corporativos (SUAP / Q-Acadêmico):** O sistema opera em anonimato total; não consulta dados de matrícula ou situação acadêmica;
* **Incapacidade de Geração de Documentos Formais:** O agente emite apenas textos curtos de chat; não confecciona requerimentos formais nem valida conformidade documental.

#### E. Trabalhos Futuros Literais (Pág. Doc. 53 / Pág. PDF 55):
> *"Como sugestão para trabalhos futuros, sugere-se o aperfeiçoamento do Yuri, por meio da ampliação da sua base de dados, de modo que sejam atendidas outras áreas em que o Ifes - Campus Cachoeiro de Itapemirim atua, tais como **assuntos da Coordenadoria de Registros Acadêmicos, dúvidas sobre o Regulamento de Organização Didática e Resoluções do Conselho Superior**, questões administrativas, dentre outras."*

---

### TR-03: Neves (2024) — CampusHubAI (UFRN)

* **Arquivo Original:** `CampusHubAI Uma integração inovadora do aluno à universidade com GenAI.pdf` (51 páginas).
* **Referência ABNT:** NEVES, Christopher Matheus Florencio Ramos. *CampusHubAI: uma integração inovadora do aluno à universidade com GenAI*. 2024. 51 f. Monografia (Bacharelado em Ciências e Tecnologia com Ênfase em Computação Aplicada) — Universidade Federal do Rio Grande do Norte, Natal, 08 de Agosto de 2024.
* **Orientador:** Prof. Dr. Marcelo Borges Nogueira. **Examinadores:** Prof. Dr. Diego Rodrigo Cabral Silva (UFRN) e Prof. Dr. Marconi Camara Rodrigues (UFRN).

#### A. Resumo e Problema (Pág. Doc. 8, 13 / Pág. PDF 8, 13):
* **Fragmentação e barreiras na comunicação acadêmica:** Dificuldade de estudantes em compreender normas institucionais e em navegar nos sistemas acadêmicos corporativos (SIGAA), sobrecarregando secretarias e inibindo alunos introspectivos.
* **Objetivo Geral (p. 14 doc / p. 14 PDF):** Apresentar uma proposta de arquitetura para o assistente acadêmico CampusHubAI, unindo IA Generativa (GenAI) e RAG para mediar consultas em linguagem natural a documentos públicos (regulamentos e resoluções) e dados privados do vínculo discente (histórico, notas, bolsas e calendário) conectados ao SIGAA.

#### B. Metodologia e Arquitetura (Pág. Doc. 30–41 / Pág. PDF 30–41):
* **Runtime de Alto Desempenho:** JavaScript com **Bun**, justificado pelo menor consumo de memória e maior *throughput* frente ao Python/FastAPI;
* **Framework de API Interna:** **Elysia**;
* **Mensageria e Controle de Vazão:** **RabbitMQ (RMQ)** para controle de *throttling*, evitando picos de carga nos servidores internos;
* **Banco de Vetores Híbrido:** **DataStax AstraDB** (armazenamento *serverless* que unifica dados relacionais convencionais e vetores densos na mesma base para reduzir latência);
* **Orquestrador de IA e Modelos:** **LangChain JS** conectado ao Google Vertex AI e Anthropic (**Claude 3.5 Sonnet**, Gemini 1.5 Pro e Llama 3.1);
* **Frontend:** Framework **Nuxt (Vue.js)** com motor **Nitro** e conexões persistentes via **WebSocket** para áudio e texto.

#### C. Resultados Apresentados (Pág. Doc. 41–44 / Pág. PDF 41–44):
* **Natureza da Pesquisa:** Especificação arquitetural de engenharia de software e modelagem conceitual de microsserviços.
* **Teste Comparativo Preliminar de Prova de Conceito (Artigo 68 - Estágio na UFRN):**
  - *Condição 1 (Sem RAG, Figura 7):* Claude 3.5 Sonnet respondeu de forma vaga e incorreta sobre a regra da UFRN, comprovando que o modelo não memoriza resoluções locais;
  - *Condição 2 (Com RAG, Figura 8):* Ao injetar o texto do Artigo 68 da Resolução nº 016/2023-CONSEPE, o modelo gerou a resposta precisa em conformidade com o regulamento (*"O estágio obrigatório poderá iniciar antes do início do período letivo..."*).

#### D. Limitações Declaradas (Pág. Doc. 48–50 / Pág. PDF 48–50):
* **Ausência de Conectores Funcionais Concluídos:** A integração com a API do SIGAA permaneceu no nível de especificação de requisitos; não foram desenvolvidos os adaptadores de dados em tempo real;
* **Ausência de Avaliação Estatística em Produção:** O estudo não conduziu testes quantitativos controlados em lote nem avaliou métricas estatísticas formais perante um grupo representativo de discentes.

#### E. Trabalhos Futuros Literais (Pág. Doc. 48–50 / Pág. PDF 48–50):
> *"Como trabalhos futuros decorrentes da proposta apresentada: 1) o desenvolvimento efetivo dos conectores com a API do SIGAA para obtenção de dados em tempo real; 2) implementação da interface móvel nativa com suporte a voz; 3) realização de testes sistemáticos de acurácia com discentes voluntários; e 4) auditoria de segurança contra vazamentos de dados e mitigação de vieses algorítmicos."*

---

### TR-04: Oliveira (2025) — PLUTO (UFAL Arapiraca)

* **Arquivo Original:** `PLUTO um sistema de chatbot que utiliza IA e a abordagem RAG para responder dúvidas sobre o SIGAA.pdf` (75 páginas).
* **Referência ABNT:** OLIVEIRA, Enrique Santos de. *PLUTO: um sistema de chatbot que utiliza IA e a abordagem RAG para responder dúvidas sobre o SIGAA*. 2025. 75 f. Trabalho de Conclusão de Curso (Bacharelado em Ciência da Computação) — Universidade Federal de Alagoas, Arapiraca, 14 de Maio de 2025.
* **Orientador:** Prof. Dr. Rodolfo Carneiro Cavalcante. **Examinadores:** Prof. Dr. Tércio de Morais Sampaio Silva (UFAL) e Prof. Dr. Patrick Henrique da Silva Brito (UFAL).

#### A. Resumo e Problema (Pág. Doc. 6, 11–12 / Pág. PDF 6, 13–14):
* **Complexidade e interface pouco intuitiva:** Estudantes e docentes da UFAL enfrentam barreiras operacionais decorrentes da proliferação de menus/submenus do SIGAA, gerando sobrecarga contínua nos setores de atendimento com dúvidas repetitivas de matrícula, trancamento e documentos.
* **Objetivo Geral (p. 12 doc / p. 14 PDF):** Desenvolver o sistema PLUTO, composto por um chatbot inteligente com IA e RAG para resolução autônoma de dúvidas do SIGAA e um painel administrativo com controle de acesso (RBAC/ABAC) para gestão da base documental.

#### B. Metodologia e Arquitetura (Pág. Doc. 29–40 / Pág. PDF 31–42):
* **Aplicação Web Full-Stack:** Next.js (Server Components e *Route Handlers*), React e TypeScript;
* **Autenticação e Gestão de Permissões:** Plataforma Clerk com RBAC (*Role-Based Access Control*) e ABAC (*Attribute-Based Access Control*);
* **Persistência Relacional e Vetorial Unificada:** **PostgreSQL** com a extensão **`pgvector`**, eliminando a necessidade de bancos vetoriais dedicados;
* **Pipeline RAG e Modelos OpenAI:** Framework **LangChain**, embeddings `text-embedding-3-small` e modelo gerador `GPT-4o-mini`;
* **Base de Conhecimento:** Documento de **42 páginas** compilando tutoriais, manuais operacionais e FAQs oficiais do SIGAA.

#### C. Resultados Apresentados (Pág. Doc. 61–68 / Pág. PDF 63–70):
* **Validação Qualitativa com 15 Perguntas Centrais (Quadro 2, p. 62–67 doc / p. 64–69 PDF):**
  - **14 das 15 perguntas receberam nota máxima 10 (93,33%)** pelo alinhamento exato aos manuais oficiais;
  - Apenas 1 pergunta obteve nota 8,0 (questão sobre solicitação de bolsas auxílio, devido à fragmentação de embeddings entre dois *chunks* distintos);
  - **Média Global de Desempenho:** **9,87 / 10**.
* **Custos Operacionais e Viabilidade (p. 67–68 doc / p. 69–70 PDF):**
  - Processamento do documento de 42 páginas + geração das 15 respostas: **US$ 0,01** (~R$ 0,05);
  - Custo isolado das 15 respostas: **US$ 0,009** (menos de cinco centavos de real);
  - Projeção de 1.000 respostas diárias custaria aproximadamente **R$ 3,47 por dia**.

#### D. Limitações Declaradas (Pág. Doc. 69–70 / Pág. PDF 71–72):
* **Dependência de Serviços Proprietários Pagos:** APIs da OpenAI (GPT-4o-mini e embeddings), gerando entraves burocráticos de faturamento em universidades públicas;
* **Dependência de Gestão Manual:** A base exige atualização humana contínua por administradores à medida que o SIGAA evolui;
* **Atuação como Consultor Estático de Telas:** O sistema ensina "onde clicar", mas **não consulta o prontuário do discente no banco transacional do SIGAA e não afere se o aluno cumpre os requisitos normativos** de matrícula ou trancamento.

#### E. Trabalhos Futuros Literais (Pág. Doc. 70–71 / Pág. PDF 72–73):
> *"5.2 Trabalhos Futuros:  
> • **Implementação de técnicas avançadas de RAG:** Uma abordagem promissora para melhorar o desempenho do chatbot é a utilização do **re-rank de embeddings**, uma técnica de pós-recuperação que permite reorganizar os trechos recuperados e priorizar os mais relevantes no prompt [...], evitando sobrecarga nos LLMs (citando Gao et al., 2024);  
> • **Mecanismo de cache de respostas:** reduzir o custo operacional e responder dúvidas repetitivas com maior rapidez;  
> • **Modelos locais de código aberto:** mitigar a dependência da OpenAI e adotar modelos open-source em infraestrutura própria por soberania e privacidade de dados;  
> • **Expansão dos formatos de documentos aceitos para DOCX, PPTX e HTML.**"*

---

### TR-05: Cabral (2025) — Chatbot de Regulamentos (UFRN)

* **Arquivo Original:** `Chatbot Inteligente para Acesso a Regulamentos Acadêmicos Um Sistema de Recuperação de Informações Baseado em RAG.pdf` (58 páginas).
* **Referência ABNT:** CABRAL, João Pedro Freire. *Chatbot inteligente para acesso a regulamentos acadêmicos: um sistema de recuperação de informações baseado em RAG*. 2025. 58 f. Trabalho de Conclusão de Curso (Bacharelado em Engenharia de Computação) — Universidade Federal do Rio Grande do Norte, Natal, 21 de Janeiro de 2025.
* **Orientador:** Prof. Dr. Jean Mario Moreira de Lima. **Examinadores:** Prof. Dr. André Morais Gurgel (UFRN) e Prof. Dr. Sérgio Natan Silva (UFCG).

#### A. Resumo e Problema (Pág. Doc. 6, 12–15 / Pág. PDF 7, 13–16):
* **Extensão e complexidade normativa:** Dificuldade de estudantes e servidores em interpretar resoluções acadêmicas extensas e densas, agravada pelo risco de desinformação em consultas a normas revogadas.
* **Objetivo Geral (p. 17 doc / p. 18 PDF):** Desenvolver um chatbot baseado em LLMs e RAG para facilitar a consulta ao Regulamento dos Cursos Regulares de Graduação da UFRN, promovendo acessibilidade e precisão factual.

#### B. Metodologia e Arquitetura (Pág. Doc. 30–49 / Pág. PDF 31–50):
* **Infraestrutura Serverless AWS:** API Gateway, AWS Lambda (Python), Amazon DynamoDB (logs e feedbacks), GitHub Actions (CI/CD) e Amazon Bedrock.
* **Banco Vetorial e Embeddings:** **Qdrant** (similaridade de cosseno) com embeddings vetoriais gerados pelo modelo **Titan Text Embedding** da AWS.
* **Segmentação Semântica por Artigo:** O Regulamento de Graduação da UFRN (Resolução nº 171/2013-CONSEPE) foi segmentado em **339 documentos individuais** (um para cada artigo), enriquecidos com metadados hierárquicos (*Título, Capítulo, Seção, Subseção, Artigo*).
* **Dataset de Avaliação RAGAS:** 297 pares iniciais gerados com GPT-4o-mini e traduzidos para português; curadoria manual consolidando **112 pares de teste validados**.
* **Recuperação e Roteamento:** Roteador semântico personalizado (`SemanticRouter`) no Qdrant; comparação empírica de *Multi-Query*, *HyDE* e *Reranking*.
* **Modelos Generativos e Reranker:** **Amazon Rerank 1.0** e modelos da família **Amazon Nova** (**Nova Micro** e **Nova Lite**).
* **Interface com Usuário:** Bot no **Telegram** via webhook integrado ao API Gateway.

#### C. Resultados Apresentados (Tabela 2, Pág. Doc. 51–52 / Pág. PDF 52–53):
* **Avaliação do Pipeline RAG com Reranker e Nova Micro (112 pares de teste):**
  - Para $k=20$: Relevância = 0,9455 | **Fidelidade (*Faithfulness*) = 0,8803 (Maior)** | Latência = 1,887 s | Tokens de saída = 183;
  - Para $k=30$: Relevância = 0,9451 | Fidelidade = 0,8795 | Latência = 1,918 s | Tokens de saída = 183;
  - Para $k=50$: Relevância = 0,9397 | Fidelidade = 0,8710 | Latência = 1,983 s | Tokens de saída = 190;
  - Para $k=100$: **Relevância = 0,9518 (Maior)** | Fidelidade = 0,8765 | Latência = 1,838 s | Tokens de saída = 183.
* **Desempenho Operacional em Produção no Telegram (20 perguntas reais):**
  - Consumo médio de memória no AWS Lambda: **241 MB**;
  - Tempo médio de ponta a ponta (Telegram $\rightarrow$ Lambda $\rightarrow$ Qdrant $\rightarrow$ Bedrock $\rightarrow$ Telegram): **4.586 ms** (~4,59s).
* **Comportamento das Técnicas de Recuperação:**
  - *Segmentação Semântica:* Superior à divisão recursiva de caracteres por manter a unidade jurídica do artigo (p. 50 doc / p. 51 PDF);
  - *HyDE e Multi-Query:* Mostraram-se ineficazes no domínio normativo universitário (p. 50–51 doc / p. 51–52 PDF);
  - *Reranking (Amazon Rerank 1.0):* Técnica decisiva para filtrar ruídos e elevar a fidelidade factual para 88%.

#### D. Limitações Declaradas (Pág. Doc. 51, 54–55 / Pág. PDF 52, 55–56):
* **Custos na AWS:** Custos adicionais de fragmentação no Bedrock quando consultas ultrapassam 100 blocos ou 512 tokens;
* **Dependência de Curadoria Manual:** Necessidade de intervenção humana para corrigir o dataset sintético gerado pelo RAGAS;
* **Atuação Normativa Abstrata:** O sistema opera sobre regras gerais em tese, **não acessando a base transacional do estudante no SIGAA** para verificar se o consulente cumpre os requisitos fáticos do regulamento.

#### E. Trabalhos Futuros Literais (Pág. Doc. 55 / Pág. PDF 56):
> *"Como trabalhos futuros, sugere-se a expansão para múltiplos regulamentos da pós-graduação e extensão, além da investigação de mecanismos para integração com sistemas de informação institucionais e o refinamento da recuperação diante de consultas muito curtas."*

---

### TR-06: Honorato e Alves (2026) — MINERVA (IFPB Campina Grande)

* **Arquivo Original:** `MINERVA ASSISTENTE VIRTUAL DE APOIO A COORDENAÇÕES DE CURSO.pdf` (66 páginas).
* **Referência ABNT:** HONORATO, Thiago Matheus; ALVES, Eduardo Nogueira. *MINERVA: assistente virtual de apoio a coordenações de curso*. 2026. 66 f. Trabalho de Conclusão de Curso (Bacharelado em Engenharia de Computação) — Instituto Federal da Paraíba, Campina Grande, 2026.
* **Orientador:** Prof. Me. Igor Barbosa da Costa.

#### A. Resumo e Problema (Pág. Doc. 1–3, 7 / Pág. PDF 7, 13–15):
* **Sobrecarga das coordenações:** Atendimentos manuais repetitivos sobre aproveitamento de disciplinas, trancamento de matrícula, TCC, estágio e horários acadêmicos.
* **Questão de Pesquisa Literal (p. 2 do doc / p. 14 do PDF):**
  > *"Como um assistente virtual baseado em técnicas de Retrieval-Augmented Generation (RAG) pode apoiar a coordenação de curso na gestão de dúvidas acadêmicas recorrentes e na centralização de informações institucionais?"*

#### B. Metodologia e Arquitetura (Pág. Doc. 15–18, 25–40 / Pág. PDF 27–30, 37–52):
* **Linguagem e Framework:** Python e microframework Flask.
* **Pipeline de IA:** Orquestração com **LangChain**, banco vetorial local **FAISS**, modelos da família **Google Gemini** (**Gemini 2.5 Flash** para geração e `models/embedding-001` para vetorização semântica).
* **Conector Complementar:** **Google Sheets API** para consulta em tempo real a planilhas com avisos dinâmicos e FAQs mantidas pela coordenação no Google Drive.
* **Interfaces de Mensageria:** **WhatsApp** (biblioteca de automação `wppconnect`) e bot dedicado no **Discord** (API nativa).
* **Bases de Conhecimento:** Projeto Pedagógico do Curso (PPC de Engenharia de Computação) e Normas Didáticas do Ensino Superior do IFPB em formato PDF.

#### C. Resultados Apresentados (Pág. Doc. 24–25, 45–48 / Pág. PDF 36–37, 57–60):
* **Testes Internos com 100 Perguntas (Tabela 4.1, p. 24 do doc / p. 36 do PDF):**
  - Respostas corretas baseadas nos documentos (RAG em PDF): **62%**;
  - Respostas corretas via planilha administrativa (Google Sheets): **18%**;
  - Perguntas sem resposta na base institucional (ausência de dados): **20%**;
  - **Taxa Total de Respostas Corretas:** **80%** (na Tabela 4.1; no Resumo do trabalho é sintetizado o valor consolidado de 76%);
  - **Latência de Resposta:** Tempo médio de **5,5 segundos** (mínimo de 3,0s e máximo de 8,0s).
* **Avaliação de Campo no Discord com 10 Discentes (Tabela 4.3, p. 25 do doc / p. 37 do PDF):**
  - Distribuição das notas de qualidade (0 a 10): Nota 8 (50%), Nota 9 (30%), Nota 10 (10%), Nota 5 (10%);
  - **Média Global de Satisfação Discente:** **8,3 / 10**.

#### D. Limitações Declaradas (Pág. Doc. 27–28, 48 / Pág. PDF 39–40, 60):
* **Dependência humana contínua:** A base de planilhas depende de atualização manual ininterrupta por servidores da coordenação;
* **Inexistência de dados do usuário:** O assistente opera como consultor estático, sem saber a identidade do aluno nem verificar notas, faltas, histórico escolar ou situação de matrícula no sistema corporativo;
* **Sensibilidade a perguntas genéricas:** Consultas sem contexto específico geram respostas vagas ou falha de localização no FAISS;
* **Riscos com LGPD no WhatsApp:** Dependência de bibliotecas não oficiais de automação do WhatsApp comercial.

#### E. Trabalhos Futuros Literais (Pág. Doc. 49 / Pág. PDF 61):
> *"5.1 Trabalhos Futuros:  
> • **Integração com o HIFPB:** aprimorar o assistente **conectando-o diretamente ao sistema acadêmico do campus**, permitindo que o bot responda dúvidas específicas sobre horários, professores, componentes curriculares, **matrícula** e informações atualizadas da grade curricular.  
> • **Sistema de Notificações Automáticas utilizando o Calendário Acadêmico:** permitir que o bot envie alertas sobre matrículas abertas, prazos institucionais e lançamento de novos editais, aumentando o engajamento e a utilidade prática do sistema.  
> • **Validação Automática de Certificados por Arquivo:** implementar um módulo capaz de receber arquivos de certificados enviados pelos usuários e validá-los automaticamente..."*

---

## 2. Trabalhos Nacionais Complementares em IFEs e Universidades

### TC-01: Artur Freire (2024) — IFPBBOT (IFPB Cajazeiras)
* **Arquivo:** `IFPBbot um chatbot acadêmico.pdf` (54 páginas).
* **Citação Central sobre o SUAP (Pág. Doc. 12–13 / Pág. PDF 17–18):**
  > *"Ainda que o SUAP possua uma boa aceitação [...] o sistema pode se beneficiar de uma ferramenta suplementar para o acesso a informações mais simples de forma rápida e eficiente, sem a necessidade do uso de uma plataforma web para navegação, o que muitas vezes exige múltiplos passos dos estudantes."*
* **Limitação:** Solução baseada em Dialogflow e WhatsApp que apenas envia fluxogramas estáticos em formato de imagem; não realiza requisições à API do SUAP.

### TC-02: Vinícius Facin da Silva (2025) — Assistente de Coordenação (UFSC Blumenau)
* **Arquivo:** `Assistente virtual para coordenador de curso...pdf` (71 páginas).
* **Foco e Metodologia:** RAG híbrido com modelos locais (*Llama-3.1-8B-Instruct* vs. *Mistral-7B-Instruct-v0.3*) utilizando FAISS e BM25 para suporte à coordenação de Engenharia.
* **Resultados e Limitações (Pág. Doc. 63–65 / Pág. PDF 64–66):** Avaliou 20 questões automatizadas. O Llama-3.1-8B obteve acurácia média de 0,31. Limitação declarada: amostra reduzida (20 questões) e foco exclusivo em perguntas frequentes estáticas da coordenação, sem acesso ao banco da UFSC.

### TC-03: Wesley Souza et al. (2024/2025) — IFBot com RAG (IFFluminense)
* **Arquivo:** `Assistente Virtual Inteligente para Instituições Educacionais Aplicação da Técnica RAG no IFBot.pdf` (8 páginas, Anais da SBC).
* **Relevância:** Propõe o uso de RAG (citando formalmente **Lewis et al., 2020**) sobre documentos públicos do IFF, discutindo os impactos da **LGPD** e o tratamento ético de dados discentes.

### TC-04: Jacione Borges de Souza (2024) — Gestão Documental e LGPD no SUAP (UFRN/IFRN)
* **Arquivo:** `GESTÃO DA INFORMAÇÃO TRATAMENTO DE DOCUMENTOS.pdf` (143 páginas, Mestrado Profissional).
* **Diagnóstico Empírico no SUAP (Pág. Doc. Resumo, 8, 73–76 / Pág. PDF 8, 74–77):**
  > *"O Relatório Técnico analisa a aplicação da LGPD na produção de documentos no SUAP [...]. Constatou-se a presença de dados pessoais (CPF, nome, endereço) em documentos públicos, alternâncias indevidas na classificação de sigilo e ausência de padronização nas minutas criadas livremente pelos usuários."*
* **Importância Capital:** Comprova com dados reais de 2019 a 2024 que a criação manual despadronizada de requerimentos e processos no SUAP gera riscos jurídicos severos, justificando a automação com validação de conformidade.

### TC-05: Raquel Gomes Welter et al. (2023) — Auxílio Estudantil (IFC Camboriú)
* **Arquivo:** `DESENVOLVIMENTO E IMPLEMENTAÇÃO DE UMA FERRAMENTA AUTOMATIZADA PARA AUXILIAR NAS INSCRIÇÕES DO AUXÍLIO ESTUDANTIL.pdf` (5 páginas).
* **Evidência Institucional (Pág. PDF 2):** Registra relatos empíricos de estudantes e servidores indicando que o principal motivo de indeferimento de pedidos estudantis em Institutos Federais é o preenchimento inadequado e a ausência da documentação comprobatória exigida em regulamento.

### TC-06: Paulo A. Sabaini et al. (2022/2025) — IFBot e Assistente Soberano (IFES/IFPA)
* **Arquivo:** `Inteligência artificial na educação aplicação prática de um assistente virtual inteligente em instituições públicas de ensino.pdf` (18 páginas).
* **Diagnóstico de Dados em IFEs (Pág. PDF 2):** Revela a dispersão massiva da informação em Institutos Federais: o campus Serra do IFES possui sozinho mais de 3.200 páginas web e 1.500 PDFs, totalizando 37.900 documentos em todo o IFES. Defende assistentes abertos e institucionais frente a ferramentas comerciais fechadas.

### TC-07: William Costa de Souza (2026) — Flaychat (IFRN Nova Cruz)
* **Arquivo:** `TCC-WILLIAM COSTA DE SOUZA.pdf` (60 páginas).
* **Foco:** Avaliação dos desafios de interação, frustrações de usuários e falhas conversacionais no atendimento automatizado do IFRN.
