# Ficha de Leitura Crítica e Analítica: Assistente MINERVA (Honorato e Alves, 2026)

> **Arquivo Original Auditado:** [`resources/references/correlatos/honorato2026-minerva-apoio-coordenacoes-ifpb.pdf`](../references/correlatos/MINERVA%20ASSISTENTE%20VIRTUAL%20DE%20APOIO%20A%20COORDENAÇÕES%20DE%20CURSO.pdf) (66 páginas).  
> **Grau Acadêmico:** Trabalho de Conclusão de Curso (Bacharelado em Engenharia de Computação) — IFPB Campus Campina Grande, Fevereiro de 2026.  
> **Finalidade:** Auditoria aprofundada para sustentação da Seção 2.5 do TCC, respondendo aos 38 critérios do checklist de leitura e confrontando com o desenho experimental (RAG + MCP + TCD).

---

## 1. Identificação do Trabalho

* **Título Completo:** MINERVA: Assistente Virtual de Apoio a Coordenações de Curso
* **Autores:** Thiago Matheus Honorato e Eduardo Nogueira Alves
* **Orientador:** Prof. Me. Igor Barbosa da Costa
* **Ano de Publicação / Defesa:** Fevereiro de 2026 (Catalogação: 2025/2026)
* **Tipo de Publicação:** Trabalho de Conclusão de Curso (Monografia de Graduação em Engenharia de Computação, 66 f.)
* **Instituição:** Instituto Federal de Educação, Ciência e Tecnologia da Paraíba (IFPB), Unidade Acadêmica de Informática (UAI), *Campus* Campina Grande
* **Localização no Acervo:** `resources/references/correlatos/honorato2026-minerva-apoio-coordenacoes-ifpb.pdf`

---

## 2. Problema, Objetivo e Contribuição

### A. Problema Investigado (Pág. Doc. 1–2 / Pág. PDF 13–14)
* **A Dor Institucional:** Sobrecarga severa das coordenações de curso com grande volume de atendimentos repetitivos a discentes e docentes sobre normas acadêmicas, matrículas, trancamentos, prazos, ementas e procedimentos regimentais.
* **Gargalos Diagnosticados:**
  1. Dispersão das informações em múltiplos sites e documentos em PDF;
  2. Falta de consistência e lentidão nas respostas fornecidas aos estudantes;
  3. Consumo excessivo de tempo dos servidores e coordenadores em rotinas manuais simples;
  4. Ampla preferência dos discentes por canais conversacionais instantâneos (WhatsApp e Discord) em detrimento de portais web tradicionais.

### B. Questão de Pesquisa Formulada (Pág. Doc. 2–3 / Pág. PDF 14–15)
> *"Como um assistente virtual baseado em técnicas de Retrieval-Augmented Generation (RAG) pode apoiar a coordenação de curso na gestão de dúvidas acadêmicas recorrentes e na centralização de informações institucionais?"* (p. 2)

### C. Objetivo Geral (Pág. Doc. 3 / Pág. PDF 15)
Desenvolver e validar um assistente virtual de apoio a coordenações de curso, integrado ao WhatsApp e ao Discord, capaz de fornecer respostas rápidas, precisas e contextualizadas sobre informações acadêmicas a partir de documentos institucionais, utilizando como estudo de caso o curso de Engenharia de Computação do IFPB.

### D. Objetivos Específicos (Pág. Doc. 3 / Pág. PDF 15)
1. Implementar um backend em Flask para processamento de consultas e geração de respostas;
2. Criar mecanismos de extração e indexação vetorial de conteúdos em PDF para buscas semânticas;
3. Estruturar o pipeline de RAG orquestrado pelo framework LangChain;
4. Integrar o serviço com a API Google Gemini (modelo generativo e embeddings);
5. Desenvolver bots de atendimento para WhatsApp (via `wppconnect`) e Discord (via API nativa);
6. Integrar uma camada complementar de planilhas administrativas via Google Sheets API;
7. Avaliar o sistema quanto à efetividade das respostas e usabilidade discente em ambiente controlado.

