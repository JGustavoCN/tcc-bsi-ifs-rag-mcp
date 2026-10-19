# Ficha de Leitura Crítica e Analítica: Chatbot Yuri (Silva, 2022)

> **Arquivo Original Auditado:** [`resources/references/trabalhos relacionados/CHATBOT COMO FERRAMENTA PARA FACILITAR O ACESSO A INFORMAÇÕES DAS INSTITUIÇÕES FEDERAIS DE ENSINO UM ESTUDO DE CASO NO INSTITUTO FEDERAL DO ESPÍRITO SANTO - CAMPUS CACHOEIRO DE ITAPEMIRIM.pdf`](../references/trabalhos%20relacionados/CHATBOT%20COMO%20FERRAMENTA%20PARA%20FACILITAR%20O%20ACESSO%20A%20INFORMAÇÕES%20DAS%20INSTITUIÇÕES%20FEDERAIS%20DE%20ENSINO%20UM%20ESTUDO%20DE%20CASO%20NO%20INSTITUTO%20FEDERAL%20DO%20ESPÍRITO%20SANTO%20-%20CAMPUS%20CACHOEIRO%20DE%20ITAPEMIRIM.pdf) (58 páginas).  
> **Grau Acadêmico:** Trabalho de Conclusão de Curso (Bacharelado em Sistemas de Informação) — Instituto Federal do Espírito Santo (IFES), Campus Cachoeiro de Itapemirim, Aprovado em 14 de Dezembro de 2022 (Folha de Aprovação Nº 12/2022 - CAI-CCTI).  
> **Finalidade:** Auditoria analítica aprofundada para sustentação metodológica da Seção 2.5 do TCC, respondendo aos 38 critérios do checklist de leitura e confrontando com os 5 eixos de investigação (RAG + MCP + TCD).

---

## 1. Identificação do Trabalho

* **Título Completo:** Chatbot como ferramenta para facilitar o acesso a informações das Instituições Federais de Ensino: um estudo de caso no Instituto Federal do Espírito Santo - campus Cachoeiro de Itapemirim
* **Autor:** Mario Henrique da Silva
* **Orientador:** Prof. Dr. Eros Estevão de Moura
* **Comissão Examinadora:** Prof. Dr. Eros Estevão de Moura (Presidente/Orientador - IFES) e docentes avaliadores da Coordenadoria do Curso Técnico em Informática / Bacharelado em Sistemas de Informação
* **Data da Aprovação:** 14 de Dezembro de 2022
* **Tipo de Publicação:** Trabalho de Conclusão de Curso (TCC de Graduação, 56 f. / 58 páginas no PDF)
* **Instituição:** Instituto Federal de Educação, Ciência e Tecnologia do Espírito Santo (IFES), Campus Cachoeiro de Itapemirim
* **Código de Catalogação (Ficha Catalográfica da Biblioteca):** CDD: 005.1 | CRB-ES nº 640 | Classificação S586c
* **Localização no Acervo:** `resources/references/trabalhos relacionados/CHATBOT COMO FERRAMENTA PARA FACILITAR O ACESSO A INFORMAÇÕES DAS INSTITUIÇÕES FEDERAIS DE ENSINO UM ESTUDO DE CASO NO INSTITUTO FEDERAL DO ESPÍRITO SANTO - CAMPUS CACHOEIRO DE ITAPEMIRIM.pdf`

---

## 2. Problema, Objetivo e Contribuição

### A. Problema Investigado (Pág. Doc. 12–14 / Pág. PDF 14–16)
* **Barreiras no Acesso à Informação e Vagas Não Preenchidas:** Sobrecarga dos canais de atendimento e desinformação da comunidade interna e externa do IFES sobre Editais de Processos Seletivos, culminando no não preenchimento de vagas públicas ofertadas nos últimos certames do campus;
* **Complexidade Regulatória e Dúvidas Repetitivas:** Processos de seleção regidos por múltiplos editais simultâneos (integrado, concomitante, subsequente) e regras socioeconômicas complexas geram volume massivo de dúvidas operacionais;
* **Desconhecimento da Política de Assistência Estudantil:** Discentes em situação de vulnerabilidade deixavam de ingressar ou de usufruir de auxílios essenciais para permanência (Decreto Federal nº 7.234/2010 e Resolução CS/IFES nº 19/2011) por desconhecimento dos prazos, tipos de bolsas e formulários socioeconômicos;
* **Canais Manuais Sobrecarregados e Mensagens Sem Resposta:** Sobrecarga no canal de WhatsApp institucional do campus, onde dúvidas cruciais de candidatos e estudantes permaneciam sem resposta tempestiva da equipe de servidores.

