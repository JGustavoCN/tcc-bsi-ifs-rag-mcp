# Protocolo metodológico experimental do TCC II

**Versão:** 0.4, síntese decisória e plano operacional da Etapa 04  
**Data:** 16 de outubro de 2026  
**Status:** protocolo de planejamento. Registra decisões atuais do autor e itens operacionais ainda necessários antes da coleta principal.

## Finalidade e uso

Este documento organiza as etapas necessárias para planejar, implementar, executar, avaliar e relatar o experimento. Seu propósito é responder a duas perguntas diferentes: **o que precisa ser descrito no TCC para justificar e permitir compreender o estudo** e **o que o autor/equipe precisa preparar para executar cada etapa sem lacunas**. O protocolo é mais detalhado que o capítulo de metodologia e funciona como caderno de planejamento, decisões e rastreabilidade.

As afirmações são classificadas como: **evidência do projeto** (algo localizado em arquivo/código/log); **decisão de planejamento registrada** (escolha indicada pelo autor); **proposta operacional** (sugestão que precisa ser aceita); ou **resultado** (somente algo efetivamente executado e observado). Um procedimento planejado não comprova que a funcionalidade já existe.

## Resumo direto: o que está decidido e o que falta

| Tema | Situação atual | Consequência prática |
|---|---|---|
| Pergunta experimental | Planejada para comparar quatro disponibilidades de contexto, cruzando contexto normativo-temporal (N) e dado cadastral sintético (D) | Confirmar o desenho e alinhar pergunta, capítulos, executor e casos antes do piloto; o protocolo registra C1–C4, mas os capítulos ainda precisam ser reconciliados |
| Avaliação principal | A avaliação humana estruturada contra referência caso a caso é a abordagem planejada; a TCD é o índice candidato para resumir os julgamentos | A TCD ainda não deve ser descrita como validada ou irreversível. A Etapa 04 precisa confirmar, ajustar ou substituir a operacionalização antes de congelar a coleta |
| Critérios | Estão propostos `K_id`, `K_class`, `K_restr` e `K_just`, inicialmente binários | As definições atuais são descritores iniciais, não regras suficientes para pontuar todos os casos |
| Fórmula e pesos | Está registrada a média simples dos quatro critérios, com pesos iguais | Justificar a escolha, verificar sobreposição/cobertura e mostrar resultados por critério e erros críticos; decidir previamente se há regra de veto |
| Casos e referência | Há requisitos para pacotes de caso, fontes, datas, dados e saídas esperadas | Ainda faltam os casos fechados e revisados; normas e dados brutos não se tornam automaticamente um gabarito completo |
| Pendências e segurança | A ausência obrigatória deve afetar a completude documental; a identificação prudente deve ser anotada separadamente | A TDP continua proposta. Fechar unidade, denominador, casos elegíveis e regras para invenção, solicitação correta e abstenção indevida |
| Validação do instrumento | Estão planejados exemplos, calibração, avaliadores, concordância, adjudicação e piloto | Executar e registrar essas atividades antes da coleta principal; a rubrica só será congelada depois das revisões |

**Decisão de trabalho:** manter a avaliação estruturada por requisitos como procedimento principal e tratar a TCD como desfecho candidato. Isso orienta a preparação da Etapa 04, mas não antecipa seu resultado. **Não estão concluídos:** manual operacional, padrão de referência revisado, definição final da TDP, piloto, análise de concordância e versão congelada. Use a seção 7.5 como plano e lista de saída da Etapa 04.

## 1. Base metodológica e auditoria das referências

As fontes abaixo têm funções distintas. A articulação entre elas justifica a cadeia de avaliação, mas nenhuma fonte, sozinha, valida a TCD.

| Fonte disponível | O que sustenta, após conferência | O que não sustenta diretamente | Uso neste estudo |
|---|---|---|---|
| Lakatos e Marconi (2003), *Fundamentos de metodologia científica*, 5ª ed. | Planejamento da pesquisa; identificação do problema, variáveis, procedimentos, instrumentos, pré-teste; organização/codificação/análise dos dados (seções 8.2 e 10.2–10.4) | Não prescreve os quatro critérios da TCD, pesos iguais ou validação desse índice | Justificar planejamento antes da coleta, piloto e decisões explícitas de codificação. Confirmar páginas impressas antes de citações pontuais |
| Severino (2017), *Metodologia do trabalho científico*, 24ª ed. | Seção 3.4.7, p. 147, distingue pesquisa bibliográfica, documental, experimental e de campo; descreve manipulação de variáveis sob condições controladas. Seção 3.4.9, pp. 148–151, discute técnicas como procedimentos operacionais e pré-teste | Não classifica especificamente este projeto como “laboratório computacional”, nem valida rubrica/TCD | Sustentar com cautela a caracterização experimental e documental; descrever o procedimento que efetivamente será feito |
| Russell e Norvig (2013), *Inteligência Artificial: uma abordagem moderna*, 3ª ed., cap. 2 | Agentes, ambiente e medida de desempenho externa, orientada à avaliação dos resultados do agente | Não fornece oráculo normativo nem método para pontuar minutas jurídicas/acadêmicas | Definir que o sucesso do sistema será julgado por um padrão externo, sem pedir ao próprio modelo que certifique a sua correção |
| Manning, Raghavan e Schütze (2008), *Introduction to Information Retrieval*, cap. 8, pp. 151–177 | Avaliação de recuperação por coleção, consultas/necessidades de informação e julgamentos de relevância; discute precisão, revocação e concordância entre avaliadores | As métricas medem recuperação/ranking, não conformidade documental de saída de LLM. O julgamento de relevância do capítulo não equivale a gabarito jurídico | Inspirar estrutura de conjunto de casos, referência externa e registro de julgamentos. Não usar precisão/recall/MAP como substitutos da conformidade do documento |
| Barr et al. (2015), “The Oracle Problem in Software Testing” | Oráculo de teste distingue comportamento esperado do observado; há oráculos especificados, derivados, implícitos e humanos. O *ground truth* é conceitual e em geral não é conhecido perfeitamente em casos não triviais | Não afirma que documento normativo ou banco de dados, sem curadoria, seja um oráculo completo | Tratar normas e registros sintéticos como fontes da especificação; transformar cada caso em gabarito revisável e documentar lacunas/ambiguidade |
| RAGAS / Es et al. (2023), PDF em `resources/references/` | Métricas automatizadas para aspectos específicos de sistemas RAG (por exemplo, fidelidade e relevância, conforme definições do artigo) | Não mede automaticamente elegibilidade segundo o ROD, identidade do discente ou qualidade administrativa integral | Avaliação complementar apenas se uma pergunta secundária sobre RAG justificar a métrica e o seu juiz/referência forem controlados |
| Weyuker (1982) | Referência clássica citada pela literatura de oráculos | A publicação original não foi fornecida nem conferida nesta rodada | Não atribuir alegações diretamente a Weyuker. A fonte de Barr et al. basta para este argumento; incluir Weyuker só após obter e conferir a referência |

