# Mapeamento de Endpoints SUAP (Estudante) para Assistente Virtual Acadêmico
**Papel:** Arquiteto de Software e Engenheiro de Dados  
**Contexto:** Definição de Casos de Uso para TCC (Arquitetura RAG + MCP no SUAP)  
**Público-Alvo:** Coordenador do Curso e Desenvolvedor do Projeto  

---

## 1. Visão Arquitetural: RAG + MCP

A arquitetura do Assistente Virtual Acadêmico combina o poder da recuperação de informações contextuais de documentos institucionais (**RAG - Retrieval-Augmented Generation**) com a capacidade de execução de ações e coleta de dados transacionais em tempo real (**MCP - Model Context Protocol**).

*   **RAG (Base de Conhecimento Estática):** Consiste na indexação e busca semântica em documentos em PDF, como o **Projeto Pedagógico do Curso (PPC)**, a **Organização Didática (OD)** da instituição, calendários acadêmicos e regulamentos de atividades complementares.
*   **MCP (Estado Dinâmico em Tempo Real):** Expõe como ferramentas (*tools*) para o Modelo de Linguagem (LLM) os endpoints da API do **SUAP**, permitindo que o modelo consuma dados transacionais específicos do aluno logado (com seu próprio token de autenticação), como notas, faltas, histórico escolar e situação de matrícula.

Essa sinergia permite que o assistente responda a perguntas altamente personalizadas, como: *"Faltei 3 vezes em Cálculo I, corro risco de reprovar por falta de acordo com as regras do meu curso?"*. A LLM usa o MCP para obter as faltas atuais e a carga horária da disciplina, busca via RAG no PPC/OD a frequência mínima exigida (geralmente 75%), faz o cálculo matemático e gera uma resposta inteligente e explicada.

---

## 2. Mapeamento de Endpoints da API (Escopo do Estudante Logado)

A tabela abaixo apresenta apenas as rotas da API do SUAP (extraídas da especificação OpenAPI) que são acessíveis pelo token do próprio estudante e úteis para o escopo acadêmico individual.

| Módulo/Categoria | Rota / Endpoint (GET) | Dados Retornados (Campos Úteis) | Ideia de Cruzamento (RAG + MCP) |
| :--- | :--- | :--- | :--- |
| **Perfil Acadêmico** | `/api/ensino/meus-dados-aluno/` | Matrícula, curso, matriz curricular, IRA (Índice de Rendimento Acadêmico), período de referência, ano de ingresso e situação de matrícula. | Cruzar a **situação da matrícula** (ex: Ativo) e o **ano de ingresso** com as regras de **Jubilamento** descritas na Organização Didática (OD) para calcular e prever o tempo limite que o aluno tem para concluir o curso. |
| **Histórico & Integralização** | `/api/ensino/requisitos-conclusao/` | Percentual de conclusão do curso, horas cumpridas/restantes em disciplinas obrigatórias, optativas, eletivas, TCC e atividades complementares. | Cruzar as **horas cumpridas de Atividades Complementares** com a tabela de pontuação e o limite exigido no **PPC** para auditar o progresso do estudante e indicar exatamente quantas horas de atividades ele precisa para colar grau. |
| **Boletim Semestral** | `/api/ensino/meu-boletim/{ano_letivo}/{periodo_letivo}/` | Lista de diários, carga horária total/cumprida, número de faltas, percentual de frequência, médias e notas detalhadas das etapas (1 a 4) e exame final. | Cruzar as **notas atuais e faltas** das disciplinas em andamento com as **fórmulas de aprovação** do regulamento pedagógico no RAG para realizar uma "simulação de nota necessária": indicar quanto o aluno precisa tirar no próximo bimestre ou na prova final para ser aprovado. |
| **Avaliações & Prazos** | `/api/ensino/minhas-proximas-avaliacoes/` | Lista de avaliações futuras, descrição, data de aplicação, peso da prova, nota máxima esperada e o diário correspondente. | Cruzar as **datas das próximas avaliações** com o **Calendário Acadêmico oficial (via RAG)** e as regras de **segunda chamada** da OD para criar alertas e orientar o aluno sobre prazos de solicitação de reposição se ele perder uma prova. |
| **Organização Diária** | `/api/ifs/ensino/horarios` | Grade horária de aulas, dias da semana, horários específicos de cada aula, laboratório/sala atribuída e nome do professor. | Cruzar os **horários e salas das aulas** obtidos com a **infraestrutura/mapa físico do campus (via RAG)** para orientar alunos ingressantes ou novatos sobre como se localizarem e chegarem à sala de aula correta no dia a dia. |
| **Atividades & Conteúdos** | `/api/ensino/diarios/{id_diario}/aulas/` | Lista de aulas ministradas, data, conteúdo programático ensinado, quantidade de horas-aula ministradas e faltas registradas. | Cruzar o **conteúdo programático ministrado** com a **ementa de tópicos descrita no PPC (via RAG)** para verificar o progresso de cumprimento da matéria e sugerir ao aluno livros específicos da biblioteca ou materiais de estudo recomendados no PPC. |
| **Entregas & Tarefas** | `/api/ensino/diarios/{id_diario}/trabalhos/` | Trabalhos solicitados, datas de solicitação e limite de entrega, descrição do trabalho, status de expiração e link para o material. | Cruzar a **descrição do trabalho** com a **bibliografia básica e complementar da disciplina no PPC (via RAG)** para sugerir fontes de pesquisa confiáveis e referências bibliográficas do curso que auxiliem na resolução da tarefa. |
| **Grade de Horários & Turmas** | `/api/ensino/diarios/{semestre}/` | Lista de diários do aluno no semestre contendo: disciplina, professores, horários, sala local, laboratório e link do ambiente virtual. | Cruzar as **informações de professores e ambientes virtuais** com as **políticas de atendimento extraclasse** e tutorias (via RAG) para agendar horários de atendimento pedagógico com o professor da disciplina. |
| **Planejamento de Matrícula** | `/api/ensino/disciplinas/{semestre}/` | Histórico de disciplinas com sua situação (Aprovado, Reprovado), carga horária cumprida, frequência e médias. | Cruzar as **disciplinas concluídas/reprovadas** com a **árvore de pré-requisitos e co-requisitos descrita no PPC (via RAG)** para gerar um recomendador de matrícula: sugerir as melhores disciplinas a serem cursadas no próximo período, evitando choque de horário e respeitando os pré-requisitos. |
| **Programas Sociais** | `/api/ifs/ensino/pe-de-meia/elegibilidade` | Informações de elegibilidade para o programa federal Pé-de-Meia, situação da elegibilidade e motivos de detalhamento. | Cruzar as **informações de elegibilidade e faltas acumuladas** com o **edital e regulamento do Pé-de-Meia (via RAG)** para alertar o aluno se ele está em risco de perder o benefício financeiro caso sua frequência acumulada caia abaixo do exigido (geralmente 80%). |
| **Comunicações Institucionais**| `/api/ensino/mensagens/entrada/{status}/` | Lista de mensagens recebidas na caixa de entrada do SUAP (enviadas por professores, direções ou coordenação). | Cruzar o **assunto e corpo das mensagens** com o **Calendário Acadêmico e editais em PDF (via RAG)** para contextualizar notificações automáticas importantes, como a necessidade de renovar matrícula ou participar de eventos específicos. |

