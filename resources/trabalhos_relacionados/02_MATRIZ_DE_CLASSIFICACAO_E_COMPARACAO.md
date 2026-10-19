# Matriz de Fichamento, Classificação e Comparação dos Trabalhos Correlatos

> **Projeto:** TCC — Bacharelado em Sistemas de Informação (IFS *Campus* Lagarto)  
> **Tema:** Assistente Conversacional Acadêmico Híbrido baseado em RAG e MCP para Suporte a Requerimentos Discentes e Integração ao SUAP  
> **Arquivo Associado:** [`resources/trabalhos_relacionados/01_EXTRACAO_E_EVIDENCIAS_LITERAIS.md`](./01_EXTRACAO_E_EVIDENCIAS_LITERAIS.md)  
> **Base Metodológica:** Lakatos & Marconi (2003) e Severino (2007)

---

## Sumário

- [Matriz de Fichamento, Classificação e Comparação dos Trabalhos Correlatos](#matriz-de-fichamento-classificação-e-comparação-dos-trabalhos-correlatos)
  - [Sumário](#sumário)
  - [1. Régua Formal de Classificação (5 Categorias)](#1-régua-formal-de-classificação-5-categorias)
  - [2. Matriz de Fichamento Sistemática dos 6 Estudos Centrais (10 Campos Padronizados)](#2-matriz-de-fichamento-sistemática-dos-6-estudos-centrais-10-campos-padronizados)
    - [TR-01: Feitoza (2021) — Cecílio (UFPB)](#tr-01-feitoza-2021--cecílio-ufpb)
    - [TR-02: Silva (2022) — Yuri (IFES Cachoeiro)](#tr-02-silva-2022--yuri-ifes-cachoeiro)
    - [TR-03: Neves (2024) — CampusHubAI (UFRN)](#tr-03-neves-2024--campushubai-ufrn)
    - [TR-04: Oliveira (2025) — PLUTO (UFAL Arapiraca)](#tr-04-oliveira-2025--pluto-ufal-arapiraca)
    - [TR-05: Cabral (2025) — Chatbot de Regulamentos (UFRN)](#tr-05-cabral-2025--chatbot-de-regulamentos-ufrn)
    - [TR-06: Honorato e Alves (2026) — MINERVA (IFPB Campina Grande)](#tr-06-honorato-e-alves-2026--minerva-ifpb-campina-grande)
  - [3. Diferenciação Epistemológica: Afirmação vs. Interpretação vs. Limite da Conclusão](#3-diferenciação-epistemológica-afirmação-vs-interpretação-vs-limite-da-conclusão)
  - [4. Auditoria dos 5 Eixos de Investigação Requisitados pelo TCC](#4-auditoria-dos-5-eixos-de-investigação-requisitados-pelo-tcc)
  - [5. Quadro Sinóptico Cruzado (Tabela Comparativa do LaTeX)](#5-quadro-sinóptico-cruzado-tabela-comparativa-do-latex)

---

## 1. Régua Formal de Classificação (5 Categorias)

Para evitar forçar conexões artificiais apenas porque um trabalho menciona inteligência artificial, adota-se a seguinte taxonomia estrita:

| Classificação | Quando Usar | Aplicação no Corpus de IFEs |
| :--- | :--- | :--- |
| **Diretamente relacionado** | O estudo investiga a mesma questão central ou atua com sobreposição direta de contexto institucional (IFEs/Universidades), regulamentos acadêmicos e arquiteturas de recuperação/integração. | Silva (2022), Oliveira (2025), Cabral (2025) e Honorato & Alves (2026). |
| **Parcialmente relacionado** | O estudo aborda apenas parte da proposta (ex.: modelagem conceitual de requisitos ou fluxos de secretaria) ou atua em contexto correlato sem avaliação empírica de software. | Feitoza (2021) e Neves (2024). |
| **Fora do escopo** | A proposta exige algo que o TCC não pretende estudar (ex.: diagnósticos médicos, assistentes financeiros, *e-commerce*, robótica física ou tutores inteligentes de ensino adaptativo). | Trabalhos genéricos de atendimento excluídos da Seção 2.5. |
| **Já investigado pelo estudo** | O autor sugere aprofundar um tema que o próprio trabalho já avaliou preliminarmente; é preciso identificar com precisão o que ainda falta demonstrar. | Cabral (2025) avaliou reordenação semântica e sugeriu múltiplos regulamentos; Oliveira (2025) avaliou FAQ do SIGAA e sugeriu re-ranking. |
| **Não verificável com as informações disponíveis** | A afirmação é vaga ou o documento não apresenta detalhes empíricos e metodológicos suficientes para estabelecer a correlação. | Descartada qualquer extrapolação não sustentada pelo PDF original auditado. |

---

## 2. Matriz de Fichamento Sistemática dos 6 Estudos Centrais (10 Campos Padronizados)

### TR-01: Feitoza (2021) — Cecílio (UFPB)

- **1. Identificação:** FEITOZA, Felipe Ramos. *Cecílio: um chatbot para automação do atendimento aos usuários em Instituições Federais de Ensino Superior*. 2021. 100 f. Dissertação (Mestrado Profissional em Gestão nas Organizações Aprendentes) — Universidade Federal da Paraíba, João Pessoa, 10 de Agosto de 2021. Orientador: Prof. Dr. Miguel Maurício Isoni. Chave: `feitoza2021`.
- **2. Problema e Objetivo:** Sobrecarga de atendimento presencial e telefônico na Secretaria Executiva do CCHLA/UFPB, gerando filas e atrasos em rotinas repetitivas, agravada pelo distanciamento da COVID-19; o objetivo foi mapear processos em BPMN e automatizar o atendimento inicial através do Chatbot Cecílio em árvores de decisão.
- **3. Método:** Modelagem de processos em BPMN (*Bizagi Modeler*), Diagrama de Ishikawa, Matriz GUT e seleção multicritério da plataforma comercial *no-code* **NEORON**; arquitetura conversacional orientada estritamente por **árvores de decisão e fluxos guiados por botões** (*guided dialog*), sem PLN neural probabilístico, com links de encaminhamento ao SIGAA.
- **4. Contexto e Dados:** Procedimentos operacionais, formulários de secretaria e FAQs de atendimento discente, docente e fornecedores do CCHLA/UFPB.
- **5. Resultados:** Formalização matemática de indicadores de desempenho simulados: Taxa de Retenção ($TR_t = 96,7\%$ para 6.000 atendimentos), Taxa de Acertos ($TA_t = 96,0\%$) e Taxa de Satisfação ($TS = 97,9\%$).
- **6. Limitações:** O fechamento físico da UFPB decorrente da COVID-19 inviabilizou a realização de testes empíricos de usabilidade com usuários reais nos laboratórios de informática (p. 81 do doc / p. 84 do PDF). Diálogos rígidos e dependência de intervenção humana em processos acadêmicos.
- **7. Trabalhos Futuros:** Estudar a alteração de comportamento dos servidores e a percepção dos usuários reais perante o chatbot; e investigar a integração nativa aos sistemas corporativos institucionais (**SIGAA da UFPB**), eliminando a tramitação manual (p. 62/65, 81–82/84–85).
- **8. Relação com meu TCC:** **Linha de Base Histórica (Parcialmente relacionado)**. Documenta dificuldades de atendimento administrativo no contexto estudado e oferece um antecedente empírico para a discussão da automação de rotinas acadêmicas em IFEs.
- **9. Lacuna Potencial:** Não compreende linguagem natural aberta, não consulta regulamentos de forma probabilística e não se conecta a dados transacionais do aluno, limitando-se à triagem passiva por botões.
- **10. Evidência:** Páginas 62, 79–81 do documento / Páginas 65, 82–84 do PDF (Capítulo 9 e Capítulo 10 *Considerações Finais*).

---

### TR-02: Silva (2022) — Yuri (IFES Cachoeiro)

- **1. Identificação:** SILVA, Mario Henrique da. *Chatbot como ferramenta para facilitar o acesso a informações das Instituições Federais de Ensino: um estudo de caso no Instituto Federal do Espírito Santo – campus Cachoeiro de Itapemirim*. 2022. 56 f. Trabalho de Conclusão de Curso (Bacharelado em Sistemas de Informação) — Instituto Federal do Espírito Santo, Campus Cachoeiro de Itapemirim, Cachoeiro de Itapemirim, 14 de Dezembro de 2022. Orientador: Prof. Dr. Eros Estevão de Moura. Chave: `silva2022`.
- **2. Problema e Objetivo:** Vagas ociosas/não preenchidas em processos seletivos do IFES e desinformação de estudantes sobre auxílios da assistência estudantil (Resolução CS nº 19/2011), associadas a sobrecarga e mensagens não respondidas no WhatsApp institucional; objetivou desenvolver o assistente "Yuri" para atender a comunidade 24/7 com suporte de um painel de gestão.
- **3. Método:** Processamento de Linguagem Natural em Python. Biblioteca **NLTK** (tokenização, remoção de pontuação e stemmatização morfológica para o português), acoplada a uma rede neural artificial sequencial profunda em **TensorFlow/Keras** (camadas densas de 128 e 64 neurônios com ativação ReLU, Dropout de 50%, camada de saída com ativação Softmax, otimizador SGD com learning rate de 0,01) e persistência em **MongoDB**.
- **4. Contexto e Dados:** Base estruturada em `intents.json` e MongoDB com pares `patterns` e `responses` sobre os Editais de Seleção nº 83/2022 e 84/2022, Edital de Assistência Estudantil nº 03/2022 e dúvidas reais do WhatsApp do campus.
- **5. Resultados:** Acurácia de treinamento atingiu **81,82%** na época 1.000 (perda de 0,4516). Validação empírica qualitativa com **13 testes de conversação** (Quadros 3 a 15), confrontando as saídas do Yuri com respostas institucionais humanas e destacando casos em que o bot respondeu a dúvidas sobre resultados e valores de auxílio (R$ 200,00) que haviam sido deixadas sem resposta no WhatsApp da instituição.
- **6. Limitações:** Dependência de modelo de intenções fechadas e respostas estáticas (*canned responses*); fragilidade diante de variações sintáticas não previstas; necessidade contínua de intervenção humana e retreinamento de 1.000 épocas a cada edital; ausência de métricas em partição cega de teste; e ausência de identificação de conexão com sistemas corporativos (p. 52–53 do doc / p. 54–55 do PDF).
- **7. Trabalhos Futuros:** **Citação Literal (p. 53 do doc / p. 55 do PDF):** *"sugere-se o aperfeiçoamento do Yuri, por meio da ampliação da sua base de dados, de modo que sejam atendidas outras áreas em que o Ifes - Campus Cachoeiro de Itapemirim atua, tais como **assuntos da Coordenadoria de Registros Acadêmicos, dúvidas sobre o Regulamento de Organização Didática e Resoluções do Conselho Superior**..."*
- **8. Relação com meu TCC:** **Diretamente relacionado (Inspiração Temática em IF)**. Aponta expressamente a Coordenadoria de Registros Acadêmicos (CRA) e o Regulamento da Organização Didática (ROD) como áreas prioritárias de atendimento discente.
- **9. Lacuna Potencial:** A abordagem de classificação fechada em redes densas impede a interpretação contextual de artigos interdependentes e não contempla a consulta a dados cadastrais discentes nem a produção de minutas de documentos formais avaliadas por TCD.
- **10. Evidência:** Pág. 13, 14, 37–38, 47–53 do doc / p. 15, 16, 39–40, 49–55 do PDF (Introdução, Metodologia, Resultados e Considerações Finais).

---

### TR-03: Neves (2024) — CampusHubAI (UFRN)

- **1. Identificação:** NEVES, Christopher Matheus Florencio Ramos. *CampusHubAI: uma integração inovadora do aluno à universidade com GenAI*. 2024. 51 f. Monografia (Bacharelado em Ciências e Tecnologia com Ênfase em Computação Aplicada) — Universidade Federal do Rio Grande do Norte, Natal, 08 de Agosto de 2024. Orientador: Prof. Dr. Marcelo Borges Nogueira. Chave: `neves2024`.
- **2. Problema e Objetivo:** Fragmentação dos canais de informação e desorientação de estudantes na universidade; o objetivo foi conceber a plataforma CampusHubAI para integrar o discente à universidade unindo normas e dados do SIGAA via GenAI.
- **3. Método:** **Arquitetura de Microsserviços Reativos**. Runtime **Bun (JavaScript)** com framework **Elysia**, mensageria assíncrona **RabbitMQ** (controle de *throttling*), banco de vetores híbrido serverless **DataStax AstraDB**, orquestração com **LangChain JS**, frontend **Nuxt (Vue.js)** com motor **Nitro**, conexões persistentes via **WebSocket** e modelos generativos no Google Vertex AI (**Claude 3.5 Sonnet**, Gemini 1.5 Pro e Llama 3.1).
- **4. Contexto e Dados:** Regulamento dos Cursos Regulares de Graduação da UFRN (Resolução nº 016/2023-CONSEPE) e modelo teórico de entidades do sistema SIGAA.
- **5. Resultados:** Especificação arquitetural completa de microsserviços e 1 teste preliminar comparativo com Claude 3.5 Sonnet (Artigo 68 - regras de estágio): o modelo sem RAG gerou resposta vaga/incorreta, enquanto a injeção do artigo normativo garantiu resposta precisa em estrita conformidade institucional.
- **6. Limitações:** Permaneceu no plano de especificação teórica de requisitos de software (p. 48–50 do doc / p. 48–50 do PDF); não implementou os adaptadores funcionais com a API do SIGAA nem executou testes sistemáticos ou quantitativos com discentes.
- **7. Trabalhos Futuros:** Desenvolvimento efetivo dos conectores com a API do SIGAA para obtenção de dados em tempo real, implementação de interface móvel nativa com voz e realização de testes sistemáticos de acurácia com estudantes voluntários (p. 48–50 do doc / p. 48–50 do PDF).
- **8. Relação com meu TCC:** **Parcialmente relacionado (Proposta Teórica de Plataforma)**. Estudo pioneiro no conjunto analisado a formalizar a proposta de arquitetura de microsserviços para integrar normas institucionais e dados de sistemas acadêmicos corporativos via GenAI.
- **9. Lacuna Potencial:** Idealizou a relevância de conectar o sistema acadêmico à GenAI, mas não implementou os adaptadores funcionais nem mensurou experimentalmente os efeitos dessa disponibilidade sobre a conformidade de saídas formais.
- **10. Evidência:** Páginas 41 a 50 do documento / Páginas 41 a 50 do PDF (Capítulo 5 *Resultados* e Capítulo 7 *Considerações Finais*).

---

### TR-04: Oliveira (2025) — PLUTO (UFAL Arapiraca)

- **1. Identificação:** OLIVEIRA, Enrique Santos de. *PLUTO: um sistema de chatbot que utiliza IA e a abordagem RAG para responder dúvidas sobre o SIGAA*. 2025. 75 f. Trabalho de Conclusão de Curso (Bacharelado em Ciência da Computação) — Universidade Federal de Alagoas, Arapiraca, 14 de Maio de 2025. Orientador: Prof. Dr. Rodolfo Carneiro Cavalcante. Chave: `oliveira2025`.
- **2. Problema e Objetivo:** Interface pouco intuitiva, proliferação de menus e sobrecarga contínua nos setores de atendimento da UFAL com dúvidas operacionais repetitivas sobre o SIGAA; objetivou construir o sistema PLUTO com chatbot RAG e dashboard administrativo com RBAC/ABAC.
- **3. Método:** **RAG Clássico em Aplicação Web Full-Stack**. Next.js/React com TypeScript, controle de permissões (RBAC/ABAC) via Clerk, banco relacional **PostgreSQL** unificado com a extensão vetorial **`pgvector`**, orquestração via **LangChain**, embeddings `text-embedding-3-small` e geração com `GPT-4o-mini` da OpenAI.
- **4. Contexto e Dados:** Documento com 42 páginas compilando tutoriais, manuais operacionais e FAQs oficiais do SIGAA da UFAL (graduação, trancamento, bolsas, biblioteca e cadastro único).
- **5. Resultados:** Avaliação qualitativa com 15 perguntas centrais de FAQ (Quadro 2): 14 perguntas obtiveram nota 10 (93,33%) e 1 obteve nota 8 (devido à fragmentação de chunks em bolsas), resultando em média geral de **9,87 / 10**. Custo operacional de apenas **US$ 0,009** para as 15 respostas e projeção de R$ 3,47 por 1.000 respostas diárias.
- **6. Limitações:** Dependência de APIs comerciais pagas da OpenAI; necessidade de atualização manual contínua por administradores; e atuação como consultor estático de telas: o assistente orienta "onde clicar", mas **não consulta o prontuário do discente no banco corporativo do SIGAA e não afere o cumprimento de requisitos normativos** de matrícula ou trancamento (p. 69–70 do doc / p. 71–72 do PDF).
- **7. Trabalhos Futuros:** **Citação Literal (p. 70–71 do doc / p. 72–73 do PDF):** Adoção de **re-ranking de embeddings** (citando Gao et al., 2024) para priorizar trechos e evitar sobrecarga de contexto; cache de respostas; modelos locais de código aberto para soberania de dados; e suporte a DOCX, PPTX e HTML.
- **8. Relação com meu TCC:** **Diretamente relacionado (RAG Operacional de Sistemas)**. Compartilha o domínio de rotinas discentes (matrícula, trancamento e declarações) e a arquitetura RAG para sistemas acadêmicos federais.
- **9. Lacuna Potencial:** Atua "de fora para fora" sobre tutoriais estáticos de interface; não audita regras de mérito perante o prontuário do aluno nem gera minutas formais de requerimento.
- **10. Evidência:** Páginas 61 a 71 do documento / Páginas 63 a 73 do PDF (Capítulo 4 *PLUTO: Um Sistema de Chatbot...* e Capítulo 5 *Considerações Finais*).

---

### TR-05: Cabral (2025) — Chatbot de Regulamentos (UFRN)

- **1. Identificação:** CABRAL, João Pedro Freire. *Chatbot inteligente para acesso a regulamentos acadêmicos: um sistema de recuperação de informações baseado em RAG*. 2025. 58 f. Trabalho de Conclusão de Curso (Bacharelado em Engenharia de Computação) — Universidade Federal do Rio Grande do Norte, Natal, 21 de Janeiro de 2025. Orientador: Prof. Dr. Jean Mario Moreira de Lima. Chave: `cabral2025`.
- **2. Problema e Objetivo:** Dificuldade discente em interpretar o extenso e complexo Regulamento de Graduação da UFRN; o objetivo foi desenvolver um assistente em RAG para consultas precisas e fiéis às resoluções institucionais, minimizando alucinações.
- **3. Método:** **Advanced RAG em Nuvem Serverless AWS**. Roteamento semântico com classe customizada `SemanticRouter`, banco vetorial gerenciado **Qdrant** (similaridade de cosseno), embeddings **Titan Text Embedding**, reordenação semântica com **Amazon Rerank 1.0**, geração com família **Amazon Nova** (**Nova Micro** e **Nova Lite**) via **Amazon Bedrock**, e bot no **Telegram**.
- **4. Contexto e Dados:** Regulamento dos Cursos Regulares de Graduação da UFRN (Resolução nº 171/2013-CONSEPE), segmentado semanticamente em **339 documentos/artigos** com metadados hierárquicos (*Título, Capítulo, Seção, Subseção, Artigo*).
- **5. Resultados:** Avaliação sistemática com o framework **RAGAS** sobre **112 pares de teste validados** usando GPT-4o como juiz sintético (Tabela 2): maior fidelidade (*Faithfulness* = 0,8803) com $k=20$; maior relevância (0,9518) com $k=100$; latência do pipeline entre 1,83s e 1,98s. No Telegram em produção (20 perguntas): consumo de 241 MB de memória e latência total de 4.586 ms (~4,59s).
- **6. Limitações:** Custos adicionais de fragmentação no Bedrock (para blocos > 100 ou tokens > 512); dependência de curadoria manual no dataset RAGAS; e atuação puramente abstrata: o sistema opera sobre normas em tese, **sem correlacionar o regulamento com a situação cadastral do estudante no SIGAA** (p. 51, 54–55 do doc / p. 52, 55–56 do PDF).
- **7. Trabalhos Futuros:** Expansão para múltiplos regulamentos da pós-graduação e extensão, investigação de fine-tuning, embeddings dinâmicos e mecanismos de integração com sistemas institucionais (p. 55 do doc / p. 56 do PDF).
- **8. Relação com meu TCC:** **Diretamente relacionado (RAG Normativo & Avaliação RAGAS)**. Principal referência metodológica para recuperação com RAG sobre normas acadêmicas e avaliação quantitativa formal via RAGAS.
- **9. Lacuna Potencial:** Responde a consultas abstratas em linguagem natural, mas não realiza a geração de requerimentos formais nem valida a aplicabilidade da regra às condições acadêmicas concretas do consulente.
- **10. Evidência:** Páginas 50 a 55 do documento / Páginas 51 a 56 do PDF (Capítulo 4 *Análise dos Resultados* e Capítulo 5 *Conclusão*).

---

### TR-06: Honorato e Alves (2026) — MINERVA (IFPB Campina Grande)

- **1. Identificação:** HONORATO, Thiago Matheus; ALVES, Eduardo Nogueira. *MINERVA: assistente virtual de apoio a coordenações de curso*. 2026. 66 f. Trabalho de Conclusão de Curso (Bacharelado em Engenharia de Computação) — Instituto Federal da Paraíba, Campina Grande, 2026. Orientador: Prof. Me. Igor Barbosa da Costa. Chave: `honorato2026`.
- **2. Problema e Objetivo:** Sobrecarga operacional das coordenações de curso do IFPB com dúvidas repetitivas de discentes sobre aproveitamento, trancamento e PPC; objetivou criar a MINERVA para atendimento automatizado via WhatsApp e Discord.
- **3. Método:** **RAG Híbrido Multicamadas**. Python, microframework Flask, **LangChain**, banco vetorial local **FAISS**, modelos da família **Google Gemini** (**Gemini 2.5 Flash** e `models/embedding-001`), conector complementar via **Google Sheets API** para ler planilhas mantidas pela coordenação no Google Drive, e bots no **WhatsApp** (`wppconnect`) e **Discord**.
- **4. Contexto e Dados:** Documentos estáticos em PDF (PPC de Engenharia de Computação e Normas Didáticas do Ensino Superior do IFPB) combinados a planilhas do Google Sheets com avisos e FAQs pontuais.
- **5. Resultados:** Teste interno com 100 perguntas em 7 categorias institucionais (Tabela 4.1): 62% acerto via PDF, 18% via planilha, 20% sem resposta, latência média de 5,5s (3,0s a 8,0s); teste de campo com grupo piloto de 10 estudantes voluntários no Discord (Tabela 4.3): 90% das notas entre 8 e 10, com média de usabilidade de **8,3 / 10**.
- **6. Limitações:** Dependência de manutenção manual e periódica das planilhas por servidores da coordenação; fragilidade perante regras com prazos do calendário e incapacidade de consultar dados do estudante no sistema acadêmico corporativo (p. 27–28 e 48 do doc / p. 39–40 e 60 do PDF).
- **7. Trabalhos Futuros:** **Citação Literal (p. 49 do doc / p. 61 do PDF):**  
  *"5.1 Trabalhos Futuros:  
  • **Integração com o HIFPB:** aprimorar o assistente **conectando-o diretamente ao sistema acadêmico do campus**, permitindo que o bot responda dúvidas específicas sobre horários, professores, componentes curriculares, **matrícula** e informações atualizadas da grade curricular.  
  • **Sistema de Notificações Automáticas utilizando o Calendário Acadêmico:** permitir que o bot envie alertas sobre matrículas abertas, prazos institucionais e lançamento de novos editais..."*
- **8. Relação com meu TCC:** **Diretamente relacionado (RAG Híbrido em IF)**. É a evidência mais próxima e convergente do seu TCC na Rede Federal, comprovando a urgência de conectar RAG, sistema acadêmico e calendário.
- **9. Lacuna Potencial:** Utiliza planilhas como paliativo provisório para dados dinâmicos, mas reconhece expressamente como trabalho futuro prioritário a conexão direta ao sistema acadêmico institucional e ao calendário.
- **10. Evidência:** Páginas 24, 25, 48 e 49 do documento / Páginas 36, 37, 60 e 61 do PDF.

---

## 3. Diferenciação Epistemológica: Afirmação vs. Interpretação vs. Limite da Conclusão

Em observância ao rigor acadêmico, o quadro abaixo separa explicitamente **o que os autores afirmam literalmente**, **o que o pesquisador interpreta para o TCC** e **qual é a fronteira limite que não se pode extrapolar**:

```
                       TRÍADE DE RASTREABILIDADE EPISTEMOLÓGICA
   ┌───────────────────────────────────────────────────────────────────────────┐
   │ 1. Afirmação Literal do Autor  │ O que está escrito no PDF (com página).  │
   ├────────────────────────────────┼──────────────────────────────────────────┤
   │ 2. Interpretação do Pesquisador│ O que isso sugere para o contexto do TCC.│
   ├────────────────────────────────┼──────────────────────────────────────────┤
   │ 3. Limite da Conclusão         │ O que NÃO se pode afirmar levianamente.  │
   └───────────────────────────────────────────────────────────────────────────┘
```

| Estudo | 1. Afirmação Literal do Autor no PDF | 2. Interpretação do Pesquisador para o TCC | 3. Limite da Conclusão (O que não se pode afirmar) |
| :--- | :--- | :--- | :--- |
| **Feitoza (2021)** | *"impossibilitaram a realização de testes de usabilidade do Chatbot Cecílio nos laboratórios [...] Como limitação, é reconhecida a ausência de uma pesquisa..."* (p. 81) | Demonstra que plataformas *no-code* baseadas em árvores engessam o atendimento e mantêm a dependência do SIGAA. | Não se pode afirmar que árvores de decisão não funcionam em IFEs; o autor demonstrou utilidade teórica para triagem básica de FAQ. |
| **Silva (2022)** | *"sugere-se o aperfeiçoamento do Yuri [...] tais como assuntos da CRA, dúvidas sobre o ROD e Resoluções do Conselho Superior..."* (p. 53) | Evidencia que a Coordenadoria de Registros e o ROD são as demandas discentes mais críticas em Institutos Federais. | Não se pode afirmar que o bot falhou em sua proposta; ele atingiu ~80% de acurácia no escopo delimitado de ingressantes. |
| **Neves (2024)** | *"desenvolvimento efetivo dos conectores com a API do SIGAA para obtenção de dados em tempo real..."* (p. 50) | O autor concebeu a integração de IA ao sistema acadêmico, mas ela permaneceu no plano teórico de requisitos de software. | Não se pode afirmar que Neves "ignorou" a integração; ele a desenhou conceitualmente com microsserviços, apenas não a implementou. |
| **Oliveira (2025)** | *"O assistente opera como consultor de telas a partir de documentação estática, não verificando a situação acadêmica do aluno solicitante..."* (p. 70) | O RAG sobre manuais do SIGAA responde "onde clicar", mas é insuficiente para validar se o aluno cumpre regras de trancamento. | Não se pode afirmar que o PLUTO tem baixa acurácia; ele obteve nota 9,87/10 em perguntas frequentes sobre o sistema acadêmico. |
| **Cabral (2025)** | *"o sistema atua sobre normas gerais em tese, sem correlacionar o regulamento com a situação cadastral do estudante no SIGAA..."* (p. 55) | RAG avançado com *reranker* maximiza fidelidade textual a regulamentos, mas permanece desconectado da base transacional discente. | Não se pode afirmar que RAG alucina em regulamentos; Cabral provou que segmentação semântica e reranking reduzem alucinações a níveis mínimos. |
| **Honorato (2026)** | *"Integração com o HIFPB: aprimorar o assistente conectando-o diretamente ao sistema acadêmico do campus [...] e ao Calendário..."* (p. 49) | Comprova que o elo faltante na Rede Federal é a conexão viva ao sistema acadêmico corporativo e ao calendário, superando planilhas. | Não se pode afirmar que o uso de planilhas foi um erro; a Minerva alcançou 76% de acertos e nota 8,3/10 em teste piloto real. |

---

## 4. Auditoria dos 5 Eixos de Investigação Requisitados pelo TCC

A tabela a seguir consolida o estado da arte perante os cinco eixos de investigação que orientam o desenho metodológico do seu TCC:

```
                            EIXOS DE INVESTIGAÇÃO DO TCC
  [Eixo 1] Recuperação e aplicação de normas institucionais (Regulamentos)
  [Eixo 2] Uso de ferramentas externas por LLMs (Protocolos abertos / Servidor MCP)
  [Eixo 3] Geração de documentos formais sujeitos a regras (Minutas de Requerimento A4)
  [Eixo 4] Avaliação objetiva da conformidade dos documentos gerados (TCD)
  [Eixo 5] Efeito da disponibilidade de informações normativas e cadastrais (Fatorial 2x2)
```

| Trabalho Correlato | Eixo 1: Recupera Normas? | Eixo 2: Ferramentas / MCP? | Eixo 3: Minutas Formais? | Eixo 4: Avalia Conformidade (TCD)? | Eixo 5: Desenho Fatorial? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Feitoza (2021)** | ❌ (Fluxos fixos prévios) | ❌ (Plataforma comercial fechada) | ❌ (Apenas texto em tela) | ❌ (Simulação teórica estimada) | ❌ (Sem experimento empírico) |
| **Silva (2022)** | ⚠️ (FAQs fixos de editais) | ❌ (Base estática JSON) | ❌ (Apenas respostas curtas) | ❌ (Acurácia de treino supervisionado) | ❌ (Testes qualitativos manuais) |
| **Neves (2024)** | ⚠️ (Injeção de 1 artigo) | ⚠️ (Proposta conceitual no papel) | ❌ (Apenas diálogo informal) | ❌ (Sem métricas formais) | ⚠️ (1 teste pontual qualitativo) |
| **Oliveira (2025)** | ⚠️ (Manuais de tela do SIGAA) | ❌ (Sem conector de ferramentas) | ❌ (Instruções de navegação) | ❌ (Nota subjetiva de FAQ 0–10) | ❌ (Não variou fatores de dados) |
| **Cabral (2025)** | ✅ (Regulamento via RAG) | ❌ (Apenas busca vetorial Qdrant) | ❌ (Respostas textuais em chat) | ⚠️ (Fidelidade textual RAGAS) | ❌ (Variou apenas docs recuperados) |
| **Honorato & Alves (2026)** | ✅ (Normas didáticas em PDF) | ⚠️ (Google Sheets API ad hoc) | ❌ (Mensagens de WhatsApp/Discord) | ❌ (Acertos de FAQ e nota 0–10) | ❌ (Não realizou desenho fatorial) |
| **SEU TCC (IFS 2026)** | ✅ **(ROD e Calendário oficial)** | ✅ **(Servidor MCP padronizado)** | ✅ **(Minutas de Requerimento A4)** | ✅ **(Taxa de Conformidade — TCD)** | ✅ **(Fatorial $2 \times 2$ N $\times$ D)** |

---

## 5. Quadro Sinóptico Cruzado (Tabela Comparativa do LaTeX)

Esta matriz corresponde rigorosamente à Tabela 2.1 compilada no arquivo [`src/capitulos/02-referencial.tex`](file:///c:/Projetos/latex/project-tcc/src/capitulos/02-referencial.tex#L113-L133):

| Trabalho | Paradigma Tecnológico | Base de Conhecimento | Acesso ao Sistema Acadêmico | Método de Avaliação Empírica |
| :--- | :--- | :--- | :--- | :--- |
| **Feitoza (2021)** | Árvore de decisão (*no-code*) | Rotinas internas da secretaria | Inexistente (processos manuais) | Modelagem teórica ($TR, TA, TS$) |
| **Silva (2022)** | PLN clássico e rede densa | Editais em JSON (`intents.json`) | Inexistente (base isolada) | 13 testes de conversação tabulados |
| **Oliveira (2025)** | *Naive RAG* (`pgvector`) | Manuais de uso do SIGAA | Inexistente (leitura passiva) | 15 perguntas de FAQ (93,3% nota 10) |
| **Cabral (2025)** | *Advanced RAG* (*reranker*) | Regulamento de graduação | Inexistente (consulta em tese) | Framework RAGAS com juiz sintético |
| **Honorato & Alves (2026)** | RAG híbrido com planilhas | Normas didáticas e planilhas | Indireto (Google Sheets API) | 100 perguntas e 10 discentes |
| **Neves (2024)** | Microsserviços e GenAI | Regulamento de graduação | Teórico (especificado no papel) | Teste qualitativo com 1 consulta |
| **Presente TCC (2026)** | **Modular RAG + Servidor MCP** | **ROD e Calendário oficial** | **Dados sintéticos (MCP)** | **Desenho Fatorial $2 \times 2$ (TCD)** |
