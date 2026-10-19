# Ficha de Leitura Crítica e Analítica: Sistema PLUTO (Oliveira, 2025)

> **Arquivo Original Auditado:** [`resources/references/trabalhos relacionados/PLUTO um sistema de chatbot que utiliza IA e a abordagem RAG para responder dúvidas sobre o SIGAA.pdf`](../references/trabalhos%20relacionados/PLUTO%20um%20sistema%20de%20chatbot%20que%20utiliza%20IA%20e%20a%20abordagem%20RAG%20para%20responder%20dúvidas%20sobre%20o%20SIGAA.pdf) (75 páginas).  
> **Grau Acadêmico:** Trabalho de Conclusão de Curso (Bacharelado em Ciência da Computação) — Universidade Federal de Alagoas (UFAL), *Campus* Arapiraca, 14 de Maio de 2025.  
> **Finalidade:** Auditoria analítica aprofundada para sustentação metodológica da Seção 2.5 do TCC, respondendo aos 38 critérios do checklist de leitura e confrontando com os 5 eixos de investigação (RAG + MCP + TCD).

---

## 1. Identificação do Trabalho

* **Título Completo:** PLUTO: um sistema de chatbot que utiliza IA e a abordagem RAG para responder dúvidas sobre o SIGAA
* **Autor:** Enrique Santos de Oliveira
* **Orientador:** Prof. Dr. Rodolfo Carneiro Cavalcante (UFAL *Campus* Arapiraca)
* **Banca Examinadora:** Prof. Dr. Tércio de Morais Sampaio Silva (Examinador Interno - UFAL) e Prof. Dr. Patrick Henrique da Silva Brito (Examinador Interno - UFAL)
* **Data da Aprovação / Defesa:** 14 de Maio de 2025
* **Tipo de Publicação:** Trabalho de Conclusão de Curso (Monografia de Graduação em Ciência da Computação, 75 f.)
* **Instituição:** Universidade Federal de Alagoas (UFAL), *Campus* Arapiraca, Curso de Ciência da Computação, Arapiraca – AL
* **Localização no Acervo:** `resources/references/trabalhos relacionados/PLUTO um sistema de chatbot que utiliza IA e a abordagem RAG para responder dúvidas sobre o SIGAA.pdf`

---

## 2. Problema, Objetivo e Contribuição

### A. Problema Investigado (Pág. Doc. 11–12 / Pág. PDF 13–14)
* **A Barreira Operacional dos Sistemas Acadêmicos:** Dificuldade recorrente enfrentada por discentes e docentes para navegar no SIGAA devido à sua interface pouco intuitiva, proliferação de menus e submenus confusos e documentação oficial dispersa.
* **Gargalos Diagnosticados:**
  1. Sobrecarga contínua dos setores de atendimento e secretarias acadêmicas da UFAL com dúvidas operacionais simples e repetitivas (processos de matrícula, trancamento de disciplinas, emissão de declarações);
  2. Demora no atendimento a demandas críticas decorrente da retenção de servidores em rotinas triviais de suporte;
  3. Falta de autonomia dos estudantes na resolução de dúvidas de navegação nas telas do sistema corporativo.

### B. Objetivo Geral (Pág. Doc. 12 / Pág. PDF 14)
Desenvolver e validar o sistema **PLUTO**, uma solução integrada de chatbot baseada em Inteligência Artificial e na abordagem *Retrieval-Augmented Generation* (RAG) para auxiliar usuários do SIGAA a sanarem suas dúvidas operacionais de forma autônoma, complementada por um painel administrativo para gerenciamento da base de conhecimento, módulos e usuários.

### C. Objetivos Específicos (Pág. Doc. 12–13 / Pág. PDF 14–15)
1. Desenvolver aplicação web full-stack utilizando React, Next.js e TypeScript;
2. Implementar autenticação e autorização com controle de acesso baseado em funções (RBAC) e atributos (ABAC) com a plataforma Clerk;
3. Modelar o banco relacional PostgreSQL com a extensão `pgvector` para persistência de dados e busca de similaridade vetorial sem necessidade de banco vetorial externo dedicado;
4. Integrar o framework LangChain com a API da OpenAI (modelo de embeddings `text-embedding-3-small` e modelo gerador `GPT-4o-mini`);
5. Construir o painel administrativo para upload e gestão dinâmica de arquivos em PDF e TXT;
6. Validar qualitativamente a acurácia das respostas e mensurar os custos operacionais da solução perante 15 perguntas frequentes do SIGAA.