---

## 3. Sugestão de Casos de Uso para a Entrevista com o Coordenador

Aqui estão três propostas de problemas reais do campus que podem ser resolvidos utilizando essa arquitetura. Eles servirão como uma excelente base de discussão durante a entrevista com o coordenador.

### Caso de Uso A: O Simulador de Aprovação e Alerta de Risco
*   **Problema:** Alunos frequentemente perdem o controle de suas faltas e médias bimestrais, descobrindo tarde demais que reprovaram ou que perderam o direito de fazer a prova final.
*   **Como funciona (RAG + MCP):** O assistente virtual busca dinamicamente o boletim atual (`/api/ensino/meu-boletim/...`) e, através do RAG, consulta as normas de avaliação da Organização Didática.
*   **O que o Assistente faz:** 
    *   Calcula de forma exata a nota mínima que o aluno precisa tirar na etapa seguinte para ser aprovado direto ou para ir para a prova final.
    *   Verifica o limite de faltas permitido para a carga horária da disciplina (ex: limite de 20 faltas para uma matéria de 80h) e alerta o aluno se ele estiver a menos de 3 faltas de reprovar por frequência.

### Caso de Uso B: O Auditor e Recomendador de Atividades Complementares
*   **Problema:** Alunos deixam para validar atividades complementares no final do curso e, por desconhecerem as regras de pontuação do PPC, descobrem atrasos que postergam a colação de grau.
*   **Como funciona (RAG + MCP):** O assistente lê o progresso atual do aluno em atividades complementares (`/api/ensino/requisitos-conclusao/`) e cruza com a tabela de classificação e regulamento de atividades complementares do PPC do curso indexado no RAG.
*   **O que o Assistente faz:** 
    *   Informa quais grupos de atividades (ex: Ensino, Pesquisa, Extensão) o aluno já preencheu e quais estão zerados.
    *   Responde a dúvidas como: *"Participei de um workshop de 10h como ouvinte, quantas horas isso me dá de aproveitamento no meu curso?"* buscando o valor exato no regulamento no RAG.

### Caso de Uso C: O Recomendador Inteligente de Matrícula e Prevenção de Jubilamento
*   **Problema:** Na época de renovação de matrícula, os alunos se confundem com a ordem de pré-requisitos do PPC, matriculam-se em disciplinas com choque de horários ou atrasam disciplinas-chave que geram bloqueios em cadeia.
*   **Como funciona (RAG + MCP):** O assistente obtém as disciplinas cursadas e em andamento (`/api/ensino/disciplinas/{semestre}/`) e cruza com a matriz curricular e fluxo de pré-requisitos do PPC mapeados no RAG.
*   **O que o Assistente faz:**
    *   Monta uma sugestão personalizada de grade horária para a próxima matrícula do aluno, priorizando disciplinas que liberam pré-requisitos importantes (cadeias de dependência).
    *   Alerta se o aluno estiver descumprindo o limite mínimo ou máximo de créditos por semestre estipulado no PPC.