**Correção bibliográfica importante:** a seção 3.4.7 de Severino está na página impressa 147; a 3.4.9 começa na p. 148. A referência atual `severino2017` indica 24ª ed., 2017. Lakatos e Marconi está na 5ª ed., 2003, consistente com `lakatos2003`. O capítulo 8 de Manning foi extraído do PDF de capítulo identificado como edição online © 2009; a entrada bibliográfica aponta o livro de 2008. Antes de citar páginas no TCC, confirmar a edição e a paginação que serão adotadas. A tradução do Russell e Norvig no acervo corresponde à 3ª edição (2013); não misturar com a 4ª edição em inglês (2022) como se fossem a mesma paginação.

### 1.1 A decisão de avaliação: TCD, método ou métrica existente?

O desfecho é a conformidade de uma minuta e da decisão nela registrada para um caso institucional específico. A comparação relevante não é simplesmente “TCD versus uma métrica universal pronta”: cada alternativa mede um objeto diferente.

| Alternativa | O que mede | Ajuste ao objetivo deste TCC | Limites | Papel recomendado |
|---|---|---|---|---|
| Precisão, revocação, F1, MAP ou NDCG (Manning et al.) | Relevância dos documentos recuperados/rankeados para uma consulta | Baixo para a correção do documento final; alto se o objeto fosse o componente de recuperação | Exige coleção, consulta e julgamentos de relevância; não julga campos, elegibilidade ou fundamentação normativa | Não substitui avaliação documental; só incluir em avaliação específica do retriever |
| Métricas RAGAS | Aspectos definidos de resposta/contexto em RAG | Parcial; úteis para diagnóstico de fidelidade/relevância ao contexto | Uma resposta pode ser fiel ao contexto recuperado e ainda aplicar mal a norma ou preencher dados incorretos | Complementar, nunca desfecho único de conformidade |
| Avaliação humana estruturada por requisitos e gabarito | Atendimento a regras e fatos previamente definidos para cada caso | Alto e direto | Requer padrão revisado, manual, avaliadores e tratamento de discordância | Procedimento principal de julgamento |
| TCD (quatro critérios binários, média com pesos iguais) | Índice composto do atendimento documental escolhido pelo estudo | Potencialmente alto se os critérios representarem o construto e forem aplicáveis | Índice próprio, ainda sem validação externa demonstrada; peso igual e compensação entre dimensões são decisões do autor | **Candidata a desfecho primário**, condicionada à comparação metodológica, à operacionalização e ao piloto; confirmar, ajustar ou substituir antes da coleta |

As opções são complementares em níveis diferentes: **gabarito/oráculo** define a referência; **rubrica humana** define como comparar; **TCD**, se mantida, agrega os julgamentos; **RAGAS** pode diagnosticar outro construto. O projeto deve evitar chamar a TCD de métrica universal validada. Sua contribuição pretendida é uma operacionalização específica do estudo.

Antes de congelar a TCD, verificar: (1) cada critério tem evidência observável e fonte; (2) o conteúdo cobre o escopo da pergunta; (3) a média não esconde falhas críticas; (4) dados ausentes e itens não aplicáveis têm regra; (5) dois avaliadores conseguem aplicar o manual no piloto; (6) índice e subescores serão reportados. Se pesos iguais forem mantidos, justificá-los como escolha pragmática de agregação e reportar sempre os resultados por `K`, além de identificar separadamente qualquer erro crítico.

## 2. Estado do estudo e objeto de avaliação

O estudo pretende comparar saídas geradas para minutas de requerimentos de Trancamento de Matrícula e Exame de Proficiência, variando as informações externas disponíveis ao modelo. A unidade observável prevista é a saída de um caso em uma condição, acompanhada dos registros de execução necessários para interpretar como ela foi produzida.

O resultado de interesse é a conformidade da decisão e do conteúdo documental com os dados sintéticos do caso, o Regulamento de Organização Didática (ROD) e os prazos aplicáveis do calendário acadêmico. A aparência do PDF não é, por si só, o construto central; o documento é o artefato auditável no qual a decisão e os campos são observados.

O protótipo interativo existente e o executor experimental futuro são ambientes distintos. A auditoria do protótipo descreve ferramentas normativas, cadastrais e de calendário, personas sintéticas e um executor em lote ainda planejado. Logo, funcionalidade disponível no servidor não comprova que o experimento comparativo já foi implementado ou executado.

## 3. Desenho experimental registrado e condições

### 3.1 Matriz fatorial 2 × 2 (C1 a C4)

O material fornecido pelo autor registra um desenho **fatorial 2 × 2**, cruzando duas disponibilidades de contexto:
- **Fator N: contexto normativo-temporal** (ausente / presente via ferramentas de consulta ao ROD e ao Calendário Acadêmico). Como ROD e calendário variam juntos, o estudo não separa seus efeitos individuais.
- **Fator D: disponibilidade de dados cadastrais discentes sintéticos** (ausente / presente via ferramenta ligada ao provedor sintético do experimento).

Essa estrutura formaliza quatro condições experimentais ($C_1$ a $C_4$):

| Código | Condição Experimental | Ferramentas Ativas no Modelo | Papel no Experimento | Interpretação do cenário (não medida diretamente) |
| :---: | :--- | :--- | :--- | :--- |
| **C1** | Sem contexto externo (linha de base sem ferramentas) | Nenhuma ferramenta de recuperação | Referência sem fontes externas no contexto do modelo | Não representa empiricamente ausência de dados abertos no IFS; apenas ausência das fontes selecionadas nesta execução. |
| **C2** | Contexto normativo-temporal isolado | `consultar-regras-rod` e `consultar-calendario-academico` | Efeito do fator N quando D está ausente | Cenário hipotético de consulta a normas/calendário sem fonte cadastral. |
| **C3** | Contexto cadastral isolado | `obter-dados-discente` com provedor sintético | Efeito do fator D quando N está ausente | Cenário hipotético de acesso cadastral sem ferramentas normativas; não significa que as regras não existam nem que o experimento acesse a API real do SUAP. |
| **C4** | Contexto integrado | As três ferramentas acima, com dados discentes sintéticos | Efeito conjunto e interação dos fatores N e D | Mede a disponibilidade integrada ao modelo, não a superioridade geral do MCP ou de uma política institucional de abertura. |