### D. Principal Contribuição Alegada pelo Autor (Pág. Doc. 69 / Pág. PDF 71)
Prover uma arquitetura completa de software em produção que unifica a recuperação vetorial de manuais do SIGAA (via RAG sobre PostgreSQL/pgvector) a um painel administrativo seguro com RBAC/ABAC, demonstrando a viabilidade de baixo custo operacional e alta precisão para o suporte universitário.

---

## 3. Metodologia, Arquitetura e Contexto

### A. Tecnologias e Arquitetura Full-Stack (Pág. Doc. 29–40 / Pág. PDF 31–42)
* **Frontend e Backend Integrados:** Next.js (com *Route Handlers* e Server Components), React.js e TypeScript;
* **Autenticação e Autorização:** Serviço Clerk com RBAC (*Role-Based Access Control*) e ABAC (*Attribute-Based Access Control*);
* **SGBD e Vetores:** **PostgreSQL** com a extensão **`pgvector`** (armazenando usuários, módulos, documentos e vetores densos na mesma infraestrutura relacional);
* **Orquestrador de IA:** **LangChain** (divisão de textos em *chunks*, injeção de contexto e controle de prompts);
* **Modelos da OpenAI:**
  - Embeddings: `text-embedding-3-small`;
  - Geração de Respostas: `GPT-4o-mini`;
* **Interface de Usuário:** Aplicação web responsiva com renderização de respostas em Markdown.

### B. Base de Conhecimento Utilizada (Pág. Doc. 32, 61 / Pág. PDF 34, 63)
* Documento de **42 páginas** em formato PDF/TXT compilando manuais, guias oficiais de orientação e FAQs do SIGAA da UFAL (cobrindo módulos de graduação, portal do discente, portal do docente, biblioteca, monitoria e cadastro único).

### C. Procedimento de Avaliação e Validação (Pág. Doc. 61–68 / Pág. PDF 63–70)
* Avaliação qualitativa e objetiva conduzida pelo autor através de **15 perguntas representativas** cobrindo rotinas centrais do SIGAA:
  1. Perda de prazo para criação de turmas por docentes;
  2. Consolidação de turmas com docente desligado;
  3. Disciplina ausente no Portal do Docente;
  4. Renovação de empréstimos na biblioteca;
  5. Erro de registro do ENADE no cadastro discente;
  6. Perda de matrícula online e prazos de rematrícula extraordinária;
  7. Desligamento de projeto de monitoria;
  8. Correção de dados no formulário do Cadastro Único;
  9. Procedimento para trancamento de matrícula no sistema;
  10. Erros de login ("usuário/senha inválidos" e "Acesso Bloqueado");
  11. Realização de matrícula online passo a passo;
  12. Inscrição em oportunidades de bolsa no sistema;
  13. Emissão de certificado de conclusão de curso;
  14. Atualização de e-mail institucional por docentes.
* Critérios de julgamento: confronto direto entre o passo a passo gerado pelo chatbot e os manuais oficiais do SIGAA, com atribuição de notas de 0 a 10.

---

## 4. Resultados e Conclusões

### A. Resultados Quantitativos da Validação (Quadro 2, Pág. Doc. 62–67 / Pág. PDF 64–69)
* **Distribuição das Notas Atribuídas (Escala 0 a 10):**
  - **Nota 10 (100% correto):** 14 perguntas (**93,33%** do total);
  - **Nota 8 (correto com imprecisão pontual de chunking):** 1 pergunta (6,67% — questão sobre inscrição em bolsas auxílio);
  - **Média Geral de Desempenho:** **9,87 / 10**.
* **Diagnóstico da Falha na Pergunta de Nota 8:** O autor demonstrou tecnicamente que o passo a passo sobre o Cadastro Único foi quebrado entre dois *chunks* distintos durante a vetorização, impedindo que o *retriever* recuperasse a completude do procedimento (p. 67 doc / p. 69 PDF).

