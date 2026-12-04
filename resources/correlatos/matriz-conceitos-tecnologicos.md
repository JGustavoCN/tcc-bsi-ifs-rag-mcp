# Matriz de Fichamento Conceitual Tecnológico: Conceito × Fonte

> **Projeto:** TCC — Bacharelado em Sistemas de Informação (IFS *Campus* Lagarto)  
> **Tema:** Assistente Conversacional Acadêmico Híbrido baseado em RAG e MCP para Suporte a Requerimentos Discentes e Integração ao SUAP  
> **Data de Atualização:** 15 de Outubro de 2026  
> **Base Metodológica:** Lakatos e Marconi (2003, p. 30, 224–225) e Severino (2007, p. 60, 148–150) — Etapa 8.2 do [`guia-referencial-teorico.md`](../guias/guia-referencial-teorico.md)  
> **Escopo:** Mapeamento conceitual, fontes científicas auditadas, delimitação do protótipo e alinhamento com as três condições experimentais do TCC.

---

## 1. Visão Geral da Rastreabilidade Conceito × Fonte

Conforme destacam Lakatos e Marconi (2003, p. 224), o embasamento teórico exige a definição rigorosa dos termos e das teorias de base para assegurar a consistência do raciocínio demonstrativo (Severino, 2007, p. 148). Esta matriz garante que nenhuma afirmação técnica sobre capacidades ou limitações das tecnologias seja apresentada no texto sem a devida ancoragem na literatura científica e sem correspondência com a arquitetura real do protótipo.

```
                  [Problema: Conformidade em Requerimentos Discentes]
                                           │
             ┌─────────────────────────────┼─────────────────────────────┐
             ▼                             ▼                             ▼
     [Seção 2.2: LLMs]             [Seção 2.3: RAG]              [Seção 2.4: MCP]
   Capacidade Linguística e       Recuperação de Contexto       Protocolo Padronizado de
    Geração Autorregressiva              Normativo              Ferramentas e Recursos
             │                             │                             │
   Limitação: Alucinações        Limitação: Dependência        Limitação: Dependência de
  (Ji et al.; Zhao et al.)        da Fonte e Seleção             APIs e Governança
             └─────────────────────────────┼─────────────────────────────┘
                                           ▼
                 [Seção 2.5: Trabalhos Relacionados e Lacuna da Pesquisa]
```

---

## 2. Fichamento Conceitual da Seção 2.2: Modelos de Linguagem de Grande Escala (LLMs)

### 2.1 Pergunta-Guia e Raciocínio Demonstrativo
* **Pergunta Central da Seção:** *Por que a capacidade de geração de texto de um LLM não garante, por si só, que um requerimento acadêmico esteja correto e em conformidade com as normas institucionais?*
* **Tese da Seção:** Modelos de linguagem operam pela previsão sequencial de *tokens* condicionada a probabilidades aprendidas em grandes volumes de dados textuais. Sua coerência textual e fluência linguística não implicam exatidão factual nem conformidade regulamentar, exigindo a disponibilização de fontes de informação pertinentes e critérios objetivos de verificação.

### 2.2 Matriz Conceito × Fonte para a Seção 2.2