### B. Pergunta de Pesquisa Norteadora (Pág. Doc. 13 / Pág. PDF 15)
> *"Diante dessa problemática, como um estudo de caso, questiona-se: como o Ifes poderia aperfeiçoar sua forma de comunicação com o cidadão, de modo a atendê-lo 24 horas por dia, facilitando o acesso às informações disponíveis sobre processo seletivo e Política de Assistência Estudantil?"*

### C. Objetivo Geral (Pág. Doc. 14 / Pág. PDF 16)
Desenvolver uma solução tecnológica no formato de assistente virtual (**Chatbot Yuri**) baseada em inteligência artificial e processamento de linguagem natural, com a finalidade de facilitar o acesso contínuo (24/7) às informações relativas aos Processos Seletivos e ao Programa de Assistência Estudantil no Instituto Federal do Espírito Santo (IFES) - Campus Cachoeiro de Itapemirim.

### D. Objetivos Específicos Extraídos do Estudo
1. Mapear as principais dúvidas e regras institucionais a partir dos Editais de Seleção nº 83/2022 e nº 84/2022, do Edital de Assistência Estudantil nº 03/2022 e do histórico de mensagens recebidas no WhatsApp institucional;
2. Estruturar uma base de conhecimento baseada em intenções (*intents* em JSON/MongoDB), associando padrões de entrada (*patterns*) a respostas fixas pré-redigidas (*responses*);
3. Implementar rotinas de processamento de texto em português utilizando a biblioteca NLTK (tokenização, remoção de pontuação e stemmatização);
4. Construir e treinar uma rede neural artificial sequencial profunda em TensorFlow/Keras para classificação de intenções do usuário;
5. Desenvolver uma interface web responsiva e um painel administrativo com rotinas para inclusão contínua de novas intenções não atendidas e retreinamento do modelo;
6. Validar a acurácia do modelo de classificação e o comportamento conversacional através de testes com perguntas simuladas e perguntas reais da comunidade.

### E. Principal Contribuição Alegada pelo Autor (Pág. Doc. 39, 53 / Pág. PDF 41, 55)
A concepção, implementação prática e disponibilização em produção de uma ferramenta conversacional aberta (*open-source*) capaz de responder a dúvidas de candidatos e discentes 24 horas por dia, acompanhada de um painel administrativo de gestão que captura mensagens sem resposta para retreinamento incremental pela equipe institucional do IFES.

---

## 3. Metodologia, Arquitetura e Contexto

### A. Metodologia de Desenvolvimento e Engenharia da Base (Pág. Doc. 31–36 / Pág. PDF 33–38)
* **Fontes Normativas e Empíricas:**
  - Edital de Processo Seletivo IFES nº 83/2022;
  - Edital de Processo Seletivo IFES nº 84/2022;
  - Edital de Assistência Estudantil IFES nº 03/2022;
  - Resolução do Conselho Superior nº 19/2011 (Política de Assistência Estudantil do IFES);
  - Diálogos reais mantidos entre cidadãos e a Comissão de Processo Seletivo do IFES via WhatsApp.
* **Estrutura da Base de Intenções (`intents.json` e MongoDB):**
  - Cada intenção é representada por um objeto contendo: `tag` (rótulo identificador), `patterns` (frases de exemplo de entrada do usuário), `responses` (respostas institucionais pré-redigidas) e `context_set`/`context_filter` (variáveis para encadeamento simples de contexto conversacional).

### B. Pipeline de Processamento de Linguagem Natural (NLTK) (Pág. Doc. 36–37 / Pág. PDF 38–39)
1. **Tokenização:** Separação das sentenças em palavras e pontuações via módulo NLTK;
2. **Stemmatização (Radicalização):** Redução das palavras flexionadas em língua portuguesa para seus respectivos radicais morfológicos (ex.: `informações` $\rightarrow$ `informaçõ`, `concomitante` $\rightarrow$ `concomit`);
3. **Remoção de Pontuação e Normalização:** Conversão para minúsculas e descarte de caracteres especiais não informativos.