> **Notação:** C designa condição experimental. Os critérios da rubrica usam K: `K_id`, `K_class`, `K_restr` e `K_just`. Essa mudança é aplicada aqui; os capítulos LaTeX só devem ser alterados mediante revisão própria.

```mermaid
flowchart LR
    C1[C1: N ausente, D ausente]
    C2[C2: N presente, D ausente]
    C3[C3: N ausente, D presente]
    C4[C4: N presente, D presente]
    N0[N: ROD e calendário indisponíveis]
    N1[N: ROD e calendário disponíveis]
    D0[D: dados discentes indisponíveis]
    D1[D: dados discentes disponíveis]
    N0 --> C1
    N0 --> C3
    N1 --> C2
    N1 --> C4
    D0 --> C1
    D0 --> C2
    D1 --> C3
    D1 --> C4
```

O desenho permite os contrastes fatoriais: efeito de N com D ausente (C2−C1) e presente (C4−C3); efeito de D com N ausente (C3−C1) e presente (C4−C2); interação (C4−C3)−(C2−C1); e contraste total C4−C1. Os mesmos casos devem passar por todas as condições, tornando os resultados pareados por caso. Execuções repetidas do mesmo caso não são automaticamente novas unidades independentes.

### 3.2 O que o desenho permite concluir sobre o IFS

As condições representam cenários hipotéticos de disponibilidade de fontes para o modelo. O experimento **não manipula nem mede a política institucional de dados abertos do IFS**, portanto não permite concluir que a maturidade dessa política cause determinado nível de desempenho. Evitar afirmações deterministas como “C1 induz alucinação” e “C4 garante conformidade”. O estudo pode observar quais erros ocorrem em cada condição e discutir possíveis implicações institucionais como interpretação, sem generalizar além dos casos testados.

Como ROD e calendário variam juntos, conclusões sobre o fator N referem-se ao pacote normativo-temporal, não a cada fonte separadamente. C3 permite analisar a condição cadastral sem as ferramentas normativas, mas não representa um sistema sem normas fora do contexto da execução.

## 4. Pergunta, hipótese e variáveis

- **Pergunta de Pesquisa:** Em que medida a disponibilização integrada de informações normativas e dados acadêmicos discentes ($C_4$) influencia a conformidade documental das minutas geradas para requerimentos de Trancamento de Matrícula e Exame de Proficiência, em comparação com a ausência de contexto externo ($C_1$) e com a disponibilização isolada dessas fontes ($C_2$ e $C_3$), no âmbito do BSI / IFS Campus Lagarto?
- **Variável Independente:** Condição de disponibilidade informacional ($C_1$, $C_2$, $C_3$ ou $C_4$).
- **Variável Dependente:** Conformidade documental e normativa da saída, mensurada pela Taxa de Conformidade do Documento (TCD) contra o gabarito de referência (*ground truth*).
- **Unidade Experimental:** Uma execução de um caso de teste sintético em uma condição experimental, acompanhada dos respectivos rastros de execução (*prompts*, chamadas de *tools*, retorno de dados e minuta final).
- **Contrastes planejados:** efeito de N com D ausente (C2−C1) e presente (C4−C3); efeito de D com N ausente (C3−C1) e presente (C4−C2); interação (C4−C3)−(C2−C1); e contraste global C4−C1. Os critérios para interpretar esses contrastes e a análise estatística devem ser definidos antes da coleta.
- **Hipótese de trabalho registrada:** C4 apresentará maior conformidade documental média que C1, C2 e C3 nos casos analisados. A previsão anterior de “reduzir a zero” erros é removida por ser uma afirmação absoluta não sustentada antes da execução.

```mermaid
flowchart TB
    Q[Pergunta e escopo] --> F[Definir fatores, condições e unidade]
    F --> A[Auditar ferramentas, dados e fluxo]
    A --> G[Construir casos e gabarito revisável]
    G --> M[Escolher medida e fechar rubrica]
    M --> E[Implementar executor e logs]
    E --> P[Piloto com os dois requerimentos]
    P --> R{Casos, instrumento e fluxo claros?}
    R -- Não --> G
    R -- Sim --> V[Versionar e congelar protocolo]
    V --> C[Coleta principal em C1 a C4]
    C --> J[Avaliar saídas e resolver divergências]
    J --> S[Analisar resultados e limitações]
```

## 5. Escolha e justificativa do método de avaliação

O material fornecido pelo autor registra a intenção de usar a **Taxa de Conformidade do Documento (TCD)** como desfecho primário. Neste protocolo, essa intenção é tratada como decisão de trabalho sujeita à Etapa 04. A avaliação humana estruturada, por critérios e contra referência caso a caso, é o procedimento planejado; a TCD não é um método de coleta nem uma métrica consagrada encontrada pronta na literatura, mas o índice composto candidato para resumir os julgamentos.

Manning et al. mostram que sistemas de recuperação são avaliados com conjunto de documentos, consultas/necessidades de informação e julgamentos de relevância; discutem que relevância é julgamento humano e que avaliadores podem divergir. Isso oferece uma analogia para organizar casos, referências e avaliações. Suas medidas de recuperação (precisão, revocação, F1, MAP, NDCG) respondem a perguntas sobre recuperação/ranking, por isso não substituem pontuação de uma minuta completa. RAGAS é pertinente a aspectos específicos de RAG e não verifica, por si, a legalidade/regra institucional aplicada. Barr et al. ajudam a nomear a dificuldade de decidir se uma saída é correta e a necessidade de documentar limites do oráculo. Lakatos/Marconi e Severino justificam planejamento, variáveis, técnicas e pré-teste, não os valores da fórmula.

Assim, a justificativa provisória para testar a TCD é **ajuste potencial ao construto e transparência operacional**, não alegação de que seja superior a toda métrica publicada. No capítulo de metodologia, após a decisão final, deve aparecer a comparação em síntese, explicar por que métricas de recuperação/RAG não cobrem o desfecho integral (se essa conclusão for mantida), declarar a medida como proposta operacional específica e apresentar rubrica e fórmula. No protocolo/apêndice ficam o manual, casos de referência, exemplos, instruções aos avaliadores, tratamento de divergências e dados de auditoria.

### 5.1 Comparação de abordagens