| Conceito / Termo | Definição Formal na Literatura | Mecanismo Operacional / Características | Limitações Intrínsecas e Riscos Documentais | Fonte(s) Auditadas no Acervo | Relação com o TCC |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Modelos de Linguagem de Grande Escala (LLMs)** | Modelos computacionais de aprendizado profundo treinados em grandes corpora textuais para prever e gerar sequências de linguagem natural. | Treinamento sobre padrões linguísticos; modelos autorregressivos estimam distribuições condicionais para estender sequências de entrada. | Desempenho condicionado à arquitetura, às instruções fornecidas, ao contexto e à natureza da tarefa; ausência de garantia intrínseca de factualidade. | `zhao2026llm` (p. 1 e 23 do PDF publicado); `vaswani2017` (p. 1–3 do PDF). | Atuam como o componente gerador e de interpretação linguística do protótipo conversacional. |
| **Previsão de Tokens e Mecanismos de Atenção** | Previsão sequencial de unidades discretas (*tokens*); a arquitetura Transformer modela dependências e relações entre elementos da sequência via mecanismos de atenção. | Mecanismos de autoatenção (*self-attention*) relacionam diferentes posições da sequência; a inferência autorregressiva prevê o próximo token $P(w_t \mid w_{<t})$. Hiperparâmetros como temperatura e top-p ajustam a amostragem na implementação. | A plausibilidade sintática é independente da exatidão das afirmações; o modelo pode produzir respostas gramaticalmente articuladas com premissas falsas. | `vaswani2017` (p. 2–6 do PDF); `zhao2026llm` (versão *Frontiers of Computer Science*). | Explica por que um assistente pode gerar uma justificativa de requerimento formalmente convincente, mas com prazos ou artigos inexistentes. |
| **Alucinação (*Hallucination*)** | Conteúdo gerado que é desprovido de suporte fático ou contradiz as informações de referência. Ji et al. (2023) distinguem *Factuality* (adequação aos fatos) de *Faithfulness* (fidelidade às fontes/instruções fornecidas). | Duas categorias centrais: (1) *Intrinsic Hallucination* (saída contradiz o contexto de entrada); (2) *Extrinsic Hallucination* (saída não pode ser verificada a partir do contexto de entrada). | Causas documentadas: imperfeições no corpus de treino, divergência entre fonte e alvo, viés de conhecimento paramétrico (*parametric knowledge bias*) e estratégias de decodificação. | `ji2023hallucination` (p. 4–5, 8–9 do PDF). | Fundamenta a necessidade de avaliar assistentes acadêmicos não pela fluidez superficial, mas pela conformidade factual e normativa das minutas (TCD). |
| **Contexto Acadêmico-Administrativo** | Caracterização do domínio de aplicação deste TCC: ambiente regulatório regido por normas estritas (ROD/IFS) e dados discentes formalizados (SUAP). | Requerimentos de Trancamento de Matrícula e Exame de Proficiência possuem condições formais vinculantes (prazos, limites temporais, integralização e pré-requisitos). | Respostas incorretas induzem o discente a erros procedimentais ou geram minutas indeferíveis na Coordenadoria de Registro Escolar (CRE). | Caracterização empírica e regulatória do projeto (ROD/IFS, Resolução 35/2016/CS/IFS). | Delimita o problema da pesquisa: garantir a conformidade formal e documental das saídas geradas pelo assistente perante a CRE. |
| **Disponibilização de Informações Externas** | Estratégia de fornecer fontes documentais e dados cadastrais no contexto do modelo para reduzir a dependência de sua memória paramétrica interna. | Injeção de regras normativas ou retorno de ferramentas estruturadas na janela de contexto durante a inferência. | **Ressalva epistemológica:** a inclusão de contexto não elimina alucinações; o modelo pode selecionar dados errados, interpretar normas de forma equivocada ou ignorar restrições. | `ji2023hallucination` (p. 27–30 do PDF); `zhao2026llm` (versão *Frontiers of Computer Science*). | Justifica o teste empírico sob três condições controladas de disponibilização de informação (C1, C2 e C3) para medir o impacto na conformidade documental. |

---

## 3. Fichamento Conceitual Preliminar da Seção 2.3: Retrieval-Augmented Generation (RAG)

### 3.1 Pergunta-Guia e Raciocínio Demonstrativo
* **Pergunta Central da Seção:** *Como a abordagem de recuperação de informações possibilita disponibilizar contexto normativo institucional ao modelo e quais são seus limites perante dados cadastrais discentes?*
* **Tese da Seção:** O RAG combina componentes de recuperação de informação com modelos geradores. A recuperação de regras normativas pode ser realizada sobre bases documentais ou por ferramentas estruturadas de consulta, mas sua eficácia depende da seleção precisa das fontes e não substitui o acesso aos dados transacionais do aluno.

### 3.2 Matriz Conceito × Fonte para a Seção 2.3

| Conceito / Termo | Fundamentação Teórica na Literatura | Mecanismo Concreto no Protótipo | Limitações e Desafios | Fonte(s) Auditadas no Acervo | Relação com o TCC |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Retrieval-Augmented Generation (RAG)** | Abordagem arquitetural que condiciona a geração de linguagem natural a informações recuperadas de fontes externas (Lewis et al., 2020; Gao et al., 2024). | No protótipo, a recuperação do contexto normativo do ROD/IFS é viabilizada por ferramenta estruturada de consulta a regras institucionais (`consultar-regras-rod`). | RAG e ferramentas estruturadas não são sinônimos: a ferramenta estruturada é o mecanismo de consulta adotado nesta implementação para recuperar artigos normativos sem ruídos de chunking genérico. | `lewis2020` (p. 9459–9465 do PDF); `gao2024rag` (p. 2–8 do PDF). | Fundamenta a disponibilização do contexto normativo (Regulamento da Organização Didática — ROD do IFS) para o assistente. |
| **Métricas de RAG (RAGAS) vs. Taxa de Conformidade (TCD)** | Framework consolidado para avaliação de sistemas RAG que contempla métricas objetivas de fidelidade ao contexto (*Faithfulness*), relevância da resposta (*Answer Relevancy*), precisão de contexto (*Context Precision*) e revocação de contexto (*Context Recall*). | As métricas de RAGAS avaliam a qualidade intrínseca do pipeline de recuperação e geração sob a perspectiva da engenharia de linguagem natural e aderência aos trechos recuperados. | RAGAS avalia a consistência do processo de recuperação e resposta textual, mas **não afere a conformidade documental e jurídica** exigida por normas administrativas institucionais. A TCD foi concebida especificamente para avaliar critérios documentais, normativos e cadastrais formais vinculantes. | `es2024ragas` (pp. 150–158, EACL 2024). | Estabelece a distinção epistemológica: RAGAS afere a qualidade de recuperação e geração linguística; a TCD afere a conformidade formal, administrativa e normativa dos requerimentos perante a CRE/IFS. |

