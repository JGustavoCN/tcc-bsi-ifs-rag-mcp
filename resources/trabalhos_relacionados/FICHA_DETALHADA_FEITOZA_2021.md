# Ficha de Leitura Crítica e Analítica: Chatbot Cecílio (Feitoza, 2021)

> **Arquivo Original Auditado:** [`resources/references/trabalhos relacionados/CECÍLIO UM CHATBOT PARA AUTOMAÇÃO DO ATENDIMENTO AOS USUÁRIOS EM INSTITUIÇÕES FEDERAIS DE ENSINO SUPERIOR.pdf`](../references/trabalhos%20relacionados/CECÍLIO%20UM%20CHATBOT%20PARA%20AUTOMAÇÃO%20DO%20ATENDIMENTO%20AOS%20USUÁRIOS%20EM%20INSTITUIÇÕES%20FEDERAIS%20DE%20ENSINO%20SUPERIOR.pdf) (100 páginas).  
> **Grau Acadêmico:** Dissertação de Mestrado Profissional em Gestão nas Organizações Aprendentes (MPGOA) — Universidade Federal da Paraíba (UFPB), Centro de Educação e Centro de Ciências Sociais Aplicadas, 10 de Agosto de 2021.  
> **Finalidade:** Auditoria analítica aprofundada para sustentação metodológica da Seção 2.5 do TCC, respondendo aos 38 critérios do checklist de leitura e confrontando com os 5 eixos de investigação (RAG + MCP + TCD).

---

## 1. Identificação do Trabalho

* **Título Completo:** Cecílio: um chatbot para automação do atendimento aos usuários em Instituições Federais de Ensino Superior (Título de Registro em Ata: *Uso de chatbot como parte do atendimento no Centro de Ciências Humanas, Letras e Artes da Universidade Federal da Paraíba*)
* **Autor:** Felipe Ramos Feitoza
* **Orientador:** Prof. Dr. Miguel Maurício Isoni (UFPB)
* **Banca Examinadora:** Prof. Dr. Wagner Junqueira de Araújo (Examinador Interno - UFPB), Prof. Dr. Guilherme Ataíde Dias (Examinador Interno - UFPB) e Prof. Dr. Cid Gonçalves Filho (Examinador Externo - FUMEC/MG)
* **Data da Sessão Pública de Defesa:** 10 de Agosto de 2021
* **Tipo de Publicação:** Dissertação de Mestrado Profissional (Programa de Pós-Graduação em Gestão em Organizações Aprendentes, 100 f.)
* **Instituição:** Universidade Federal da Paraíba (UFPB), Centro de Educação (CE) e Centro de Ciências Sociais e Aplicadas (CCSA), João Pessoa – PB
* **Localização no Acervo:** `resources/references/trabalhos relacionados/CECÍLIO UM CHATBOT PARA AUTOMAÇÃO DO ATENDIMENTO AOS USUÁRIOS EM INSTITUIÇÕES FEDERAIS DE ENSINO SUPERIOR.pdf`

---

## 2. Problema, Objetivo e Contribuição

### A. Problema Investigado (Pág. Doc. 12–13 / Pág. PDF 15–16)
* **Gargalos Operacionais de Secretaria Universitária:** Sobrecarga severa de atendimento presencial e telefônico na Secretaria Executiva do CCHLA/UFPB, gerando filas, retrabalho e atrasos crônicos na tramitação de demandas rotineiras;
* **O Impacto da COVID-19:** O distanciamento social e o fechamento dos campi impuseram a necessidade inadiável de transformação digital no serviço público federal para viabilizar o atendimento remoto aos cidadãos e estudantes sem perda de celeridade.

### B. Objetivo Geral (Pág. Doc. 15 / Pág. PDF 18)
Mapear e analisar o processo de atendimento ao público na Direção do CCHLA/UFPB e apresentar uma proposta de automação de parte das etapas realizadas pela Secretaria Executiva através da escolha de uma plataforma comercial para o desenvolvimento do **Chatbot Cecílio**, um assistente virtual de conversação baseado em árvores de decisão a ser disponibilizado no site institucional.