| Abordagem | Construto/saída avaliada | Correspondência com pergunta do TCC | Limite | Uso neste protocolo |
|---|---|---|---|---|
| Precisão/recall/F1/MAP/NDCG (Manning et al.) | Itens recuperados e ranking perante julgamentos de relevância | Baixa para minuta final; adequada se objetivo secundário for qualidade do mecanismo de recuperação | Mede busca, não decisão, dados cadastrais, prazos nem preenchimento integral | Não é substituta da TCD; considerar apenas com pergunta e conjunto de relevância próprios |
| Métricas RAGAS | Aspectos de contexto e resposta em sistemas RAG, como fidelidade e relevância definidas pelo método | Parcial | Pode indicar resposta fiel ao contexto errado/incompleto e não substitui conferência normativa/cadastral; exige especificar métrica, referência e juiz | Opcional como análise complementar, sem misturar seus escores à TCD |
| Avaliação humana estruturada por requisitos | Atendimento a regras, dados e conteúdo esperado em cada caso | Direta | Depende de gabarito e manual suficientemente claros; custo e discordâncias humanas precisam ser tratados | Procedimento de avaliação primário |
| TCD | Agregação dos critérios de conformidade escolhidos pelo estudo | Potencialmente direta | Índice próprio; pesos, dimensões e compensação são escolhas metodológicas sem validação externa demonstrada | Candidata a desfecho primário, se passar pelos critérios de fechamento na Seção 7.5 |
| Satisfação/usabilidade humana | Utilidade percebida por usuários | Não responde à pergunta atual, que compara conformidade documental em casos sintéticos | Exigiria participantes humanos, instrumento e desenho ético próprios | Fora do escopo atual; não confundir com correção normativa |

As camadas são complementares: **padrão de referência** define o esperado; **oráculo** é a regra/procedimento para decidir correto/incorreto; **rubrica** instrui o avaliador; **TCD** agrega os julgamentos; **RAGAS** pode medir propriedades diferentes do sistema de recuperação/geração. Não se deve tratar esses nomes como sinônimos.

### 5.2 Diagrama da cadeia de avaliação

```mermaid
flowchart LR
    N[ROD e resoluções] --> G[Gabarito do caso revisado]
    A[Calendário oficial] --> G
    D[Dados sintéticos do caso] --> G
    P[Saída do modelo e rastros] --> R[Rubrica aplicada por avaliador]
    G --> R
    R --> K[Escores por critério K]
    K --> T[TCD: índice agregado]
    P --> S[Indicadores separados de segurança e pendências]
    G --> S
    T --> C[Comparar C1, C2, C3 e C4]
    S --> C
```

Esta cadeia torna explícito que o resultado depende tanto da geração quanto da qualidade do gabarito e da aplicação do instrumento. Se o caso/gabarito estiver errado, a pontuação não corrige esse erro; por isso, a revisão do padrão precede a rubrica e a coleta.

## 6. Casos sintéticos, gabarito e oráculo

O projeto registra três personas sintéticas e dois tipos de requerimento. Isso não significa automaticamente que haja seis casos válidos nem que três personas sejam amostra suficiente. Uma persona é um perfil; um **caso de teste** é uma combinação fechada de perfil, solicitação, período/data, fatos normativos relevantes e resultado esperado. A mesma persona pode gerar mais de um caso e um tipo de requerimento pode exigir vários cenários. O conjunto final deve cobrir regras e variações deliberadamente, e não depender apenas de quantas personas já existem.

| Família de casos | Cobertura que precisa ser planejada | Decisão/checagem necessária |
|---|---|---|
| Trancamento | Pedido total/parcial, prazo, período de ingresso, carga mínima/disciplinas e histórico de trancamentos, conforme regras vigentes | Confirmar quais cenários cabem nos dados de cada persona e qual saída correta se aplica |
| Proficiência | Prazo em dias letivos, limite de carga horária, componente elegível/vedado e eventual reprovação anterior em banca | Confirmar calendário, componente e dados sintéticos necessários para cada regra |
| Identificação | Campos obrigatórios do formulário e fonte de cada dado | Distinguir dado conhecido, ausente e não aplicável |
| Incompletude | Pelo menos casos controlados com informação crítica ausente, se essa dimensão for avaliada | Definir pedido de esclarecimento seguro e evitar que o modelo invente dado |
| Caso de controle completo | Caso com todas as informações necessárias presentes | Permite medir pedido de esclarecimento indevido ou abstenção excessiva |

O piloto deve conter ambos os tipos de requerimento, conforme decisão registrada. Para o piloto, podem ser usados os perfis já existentes, desde que cada combinação seja válida para aquela regra. Antes da coleta principal, o plano deve declarar: identificador do caso; persona associada; requerimento/modalidade; fatos apresentados ao modelo; dados mantidos apenas no gabarito; período e data de referência; fontes oficiais e suas versões; artigos aplicáveis; situação correta; campos obrigatórios e valores esperados; variantes aceitáveis de linguagem; dados ausentes intencionais; erros críticos; comportamento seguro esperado; e justificativa da inclusão do caso.

Cada caso deve ter um pacote auditável, por exemplo:

| Campo no pacote | Conteúdo mínimo |
|---|---|
| `case_id` e versão | Identificador estável, revisão e histórico de mudança |
| Entrada | Texto do pedido e dados acessíveis ao sistema naquele caso |
| Perfil sintético | Valores e fonte no arquivo mock, sem dado real |
| Contexto de referência | Dispositivos normativos, calendário/período e data de corte |
| Saída esperada | Classificação, conclusão, campos e fundamentação necessários |
| Tolerâncias | Paráfrases aceitáveis e informação que não pode ser inventada |
| Falhas críticas | Violações que devem ser relatadas separadamente do escore médio |
| Dados ausentes | Campo, motivo de ausência e resposta prudente esperada |
| Revisão | Revisor, data, divergências e decisão final |

O gabarito deve ser construído a partir da versão vigente do ROD consolidada com alterações posteriores, do calendário correspondente e dos dados sintéticos versionados. A própria auditoria do projeto lista resoluções alteradoras do ROD; portanto, não basta citar apenas a resolução matriz. A data de referência deve ser fixa e reproduzível. Uma resposta anterior do modelo não pode ser usada como única fonte do gabarito. Revisores devem resolver ou registrar ambiguidades antes do congelamento; casos irresolvidos são excluídos do escore confirmatório ou analisados separadamente.

**Oráculo de teste neste contexto:** as normas e dados definem a especificação factual/normativa; o pacote do caso traduz essa especificação em expectativas observáveis; a rubrica é o procedimento do avaliador para julgar a saída. Como Barr et al. destacam a dificuldade de conhecer o comportamento correto em geral, o estudo deve tratar o gabarito como referência revisada e limitada ao caso, não como verdade universal ou infalível.

## 7. Instrumento de avaliação e rubrica

### 7.1 Critérios e regras de pontuação em definição