### B. Análise de Custos e Escalabilidade Operacional (Pág. Doc. 67–68 / Pág. PDF 69–70)
* **Custo do Experimento de Validação:**
  - Processamento do documento de 42 páginas + geração das 15 respostas: **US$ 0,01** (~R$ 0,05);
  - Custo isolado das 15 respostas geradas: **US$ 0,009** (menos de cinco centavos de real);
* **Estimativa para Cenário de Alta Demanda:**
  - Geração de 1.000 respostas diárias pelo PLUTO custaria apenas **R$ 3,47 por dia**, comprovando a altíssima relação custo-benefício frente ao trabalho humano manual.

### C. Conclusões do Autor (Pág. Doc. 69 / Pág. PDF 71)
* O PLUTO provou ser uma solução altamente eficiente para automatizar o suporte de primeiro nível sobre a operação do SIGAA;
* A arquitetura híbrida de PostgreSQL com `pgvector` eliminou a necessidade de contratar e gerenciar bancos vetoriais dedicados externos;
* O sistema não substitui a atuação humana, dependendo de manutenção contínua da base de conhecimento conforme o SIGAA recebe novas versões.

---

## 5. Limitações e Trabalhos Futuros

### A. Limitações Declaradas no Texto Original (Pág. Doc. 69–70 / Pág. PDF 71–72)
1. **Dependência de Serviços Proprietários Pagos:** Uso de APIs da OpenAI (GPT-4o-mini e embeddings), que impõem entraves burocráticos de faturamento para universidades públicas federais;
2. **Dependência de Gestão Manual da Base:** Necessidade de um administrador humano (papel RBAC) para atualizar e cadastrar novos documentos quando o sistema acadêmico for atualizado;
3. **Restrição de Formatos de Arquivo:** Aceitação exclusiva de arquivos em PDF e TXT;
4. **Atuação como Consultor Estático de Telas:** O assistente orienta "onde clicar" nos menus do SIGAA, mas **não sabe quem é o usuário, não acessa o prontuário do discente no banco corporativo e não verifica se o aluno cumpre os requisitos normativos** para efetivar a matrícula ou trancamento (p. 69–70 doc / p. 71–72 PDF).

### B. Trabalhos Futuros Literais (Pág. Doc. 70–71 / Pág. PDF 72–73)
> *"5.2 Trabalhos Futuros:  
> • **Implementação de técnicas avançadas de RAG:** Uma abordagem promissora para melhorar o desempenho do chatbot é a utilização do **re-rank de embeddings**, uma técnica de pós-recuperação que permite reorganizar os trechos recuperados e priorizar os mais relevantes no prompt [...], evitando sobrecarga nos LLMs (citando Gao et al., 2024).  
> • **Mecanismo de cache de respostas:** reduzir o custo operacional e responder perguntas frequentes com maior rapidez.  
> • **Modelos locais de código aberto:** reduzir a dependência da OpenAI e rodar modelos open-source em infraestrutura própria por privacidade e soberania de dados.  
> • **Expansão de formatos suportados:** suporte a DOCX, PPTX e HTML.  
> • **Integração com o setor de tecnologia da UFAL:** adoção oficial e treinamentos para servidores."*

---

## 6. Confronto Detalhado com os 5 Eixos do seu TCC

```
                          AUDITORIA DO ESTUDO DE OLIVEIRA (2025)
  ┌───────────────────────────────────────────────┬────────────────────────────────────────────┐
  │ Eixo de Investigação do seu TCC               │ O que o PLUTO (Oliveira, 2025) fez na UFAL?│
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 1. Recuperação e aplicação de normas          │ PARCIAL. Indexa manuais e tutoriais de     │
  │    institucionais (Regulamentos didáticos)    │ telas do SIGAA, mas não audita regulamentos│
  │                                               │ didáticos em sua profundidade jurídica.    │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 2. Uso de ferramentas externas por LLMs       │ NÃO. Não utiliza Function Calling nem MCP. │
  │    (Protocolos abertos / Servidor MCP)        │ Fluxo RAG fixo acoplado ao Next.js e ao    │
  │                                               │ PostgreSQL/pgvector.                       │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 3. Geração de documentos formais sujeitos     │ NÃO. 100% das saídas são textos curtos de  │
  │    a regras (Minutas de Requerimento A4)      │ instrução de telas exibidos na interface.  │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 4. Avaliação objetiva da conformidade         │ NÃO. Avaliação baseou-se em notas de 0 a   │
  │    documental (Métrica TCD)                   │ 10 atribuídas pelo próprio autor sobre a   │
  │                                               │ exatidão dos cliques nos menus.            │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 5. Efeito da disponibilidade de informações   │ NÃO. Não realizou desenho experimental;    │
  │    normativas e cadastrais (Fatorial 2x2)     │ não variou fatores em matriz comparativa.  │
  └───────────────────────────────────────────────┴────────────────────────────────────────────┘
```