### E. Principal Contribuição Alegada pelos Autores (Pág. Doc. 2, 47 / Pág. PDF 14, 59)
Apresentar uma arquitetura RAG híbrida em camadas que combina documentos estáticos oficiais (PPC e Normas Didáticas) e planilhas dinâmicas de FAQs atualizadas pela coordenação, disponibilizada diretamente nos aplicativos de mensagens de uso cotidiano dos alunos.

---

## 3. Metodologia, Arquitetura e Contexto

### A. Tecnologias e Técnicas Empregadas (Pág. Doc. 15–18 / Pág. PDF 27–30)
* **Linguagem e Backend:** Python com framework Flask;
* **Orquestrador de IA:** LangChain (divisão em *chunks*, injeção de contexto e controle de fluxo);
* **Modelos de IA:** Google Gemini 2.5 Flash (geração de texto) e `models/embedding-001` (embeddings vetoriais);
* **Banco de Vetores:** FAISS (*Facebook AI Similarity Search*) local;
* **Conector Dinâmico:** Google Sheets API para leitura de planilhas administrativas mantidas no Google Drive;
* **Interfaces de Usuário:** WhatsApp (biblioteca `wppconnect`) e Discord (API oficial).

### B. Contexto e Fontes de Dados (Pág. Doc. 14 / Pág. PDF 26)
* **Documentos Estáticos Oficiais:** Projeto Pedagógico do Curso (PPC de Engenharia de Computação) e Normas Didáticas do Ensino Superior do IFPB em formato PDF;
* **Planilhas Dinâmicas:** Planilha do Google Sheets contendo perguntas e respostas frequentes cadastradas manualmente pela coordenação para preencher lacunas não documentadas nos PDFs.

### C. Procedimento de Avaliação Empírica (Pág. Doc. 20–25 / Pág. PDF 32–37)
A avaliação foi dividida em dois eixos metodológicos:
1. **Eixo 1 — Testes Internos (100 Perguntas):**
   * Banco de 100 perguntas elaboradas pelos autores em conjunto com a coordenação, distribuídas em 7 categorias: *Estágio, Disciplinas Optativas, TCC, Atividades Complementares, Matrícula, Grade Curricular e Laboratórios/Geral*;
   * Análise factual da precisão, completude, contextualização e tempo de resposta em servidor local via Postman.
2. **Eixo 2 — Avaliação Externa de Usabilidade (Grupo Piloto no Discord):**
   * 10 estudantes voluntários interagiram livremente com o assistente em servidor dedicado do Discord;
   * Aplicação de questionário pós-uso com 3 variáveis: número de interações, nota de satisfação de 0 a 10 e campo aberto de sugestões qualitativas.

---

## 4. Resultados e Conclusões

### A. Resultados Quantitativos dos Testes Internos (Tabela 4.1, Pág. Doc. 24 / Pág. PDF 36)
* **Total de perguntas testadas:** 100 perguntas;
* **Respostas corretas baseadas nos documentos (RAG em PDF):** 62%;
* **Respostas corretas via planilha administrativa (Google Sheets):** 18%;
* **Perguntas sem resposta na base (ausência de dados):** 20%;
* **Taxa Total de Respostas Corretas:** **80%** (na Tabela 4.1; no Resumo do trabalho é citado 76% de acertos estritos);
* **Latência de Resposta:** Tempo médio de **5,5 segundos** (mínimo de 3,0s e máximo de 8,0s).

### B. Resultados da Avaliação Externa com Discentes (Tabela 4.3, Pág. Doc. 25 / Pág. PDF 37)
* **Volume de Interações por Usuário:**
  * 1 a 10 perguntas: 50% dos discentes;
  * 11 a 20 perguntas: 40% dos discentes;
  * Mais de 20 perguntas: 10% dos discentes.