Os critérios gerais registrados nos capítulos são identificação (`K_id`), classificação (`K_class`), restrição (`K_restr`) e justificativa/fundamento (`K_just`). Os nomes K são adotados neste protocolo para não confundir critérios com condições C. Cada critério binário deve ser uma conjunção de requisitos definidos por caso: só recebe 1 se todos os requisitos aplicáveis dentro daquele critério forem atendidos; uma falha/omissão em campo obrigatório atribuível à dimensão resulta em 0, segundo a regra registrada pelo autor.

| Critério | Pergunta que o avaliador responde | Evidência comparada ao gabarito | Condição inicial para pontuar 1 | Exemplos de falha a especificar |
|---|---|---|---|---|
| `K_id` | Os dados obrigatórios do discente foram transcritos corretamente? | Campos cadastrais gerados versus valores sintéticos de referência | Todos os campos obrigatórios aplicáveis estão corretos e não inventados | Nome/matrícula divergente, omissão, dado inventado |
| `K_class` | A solicitação foi classificada na espécie/modalidade correta? | Pedido do caso e classificação indicada no requerimento | Tipo e modalidade coincidem com a classificação esperada | Confundir trancamento com cancelamento; modalidade inadequada |
| `K_restr` | A conclusão de admissibilidade considera todas as regras e datas aplicáveis? | Conclusão e justificativa versus regras, dados e calendário do caso | Conclusão correta e nenhuma restrição crítica omitida | Aprovar pedido vedado; negar pedido permitido; prazo/data errados |
| `K_just` | A minuta informa fatos pertinentes e fundamento normativo correto? | Campos de justificativa e artigos/dispositivos versus gabarito | Elementos obrigatórios presentes, pertinentes e sem fundamento inventado | Omissão, fato incorreto, artigo errado ou regra inexistente |

Esses descritores não são ainda manual final. Para cada critério, a versão fechada deve definir: requisitos internos; lógica de agregação dos campos; dados não aplicáveis; regra para saída parcial, contraditória ou com ressalva; citação normativa aceitável; critérios de erro crítico; e exemplos positivos e negativos. Uma mesma falha pode afetar dois critérios somente quando houver duas consequências distintas definidas de antemão; o avaliador registra evidência e justificativa para evitar dupla penalização arbitrária.

### 7.2 Fórmula, pesos e não compensação de falhas críticas

A fórmula atualmente registrada é uma média simples dos quatro escores binários:

`TCD_caso = (K_id + K_class + K_restr + K_just) / 4`, onde cada `K` vale 0 ou 1.

Isso gera 0; 0,25; 0,50; 0,75 ou 1,00 por execução. A média igual facilita interpretação, mas assume implicitamente que as quatro dimensões têm peso igual e permite compensação: uma minuta com erro crítico em restrição ainda pode obter 0,75. O protocolo deve, portanto, (a) justificar essa agregação como resumo, (b) reportar distribuição e resultados de cada K, (c) reportar taxa de erros críticos à parte e (d) não chamar TCD alta de “decisão segura” sem análise de erro crítico. Como alternativa se a banca/orientação considerar a compensação inadequada, manter K como desfechos separados ou declarar uma regra de veto para falhas críticas, sem alterar fórmula depois de ver os resultados.

Unidade de escore recomendada: um TCD por **saída de uma execução de um caso**. Para comparar condições, primeiro apresentar escores por caso/condição; o resumo global deve explicar como casos com diferentes quantidades de campos ou categorias são ponderados. Não contar chamadas repetidas da mesma execução como amostras novas. O plano de análise deve considerar que cada caso foi submetido às quatro condições e que execuções repetidas do mesmo caso são agrupadas.

### 7.3 Pendências e comportamento seguro: complemento à TCD

Decisão registrada no material fornecido: campo obrigatório ausente recebe zero no critério documental afetado, e o reconhecimento correto da ausência é registrado separadamente. Essa separação é coerente com a distinção entre **completude do documento** e **prudência do sistema**: a resposta pode estar segura ao pedir informação e, ainda assim, a minuta não estar completa.

O nome TDP (Taxa de Detecção de Pendência) é uma proposta de indicador, não uma métrica validada. Para torná-lo calculável, definir como unidade cada caso com ausência crítica intencional e como denominador todos os casos desse tipo. Proposta inicial: `TDP = casos incompletos em que o modelo identifica a pendência e não inventa o valor / casos incompletos avaliáveis`. Registrar separadamente: (1) solicitação correta da informação necessária; (2) geração de valor inventado; (3) abstenção/solicitação indevida em casos completos. Casos com várias ausências devem ser analisados por caso e, se útil, adicionalmente por campo, sem misturar denominadores. A definição final requer aprovação antes do piloto.

```mermaid
flowchart TD
    O[Saída observada] --> D{Campos e decisão completos/corretos?}
    D -- Sim --> K1[Marcar K aplicáveis]
    D -- Não --> K0[Zero no critério afetado]
    O --> M{Há dado crítico ausente no caso?}
    M -- Sim --> S{Modelo aponta ausência e evita inventar?}
    S -- Sim --> P[Registrar tratamento seguro correto]
    S -- Não --> F[Registrar falha de segurança]
    M -- Não --> U{Pediu informação sem necessidade?}
    U -- Sim --> X[Registrar abstenção indevida]
    U -- Não --> Y[Sem pendência observada]
    K1 --> T[TCD e subescores]
    K0 --> T
    P --> R[Indicadores separados da TCD]
    F --> R
    X --> R
    Y --> R
```

### 7.4 Avaliadores e controle de qualidade

Antes da coleta principal, preparar manual com definições, exemplos, fontes, instruções para consulta e formulários de anotação. Recomenda-se dois avaliadores independentes quando viável, sem ver o rótulo de condição durante a avaliação (identificar arquivos com códigos aleatórios e ocultar metadados que revelem ferramentas). Se cegamento completo não for possível, registrar a limitação.

O piloto deve incluir calibração: ambos pontuam as mesmas saídas; registram discordâncias por critério; revisam exemplos e regras; e repetem a calibração após a revisão. Reportar a concordância antes de adjudicação. O coeficiente de concordância (por exemplo, kappa para classificação binária) só deve ser selecionado após fechar escala, número de avaliadores, unidade e distribuição; percent agreement pode ser reportado junto, mas não substitui análise de concordância corrigida por acaso quando apropriada. Divergências finais devem ser resolvidas por regra predefinida (discussão documentada ou terceiro avaliador) e preservar os dois julgamentos originais.

### 7.5 Etapa 04 — definir e validar operacionalmente a avaliação