### C. Objetivos Específicos (Pág. Doc. 15 / Pág. PDF 18)
1. Mapear o fluxo do processo de atendimento aos usuários da Secretaria Executiva do CCHLA utilizando a notação BPMN;
2. Identificar fatores críticos e causas-raiz de ineficiência por meio do Diagrama de Ishikawa e da Matriz GUT;
3. Estabelecer critérios objetivos de Pesquisa Operacional para a seleção racional de plataformas de chatbots disponíveis no mercado brasileiro;
4. Projetar e implementar o fluxo de conversação do Chatbot Cecílio na plataforma selecionada;
5. Definir indicadores e formulações matemáticas para monitoramento contínuo e avaliação de desempenho do atendimento automatizado.

### D. Principal Contribuição Alegada pelo Autor (Pág. Doc. 81 / Pág. PDF 84)
A sistematização de um método gerencial de engenharia de processos que une notação BPMN, matriz GUT e ferramentas de Pesquisa Operacional para desenhar e implantar um assistente virtual em plataforma *no-code* (NEORON) no serviço público federal, estabelecendo uma métrica formal para monitorar retenção e qualidade do atendimento aos usuários.

---

## 3. Metodologia, Arquitetura e Contexto

### A. Metodologia de Mapeamento e Pesquisa Operacional (Pág. Doc. 16–19, 48–58 / Pág. PDF 19–22, 51–61)
* **Modelagem de Processos:** Notação BPMN (*Business Process Model and Notation*) utilizando o software Bizagi Modeler;
* **Diagnóstico de Gargalos:** Diagrama de Ishikawa (causa e efeito) e Matriz GUT (Gravidade, Urgência e Tendência);
* **Avaliação de Plataformas Comerciais (Mapa de Bots da Mobile Time):**
  - O autor selecionou e auditou 10 plataformas de mercado: *Botmaker, Bluelab, Callflex, Genexus, Getbots, Plataformapp, Smarkio, Velip, Takeblip, Hubspot e NEORON*;
  - Estabeleceu quatro critérios formais: Custo da licença (C1), Facilidade na criação da base de conhecimento (C2), Facilidade na construção do fluxo (C3) e Gestão dos resultados (C4);
  - **Plataforma Selecionada:** **NEORON** (plataforma *no-code* com licença gratuita e interface visual de blocos).

### B. Arquitetura Conversacional (Pág. Doc. 59–80 / Pág. PDF 62–83)
* **Paradigma Tecnológico:** **Árvores de decisão e diálogos estritamente guiados por botões** (*guided dialog*), sem o emprego de modelos neurais de PLN, embeddings ou inteligência artificial generativa;
* **Fluxos Mapeados:** Atendimento a discentes, docentes, servidores técnico-administrativos, fornecedores e visitantes;
* **Relação com o Sistema Acadêmico:** Para solicitações acadêmicas discentes, o Cecílio atua como roteador passivo, direcionando o aluno para a página web da Secretaria Integrada de Atendimento à Graduação (SIAG) e exibindo links externos do **SIGAA da UFPB** (p. 62 doc / p. 65 PDF).

---

## 4. Resultados e Conclusões

### A. Resultados e Formulações Teóricas de Desempenho (Pág. Doc. 79–80 / Pág. PDF 82–83)
Devido ao contexto pandêmico, o autor formalizou indicadores matemáticos com dados simulados com base nas referências de Cruz, Alencar e Schmitz (2018):
1. **Taxa de Retenção de Atendimento ($TR_t$):**
   $$TR_t = \frac{QA_t - QAT_t}{QA_t} \times 100$$
   *Simulação:* Em 6.000 atendimentos mensais com 200 transferências para humanos, a taxa projetada é de **96,7%**;