### C. Topologia da Rede Neural Artificial em TensorFlow / Keras (Pág. Doc. 37–38 / Pág. PDF 39–40)
O autor implementou um classificador multiclasse supervisionado baseado em Perceptron Multicamadas sequencial:
```python
def neural_network(train_x, train_y):
    model = Sequential()
    model.add(Dense(128, input_shape=(len(train_x[0]),), activation='relu'))
    model.add(Dropout(0.5))
    model.add(Dense(64, activation='relu'))
    model.add(Dropout(0.5))
    model.add(Dense(len(train_y[0]), activation='softmax'))

    sgd = SGD(learning_rate=0.01, momentum=0.0, nesterov=False, name="SGD")
    model.compile(loss='categorical_crossentropy', optimizer=sgd, metrics=['accuracy'])
    train = model.fit(np.array(train_x), np.array(train_y), epochs=1000, batch_size=5, verbose=1)
    model.save('src/utils/training/train_chatbot.h5', train)
```
* **Hiperparâmetros Identificados:**
  - Camada de Entrada: 128 neurônios com ativação ReLU;
  - Regularização 1: Dropout com taxa de 50% (0.5);
  - Camada Oculta: 64 neurônios com ativação ReLU;
  - Regularização 2: Dropout com taxa de 50% (0.5);
  - Camada de Saída: Neurônios equivalentes à quantidade de tags/classes (`len(train_y[0])`), função de ativação Softmax;
  - Otimizador: Gradiente Descendente Estocástico (SGD) com taxa de aprendizado $\eta = 0{,}01$, momento $0{,}0$ e sem aceleração Nesterov;
  - Função de Custo / Perda: Entropia Cruzada Categórica (`categorical_crossentropy`);
  - Épocas e Lote: 1.000 épocas de treinamento com tamanho de lote (*batch size*) igual a 5.

### D. Painel Administrativo e Gestão do Ciclo de Vida (Pág. Doc. 42–45 / Pág. PDF 44–47)
* Interface web em Flask/HTML/CSS/JS permitindo ao operador:
  1. Cadastrar e editar intenções e padrões de resposta;
  2. Visualizar as métricas dos dados de treinamento;
  3. Consultar as "mensagens não respondidas" (dúvidas de usuários não classificadas pelo modelo);
  4. Disparar o retreinamento do modelo TensorFlow via botão administrativo.

---

## 4. Resultados e Conclusões

### A. Desempenho no Treinamento da Rede Neural (Pág. Doc. 38 / Pág. PDF 40)
O log de treino do TensorFlow registrou a evolução da acurácia e perda ao longo das 1.000 épocas:
* **Época 997:** Perda (*loss*) = 0,4415 | Acurácia = 71,21%;
* **Época 998:** Perda (*loss*) = 0,4059 | Acurácia = 81,82%;
* **Época 999:** Perda (*loss*) = 0,4047 | Acurácia = 78,79%;
* **Época 1000 (Final):** Perda (*loss*) = 0,4516 | **Acurácia = 81,82%**.

### B. Avaliação Empírica: Testes de Conversação Tabulados (Pág. Doc. 45–52 / Pág. PDF 47–54)
A validação funcional do Yuri foi executada por meio de 13 testes de conversação estruturados e confrontados diretamente com respostas institucionais humanas dadas por servidores do IFES:
1. **Bloco de Perguntas Autorais (Quadros 3 a 7):**
   - *Teste 1 (Cursos ofertados):* O Yuri informou os níveis ofertados (técnicos integrados, concomitantes, graduação e pós-graduação);
   - *Teste 2 (Múltiplas inscrições):* O Yuri respondeu que apenas a última inscrição paga ou isenta é considerada válida;
   - *Teste 3 (Critérios de assistência estudantil):* O Yuri detalhou o requisito de renda familiar per capita inferior a 1,5 salário mínimo vigente e matrícula presencial;
   - *Teste 4 (Tipos de auxílio):* O Yuri listou corretamente os 5 tipos de auxílio (alimentação, material/uniforme, transporte, moradia e internet);
   - *Teste 5 (Como receber o auxílio):* O Yuri instruiu que a concessão depende de processo seletivo interno avaliado pelo serviço social do campus.
2. **Bloco de Perguntas Reais da Comunidade via WhatsApp (Quadros 8 a 15):**
   - *Testes 6 a 11:* O Yuri informou horários dos cursos noturnos (segunda a sexta), link para inscrição (`ifes.edu.br/ps2023`), horários das aulas matutinas (07h às 12h20), procedimentos e prazos para isenção da taxa de inscrição, confirmação de gratuidade dos cursos do IFES e valores das taxas (R$ 85,00 para integrados e R$ 65,00 para concomitantes/subsequentes);
   - *Testes 12 e 13 (Superação do canal humano):* Nas dúvidas sobre como conferir os contemplados na assistência estudantil e sobre o valor monetário do auxílio alimentação (R$ 200,00), a equipe de servidores do campus havia deixado as mensagens sem resposta no WhatsApp; em contrapartida, o Yuri forneceu a resposta precisa com link direto para o mural institucional.