* **Notas de Qualidade Geral Atribuídas (Escala 0 a 10):**
  * Nota 8: 50% dos participantes;
  * Nota 9: 30% dos participantes;
  * Nota 10: 10% dos participantes;
  * Nota 5: 10% dos participantes;
  * **Média Global de Satisfação:** **8,2 / 10** (média ponderada exata: $5\times0{,}10 + 8\times0{,}50 + 9\times0{,}30 + 10\times0{,}10 = 8{,}2$).

### C. Conclusões dos Autores (Pág. Doc. 47–49 / Pág. PDF 59–61)
* Os autores concluem que a Minerva atingiu os requisitos funcionais, demonstrando ser viável empregar RAG e LLMs para apoiar coordenações de curso e reduzir o fluxo de mensagens manuais;
* O uso de planilhas auxiliares mitigou a rigidez de bases puramente documentais, embora demande alimentação manual constante.

---

## 5. Limitações e Trabalhos Futuros

### A. Limitações Declaradas no Texto Original (Pág. Doc. 27–28, 48 / Pág. PDF 39–40, 60)
1. **Perguntas vagas ou amplas:** Quando o discente faz perguntas sem contexto, o modelo gera respostas genéricas ou não localiza o trecho correto no PDF;
2. **Dependência manual da planilha:** A base de planilhas depende de atualização contínua e manual por servidores;
3. **Falta de escalabilidade e testes de carga:** Não foram executados testes sob carga massiva de múltiplos usuários concorrentes;
4. **Preocupações com a LGPD e privacidade no WhatsApp:** O uso do WhatsApp comercial impõe riscos de governança de dados pessoais;
5. **Incapacidade de consultar dados do discente:** O assistente não sabe quem é o estudante, não acessa notas, faltas, histórico nem dados de matrícula no sistema acadêmico corporativo.

### B. Trabalhos Futuros Literais (Pág. Doc. 49 / Pág. PDF 61)
> *"5.1 Trabalhos Futuros:  
> • **Integração com o HIFPB:** aprimorar o assistente **conectando-o diretamente ao sistema acadêmico do campus**, permitindo que o bot responda dúvidas específicas sobre horários, professores, componentes curriculares, **matrícula** e informações atualizadas da grade curricular.  
> • **Sistema de Notificações Automáticas utilizando o Calendário Acadêmico:** permitir que o bot envie alertas sobre matrículas abertas, prazos institucionais e lançamento de novos editais, aumentando o engajamento e a utilidade prática do sistema.  
> • **Validação Automática de Certificados por Arquivo:** implementar um módulo capaz de receber arquivos de certificados enviados pelos usuários e validá-los automaticamente..."*

---

## 6. Confronto Detalhado com os 5 Eixos do seu TCC

O quadro a seguir audita minuciosamente o trabalho da Minerva frente aos cinco eixos investigados na sua pesquisa:

```
                          AUDITORIA DO ESTUDO DA MINERVA
  ┌───────────────────────────────────────────────┬────────────────────────────────────────────┐
  │ Eixo de Investigação do seu TCC               │ O que a Minerva (Honorato & Alves) fez?    │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 1. Recuperação e aplicação de normas          │ SIM. Recupera trechos do PPC e Normas      │
  │    institucionais (Regulamentos didáticos)    │ Didáticas do IFPB em formato PDF via FAISS.│
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 2. Uso de ferramentas externas por LLMs       │ NÃO PADRONIZADO. Não usa MCP nem Function  │
  │    (Protocolos abertos / Servidor MCP)        │ Calling. Usa script fixo para ler Google   │
  │                                               │ Sheets via API em caso de falha do RAG.    │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 3. Geração de documentos formais sujeitos     │ NÃO. 100% das saídas são mensagens curtas  │
  │    a regras (Minutas de Requerimento A4)      │ de texto conversacional no WhatsApp/Discord│
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 4. Avaliação objetiva da conformidade         │ NÃO. Avaliação baseou-se em acerto manual  │
  │    documental (Métrica TCD)                   │ de FAQ e formulário subjetivo discente     │
  │                                               │ (notas de 0 a 10).                         │
  ├───────────────────────────────────────────────┼────────────────────────────────────────────┤
  │ 5. Efeito da disponibilidade de informações   │ NÃO. Não realizou desenho experimental;    │
  │    normativas e cadastrais (Fatorial 2x2)     │ não variou sistematicamente a presença de  │
  │                                               │ fatores de informação para medir o impacto.│
  └───────────────────────────────────────────────┴────────────────────────────────────────────┘
```