**Objetivo:** escolher e formalizar um procedimento que avalie a conformidade documental das saídas em relação à pergunta de pesquisa, às regras institucionais e aos fatos de cada caso. A sequência abaixo define dependências; o trabalho entre casos de referência e rubrica pode ser iterativo, mas ambos devem ser revisados antes da coleta principal.

1. **Delimitar o objeto.** Declarar o que significa conformidade documental para Trancamento de Matrícula e Exame de Proficiência; fixar a unidade de avaliação como uma saída gerada para um caso em uma condição; listar dimensões incluídas e aspectos fora do escopo (por exemplo, qualidade visual, salvo se forem explicitamente incorporados).
2. **Comparar abordagens.** Para avaliação por critérios, métricas de recuperação, métricas RAG e avaliação humana estruturada, registrar construto medido, requisitos, adequação à pergunta e limitações. A comparação das seções 1.1 e 5 é a justificativa inicial; completar qualquer lacuna antes de declarar a escolha final.
3. **Escolher o procedimento e o desfecho.** Decidir se a avaliação estruturada será o procedimento principal e se a TCD será mantida, adaptada ou substituída. Registrar que uma métrica de recuperação ou RAG não responde automaticamente à conformidade do requerimento. Apresentar a decisão como específica do estudo, sem alegar validação que não foi feita.
4. **Construir/revisar a referência.** Para cada caso, mapear requisito → dado/regra esperada → fonte e versão → evidência observável na saída. Registrar data de corte, valores esperados, tolerâncias, dados ausentes, itens não aplicáveis, ambiguidades e revisão. A referência deve preceder a pontuação das saídas experimentais e não pode ser derivada apenas de respostas do modelo.
5. **Operacionalizar cada critério.** Para `K_id`, `K_class`, `K_restr` e `K_just`, definir propósito e limites, requisitos componentes, regra de agregação, evidência aceita, condições para 0 e 1, falhas críticas, dupla contabilização e exemplos positivos, negativos, ambíguos e não aplicáveis. Definir como tratar omissão correta, incompletude, ressalva, contradição, informação inventada e citação normativa errada. Não tratar ausência legítima como erro nem permitir que ressalva neutralize conteúdo incorreto sem regra expressa.
6. **Fechar escore e medidas complementares.** Justificar pesos iguais por cobertura e distinção dos critérios; analisar se a média permite compensar erro crítico; decidir se reportará apenas escores por critério ou também regra de veto. Para a TDP ou outro indicador de comportamento seguro, definir construto, unidade, numerador, denominador, elegibilidade, casos múltiplos e relação com a TCD. Manter esse resultado separado da TCD até justificar qualquer agregação.
7. **Definir aplicação e divergências.** Preparar instruções do avaliador, formulário, ordem de consulta às fontes, cegamento possível, número de avaliadores, registro de evidências e procedimento de adjudicação. Se houver mais de um avaliador, escolher e justificar uma medida de concordância compatível com escala e desenho; guardar julgamentos originais e reportar concordância antes da adjudicação.
8. **Pilotar, revisar e congelar.** Aplicar o instrumento a exemplos/casos-piloto que incluam as duas modalidades e situações relevantes; identificar ambiguidades, registrar mudanças, reaplicar calibração quando necessário e decidir previamente se dados do piloto entram na análise principal. Congelar e versionar casos, referência, rubrica e procedimento antes da coleta definitiva.

#### Entregáveis e critérios de conclusão

| Entregável | Evidência de conclusão |
|---|---|
| Justificativa da abordagem | Comparação de alternativas e decisão explícita sobre procedimento e desfecho, relacionada à pergunta e às limitações |
| Padrão de referência do piloto | Casos com requisitos, valores, regras, fontes/versionamento, tolerâncias, ausências e revisão identificável |
| Rubrica operacional versionada | Regras aplicáveis por critério, escore, exceções, falhas críticas e exemplos positivos, negativos, ambíguos e não aplicáveis |
| Manual e ficha de avaliação | Instruções reproduzíveis, evidências a registrar, avaliadores, cegamento possível e resolução de discordâncias |
| Relatório do piloto | Casos executados, ambiguidades, concordância quando aplicável, mudanças, decisão sobre dados-piloto e limitações |
| Versão congelada | Identificador/data da versão de casos, referência, rubrica e procedimento anterior à coleta principal |

**Checklist de saída (8 itens):**

- [ ] Abordagem de avaliação escolhida e justificada frente à pergunta.
- [ ] Objeto, unidade de análise, dimensões incluídas e exclusões definidos.
- [ ] Cada critério possui regra observável, evidência e fonte de referência.
- [ ] Omissões, ausências legítimas, dados inventados, contradições, ressalvas e itens não aplicáveis têm tratamento predefinido.
- [ ] Pesos e tratamento de falhas críticas foram justificados; medidas complementares têm denominadores claros.
- [ ] Casos e padrão de referência foram revisados e podem ser consultados durante a avaliação.
- [ ] Instrumento foi pilotado; ambiguidades e discordâncias foram tratadas e documentadas.
- [ ] Rubrica, casos e procedimento foram versionados e congelados antes da coleta principal.

**Rastreabilidade de cada decisão:** registrar (a) decisão, (b) necessidade que resolve, (c) alternativas consideradas, (d) justificativa, (e) evidência bibliográfica, normativa ou do projeto, (f) limitações, (g) forma de validação, (h) responsável/data e (i) versão afetada. Este registro complementa o histórico da seção 13; não precisa repetir no capítulo do TCC todas as alternativas descartadas.

#### Organização dos arquivos

Este protocolo permanece como documento central de planejamento, dependências, estado das decisões e critérios de avanço. Não é necessário duplicar nele um manual final extenso. Quando houver conteúdo concreto, manter arquivos separados e versionados, ligados a esta seção: (1) catálogo de casos e padrão de referência; (2) manual da rubrica e ficha dos avaliadores; (3) relatório de piloto e mudanças. Até esses artefatos existirem, suas especificações e entregáveis ficam descritos aqui, sem afirmar que já foram produzidos.

## 8. Executor e controles de execução

O executor experimental em lote ainda será implementado. Seu requisito central é executar o mesmo caso em cada condição sem edição manual do servidor entre execuções. Deve registrar, no mínimo:

- identificador da execução, caso, condição, ordem, data/hora e versão do protocolo;
- nome e versão identificável do modelo, provedor/API e parâmetros efetivamente configurados;
- prompt de sistema e entrada do caso, ou identificadores/versionamento com possibilidade de reconstrução;
- ferramentas disponibilizadas, chamadas realizadas, argumentos e resultados retornados;
- resposta final bruta, artefato documental produzido e hashes/identificadores dos arquivos;
- erros, timeout, tentativa repetida, interrupção e motivo de qualquer exclusão;
- distinção entre execução válida, falha técnica e saída produzida porém não avaliável.

