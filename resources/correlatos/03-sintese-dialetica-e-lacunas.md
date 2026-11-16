# Síntese Dialética, Relação com Trabalhos Futuros e Formulação da Lacuna

> **Projeto:** TCC — Bacharelado em Sistemas de Informação (IFS *Campus* Lagarto)  
> **Tema:** Assistente Conversacional Acadêmico Híbrido baseado em RAG e MCP para Suporte a Requerimentos Discentes e Integração ao SUAP  
> **Arquivos Associados:** [`01-extracao-e-evidencias-literais.md`](./01-extracao-e-evidencias-literais.md) e [`02-matriz-de-classificacao-e-comparacao.md`](./02-matriz-de-classificacao-e-comparacao.md)  
> **Base Metodológica:** Lakatos & Marconi (2003, p. 118, 225) e Severino (2007, p. 148–150)

---

## Sumário

1. [Síntese Dialética da Trajetória Tecnológica em IFEs](#1-síntese-dialética-da-trajetória-tecnológica-em-ifes)
2. [Confronto Rigoroso dos Trabalhos Futuros com o Desenho Experimental](#2-confronto-rigoroso-dos-trabalhos-futuros-com-o-desenho-experimental)
3. [A Verdadeira Lacuna Identificada (Prevenção de Conclusões Precipitadas)](#3-a-verdadeira-lacuna-identificada-prevenção-de-conclusões-precipitadas)
4. [A Articulação Metodológica com as Evidências Complementares](#4-a-articulação-metodológica-com-as-evidências-complementares)
5. [Roteiro Argumentativo para a Redação e Defesa Perante a Banca](#5-roteiro-argumentativo-para-a-redação-e-defesa-perante-a-banca)

---

## 1. Síntese Dialética da Trajetória Tecnológica em IFEs

Em conformidade com a lição de Severino (2007, p. 150), a fundamentação acadêmica deve *"comparar as várias posições que se entrechocam dialeticamente"*. A literatura recente sobre interfaces conversacionais em Instituições Federais de Ensino (2021–2026) não é estática: ela reflete uma **curva evolutiva de amadurecimento paradigmático**:

```
      EVOLUÇÃO DOS PARADIGMAS DE ASSISTENTES CONVERSACIONAIS EM IFEs
  
  [Fase 1: Rigidez Estrutural] ──────> [Fase 2: Semântica Desacoplada] ──────> [Fase 3: Hibridismo e Ação]
   Feitoza (2021) & Silva (2022)        Oliveira (2025) & Cabral (2025)          Honorato (2026) & Neves (2024)
   • Árvores de decisão comerciais     • RAG clássico e avançado                • Conexão a planilhas externas
   • Redes densas supervisionadas      • Indexação vetorial de normas           • Proposta de microsserviços
   • Vocabulário fixo em botões/JSON   • Redução drástica de alucinações        • Demanda por dados vivos
          │                                   │                                        │
          ▼                                   ▼                                        ▼
    Gargalo Factual:                    Gargalo Factual:                         Gargalo Factual:
    Inflexibilidade e quebra            Recuperação em tese;                     Falta de padronização aberta;
    fora dos fluxos prévios.            não sabe quem é o aluno.                 não emite documento formal.
```

### 1.1 Convergências da Literatura
Todos os autores, sem exceção, convergem em três constatações fundamentais:
1. **O problema institucional crônico:** Secretarias acadêmicas, coordenações de curso e setores de registros enfrentam sobrecarga severa provocada por dúvidas repetitivas sobre editais, matrículas e trâmites regulamentares;
2. **A limitação de portais estáticos:** Alunos enfrentam barreiras severas de usabilidade para encontrar informações nos sistemas tradicionais (SUAP e SIGAA), demandando assistência conversacional ágil;
3. **A insuficiência de respostas genéricas:** Informações vagas ou imprecisas provocam retrabalho nos setores administrativos e podem induzir o estudante a erros processuais.

### 1.2 Divergências e Transições Metodológicas
* **Feitoza (2021)** apostou em plataformas comerciais *no-code* com fluxos guiados por botões, sacrificando a flexibilidade da linguagem natural para garantir previsibilidade;
* **Silva (2022)** migrou para aprendizado de máquina supervisionado com redes neurais densas, mas esbarrou no alto custo de re-treinamento manual contínuo a cada publicação de edital;
* **Oliveira (2025) e Cabral (2025)** superaram a necessidade de re-treinamento através de RAG sobre manuais e regulamentos em PDF, porém mantiveram a atuação do assistente limitada a consultas passivas;
* **Honorato e Alves (2026)** perceberam que documentos em PDF são insuficientes para a rotina diária e agregaram planilhas do Google Sheets para avisos pontuais, mas admitiram a fragilidade de manutenção manual desse arranjo.

---

## 2. Confronto dos Trabalhos Futuros com o Desenho do Presente Trabalho

A análise dos textos integrais evidencia que os próprios autores da literatura selecionada registraram, em suas considerações finais, perspectivas de pesquisa convergentes com os eixos investigados neste trabalho.

A tabela a seguir estabelece o confronto sistemático entre as perspectivas apontadas pelos autores e a abordagem investigada no presente projeto:

| Estudo Correlato | Perspectiva de Trabalho Futuro no Texto Original | Abordagem Investigada no Presente Trabalho |
| :--- | :--- | :--- |
| **Silva (2022, p. 53/55)** | *"ampliação da sua base de dados [...] tais como assuntos da Coordenadoria de Registros Acadêmicos, dúvidas sobre o Regulamento de Organização Didática..."* | **Delimitação de Domínio:** Adota o Regulamento da Organização Didática (ROD) do IFS e procedimentos acadêmicos de registros escolares como domínio normativo do protótipo. |
| **Oliveira (2025, p. 70/72)** | *"O assistente opera como consultor de telas a partir de documentação estática, não verificando a situação acadêmica do aluno solicitante..."* | **Articulação com Dados Discentes:** Disponibiliza ferramentas de consulta a dados sintéticos discentes via MCP para avaliar requisitos normativos antes da elaboração do pedido. |
| **Cabral (2025, p. 55/56)** | *"o sistema atua sobre normas gerais em tese, sem correlacionar o regulamento com a situação cadastral do estudante no SIGAA..."* | **Consulta Conjunta:** Investiga a influência da disponibilização simultânea de regras regimentais e dados cadastrais discentes sobre a conformidade de solicitações específicas. |
| **Honorato & Alves (2026, p. 49/61)** | *"Integração com o HIFPB: aprimorar o assistente conectando-o diretamente ao sistema acadêmico do campus [...]. Sistema de Notificações com o Calendário Acadêmico..."* | **Padronização via MCP:** Emprega a especificação aberta do Model Context Protocol (MCP) para desacoplar as ferramentas de consulta às regras, ao calendário acadêmico e aos dados discentes. |
| **Neves (2024, p. 50/50)** | *"desenvolvimento efetivo dos conectores com a API do SIGAA para obtenção de dados em tempo real [...] e testes sistemáticos de acurácia..."* | **Avaliação Empírica Controlada:** Constrói um protótipo com ferramentas funcionais e estrutura uma avaliação empírica quantitativa por meio de um desenho fatorial $2 \times 2$ e métrica explícita (TCD). |

---

## 3. A Delimitação da Lacuna e Contribuição Específica da Pesquisa

Em consonância com o método científico, a contribuição desta pesquisa não deve ser formulada sob a alegação de "solução definitiva" ou "ineditismo absoluto em toda a literatura". Os estudos anteriores possuem méritos consolidados:
* **Neves (2024)** formalizou conceitualmente a relevância da integração de microsserviços entre modelos generativos e dados acadêmicos;
* **Honorato e Alves (2026)** demonstraram a viabilidade de consultar fontes dinâmicas externas ao RAG estático ao conectar a API do Google Sheets;
* **Cabral (2025)** estabeleceu rigor metodológico na avaliação de recuperação normativa por meio de frameworks sintéticos (RAGAS).

### A Contribuição Específica Investigada no Trabalho
A diferenciação do presente trabalho perante o conjunto de estudos selecionados estrutura-se em três eixos proporcionais às evidências:

1. **Abordagem Arquitetural:**  
   Empregar a especificação aberta do *Model Context Protocol* (MCP) como camada padronizada de interoperabilidade entre o modelo de linguagem e ferramentas desacopladas de negócio, viabilizando consultas controladas a regras do ROD, prazos do calendário e dados sintéticos discentes;
2. **Abordagem Funcional:**  
   Investigar a produção orientada de minutas formais de requerimentos acadêmicos (Trancamento de Matrícula e Exame de Proficiência) em folha estruturada A4, em vez de restringir a intervenção a respostas conversacionais informais em telas de chat;
3. **Abordagem Metodológica de Avaliação:**  
   Estruturar a avaliação da conformidade documental por meio da Taxa de Conformidade do Documento (TCD) em um desenho experimental fatorial $2 \times 2$, permitindo mensurar empiricamente os efeitos principais e combinados da presença de informações normativas e cadastrais discentes.

---

## 4. A Articulação Metodológica com as Evidências Complementares

Os trabalhos complementares presentes no acervo fortalecem as justificativas contextuais e institucionais do seu TCC:

* **Jacione Borges de Souza (2024, UFRN/IFRN):** Comprova documentalmente que o preenchimento incorreto e livre de requerimentos no SUAP provoca atrasos processuais, retrabalho administrativo e vazamentos acidentais de dados pessoais (CPF, nome, endereço) sob a LGPD. Isso legitima a necessidade de um assistente que gere minutas auditadas e em estrita conformidade legal.
* **Raquel Gomes Welter et al. (2023, IFC Camboriú):** Documenta que a principal causa de indeferimento de requerimentos discentes em Institutos Federais é a apresentação incorreta ou incompleta de documentos comprobatórios, validando a importância de checar requisitos antes de tramitar o pedido.
* **Artur Freire (2024, IFPB Cajazeiras):** Diagnostica que a complexidade de navegação no SUAP sobrecarrega a secretaria com dúvidas triviais, corroborando a escolha do SUAP como objeto de estudo.
* **Paulo A. Sabaini et al. (2025, IFES/IFPA):** Demonstra a dispersão documental em IFEs (mais de 37.000 documentos no IFES) e defende o desenvolvimento de assistentes com tecnologias abertas e soberanas, em consonância com a arquitetura livre do seu projeto.

---

## 5. Roteiro Argumentativo para a Redação e Defesa Perante a Banca

Ao apresentar a seção de Trabalhos Relacionados à banca examinadora, a linha de argumentação lógica recomendada é:

1. **Abertura:** Situar a pesquisa como parte da evolução dos assistentes conversacionais nas Instituições Federais de Ensino brasileiras (2021–2026);
2. **Primeiro Movimento (A Base Histórica):** Demonstrar como as abordagens baseadas em regras (Feitoza, 2021) e classificadores supervisionados (Silva, 2022) provaram a demanda de atendimento, mas esbarraram na rigidez e indicaram a necessidade de expansão para o ROD e sistemas corporativos;
3. **Segundo Movimento (A Era do RAG):** Explicar como o RAG resolveu a interpretação em linguagem natural de tutoriais do SIGAA (Oliveira, 2025) e regulamentos de graduação (Cabral, 2025), ressaltando que ambos operam "de fora para fora" sobre textos estáticos em tese;
4. **Terceiro Movimento (A Fronteira dos Sistemas):** Apresentar a transição para assistentes que demandam dados dinâmicos (Honorato & Alves, 2026; Neves, 2024), destacando as citações literais desses autores que apontam a conexão a sistemas acadêmicos corporativos como trabalho futuro indispensável;
5. **Quadro Comparativo:** Apresentar a Tabela 2.1 confrontando todas as soluções sob os mesmos critérios;
6. **Fechamento e Contribuição:** Demonstrar que o seu TCC não parte da estaca zero (Lakatos & Marconi, 2003, p. 225), mas sim resolve e avalia experimentalmente exatamente a lacuna aberta pela literatura: Modular RAG + Servidor MCP avaliados via Taxa de Conformidade do Documento (TCD) em desenho fatorial $2 \times 2$.