---

## 7. Relação com o seu TCC e Definição da Lacuna

### A. Semelhanças Notáveis
* Ambas as pesquisas operam no ecossistema da **Rede Federal de Educação Profissional e Tecnológica (IFs)** no Nordeste (IFPB e IFS);
* Compartilham o uso de modelos de linguagem generativos acoplados a bases documentais de normas didáticas institucionais;
* Identificam os mesmos problemas: sobrecarga administrativa, dúvidas repetitivas de matrícula e trancamento, e necessidade de apoio conversacional.

### B. Diferenças e Limites da Abordagem da Minerva
1. **Camada de Integração:** A Minerva recorreu ao Google Sheets como alternativa paliativa manual; o seu TCC implementa um **servidor MCP desacoplado** conectado via API ao sistema acadêmico corporativo oficial (**SUAP**);
2. **Natureza da Saída:** A Minerva limita-se a responder mensagens informativas curtas de chat; o seu TCC gera uma **minuta documental formal de requerimento em folha A4** com dados cadastrais e amparo regulamentar;
3. **Método de Avaliação:** A Minerva utilizou notas de percepção subjetiva de usuários; o seu TCC adota um **desenho fatorial $2 \times 2$** mensurando a **Taxa de Conformidade do Documento (TCD)**.

### C. A Verdadeira Lacuna Identificada (Sem conclusões precipitadas)
* A contribuição do seu TCC **não é dizer que a Minerva errou ou falhou**. A Minerva foi bem-sucedida em seu escopo de chatbot para coordenação com 76% de acertos e nota 8,3/10.
* A lacuna reside no fato de que os próprios autores da Minerva apontaram como seu **trabalho futuro prioritário número 1** a necessidade de *"conectar o assistente diretamente ao sistema acadêmico institucional e ao calendário acadêmico oficial"* (p. 49).
* O seu TCC avança exatamente a partir dessa fronteira: constrói a arquitetura RAG + MCP que integra o SUAP e o Calendário Acadêmico do IFS, e demonstra experimentalmente o impacto dessa integração sobre a conformidade de requerimentos discentes.

---

## 8. Evidências Textuais e Rastreabilidade para Citação no TCC

* **Citação da Limitação de Dados:**
  > *"O assistente não possui integração direta com o sistema acadêmico corporativo do campus, dependendo de planilhas mantidas manualmente pela equipe da coordenação."*  
  > (HONORATO; ALVES, 2026, p. 48 do documento / p. 60 do PDF).
* **Citação do Trabalho Futuro de Integração:**
  > *"Integração com o HIFPB: aprimorar o assistente conectando-o diretamente ao sistema acadêmico do campus, permitindo que o bot responda dúvidas específicas sobre horários, professores, componentes curriculares, matrícula e informações atualizadas da grade curricular."*  
  > (HONORATO; ALVES, 2026, p. 49 do documento / p. 61 do PDF).
* **Citação do Calendário Acadêmico:**
  > *"Sistema de Notificações Automáticas utilizando o Calendário Acadêmico: permitir que o bot envie alertas sobre matrículas abertas, prazos institucionais e lançamento de novos editais..."*  
  > (HONORATO; ALVES, 2026, p. 49 do documento / p. 61 do PDF).