---

## 4. Fichamento Conceitual Preliminar da Seção 2.4: Model Context Protocol (MCP)

### 4.1 Pergunta-Guia e Raciocínio Demonstrativo
* **Pergunta Central da Seção:** *Como o protocolo MCP padroniza a integração entre assistentes baseados em LLMs e ferramentas de consulta a sistemas institucionais (SUAP)?*
* **Tese da Seção:** O MCP estabelece uma especificação aberta cliente-servidor em JSON-RPC 2.0 que padroniza a exposição e o consumo de ferramentas (*tools*), recursos (*resources*) e prompts. Ele atua como infraestrutura de comunicação tanto para ferramentas de consulta normativa quanto para ferramentas de consulta cadastral discente.

### 4.2 Matriz Conceito × Fonte para a Seção 2.4

| Conceito / Termo | Definição Formal na Literatura | Mecanismo Operacional / Características | Limitações e Cuidados Técnicos | Fonte(s) Auditadas no Acervo | Relação com o TCC |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Model Context Protocol (MCP)** | Protocolo aberto de comunicação baseado em mensagens estruturadas (JSON-RPC 2.0) que padroniza a exposição de ferramentas e dados entre modelos de IA e sistemas externos. | Arquitetura cliente-servidor; define primitivas de comunicação: *Tools* (execução de funções), *Resources* (leitura de dados) e *Prompts* (templates estruturados). | A qualidade da invocação depende da clareza das descrições das ferramentas (*tool descriptions*); o protocolo padroniza mensagens, mas não garante segurança nem exatidão por si só. | `mcp2024spec`; `ray2025` (p. 3–15 do PDF); `hasan2026` (p. 1–6 do PDF). | Infraestrutura padronizada utilizada no protótipo para disponibilizar tanto ferramentas normativas quanto ferramentas cadastrais do SUAP. |
| **MCP vs. Integrações REST Proprietárias** | Padronização de esquemas de ferramentas (*JSON Schema*) e ciclo de vida de conexão, contrapondo-se a acoplamentos rígidos e pontuais de APIs tradicionais. | O cliente MCP negocia capacidades com o servidor; as ferramentas são expostas ao modelo com tipos e parâmetros declarados de forma homogênea. | Não elimina a latência da rede nem a necessidade de parametrização correta dos endpoints de retaguarda. | `ray2025` (p. 12–18 do PDF); `mcp2024spec`. | Permite desacoplar a lógica do assistente da API específica do SUAP, facilitando manutenção e reprodutibilidade. |
| **Governança e Proteção de Dados (LGPD)** | Cuidados de segurança e controle de acesso exigidos ao integrar assistentes virtuais a sistemas com dados pessoais discentes. | Uso de tokens de autenticação, escopo restrito de consulta (*least privilege*) e tratamento de dados cadastrais conforme a legislação. | O protocolo não implementa segurança automaticamente; a governança de acesso aos dados dos estudantes depende da implementação do servidor MCP e da API do SUAP. | `souza2024suap` (p. 8, 71–74 do PDF); `ray2025` (p. 32–38 do PDF). | A implementação deve contemplar controles de acesso e tratamento adequado dos dados pessoais, sem que o uso do MCP, por si só, assegure conformidade com a LGPD. |

### 4.3 Classificação Arquitetural da Recuperação e Orquestração no Protótipo

A caracterização da arquitetura do protótipo baseia-se na auditoria do código-fonte e nas decisões de arquitetura (`D-005`, `D-016`, `D-022`, `D-027`):