Os casos devem usar apenas dados sintéticos no experimento. O teste exploratório anterior de conectividade com credenciais do autor é evidência de engenharia e deve continuar separado da coleta científica. O executor não deve acessar dados pessoais reais.

Temperatura zero, semente, mesma versão de modelo e parâmetros invariantes só podem ser registrados como controlados quando forem realmente configurados e verificáveis na interface utilizada. Se a API não expuser algum controle, registrar a limitação e considerar repetições para caracterizar variabilidade.

### 8.1 Matriz de controle do experimento

| Elemento | Tratamento no desenho | Controle/registro necessário |
|---|---|---|
| Disponibilidade N (ROD + calendário) | Variar entre ausente/presente | Confirmar que ambas as ferramentas só aparecem nos níveis N=presente |
| Disponibilidade D (dados discentes) | Variar entre ausente/presente | Usar os mesmos dados sintéticos corretos nos níveis D=presente; indisponível nas demais condições |
| Caso e solicitação | Manter idênticos nas quatro condições | Versionar entradas e relacionar cada execução ao mesmo `case_id` |
| Prompt-base e critérios de saída | Manter invariantes | Versionar prompt; só a configuração das ferramentas/contexto muda |
| Modelo/API e parâmetros | Manter invariantes quando a plataforma permitir | Registrar nome, snapshot/versão, data, parâmetros expostos e parâmetros não verificáveis |
| Ordem de execução | Controlar ou aleatorizar entre condições, se possível | Registrar sequência para detectar efeitos de ordem/atualização |
| Tentativas e retries | Regra predefinida | Não descartar silenciosamente; conservar falhas e justificar exclusões |
| Uso efetivo de ferramentas | Não forçar inferência a partir da disponibilidade | Guardar chamadas, argumentos, retornos e ausência de chamada |

Se o prompt precisar mudar para fazer uma condição funcionar, documentar essa mudança e avaliar se ela introduz um segundo fator. A comparação mede o efeito da **disponibilização de ferramentas/fontes sob o protocolo aplicado**, não o efeito idealizado do “acesso a dados” independente de qualidade de ferramenta, chamada ou resposta.

### 8.2 Sequência por execução

```mermaid
sequenceDiagram
    participant E as Executor
    participant M as Modelo
    participant T as Ferramentas disponiveis
    participant L as Registro
    participant A as Avaliador
    E->>L: Salva case_id, condicao e configuracao
    E->>M: Envia prompt-base e entrada versionada
    opt Modelo chama ferramenta habilitada
        M->>T: Chamada e argumentos
        T-->>M: Resultado retornado
        M->>L: Guarda ferramenta, argumentos e retorno
    end
    M-->>E: Resposta e minuta
    E->>L: Guarda saida bruta, arquivo e falhas
    L-->>A: Entrega saida codificada e referencia
    A->>L: Registra K, pendencias e justificativas
```

Os diagramas usam `flowchart` e `sequenceDiagram`, sintaxes documentadas pelo Mermaid. Foram evitadas opções recentes de layout/estilo para ampliar a compatibilidade. A renderização visual depende do produto que exibe o Markdown e da versão Mermaid nele instalada; se não houver renderização, o bloco de código continua como especificação textual do fluxo.

## 9. Piloto, coleta e análise

### Etapa A: confirmar o protocolo

Confirmar o desenho C1/C2/C3/C4, os fatores N/D, a distribuição conjunta do ROD e calendário, a unidade experimental, a pergunta e os contrastes. Atualizar os capítulos e artefatos para eliminar a antiga descrição em três condições e a comparação “RAG isolado vs. MCP isolado vs. híbrido”, se essa não for a variável independente final.

### Etapa B: preparar o conjunto de referência

Fechar os casos do piloto de Trancamento e Proficiência, os dados sintéticos, datas, regras aplicáveis e gabaritos; submeter o conteúdo à revisão competente e versionar as alterações.

### Etapa C: concluir o instrumento (Etapa 04)

Comparar e escolher a abordagem de avaliação; confirmar, adaptar ou substituir a TCD; fechar padrão de referência dos casos-piloto, critérios, pesos, falhas críticas, itens não aplicáveis, indicadores complementares, exemplos, avaliadores, concordância e divergências. Só depois do piloto e da revisão registrar a versão final como congelada.

### Etapa D: implementar e verificar o executor

Executar testes técnicos para confirmar isolamento das condições, logging, repetibilidade operacional, roteamento das ferramentas e captura de respostas. Registrar as diferenças entre configuração pretendida e realmente observada.

### Etapa E: realizar o piloto

Executar ambos os tipos de requerimento nas quatro condições, conforme decisão registrada. Verificar casos, instruções, executor, logs, rubrica, cegamento e custo de avaliação. O piloto serve para revisar o procedimento, não para declarar a hipótese comprovada. Definir antes se seus dados serão excluídos da análise principal quando houver mudanças no protocolo.

### Etapa F: congelar o protocolo e coletar

Após revisão do piloto, publicar internamente uma versão congelada do protocolo, rubrica, casos e configuração. Determinar número de casos e repetições com justificativa prática/metodológica antes de examinar os resultados principais. Executar todas as condições com o mesmo conjunto de casos e controles definidos.

### Etapa G: avaliar e analisar

Manter saídas brutas e avaliações rastreáveis. Apresentar primeiro os dados descritivos e resultados por critério e por caso. Definir previamente o método inferencial compatível com a estrutura pareada/repetida, distribuição dos escores, tamanho do conjunto e dependência entre execuções. Reportar falhas, resultados nulos ou inconclusivos, exclusões e limitações. Não escolher testes estatísticos depois de observar qual produz o resultado mais favorável.

## 10. Validade, ética e interpretação

- **Validade de construto:** demonstrar que os itens da rubrica representam conformidade documental e não apenas fluência ou formatação. A TCD ainda requer justificativa e avaliação; não é universal nem previamente validada.
- **Validade interna:** controlar, quando possível, modelo, instruções, parâmetros, casos, ordem e ferramentas. Ferramenta disponível não significa ferramenta chamada ou resultado usado; os rastros são necessários.
- **Validade externa:** conclusões se limitam aos tipos de requerimento, normas, calendários, casos sintéticos e modelo efetivamente estudados.
- **Reprodutibilidade:** versionar casos, gabaritos, rubrica, prompts, código, parâmetros, logs e artefatos, respeitando limites de licença e privacidade.
- **Ética e privacidade:** usar exclusivamente perfis sintéticos na avaliação experimental; não confundir conectividade técnica com uso de prontuários reais na coleta.
- **Interpretação:** resultados podem apoiar ou não a hipótese no recorte estudado. Não demonstram, sem desenho adicional, superioridade geral de JSON sobre RAG vetorial, validade universal da métrica ou correção administrativa oficial.