### C. Conclusões dos Autores (Pág. Doc. 53 / Pág. PDF 55)
* O assistente virtual Yuri provou a viabilidade técnica do uso de inteligência artificial aberta para agilizar a comunicação institucional 24/7 nas Instituições Federais de Ensino;
* O sistema absorve com eficácia perguntas rotineiras de editais, demonstrando potencial para reduzir a sobrecarga de atendentes humanos e evitar que candidatos percam prazos ou vagas públicas.

---

## 5. Limitações e Trabalhos Futuros

### A. Limitações Declaradas e Epistemológicas do Estudo
1. **Arquitetura de Intenções Fechadas e Respostas Pré-Fabricadas:** As respostas emitidas pelo chatbot são moldes de texto estáticos (*canned responses*) previamente redigidos pelo administrador no JSON. O modelo atua unicamente como um classificador estatístico de texto, sem capacidade de raciocínio dinâmico, sintetização contextual ou adaptação de conteúdo;
2. **Vulnerabilidade a Variações Morfossintáticas:** Frases que divirjam moderadamente dos padrões cadastrados nos *patterns* resultam em erro de classificação ou caem na lista de mensagens não respondidas;
3. **Custo de Manutenção e Gargalo de Retreinamento Manual:** Qualquer alteração no edital, mudança de calendário, novo valor de auxílio ou nova dúvida exige que o administrador insira manualmente novos pares de *pattern/response* no painel e dispare uma nova rodada completa de treinamento de 1.000 épocas da rede neural;
4. **Ausência de Avaliação Estatística em Corpus Desacoplado:** O trabalho não avaliou o classificador por meio de métricas estatísticas formais em partição cega de teste (*test set*), tais como Precisão, Revocação e F1-Score ponderado, restringindo a avaliação aos 13 casos pontuais de conversação;
5. **Isolamento de Sistemas Corporativos Acadêmicos (SUAP / Q-Acadêmico):** O chatbot opera de maneira 100% anônima e desconectada dos bancos de dados acadêmicos. Não autentica estudantes, não consulta matrículas, coeficientes de rendimento ou históricos escolares;
6. **Incapacidade de Geração de Documentos Formais:** O Yuri é estritamente um informante conversacional; não preenche formulários, não redige justificativas e não confecciona minutas formais de requerimentos.

### B. Trabalhos Futuros Literais Indicados pelo Autor (Pág. Doc. 53 / Pág. PDF 55)
> *"Como sugestão para trabalhos futuros, sugere-se o aperfeiçoamento do Yuri, por meio da ampliação da sua base de dados, de modo que sejam atendidas outras áreas em que o Ifes - Campus Cachoeiro de Itapemirim atua, tais como assuntos da Coordenadoria de Registros Acadêmicos, dúvidas sobre o Regulamento de Organização Didática e Resoluções do Conselho Superior, questões administrativas, dentre outras."*

---

## 6. Confronto Detalhado com os 5 Eixos do seu TCC

```
                          AUDITORIA DO ESTUDO DE SILVA (2022)
  ┌───────────────────────────────────────────────┬────────────────────────────────────────────┐
  │ Eixo de Investigação do seu TCC               │ O que o Yuri (Silva, 2022) fez?            │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 1. Normas e Regulamentos Institucionais       │ Manual: editais pontuais convertidos em    │
  │    (ROD, Resoluções, Organização Didática)    │ intents estáticas em JSON/MongoDB.         │
  │                                               │ Apontou o ROD como trabalho futuro.        │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 2. Uso de Ferramentas Externas / Protocolo    │ Nenhuma ferramenta externa ou protocolo;   │
  │    MCP (Model Context Protocol)               │ arquitetura baseada em MLP sequencial      │
  │                                               │ fechada em Keras/TensorFlow.               │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 3. Integração com Dados Corporativos do Aluno │ Ausente: operação totalmente anônima, sem  │
  │    (SUAP, Situação de Matrícula, Histórico)   │ conexão com SUAP, Q-Acadêmico ou banco.    │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 4. Geração de Minutas Formais de Requerimento │ Não gera minutas nem documentos formais;   │
  │    (PDF/LaTeX) vs Chatbot Conversacional      │ emite apenas respostas curtas no widget.   │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 5. Desenho Experimental 2x2 e Avaliação por   │ Inexistente: validação qualitativa em 13   │
  │    Taxa de Conformidade Documental (TCD)      │ diálogos manuais; acurácia de treino (81%).│
  └───────────────────────────────────────────────┴────────────────────────────────────────────┘
```