2. **Taxa de Acertos ($TA_t$):**
   $$TA_t = \frac{QAC_t}{QA_t} \times 100$$
   *Simulação:* Em 5.000 atendimentos com 4.800 ações corretas, a taxa projetada é de **96,0%**;
3. **Taxa de Satisfação ($TS$):**
   $$TS = \frac{QAP_t}{QA_t} \times 100$$
   *Simulação:* Em 7.000 atendimentos com 6.850 avaliações positivas, a taxa projetada é de **97,9%**.

### B. Conclusões do Autor (Pág. Doc. 81 / Pág. PDF 84)
* A modelagem BPMN aliada ao Chatbot Cecílio provou ser conceitualmente viável para absorver até 6.000 atendimentos anuais da secretaria, liberando servidores para tarefas complexas;
* Plataformas *no-code* permitem que servidores técnico-administrativos sem formação prévia em computação configurem fluxos de atendimento com rapidez.

---

## 5. Limitações e Trabalhos Futuros

### A. Limitações Declaradas no Texto Original (Pág. Doc. 81 / Pág. PDF 84)
1. **Inviabilidade de Testes Empíricos de Usabilidade:** As restrições sanitárias e o fechamento físico da UFPB decorrentes da COVID-19 inviabilizaram a realização de testes com estudantes reais nos laboratórios de informática;
2. **Ausência de Pesquisa de Percepção:** O estudo não mediu a satisfação real dos usuários com os atendimentos da Secretaria Executiva;
3. **Rigidez Estrutural dos Diálogos:** O sistema é refém de árvores de decisão pré-programadas; qualquer variação na forma de perguntar não prevista nos botões quebra o fluxo de atendimento;
4. **Desconexão com o Sistema Corporativo:** O Cecílio opera isolado do banco de dados do SIGAA/SIPAC, não autentica o estudante e não consegue realizar alterações de cadastro ou emitir documentos institucionais.

### B. Trabalhos Futuros Literais (Pág. Doc. 81–82 / Pág. PDF 84–85)
> *"Como sugestões para próximos trabalhos, esperamos a realização de estudos dos aspectos em que a utilização de chatbots no serviço público possa alterar o comportamento dos servidores e a percepção dos usuários relativamente à qualidade do atendimento ofertado a partir das contribuições com os avanços da IA em trazer a possibilidade de uma melhor IHM com a redução de reclamações e a consequente maior motivação ao trabalho."*  
> (No corpo do texto, nas p. 62/65 e 89/90, ressalta-se a necessidade de investigar a tramitação automática e integração aos sistemas corporativos).

---

## 6. Confronto Detalhado com os 5 Eixos do seu TCC

```
                          AUDITORIA DO ESTUDO DE FEITOZA (2021)
  ┌───────────────────────────────────────────────┬────────────────────────────────────────────┐
  │ Eixo de Investigação do seu TCC               │ O que o Cecílio (Feitoza, 2021) fez?       │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 1. Recuperação e aplicação de normas          │ NÃO. Opera por árvore de decisão baseada   │
  │    institucionais (Regulamentos didáticos)    │ em botões e fluxogramas de secretaria;     │
  │                                               │ não possui recuperação de normas em PDF.   │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 2. Uso de ferramentas externas por LLMs       │ NÃO. Plataforma proprietária no-code       │
  │    (Protocolos abertos / Servidor MCP)        │ NEORON; não utiliza LLMs, Function Calling │
  │                                               │ nem protocolos abertos.                    │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 3. Conexão ao Sistema Acadêmico e Calendário  │ NÃO. Limita-se a disponibilizar links      │
  │                                               │ externos apontando para o site do SIGAA.   │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 4. Geração de documentos formais sujeitos     │ NÃO. Exibe apenas caixas de mensagem com   │
  │    a regras (Minutas de Requerimento A4)      │ orientações e botões de navegação.         │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 5. Avaliação objetiva da conformidade         │ NÃO. Apresentou modelagem matemática com   │
  │    documental (Métrica TCD) e Fatorial 2x2    │ dados simulados devido às restrições da    │
  │                                               │ COVID-19; sem experimento empírico real.   │
  └───────────────────────────────────────────────┴────────────────────────────────────────────┘
```