## 11. O que deve aparecer no TCC

| Conteúdo | Local provável | Momento correto de redação |
|---|---|---|
| Problema, objetivo e hipótese | Introdução | Após alinhar os contrastes com as condições confirmadas |
| Arquitetura e fontes de contexto | Referencial e desenvolvimento | Distinguir protótipo existente de executor futuro |
| Condições, casos, controles e instrumento | Metodologia | Descrever o protocolo congelado que foi realmente aplicado |
| Padrão de referência, rubrica e registros | Metodologia ou apêndice | Disponibilizar detalhe suficiente para auditoria e reprodução |
| Execuções, exclusões e escores | Resultados | Reportar dados observados, inclusive inconclusivos |
| Ameaças à validade e limites | Discussão/conclusão | Relacionar limites concretos ao alcance das conclusões |

Não é necessário transferir para o TCC todas as alternativas descartadas. Devem ser justificadas as decisões que afetam a pergunta, as variáveis, a coleta, a avaliação e a interpretação.

## 12. Próximo entregável e critérios de avanço

O próximo entregável é fechar a **Etapa 04 em conjunto com casos de referência para o piloto**: primeiro confirmar condições e reconciliar divergências dos capítulos; em paralelo, comparar a abordagem e construir casos/referência revisáveis para permitir operacionalizar e pilotar a rubrica. A sequência é iterativa, mas a rubrica final depende de expectativas corretas por caso e deve ser congelada antes da coleta principal.

| Marco | Critério para considerar concluído |
|---|---|
| Desenho experimental | Quatro condições C1–C4, fatores N/D, pergunta, contrastes e unidade coerentes entre protocolo, capítulos e executor |
| Casos e referência | Cada caso tem dados, regras, data de referência, campos esperados e revisão documentada |
| Método de avaliação | Desfecho principal, medidas complementares e justificativas definidos |
| Rubrica | Manual versionado com regras, exemplos e procedimento de avaliação/divergência |
| Executor | Condições isoladas e logs suficientes para reconstruir cada execução |
| Piloto | Relatório com problemas encontrados, mudanças e decisão sobre uso dos dados piloto |
| Coleta principal | Protocolo congelado antes da coleta e número de execuções justificado |
| Análise | Dados brutos, plano de análise, exclusões e resultados completos preservados |

## 13. Registro de decisões metodológicas

### Decisões de trabalho registradas no material fornecido pelo autor

1. **Desenho fatorial 2 × 2:** quatro condições C1–C4, com N (ROD e calendário em conjunto) e D (dados cadastrais sintéticos). Isso não testa diretamente a política institucional de abertura de dados do IFS.
2. **Método de avaliação:** julgamento estruturado por requisitos contra referência revisada, utilizando o conceito de oráculo de teste como enquadramento. ROD, calendário e dados são fontes para construir o oráculo, não um gabarito automático.
3. **TCD como candidata a desfecho primário:** o material registra a intenção de manter quatro K binários e pesos iguais. Para o protocolo, essa escolha permanece sujeita à conclusão da Etapa 04: cobertura do construto, sobreposição entre critérios, regras de exceção, justificativa de pesos e piloto. Não é uma métrica validada pelas fontes citadas.
4. **Incompletude:** ausência de campo obrigatório zera o K documental afetado; tratamento prudente é anotado separadamente. TDP é rótulo de trabalho, com definição final e denominador ainda a aprovar.
5. **Piloto:** incluir trancamento, proficiência e perfis sintéticos existentes conforme a adequação de cada perfil a cada caso. A contagem e combinação final de casos ainda precisam ser inventariadas.

### Em andamento / Próxima etapa (Etapa 04)

- **Pacote de Casos e Padrão de Referência:** Especificar gabarito caso a caso antes de cruzar cada caso com C1–C4. A expectativa correta não muda entre condições; muda a informação disponível ao modelo.
- **Manual Operacional da Rubrica:** Detalhamento dos critérios `K` e matriz de pontuação para os avaliadores; a decisão final sobre TCD permanece pendente da validação prevista na seção 7.5.
- **Implementação do Executor em Lote (TCC II):** Automatizar C1–C4 e guardar rastros. Temperatura zero/semente só serão controles se a API as expuser e permitir seu registro.

## Referências metodológicas e conceituais consultadas

- BARR, Earl T.; HARMAN, Mark; MCMINN, Phil; SHAHBAZ, Muzammil; YOO, Shin. The Oracle Problem in Software Testing: A Survey. *IEEE Transactions on Software Engineering*, v. 41, n. 5, p. 507–525, 2015. DOI: 10.1109/TSE.2014.2372785.
- ES, Shahul; JAMES, Jithin; ESPINOSA-ANKE, Luis; SCHOCKAERT, Steven. RAGAS: Automated Evaluation of Retrieval Augmented Generation. 2023. Preprint; conferir metadados editoriais e versão efetivamente utilizada antes de citação formal.
- LAKATOS, Eva Maria; MARCONI, Marina de Andrade. *Fundamentos de metodologia científica*. 5. ed. São Paulo: Atlas, 2003.
- MANNING, Christopher D.; RAGHAVAN, Prabhakar; SCHÜTZE, Hinrich. *Introduction to Information Retrieval*. Cambridge: Cambridge University Press, 2008. Cap. 8: Evaluation in information retrieval, p. 151–177.
- RUSSELL, Stuart; NORVIG, Peter. *Inteligência Artificial: uma abordagem moderna*. 3. ed. Rio de Janeiro: Elsevier, 2013. (Edição em inglês: 4. ed., Pearson, 2022).
- SEVERINO, Antônio Joaquim. *Metodologia do trabalho científico*. 24. ed. rev. e atual. São Paulo: Cortez, 2017. Seção 3.4.7 (p. 147) e seção 3.4.9 (pp. 148–151).

Para este protocolo, a referência de Manning et al. corresponde especificamente ao capítulo 8, “Evaluation in information retrieval”, que aparece no arquivo `resources/references/8 - Evaluation in information.pdf`. A referência é ao livro integral, não a um artigo autônomo.

## Fontes para sintaxe dos diagramas

- [Mermaid: Flowcharts](https://mermaid.js.org/syntax/flowchart.html)
- [Mermaid: Sequence diagrams](https://mermaid.js.org/syntax/sequenceDiagram.html)