### Detalhamento Dialético e Ponto de Ruptura Metodológica:

1. **Eixo 1 — Normas Institucionais (A passagem do JSON manual ao RAG semântico):**
   - *Silva (2022):* As normas foram manualmente recortadas pelo autor a partir de 3 editais de 2022 e cadastradas no arquivo `intents.json`. O próprio autor reconhece a fragilidade desse modelo ao propor como trabalho futuro a expansão para o **Regulamento de Organização Didática (ROD)** e **Resoluções do Conselho Superior**.
   - *Seu TCC:* Retoma a pesquisa exatamente no ponto deixado por Silva, mas rompe com o modelo de intents manuais: utiliza **RAG (*Retrieval-Augmented Generation*)** para indexar diretamente os PDFs das normativas institucionais (ROD e resoluções do IFS), eliminando a necessidade de redigir padrões textuais para cada novo artigo normativo.

2. **Eixo 2 e Eixo 3 — MCP e Contexto Corporativo Discente:**
   - *Silva (2022):* O chatbot não possui mecanismos de chamada a funções (*function calling*), APIs externas ou protocolo de contexto. Ele desconhece se o interlocutor é realmente um aluno matriculado ou qual o seu curso de origem.
   - *Seu TCC:* Implementa o **Model Context Protocol (MCP)** conectado à API corporativa do **SUAP**, permitindo ao agente recuperar em tempo de inferência o histórico, status de matrícula, cumprimento de prazos do calendário e pré-requisitos para a tramitação de solicitações discentes.

3. **Eixo 4 — Do Diálogo Informativo à Geração Conforme de Documentos:**
   - *Silva (2022):* Permanece limitado a sanar dúvidas no chat (ex.: responder "onde faço a inscrição?"). O aluno continua precisando preencher manualmente seus requerimentos e processos no balcão da secretaria.
   - *Seu TCC:* Atua como um assistente de redação e conformidade processual: redige a minuta formal do requerimento ou recurso em linguagem institucional estrita, embasando as justificativas nos artigos vigentes do ROD e nos dados comprovados do discente.

4. **Eixo 5 — Desenho Experimental Fatorial $2 \times 2$ e Métrica TCD:**
   - *Silva (2022):* Avaliou a acurácia global do treino da rede neural (81,82%) e analisou qualitativamente 13 conversas pontuais. Não houve grupo de controle, nem mensuração estatística cega de erros de conformidade.
   - *Seu TCC:* Executa um desenho experimental fatorial $2 \times 2$ (cruzando a presença/ausência de contexto normativo RAG e contexto discente MCP) e quantifica a eficácia do sistema através da métrica objetiva **Taxa de Conformidade do Documento (TCD)**, auditando o atendimento a todos os requisitos normativos.

---

## 7. Síntese das Três Perguntas Norteadoras

### 1. O que o trabalho investigou ou desenvolveu?
O trabalho investigou as dificuldades de comunicação institucional e desinformação sobre editais em Instituições Federais de Ensino e desenvolveu o **Chatbot Yuri**, um agente conversacional treinado com rede neural artificial sequencial profunda (TensorFlow/Keras) e processamento em linguagem natural (NLTK) integrado a um banco MongoDB e painel administrativo, voltado a responder dúvidas sobre processos seletivos e assistência estudantil no IFES Campus Cachoeiro de Itapemirim.

### 2. O que os autores descobriram e quais limitações reconheceram?
O autor demonstrou que o chatbot treinado atingiu acurácia de **81,82%** na época 1.000 e foi capaz de responder com sucesso a 13 diálogos de teste com perguntas reais do público e formuladas a partir dos editais, superando o canal de atendimento humano via WhatsApp em situações de sobrecarga. Como limitações, o estudo reconheceu que o assistente depende de um modelo de intenções fechadas e respostas estáticas, exigindo manutenção contínua e retreinamento manual de 1.000 épocas a cada novo edital publicado, além de não acessar o banco de dados corporativo dos estudantes.