---

## 7. Relação com o seu TCC e Definição da Lacuna Científica

### A. Semelhanças Notáveis
* Ambas as pesquisas operam no domínio de sistemas acadêmicos federais no Nordeste (UFAL e IFS);
* Compartilham o foco em rotinas acadêmicas críticas (matrícula, trancamento de disciplinas, emissão de declarações e certificados);
* Utilizam RAG com orquestração via LangChain e embeddings densos.

### B. Diferenças e Limites da Abordagem do PLUTO
1. **Natureza da Base:** O PLUTO atua sobre manuais de interface ("em qual botão clicar"); o seu TCC atua sobre o **Regulamento da Organização Didática (ROD)** do IFS ("se o aluno tem direito regimental ao pedido");
2. **Integração com Dados Vivos:** O PLUTO não consulta quem é o discente; o seu TCC implementa **ferramentas MCP** que buscam matrícula, histórico e dados de integralização diretamente no **SUAP**;
3. **Produto da Interação:** O PLUTO fornece orientações textuais na tela; o seu TCC produz uma **minuta documental de requerimento acadêmico formatada para protocolo**.

### C. A Verdadeira Lacuna Identificada (Prevenção de Conclusões Precipitadas)
* O PLUTO (2025) cumpriu com êxito sua proposta de ser um guia operacional de telas do SIGAA, atingindo nota 9,87/10 e custo irrisório de US$ 0,009. **O estudo não falhou em seu escopo.**
* A lacuna reside no fato de que saber "onde clicar para trancar a matrícula" não assegura que o estudante preencha os requisitos regimentais para que o requerimento seja deferido (como não ultrapassar o limite máximo de trancamentos ou estar em prazo regular do calendário).
* O seu TCC avança precisamente dessa fronteira descritiva para uma fronteira normativa e acionável: enquanto o PLUTO ensina o caminho dos menus, o seu assistente afere o amparo legal perante o SUAP e gera o requerimento formal em conformidade institucional.

---

## 8. Evidências Textuais e Rastreabilidade para Citação no TCC

* **Citação sobre o Custo-Benefício Operacional do RAG:**
  > *"O experimento evidenciou que o custo-benefício da ferramenta é altamente vantajoso, uma vez que as 15 respostas geradas pelo chatbot foram satisfatórias [...], com um custo de US$ 0,009, que equivale a menos de cinco centavos de real."*  
  > (OLIVEIRA, 2025, p. 68 do documento / p. 70 do PDF).

* **Citação da Limitação sobre a Dependência de Atualização Manual:**
  > *"Outro fator limitante do sistema é a necessidade de manter a base de conhecimento que alimenta o chatbot sempre atualizada, à medida que o SIGAA receba atualizações [...], no entanto, para que isso ocorra é necessário que uma pessoa gerencie o sistema..."*  
  > (OLIVEIRA, 2025, p. 69–70 do documento / p. 71–72 do PDF).

* **Citação do Trabalho Futuro sobre Reranking:**
  > *"Uma abordagem promissora para melhorar o desempenho do chatbot é a utilização do re-rank de embeddings, uma técnica de pós-recuperação que permite reorganizar os trechos recuperados e priorizar os mais relevantes no prompt. Essa técnica evita a sobrecarga de informações nos LLMs..."*  
  > (OLIVEIRA, 2025, p. 70 do documento / p. 72 do PDF).