---

## 7. Relação com o seu TCC e Definição da Lacuna Científica

### A. Semelhanças Notáveis
* Ambos os trabalhos partem da constatação de que as secretarias e coordenações de Instituições Federais de Ensino Superior (UFPB e IFS) sofrem com um volume massivo e paralisante de atendimentos repetitivos;
* Ambos identificam que a burocracia universitária afasta o aluno e sobrecarrega os servidores públicos.

### B. Diferenças e Limites da Abordagem de Feitoza
1. **Papel Histórico:** Feitoza representa a **Fase 1 (Rigidez Estrutural / Linha de Base)** da trajetória tecnológica de assistentes em IFEs. Ele demonstra os limites de tentar resolver a burocracia acadêmica apenas com botões e fluxos rígidos;
2. **Linguagem Natural vs. Botões:** O Cecílio obriga o usuário a navegar por ramificações pré-definidas; o seu TCC permite consultas em linguagem natural aberta amparadas por RAG;
3. **Atuação Passiva vs. Atuação Ativa via MCP:** O Cecílio apenas informa onde o aluno deve clicar no SIGAA; o seu TCC conecta-se ao **SUAP via MCP**, audita o histórico do aluno e emite a **minuta formal de requerimento em folha A4**.

### C. A Verdadeira Lacuna Identificada (Prevenção de Conclusões Precipitadas)
* Feitoza (2021) realizou um trabalho pioneiro de mapeamento em BPMN sob severas condições de isolamento na pandemia da COVID-19. **Ele não falhou em sua proposta de dissertação profissional de gestão.**
* A lacuna reside no fato de que árvores de decisão e plataformas *no-code* comerciais não são capazes de interpretar normas complexas, não compreendem linguagem natural aberta e não acessam o banco corporativo do discente.
* O seu TCC avança exatamente como a superação paradigmática dessa primeira fase: substitui árvores rígidas por **RAG sobre regulamentos oficiais** e integra o assistente ao **SUAP via protocolo aberto MCP**, demonstrando experimentalmente o ganho de conformidade através da métrica TCD.

---

## 8. Evidências Textuais e Rastreabilidade para Citação no TCC

* **Evidência do Paradigma de Árvores de Decisão:**
  > *"O presente Trabalho visa mapear e analisar o processo de Atendimento ao Público na Direção do CCHLA e apresentar uma proposta de automação [...] para o desenvolvimento do Chatbot Cecílio, um Assistente Virtual de Conversação a ser compartilhado no site do CCHLA para apresentar através de árvores de decisão as alternativas para satisfação das necessidades dos usuários."*  
  > (FEITOZA, 2021, p. 15 do documento / p. 18 do PDF).

* **Evidência da Limitação de Testes Empíricos:**
  > *"As dificuldades enfrentadas para realização do trabalho foram ocasionadas pela falta de acesso a alguns materiais bibliográficos [...] que também, por causa dessas restrições, impossibilitaram a realização de testes de usabilidade do Chatbot Cecílio nos laboratórios de informática do CCHLA com seus usuários."*  
  > (FEITOZA, 2021, p. 81 do documento / p. 84 do PDF).

* **Evidência do Roteamento Passivo para o SIGAA:**
  > *"Se a necessidade do aluno envolver solicitações acadêmicas, Cecílio irá direcioná-lo para a página da Secretaria Integrada de Atendimento à Graduação do CCHLA (SIAG) e ao SIGAA da UFPB, conforme Figura 27."*  
  > (FEITOZA, 2021, p. 62 do documento / p. 65 do PDF).