### 3. Como esse trabalho se relaciona com o seu TCC e o que ainda precisa ser investigado?
O estudo de Silva (2022) é um trabalho correlato de referência por ter sido conduzido na Rede Federal de Educação Profissional e Tecnológica (IFES) e por formular expressamente a hipótese de que a inteligência artificial deve evoluir para cobrir os **assuntos da Coordenadoria de Registros Acadêmicos (CRA), o Regulamento de Organização Didática (ROD) e as Resoluções do Conselho Superior**. Permanece em aberto investigar: (1) a substituição de intenções manuais pré-treinadas por recuperação semântica automática de artigos do ROD via RAG; (2) a conexão com a base discente corporativa do SUAP via protocolo MCP; e (3) a geração assistida de minutas formais avaliadas por Taxa de Conformidade do Documento (TCD) em desenho experimental $2 \times 2$.

---

## 8. Evidências Literais Auditadas (Citações Exatas com Dupla Paginação)

* **Evidência 1 — Motivação e Questão de Pesquisa:**
  > *"Diante dessa problemática, como um estudo de caso, questiona-se: como o Ifes poderia aperfeiçoar sua forma de comunicação com o cidadão, de modo a atendê-lo 24 horas por dia, facilitando o acesso às informações disponíveis sobre processo seletivo e Política de Assistência Estudantil?"*  
  > *(Pág. Doc. 13 / Pág. PDF 15, Seção 1 — Introdução)*

* **Evidência 2 — Objetivo Geral do Chatbot Yuri:**
  > *"Dessa forma, buscando aperfeiçoar o atendimento nas instituições de ensino federal, o presente trabalho propõe o desenvolvimento de uma solução no formato de assistente virtual (chatbot), cuja função é facilitar o acesso às informações relativas aos Processos Seletivos, bem como às informações sobre o Programa de Assistência Estudantil."*  
  > *(Pág. Doc. 14 / Pág. PDF 16, Seção 1 — Introdução)*

* **Evidência 3 — Código da Arquitetura Neural em Keras:**
  > ```python
  > def neural_network (train_x , train_y):
  >     model = Sequential ()
  >     model.add(Dense(128 , input_shape = (len(train_x[0]) ,), activation = 'relu '))
  >     model.add(Dropout(0.5))
  >     model.add(Dense(64 , activation = 'relu '))
  >     model.add(Dropout(0.5))
  >     model.add(Dense(len(train_y[0]), activation = 'softmax '))
  >     sgd = SGD(learning_rate = 0.01 , momentum = 0.0, nesterov = False , name = "SGD")
  >     model.compile(loss='categorical_crossentropy ', optimizer=sgd , metrics = ['accuracy '])
  >     train = model.fit(np.array(train_x), np.array(train_y), epochs = 1000 , batch_size = 5, verbose = 1)
  >     model.save('src/utils/training/train_chatbot.h5', train)
  > ```  
  > *(Pág. Doc. 37 / Pág. PDF 39, Seção 3.4 — Treinamento do Chatbot)*

* **Evidência 4 — Log Final do Treinamento (Acurácia de 81,82%):**
  > *"Epoch 1000/1000 — 14/14 [==============================] - 0s 3ms/step - loss: 0.4516 - accuracy: 0.8182"*  
  > *(Pág. Doc. 38 / Pág. PDF 40, Seção 3.4 — Treinamento do Chatbot)*

* **Evidência 5 — Conclusão de Eficácia do Yuri nos Testes:**
  > *"A partir dos testes de conversação realizados, conclui-se que os objetivos pretendidos neste estudo foram alcançados, uma vez que o Yuri conseguiu manter um diálogo de conversa dentro do contexto, respondendo as principais dúvidas que foram identificadas nesta pesquisa. Desta forma, o assistente virtual Yuri mostra-se como uma solução tecnológica com potencial de utilização, de modo a aperfeiçoar o atendimento público prestado por Instituições Federais de Ensino."*  
  > *(Pág. Doc. 53 / Pág. PDF 55, Seção 5 — Considerações Finais)*

* **Evidência 6 — Trabalhos Futuros Literais (Conexão Direta com CRA, ROD e Resoluções):**
  > *"Como sugestão para trabalhos futuros, sugere-se o aperfeiçoamento do Yuri, por meio da ampliação da sua base de dados, de modo que sejam atendidas outras áreas em que o Ifes - Campus Cachoeiro de Itapemirim atua, tais como assuntos da Coordenadoria de Registros Acadêmicos, dúvidas sobre o Regulamento de Organização Didática e Resoluções do Conselho Superior, questões administrativas, dentre outras."*  
  > *(Pág. Doc. 53 / Pág. PDF 55, Seção 5 — Considerações Finais)*