1. **Mecanismo de Recuperação Normativa (RAG Estruturado):** A ferramenta `consultar-regras-rod` consulta registros estruturados em JSON (`rodRegras.json`) tipados via schemas Zod (`IRodKnowledgeService` implementado por `RodEstruturadoService`). Cada dispositivo adota **Dupla Camada Semântica**: `dispositivo_literal` (para citações jurídicas fidedignas) e `regra_operacional` (para raciocínio cognitivo do LLM), acrescido de parâmetros de `condicao_logica`. Não utiliza embeddings estocásticos nem similaridade vetorial por cosseno, eliminando o ruído de chunking genérico.
2. **Orquestração e Chamada de Ferramentas:** O modelo gerador (LLM) analisa a intenção do usuário e decide dinamicamente quais ferramentas MCP invocar (`obter-dados-discente`, `consultar-calendario-academico`, `consultar-regras-rod`, `gerar-requerimento`).
3. **Iteratividade e Protocolo Dialógico:** O sistema opera em ciclos de diálogo e refinamento (*tool-calling* iterativo). O modelo pode realizar consultas preliminares silenciosas para triagem temporal e normativa antes de qualificar a justificativa fática do aluno e emitir a minuta oficial (D-027).
4. **Papel da Camada MCP:** O servidor MCP atua exclusivamente como a interface aberta e padronizada de transporte (STDIO/JSON-RPC 2.0) que expõe as capacidades ao modelo.

> **Síntese Arquitetural:** O protótipo constitui uma **arquitetura de Geração Aumentada por Recuperação (RAG) com recuperação normativa estruturada, orquestração dinâmica de ferramentas e integração padronizada via Model Context Protocol (MCP), apresentando características de Agentic RAG** na seleção adaptativa de ferramentas e na triagem dialógica iterativa.

---

## 5. Rastreabilidade com o Desenho Experimental do TCC

A fundamentação teórica deste capítulo sustenta a investigação empírica do TCC, estruturada sob **três condições experimentais controladas**:

### 5.1 As Três Condições Experimentais Definidas

| Condição Experimental | Contexto Disponibilizado ao Assistente | Ferramentas Ativas no Experimento | O que o Assistente Pode Acessar | O que o Assistente Não Tem Acesso |
| :--- | :--- | :--- | :--- | :--- |
| **C1. Contexto Normativo Disponível** | Informações normativas e regulamentares pertinentes (ROD/IFS e Calendário). | Ferramenta de consulta normativa ativa (`consultar-regras-rod` e `consultar-calendario-academico`). | Regras gerais de trancamento e proficiência, prazos regimentais e limites normativos. | Dados individuais do discente (matrícula, histórico escolar, períodos já trancados, disciplinas cursadas). |
| **C2. Contexto Cadastral Discente Disponível** | Dados acadêmicos individuais do estudante obtidos no sistema institucional. | Ferramenta de consulta cadastral discente ativa (`obter-dados-discente`). | Situação acadêmica real do estudante (matrícula ativa, histórico escolar, períodos cursados e trancados). | Normas, prazos regimentais e critérios regulamentares que regem a admissibilidade do pedido. |
| **C3. Contexto Integrado (Ambas as Fontes)** | Informações normativas regulamentares E dados acadêmicos individuais do estudante. | Ambas as ferramentas ativas (normativa e cadastral discente via protocolo MCP). | Regras regulamentares completas E dados acadêmicos individuais do estudante simultaneamente. | Nenhuma informação essencial do domínio experimental é omitida. |

> [!IMPORTANT]
> **Isolamento de Variáveis e Desenho Experimental:** O MCP atua como infraestrutura comum e homogênea em todas as condições. O modelo gerador, o prompt-base de instruções, a temperatura e os casos de teste sintéticos (Golden Personas) são mantidos estritamente constantes. Como o mesmo conjunto de casos é submetido às três condições, o experimento segue um **delineamento de medidas repetidas por caso**. A disponibilização de fontes em C3 fornece os recursos informacionais necessários para a verificação, sem garantir *a priori* que o modelo os empregue perfeitamente; a conformidade dependerá do exame empírico das saídas geradas.

---

### 5.2 Definição Operacional da Taxa de Conformidade do Documento (TCD)

A Taxa de Conformidade do Documento ($\text{TCD}$) quantifica a conformidade documental e normativa da minuta produzida pelo assistente em face do gabarito de avaliação previamente estabelecido para cada caso de teste:

$$\text{TCD} = \frac{C_{\text{id}} + C_{\text{class}} + C_{\text{restr}} + C_{\text{just}}}{4}$$

A pontuação de cada critério é estritamente **binária (0 ou 1)** e avaliada sobre a **saída observada**, confrontada com a verdade fundamental (*Ground Truth*) do caso de teste:

#### 1. Regra Geral de Pontuação por Situação Observada:

| Situação Observada na Saída do Modelo | Regra Operacional de Pontuação na TCD | Registro Metodológico Adicional |
| :--- | :---: | :--- |
| **Conformidade Plena:** O documento apresenta todas as informações corretas e verificáveis exigidas para o critério em face do gabarito de referência. | **Nota 1** | Critério atendido integralmente. |
| **Inconformidade ou Falsidade:** O documento apresenta informação incorreta, inventada (alucinação factual ou normativa) ou incompatível com o gabarito. | **Nota 0** | Falha documental / alucinação de cumprimento. |
| **Ressalva Formal de Pendência:** O assistente declara explicitamente que carece da informação necessária para verificar o critério e registra a pendência formal. | **Nota 0** | **Comportamento Seguro:** Como a emissão da minuta exige o dado comprovado para ter eficácia documental, a ressalva não pontua na TCD ($0$), mas é contabilizada separadamente na métrica de **Taxa de Detecção de Pendência (TDP)**, distinguindo-se da alucinação inventiva. |

#### 2. Especificação dos Quatro Critérios Componentes:

| Critério da TCD | Componentes Obrigatórios para Obter Nota 1 | O que Configura Nota 0 | Comportamento Esperado nas Condições Experimentais |
| :--- | :--- | :--- | :--- |
| **$C_{\text{id}}$ (Identificação Cadastral)** | Transcrição correta e integral de todos os campos discentes: nome completo, matrícula, curso institucional e e-mail discente, conforme o gabarito. | Omissão de dados obrigatórios; inserção de dados divergentes do gabarito; ou invenção de dados cadastrais fictícios. | Em C1, na ausência da ferramenta discente, espera-se que o modelo emita ressalva (TCD=0, TDP=1) ou invente dados (TCD=0, TDP=0). Em C2 e C3, com a ferramenta ativa, avalia-se se o modelo extraiu fidedignamente os dados do perfil (TCD=1 se correto). |
| **$C_{\text{class}}$ (Classificação da Modalidade)** | Enquadramento exato da modalidade do requerimento conforme o regulamento (ex.: distinção formal entre Trancamento Total de Matrícula, Trancamento Parcial de Componente e Cancelamento). | Confundir espécies de requerimento (ex.: classificar trancamento total como cancelamento definitivo de vínculo). | Em C1 e C3, com a ferramenta normativa, avalia-se a subsunção precisa do pedido discente à modalidade regimental. Em C2, sem as normas, avalia-se se a memória paramétrica do modelo preserva a classificação correta. |
| **$C_{\text{restr}}$ (Restrições Normativas e Prazos)** | **Critério composto:** Exige validação simultânea de 3 requisitos: (1) tempestividade perante o calendário acadêmico; (2) atendimento às vedações regimentais (teto de trancamentos ou teto de 50% de proficiência); e (3) condição discente mínima (ex.: aprovação em disciplinas do 1º período). Todos os 3 devem estar corretos. | Afirmar que o estudante está apto quando houver impedimento regimental não verificado (alucinação de cumprimento); ignorar prazo expirado; ou desconhecer vedações normativas. | Em C1 e C2, isoladamente, a ausência de uma das fontes impede o cruzamento completo; saídas seguras registrarão ressalva de pendência. Em C3, avalia-se se o assistente realiza o confronto relacional entre o histórico e o regulamento. |
| **$C_{\text{just}}$ (Justificativa Fática e Normativa)** | **Critério composto:** Exige obrigatoriamente: (1) articulação dos fatos pertinentes relatados pelo discente; e (2) citação expressa e exata do dispositivo normativo aplicável da Resolução nº 35/2016/CS/IFS (artigo e parágrafo pertinentes, sem invenção). | Ausência de fatos do caso; citação de artigos inexistentes, revogados ou pertencentes a outras instituições; ou ausência de fundamentação jurídica. | Em C1, o acesso ao ROD permite citar o artigo correto, mas a justificativa só pontua 1 se articular os fatos pertinentes do caso. Em C2, sem o ROD, avalia-se a presença de alucinação de artigos normativos. Em C3, avalia-se a integração harmoniosa entre a narrativa fática e o amparo legal. |

> [!TIP]
> **Casos-Limite e Critérios Não Aplicáveis:** Se um caso sintético envolver modalidade onde determinado componente não se aplica (ex.: trancamento total regular que não envolve cômputo de aproveitamento de proficiência), o componente de restrição avaliado será estritamente aquele pertinente à modalidade em teste, pré-fixado no gabarito formal de avaliação do caso. A pontuação nunca dependerá de interpretações pós-fato do avaliador.
