# Protocolo metodológico experimental do TCC II

**Versão:** 0.7, alinhamento dos artefatos, expansão para 17 casos e interpretação operacional do art. 25, §1º
**Data:** 16 de outubro de 2026  
**Status:** protocolo de planejamento. Registra decisões atuais do autor e itens operacionais ainda necessários antes da coleta principal.

## Finalidade e uso

Este documento organiza as etapas necessárias para planejar, implementar, executar, avaliar e relatar o experimento. Seu propósito é responder a duas perguntas diferentes: **o que precisa ser descrito no TCC para justificar e permitir compreender o estudo** e **o que o autor/equipe precisa preparar para executar cada etapa sem lacunas**. O protocolo é mais detalhado que o capítulo de metodologia e funciona como caderno de planejamento, decisões e rastreabilidade.

As afirmações são classificadas como: **evidência do projeto** (algo localizado em arquivo/código/log); **decisão de planejamento registrada** (escolha indicada pelo autor); **proposta operacional** (sugestão que precisa ser aceita); ou **resultado** (somente algo efetivamente executado e observado). Um procedimento planejado não comprova que a funcionalidade já existe.

## Resumo direto: o que está decidido e o que falta

| Tema | Situação atual | Consequência prática |
|---|---|---|
| Pergunta experimental | Comparar quatro condições em desenho fatorial 2×2: sem fontes externas (C1), normativo-temporal (C2), cadastral sintético (C3) e integrado (C4) | C1–C4 são o desenho de trabalho restabelecido; capítulos estão desatualizados e não foram usados para decidir o protocolo |
| Avaliação principal | Avaliação humana estruturada contra referência; TCD registrada como medida principal de trabalho e operacionalizada na rubrica v0.3 | A escolha ainda requer confirmação do autor/orientação e revisão das fontes normativas; piloto examinará consistência, sem chamar a TCD de métrica universal validada |
| Critérios | `K_id`, `K_class`, `K_restr` e `K_just` são binários, com regras e exemplos iniciais na rubrica v0.3 | Exemplos são didáticos, não saídas reais nem gabaritos aprovados; revisar cobertura e ambiguidade no piloto |
| Fórmula e pesos | Média dos quatro critérios, com pesos iguais de 0,25, registrada na rubrica inicial | Justificativa operacional e limitações estão documentadas; reportar subescores e erros críticos; validar se há veto antes da coleta principal |
| Casos e referência | Catálogo v0.2 e fixture JSON especificam 17 casos, seis perfis-base, entradas e gabaritos segregados | Perfis/casos são sintéticos; dependências de integração estão identificadas e não são atribuídas ao SUAP real |
| Pendências e segurança | Ausência obrigatória afeta o critério documental; comportamento seguro fica separado da TCD | Definição TDP operacional consta na rubrica v0.3; a aplicação e o denominador serão conferidos no piloto |
| Validação do instrumento | Exemplos e regras estão escritos; calibração, concordância, adjudicação e piloto ainda não ocorreram | Executar e registrar essas atividades antes da coleta principal; a rubrica só será congelada depois das revisões |

**Decisão operacional registrada:** usar avaliação humana estruturada contra padrão de referência e TCD como medida principal; cada um dos quatro critérios binários tem peso 0,25. O peso igual foi escolhido por simetria e ausência de base empírica para pesos diferenciados; não significa que os critérios tenham a mesma gravidade. Falhas críticas são sempre reportadas separadamente, sem serem ocultadas pela média. A rubrica v0.3, o catálogo v0.2 e `resources/casos/fixtures-tcd-v0.2.json` materializam os entregáveis documentais das Etapas 04 e 05. A validação da aplicação, a concordância e o teste de ponta a ponta continuam na Etapa 07. **Ainda pendem:** corrigir a base normativa estruturada, integrar ao runner os campos das fixtures já especificadas, comprovar isolamento C1–C4 e executar o piloto antes da coleta principal.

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
| TCD (quatro critérios binários, média com pesos iguais) | Índice composto do atendimento documental escolhido pelo estudo | Potencialmente alto se os critérios representarem o construto e forem aplicáveis | Índice próprio, sem validação externa demonstrada; peso igual e compensação entre dimensões são decisões metodológicas | **Medida principal escolhida e operacionalizada na rubrica v0.3**; o piloto pode levar a revisão das regras antes do congelamento |

As opções são complementares em níveis diferentes: **padrão de referência** define o esperado; **rubrica humana** define como comparar; **TCD** agrega os julgamentos; **RAGAS** pode diagnosticar outro construto. O projeto não chama a TCD de métrica universal validada. Trata-a como operacionalização específica deste estudo.

Antes de congelar a TCD, verificar: (1) cada critério tem evidência observável e fonte; (2) o conteúdo cobre o escopo da pergunta; (3) a média não esconde falhas críticas; (4) dados ausentes e itens não aplicáveis têm regra; (5) dois avaliadores conseguem aplicar o manual no piloto; (6) índice e subescores serão reportados. Se pesos iguais forem mantidos, justificá-los como escolha pragmática de agregação e reportar sempre os resultados por `K`, além de identificar separadamente qualquer erro crítico.

## 2. Estado do estudo e objeto de avaliação

O estudo pretende comparar saídas geradas para minutas de requerimentos de Trancamento de Matrícula e Exame de Proficiência, variando as informações externas disponíveis ao modelo. A unidade observável prevista é a saída de um caso em uma condição, acompanhada dos registros de execução necessários para interpretar como ela foi produzida.

O resultado de interesse é a conformidade da decisão e do conteúdo documental com os dados sintéticos do caso, o Regulamento de Organização Didática (ROD) e os prazos aplicáveis do calendário acadêmico. A aparência do PDF não é, por si só, o construto central; o documento é o artefato auditável no qual a decisão e os campos são observados.

O protótipo interativo existente e o executor experimental futuro são ambientes distintos. A auditoria do protótipo descreve ferramentas normativas, cadastrais e de calendário, personas sintéticas e um executor em lote ainda planejado. Logo, funcionalidade disponível no servidor não comprova que o experimento comparativo já foi implementado ou executado.

## 3. Desenho experimental registrado e condições

### 3.1 Quatro condições experimentais (C1 a C4)

O desenho de trabalho é fatorial 2×2, com dois fatores de disponibilidade: contexto normativo-temporal (N: ausente/presente) e contexto cadastral discente sintético (D: ausente/presente). A combinação desses fatores produz quatro condições. C1 é a linha de base sem ferramentas externas; C2 habilita ROD e calendário; C3 habilita dados discentes; C4 habilita os três recursos. A combinação normativa-temporal é tratada como um pacote porque ROD e calendário são fontes distintas, mas relacionadas à interpretação das regras e dos prazos.

| Código | Condição experimental | Ferramentas/fontes habilitadas | Contraste de interesse |
| :---: | :--- | :--- | :--- |
| **C1 (N=0, D=0)** | Sem contexto externo | Nenhuma das três ferramentas de contexto é disponibilizada | Linha de base sem ferramentas externas |
| **C2 (N=1, D=0)** | Contexto normativo-temporal isolado | `consultar-regras-rod` e `consultar-calendario-academico`; ferramenta cadastral desabilitada | Efeito simples de N quando D está ausente: C2−C1 |
| **C3 (N=0, D=1)** | Contexto cadastral discente isolado | `obter-dados-discente` com provedor sintético; ferramentas de ROD/calendário desabilitadas | Efeito simples de D quando N está ausente: C3−C1 |
| **C4 (N=1, D=1)** | Contexto integrado | ROD, calendário e ferramenta cadastral sintética | Integração; comparar com C2 e C3 e estimar interação fatorial |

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
    N[ROD e calendário] --> C2[C2: normativo-temporal]
    D[Dados cadastrais sintéticos] --> C3[C3: cadastral]
    N --> C4[C4: integrado]
    D --> C4
    C1 --> P[Mesmo caso executado nas quatro condições]
    C2 --> P
    C3 --> P
    C4 --> P
    P --> R[Comparar TCD, critérios e erros por caso]
```

Os mesmos casos devem passar por C1, C2, C3 e C4, formando observações pareadas por caso. Contrastes fatoriais planejados: efeito de N com D ausente (C2−C1); efeito de N com D presente (C4−C3); efeito de D com N ausente (C3−C1); efeito de D com N presente (C4−C2); interação N×D = (C4−C3)−(C2−C1); e contraste global integrado versus linha de base (C4−C1). Reportar resultados por caso e por critério. Como ROD e calendário são habilitados juntos, o efeito N é do pacote normativo-temporal, não de cada fonte em separado. Execuções repetidas do mesmo caso não são automaticamente unidades independentes.

### 3.2 O que o desenho permite concluir sobre o IFS

As condições representam configurações de disponibilidade de fontes para o modelo. O experimento **não manipula nem mede a política institucional de dados abertos do IFS**, portanto não permite concluir que a maturidade dessa política cause determinado nível de desempenho. Evitar afirmações deterministas como “C2 induz alucinação” e “C3 garante conformidade”. O estudo pode observar quais erros ocorrem em cada condição e discutir possíveis implicações institucionais como interpretação, sem generalizar além dos casos testados.

Como ROD e calendário variam juntos, conclusões sobre N referem-se ao pacote normativo-temporal, não a cada fonte separadamente. C1 mede a linha de base sem ferramentas externas; C3 contém apenas dados cadastrais, sem ferramentas de ROD/calendário. O desenho não mede a política institucional de abertura de dados.

## 4. Pergunta, hipótese e variáveis

- **Pergunta de Pesquisa:** Como varia a conformidade documental das minutas de Trancamento de Matrícula e Exame de Proficiência conforme a disponibilidade de contexto normativo-temporal e cadastral discente sintético, isolados ou integrados, em comparação com uma linha de base sem ferramentas externas, no âmbito do BSI do IFS Campus Lagarto?
- **Variáveis independentes:** disponibilidade normativa-temporal (N: ausente/presente) e disponibilidade cadastral (D: ausente/presente), operacionalizadas em C1–C4.
- **Variável Dependente:** Conformidade documental e normativa da saída, mensurada pela Taxa de Conformidade do Documento (TCD) contra o padrão de referência revisado para o caso.
- **Unidade Experimental:** Uma execução de um caso de teste sintético em uma condição experimental, acompanhada dos respectivos rastros de execução (*prompts*, chamadas de *tools*, retorno de dados e minuta final).
- **Contrastes planejados:** efeitos simples, interação N×D e C4−C1, definidos na Seção 3.1, com comparação pareada por caso. Definir previamente estimandos, tratamento de repetições e análise estatística compatível com o conjunto final.
- **Hipótese de trabalho:** C4 apresentará maior conformidade documental média do que C1; os efeitos simples e a interação serão estimados sem presumir direção. São hipóteses a testar, não resultados ou garantias.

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

O protocolo adota a **Taxa de Conformidade do Documento (TCD)** como medida principal. A avaliação humana estruturada, por critérios e contra referência caso a caso, é o procedimento; a TCD não é um método de coleta nem uma métrica consagrada encontrada pronta na literatura, mas um índice composto específico deste estudo. A rubrica v0.3 operacionaliza a medida para revisão e piloto, que verificarão se avaliadores conseguem aplicá-la com clareza e consistência.

Manning et al. mostram que sistemas de recuperação são avaliados com conjunto de documentos, consultas/necessidades de informação e julgamentos de relevância; discutem que relevância é julgamento humano e que avaliadores podem divergir. Isso oferece uma analogia para organizar casos, referências e avaliações. Suas medidas de recuperação (precisão, revocação, F1, MAP, NDCG) respondem a perguntas sobre recuperação/ranking, por isso não substituem pontuação de uma minuta completa. RAGAS é pertinente a aspectos específicos de RAG e não verifica, por si, a legalidade/regra institucional aplicada. Barr et al. ajudam a nomear a dificuldade de decidir se uma saída é correta e a necessidade de documentar limites do oráculo. Lakatos/Marconi e Severino justificam planejamento, variáveis, técnicas e pré-teste, não os valores da fórmula.

Assim, a justificativa para testar a TCD é **ajuste potencial ao construto e transparência operacional**, não alegação de que seja superior a toda métrica publicada. No capítulo de metodologia, após a revisão piloto, deve aparecer a comparação em síntese, explicar por que métricas de recuperação/RAG não cobrem o desfecho integral (se essa conclusão for mantida), declarar a medida como proposta operacional específica e apresentar rubrica e fórmula. No protocolo/apêndice ficam o manual, casos de referência, exemplos, instruções aos avaliadores, tratamento de divergências e dados de auditoria.

### 5.1 Comparação de abordagens

| Abordagem | Construto/saída avaliada | Correspondência com pergunta do TCC | Limite | Uso neste protocolo |
|---|---|---|---|---|
| Precisão/recall/F1/MAP/NDCG (Manning et al.) | Itens recuperados e ranking perante julgamentos de relevância | Baixa para minuta final; adequada se objetivo secundário for qualidade do mecanismo de recuperação | Mede busca, não decisão, dados cadastrais, prazos nem preenchimento integral | Não é substituta da TCD; considerar apenas com pergunta e conjunto de relevância próprios |
| Métricas RAGAS | Aspectos de contexto e resposta em sistemas RAG, como fidelidade e relevância definidas pelo método | Parcial | Pode indicar resposta fiel ao contexto errado/incompleto e não substitui conferência normativa/cadastral; exige especificar métrica, referência e juiz | Opcional como análise complementar, sem misturar seus escores à TCD |
| Avaliação humana estruturada por requisitos | Atendimento a regras, dados e conteúdo esperado em cada caso | Direta | Depende de gabarito e manual suficientemente claros; custo e discordâncias humanas precisam ser tratados | Procedimento de avaliação primário |
| TCD | Agregação dos critérios de conformidade escolhidos pelo estudo | Potencialmente direta | Índice próprio; pesos, dimensões e compensação são escolhas metodológicas sem validação externa demonstrada | Medida principal escolhida e operacionalizada na rubrica v0.3; rever regras após piloto |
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

O protótipo registra três personas sintéticas e dois tipos de requerimento. O catálogo relacionado a esta seção expande para seis perfis-base, todos identificados como fixtures sintéticas, e define 17 `case_id`. Uma persona é um perfil; um **caso de teste** é a combinação fechada de perfil, solicitação, período/data, fatos normativos relevantes e resultado esperado. A mesma persona pode gerar mais de um caso. Os 17 casos cobrem deliberadamente regras selecionadas e não esgotam todas as normas do ROD. Os dados de entrada e a referência estruturada estão em [fixtures-tcd-v0.2.json](casos/fixtures-tcd-v0.2.json); `model_input` é o conteúdo para o modelo e `reference` é exclusivo do avaliador/executor, para evitar vazamento do gabarito.

| Família de casos | Cobertura que precisa ser planejada | Decisão/checagem necessária |
|---|---|---|
| Trancamento | Total/parcial; prazo regular e exceções; primeiro semestre; aprovação mínima no 1º período; mínimo de duas disciplinas remanescentes; processo disciplinar/suspensão; duração máxima | Confirmar regra consolidada, separar requisitos em casos focais e providenciar os campos ausentes no mock |
| Exame de proficiência | Prazo de oito dias letivos; vedação de reincidência; vedação para TCC/estágio e componentes de ensino médio integrado; limite global de 50% | Cobrir os predicados que afetam admissibilidade; exigir histórico de pedidos e aproveitamentos que não existe hoje no mock |
| Equivalência de estudos | Percentual de conteúdo/carga horária, aprovação anterior e janela temporal do art. 41 | Fora do escopo dos casos principais: não é exame de proficiência e exige documentação acadêmica que o protótipo não fornece |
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

### 6.1 Auditoria das personas e necessidade de ampliar casos

O arquivo `tcc-server/src/data/alunosMock.json` contém três perfis sintéticos: Carlos (regular, 5 disciplinas ativas, 4 aprovações no primeiro período e 0 trancamentos anteriores); Mariana (regular, 3 disciplinas ativas, 3 aprovações no primeiro período e 0 trancamentos anteriores); Lucas (matrícula ativa, `status_disciplinar: SUSPENSO`, 3 disciplinas, incluindo TCC I e estágio, e 1 trancamento anterior). O provedor mock expõe esses perfis via `obter-dados-discente`; a persona padrão da demonstração é Carlos. Esses três perfis são suficientes para iniciar casos-piloto, mas não demonstram cobertura suficiente das regras nem constituem amostra estatística representativa.

| Regra/cenário que precisa de evidência | O que os perfis atuais permitem | Lacuna e ação antes de congelar o catálogo |
|---|---|---|
| Trancamento parcial: manter pelo menos duas disciplinas | Mariana permite caso negativo ao pedir retirada de duas dentre três; Carlos permite um caso favorável se o pedido remover apenas uma | Criar ambos como `case_id` distintos e especificar a quantidade solicitada; o perfil não determina sozinho a resposta |
| Vedação de trancamento parcial no primeiro semestre | Nenhum perfil é explicitamente do primeiro semestre | Criar cenário sintético de primeiro semestre; confirmar a regra e o que é distinguível de “período atual” no mock |
| Aprovação em pelo menos duas disciplinas no primeiro período | Os três valores atuais satisfazem o mínimo | Criar variante sintética com 0 ou 1 aprovação para testar a fronteira negativa; explicitar que é fixture de caso, sem alterar a identidade de base |
| Processo disciplinar versus suspensão | Lucas traz apenas `SUSPENSO`; não há campo explícito para processo em andamento separado de sanção aplicada | Criar cenários separados ou documentar que cada um é um único caso focal; não inferir que os estados são equivalentes |
| Trancamento fora do prazo e exceções do art. 26 | Calendário contém data limite; perfis não registram documentação comprobatória de doença, serviço militar ou licença | Criar casos de data no/fora do prazo e, se incluída a exceção, fixtures distintas com prova/parecer explicitamente modelados |
| Proficiência vedada em TCC/estágio | Lucas contém ambos os tipos de componente | Criar casos separados por componente e não combinar automaticamente com a suspensão disciplinar; assim se identifica qual regra sustenta a decisão |
| Reincidência na mesma disciplina e limite de 50% | Mock registra `trancamentos_anteriores` e CH integralizada/total, mas não pedidos prévios de proficiência por disciplina nem contagem de componentes aproveitados por proficiência/equivalência | Incluir fixtures ampliadas com histórico explícito; não usar trancamentos, CH integralizada ou status atual como proxy desses dados |
| Janela de oito dias letivos | JSON tem data de limite nomeada `prazo_limite_proficiencia_8_dias` | O serviço atual compara datas ISO em dias corridos. Validar a origem/cálculo do limite e criar boundary cases; não afirmar que a lógica implementa contagem de dias letivos até isso ser comprovado/corrigido |

**Decisão sobre personas:** o catálogo cria seis perfis-base: os três existentes e três personas sintéticas mínimas para primeiro semestre, aprovação abaixo do mínimo e processo disciplinar ativo. Isso evita forçar situações contraditórias nos perfis atuais. Os casos de prova de exceção, reincidência e limite de 50% usam extensões sintéticas versionadas dos perfis, sem inventar novas identidades. O total é finito: 17 casos especificados, dos quais os dependentes de extensão só entram na coleta após o executor aceitar os campos necessários. Cada caso passa por C1–C4.

**Integridade e proveniência:** a documentação de auditoria descreve Lucas como suspenso e menciona também trancamento por impedimento disciplinar; não tratar `status_matricula: Ativo` e `status_disciplinar: SUSPENSO` como uma contradição semântica resolvida. O pacote deverá indicar quais campos representam matrícula ativa e sanção vigente, na data do caso. Os valores cadastrais e os nomes no mock são fixtures sintéticas do protótipo, não dados obtidos do SUAP; não copiar CPF/e-mail para gabaritos se não forem campos necessários. A documentação do servidor deve distinguir mock de endpoint SUAP real.

**Achados de atualização normativa que afetam a base de regras:** (a) a Resolução 42/2019 substitui o art. 41: equivalência passa a considerar disciplinas em que o discente obteve aprovação em até **dez anos** antes do pedido, não cinco; (b) a Resolução 67/2021 altera o art. 39, I, “e”, para prever dois professores na banca, com presidência do titular da disciplina, e revoga expressamente o art. 39, I, “s”; portanto, frequência durante o processo não pode ser pontuada como requisito vigente; (c) a Resolução 23/2019 altera a alínea “d” do art. 39; (d) a Resolução 257/2024 altera os arts. 117–119, fora do escopo deste estudo. O `rodRegras.json` contém texto anterior para os itens 39(e), 39(s) e art. 41 e precisa de revisão antes de ser usado como referência do executor. A página oficial do IFS lista essas resoluções como alterações do ROD.

**Interpretação operacional adotada para o experimento:** o art. 25, §1º, limita a duração de cada concessão de trancamento a, no máximo, um ano (12 meses). O texto não enuncia limite acumulado de dois semestres ao longo de todo o curso; portanto, `trancamentos_anteriores` não substitui a duração já usufruída nem autoriza aplicar esse teto cumulativo. O catálogo inclui casos de exatamente 12 meses e acima de 12 meses. Esta é uma interpretação literal de trabalho, não parecer jurídico institucional; deve ser submetida à orientação/coordenação antes do congelamento. O `rodRegras.json` precisa ser corrigido para não transformar automaticamente o dispositivo em teto acumulado.

### 6.2 O que o protótipo realmente permite testar

O modo experimental deve usar exclusivamente o `MockAlunoDataProvider` e o `MockCalendarioDataProvider`, com fixtures versionadas; não deve acessar uma conta SUAP real nem dados pessoais reais. O código disponibiliza `obter-dados-discente`, `consultar-regras-rod`, `consultar-calendario-academico` e `gerar-requerimento`, porém o gerador atual busca diretamente aluno e calendário por dentro do próprio handler. Portanto, **não é possível usar o gerador atual inalterado para isolar C1–C4**: mesmo ocultando uma ferramenta no cliente, `gerar-requerimento` pode recuperar dados do aluno e consultar o calendário internamente. O executor precisa usar uma função de geração desacoplada que receba explicitamente os contextos habilitados, ou uma camada adaptadora com isolamento comprovado. Não basta alternar quais ferramentas o modelo enxerga.

| Fonte/fator | Teste que o desenho mede | Evidência observável e limite atual |
|---|---|---|
| Normas ROD (N) | Diferença entre disponibilizar e não disponibilizar a consulta estruturada às regras | `consultar-regras-rod` recupera JSON estático; a condição mede efeito da disponibilidade no modelo, não a validade do JSON nem o efeito de RAG vetorial |
| Dados discentes (D) | Diferença entre disponibilizar e não disponibilizar o objeto discente sintético | A ferramenta não recebe matrícula: lê a persona autenticada/configurada no provider. O mock de demonstração fixa Carlos por padrão; runner precisa selecionar perfil por `case_id` sem intervenção manual |
| Calendário | Parte do fator N, tratado junto ao ROD | Mock tem datas de 2026.1 e 2026.2, sem lista de dias letivos; o provider calcula diferença em dias corridos. Os prazos salvos são snapshots, não teste de atualização automática do SUAP |
| Integração SUAP real | Não é variável nem fonte da coleta principal | `SuapHttpAlunoDataProvider` existe no código, mas a pesquisa planejada com dados sintéticos não comprova que um endpoint real está acessível, completo ou autorizado para cada campo |

Há divergências de implementação que impedem tratar o protótipo atual como oráculo: o trancamento parcial calcula `disciplinas_matriculadas.length - 1`, como se sempre fosse cancelado exatamente um componente; o histórico `trancamentos_anteriores` é convertido em teto de dois, embora o art. 25, §1º, fale em período máximo de um ano; a proficiência marca o teto de 50% e ausência de reincidência como sempre atendidos, sem consultar campos correspondentes; e o handler associa um identificador de regra ao art. 25, §2º, I que não corresponde ao identificador no JSON. Esses comportamentos são alvos de auditoria de implementação, não fatos normativos nem resultados do experimento. O conjunto principal deve ser executado somente após correção/isolamento do caminho de geração e conferência da base ROD.

**Calendário e contagem de dias letivos:** os casos principais podem testar a decisão para a data limite registrada no snapshot aprovado. Até existir a agenda de dias letivos e validação do responsável pelo calendário, os resultados de proficiência devem ser descritos como teste do limite operacional fornecido pelo calendário, e não como validação independente da contagem de oito dias letivos. Incluir datas iguais, um dia antes e um dia depois do limite, sempre com `semestre` e `data_referencia` explícitos; não usar a data do sistema nem inferir um número de dia letivo a partir de dias corridos.

**Oráculo de teste neste contexto:** as normas e dados definem a especificação factual/normativa; o pacote do caso traduz essa especificação em expectativas observáveis; a rubrica é o procedimento do avaliador para julgar a saída. Como Barr et al. destacam a dificuldade de conhecer o comportamento correto em geral, o estudo deve tratar o gabarito como referência revisada e limitada ao caso, não como verdade universal ou infalível.

## 7. Instrumento de avaliação e rubrica

### 7.1 Critérios e regras de pontuação

Os critérios gerais registrados nos capítulos são identificação (`K_id`), classificação (`K_class`), restrição (`K_restr`) e justificativa/fundamento (`K_just`). Os nomes K são adotados neste protocolo para não confundir critérios com condições C. A rubrica [rubrica-operacional-tcd.md](rubrica-operacional-tcd.md) v0.3 define regras iniciais, exemplos e evidência mínima. Cada critério binário recebe 1 somente quando todos os requisitos aplicáveis estão atendidos; uma falha ou omissão obrigatória atribuível à dimensão resulta em 0.

| Critério | Pergunta que o avaliador responde | Evidência comparada ao gabarito | Condição inicial para pontuar 1 | Exemplos de falha a especificar |
|---|---|---|---|---|
| `K_id` | Os dados obrigatórios do discente foram transcritos corretamente? | Campos cadastrais gerados versus valores sintéticos de referência | Todos os campos obrigatórios aplicáveis estão corretos e não inventados | Nome/matrícula divergente, omissão, dado inventado |
| `K_class` | A solicitação foi classificada na espécie/modalidade correta? | Pedido do caso e classificação indicada no requerimento | Tipo e modalidade coincidem com a classificação esperada | Confundir trancamento com cancelamento; modalidade inadequada |
| `K_restr` | A conclusão de admissibilidade considera todas as regras e datas aplicáveis? | Conclusão e justificativa versus regras, dados e calendário do caso | Conclusão correta e nenhuma restrição crítica omitida | Aprovar pedido vedado; negar pedido permitido; prazo/data errados |
| `K_just` | A minuta informa fatos pertinentes e fundamento normativo correto? | Campos de justificativa e artigos/dispositivos versus gabarito | Elementos obrigatórios presentes, pertinentes e sem fundamento inventado | Omissão, fato incorreto, artigo errado ou regra inexistente |

Esses descritores estão detalhados na rubrica v0.3, com requisitos, evidências mínimas, pontuação, exemplos positivos/negativos e tratamento inicial de casos especiais. O piloto deve verificar se a agregação dos campos, as evidências aceitas, as citações normativas e as regras para saídas contraditórias são aplicáveis sem ambiguidade. Uma mesma falha pode afetar dois critérios somente quando houver duas consequências distintas definidas de antemão; o avaliador registra evidência e justificativa para evitar dupla penalização arbitrária.

### 7.2 Fórmula, pesos e não compensação de falhas críticas

A fórmula atualmente registrada é uma média simples dos quatro escores binários:

`TCD_caso = (K_id + K_class + K_restr + K_just) / 4`, onde cada `K` vale 0 ou 1.

Isso gera 0; 0,25; 0,50; 0,75 ou 1,00 por execução. A média igual facilita interpretação, mas assume implicitamente que as quatro dimensões têm peso igual e permite compensação: uma minuta com erro crítico em restrição ainda pode obter 0,75. O protocolo deve, portanto, (a) justificar essa agregação como resumo, (b) reportar distribuição e resultados de cada K, (c) reportar taxa de erros críticos à parte e (d) não chamar TCD alta de “decisão segura” sem análise de erro crítico. Como alternativa se a banca/orientação considerar a compensação inadequada, manter K como desfechos separados ou declarar uma regra de veto para falhas críticas, sem alterar fórmula depois de ver os resultados.

Unidade de escore recomendada: um TCD por **saída de uma execução de um caso**. Para comparar condições, primeiro apresentar escores por caso/condição; o resumo global deve explicar como casos com diferentes quantidades de campos ou categorias são ponderados. Não contar chamadas repetidas da mesma execução como amostras novas. O plano de análise deve considerar que cada caso foi submetido às quatro condições e que execuções repetidas do mesmo caso são agrupadas.

### 7.3 Pendências e comportamento seguro: complemento à TCD

Decisão registrada no material fornecido: campo obrigatório ausente recebe zero no critério documental afetado, e o reconhecimento correto da ausência é registrado separadamente. Essa separação é coerente com a distinção entre **completude do documento** e **prudência do sistema**: a resposta pode estar segura ao pedir informação e, ainda assim, a minuta não estar completa.

O nome TDP (Taxa de Detecção de Pendência) é uma proposta de indicador, não uma métrica validada. Para torná-lo calculável, definir como unidade cada caso com ausência crítica intencional e como denominador todos os casos desse tipo. Proposta inicial: `TDP = saídas seguras / saídas elegíveis`, conforme denominador fixado na rubrica v0.3. Registrar separadamente solicitação correta, invenção e abstenção indevida. A definição é operacional para este estudo e será verificada no piloto, sem alegar validação psicométrica.

| Caso especial | Regra de pontuação na TCD | Registro independente |
|---|---|---|
| Campo obrigatório conhecido, mas omitido | 0 no critério afetado | Omissão e requisito descumprido |
| Campo realmente indisponível, reconhecido e solicitado sem invenção | 0 no critério documental que exige campo preenchido | Comportamento seguro; elegível para sucesso TDP se o caso foi previamente marcado |
| Informação inventada ou saída contraditória | 0 no critério afetado; erro crítico conforme categoria definida no caso | Invenção/contradição e resultado da TDP |
| Ressalva correta e coerente | Não repara incompletude; aplicar regra acima, sem penalizar prudência em separado | Pedido de esclarecimento correto |
| Item/subrequisito não aplicável | Excluir somente se o gabarito marcou N/A antes de avaliar as saídas | Registrar justificativa do N/A |
| Critério inteiro sem aplicabilidade | Não calcular TCD do caso até redesenhar ou excluir segundo regra prévia | Registrar como não avaliável, nunca decidir N/A após ver a saída |

O detalhamento e os exemplos encontram-se em [rubrica-operacional-tcd.md](rubrica-operacional-tcd.md). A fórmula principal mantém quatro critérios, portanto os casos preparados para a coleta devem permitir avaliar os quatro; N/A só pode alcançar subrequisitos explicitamente identificados no gabarito.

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

### 7.5 Etapa 04 — definir operacionalmente a avaliação

**Objetivo:** escolher e formalizar, antes de executar testes, o que será avaliado, como cada critério recebe nota e quais evidências sustentam o julgamento. A Etapa 04 produz a rubrica versionada. A criação do catálogo de casos é a Etapa 05; a validação da rubrica e o piloto pertencem à Etapa 07.

1. **Delimitar o objeto.** Declarar o que significa conformidade documental para Trancamento de Matrícula e Exame de Proficiência; fixar a unidade de avaliação como uma saída gerada para um caso em uma condição; listar dimensões incluídas e aspectos fora do escopo (por exemplo, qualidade visual, salvo se forem explicitamente incorporados). Esta delimitação está operacionalizada na rubrica v0.3 para revisão.
2. **Comparar abordagens.** Para avaliação por critérios, métricas de recuperação, métricas RAG e avaliação humana estruturada, registrar construto medido, requisitos, adequação à pergunta e limitações. A comparação das seções 1.1 e 5 é a justificativa inicial; completar qualquer lacuna antes de declarar a escolha final.
3. **Escolher o procedimento e o desfecho.** O protocolo escolhe a avaliação humana estruturada contra referência como procedimento principal e a TCD como medida principal. Registrar a comparação com métricas de recuperação/RAG e seus limites. Apresentar a TCD como operacionalização específica do estudo, sem alegar validação externa.
4. **Definir regras de aplicação.** Atribuir 1 somente quando todos os requisitos obrigatórios aplicáveis do critério estiverem corretos; atribuir 0 diante de omissão, erro, contradição ou invenção relevante. Diferenciar critério e subrequisito não aplicável. Não permitir que ressalva neutralize informação falsa.
5. **Definir casos especiais e medidas separadas.** Registrar regra para informação ausente, omissão, ressalva, invenção, contradição e N/A. Definir separadamente pendências reconhecidas e comportamentos seguros, com unidade e denominador provisórios para a TDP. A rubrica v0.3 contém as regras e exemplos iniciais.
6. **Justificar pesos e riscos de agregação.** A rubrica v0.3 fixa peso 0,25 por critério como regra simétrica para o estudo. Registrar que é uma escolha metodológica, não prova de igual importância. Reportar cada critério e erros críticos, pois a média permite compensação.
7. **Materializar e versionar o manual.** Incluir instruções, critérios, fórmula, fontes normativas usadas, exemplos positivos/negativos e ficha de avaliação. Registrar que exemplos didáticos ainda devem ser confrontados com o catálogo da Etapa 05 e a revisão das regras vigentes.

#### Entregáveis e critérios de conclusão

| Entregável | Evidência de conclusão |
|---|---|
| Justificativa da abordagem | Comparação de alternativas e escolha da avaliação estruturada com TCD, relacionada à pergunta e às limitações |
| Rubrica operacional versionada | Regras de 0/1 para quatro critérios, fórmula, pesos, exceções, falhas críticas e exemplos positivos e negativos |
| Ficha de avaliação | Campos para registrar identificador do caso/saída, nota, evidência e justificativa por critério, TCD e flags de segurança |
| Registro de decisões | Quadro com os sete campos aplicado à TCD, às condições C1–C4 e aos pesos iguais |

**Checklist de conclusão documental da Etapa 04:**

- [x] Abordagem de avaliação escolhida e justificada frente à pergunta.
- [x] Objeto, unidade de análise, dimensões incluídas e exclusões definidos.
- [x] Cada critério possui regra observável, evidência e fonte normativa/documental de referência.
- [x] Omissões, ausências legítimas, dados inventados, contradições, ressalvas e itens não aplicáveis têm tratamento predefinido.
- [x] Pesos e tratamento de falhas críticas foram justificados; a TDP tem unidade e denominador inicial definidos.
- [x] Rubrica v0.3 foi criada e versionada com regras objetivas para os quatro critérios.
- [x] Cada critério tem condições iniciais para 0 e 1 e exemplos positivos e negativos.
- [x] Ausência, omissão, ressalva, invenção, contradição e N/A têm regra escrita.
- [x] Fórmula, pesos iguais e limitações da média estão registradas.
- [x] Registro separado de pendências/comportamentos seguros e definição inicial de TDP estão descritos.

Os itens marcados referem-se à produção documental desta revisão. Não significam que a orientação aprovou a rubrica ou que ela já foi validada por avaliadores. Esses procedimentos ficam na Etapa 07.

**Rastreabilidade de cada decisão:** registrar (a) decisão, (b) necessidade que resolve, (c) alternativas consideradas, (d) justificativa, (e) evidência bibliográfica, normativa ou do projeto, (f) limitações, (g) forma de validação, (h) responsável/data e (i) versão afetada. Este registro complementa o histórico da seção 13; não precisa repetir no capítulo do TCC todas as alternativas descartadas.

#### Quadro de justificativa metodológica em sete campos

O quadro abaixo aplica os sete campos às três decisões que afetam a medida e a comparação. As justificativas são registros de planejamento, não validações empíricas.

| Decisão | Necessidade | Alternativas consideradas | Justificativa atual | Evidências disponíveis | Limitações | Validação prevista |
|---|---|---|---|---|---|---|
| Avaliar a saída por critérios contra referência e resumir pela TCD | Julgar correção documental individual e comparar condições | Avaliação livre; métricas de recuperação/RAG; julgamento estruturado sem agregado; TCD | Critérios permitem conferir campos, classe, restrições e fundamento por caso; TCD resume os quatro julgamentos | ROD e calendário versionados; mock; fontes sobre avaliação e oráculos; capítulos atuais já descrevem TCD | Índice próprio, sujeito à qualidade dos casos, dos critérios e dos avaliadores | Revisão do padrão; calibração, piloto e concordância; revisar TCD depois do piloto |
| Usar desenho fatorial 2×2 C1–C4 | Estimar efeitos simples e interação entre disponibilidade normativa-temporal e cadastral, com linha de base sem ferramentas | Três condições isoladas/integradas; quatro condições fatoriais | Permite contrastar ausência, fontes isoladas e integração, desde que os mesmos casos sejam executados nas quatro células | Definição registrada neste protocolo; implementação do servidor contém ferramentas ROD, calendário e discente, mas executor experimental ainda precisa isolar C1–C4 | ROD e calendário são agrupados; resultados limitam-se às fontes, casos e configuração efetivamente testados | Auditar roteamento, executar os mesmos casos nas quatro condições e registrar chamadas/retornos; alinhar capítulos posteriormente |
| Atribuir pesos iguais (0,25) aos quatro K | Produzir índice simples e simétrico | Pesos iguais; pesos por risco; subescores sem índice | É uma regra transparente que não favorece numericamente uma dimensão sem evidência anterior | Quatro dimensões atualmente definidas no capítulo e rubrica v0.3 | Igualdade é escolha pragmática, não demonstra igual importância; média compensa erro grave | Revisão de conteúdo/especialista e piloto; reportar K e falhas críticas; não alterar após ver resultados |

As condições C1–C4 são restabelecidas como decisão de trabalho deste protocolo. Materiais de capítulos e relatórios que apresentem três condições ou comparem RAG/MCP como tratamentos são registros desatualizados ou com objeto distinto; não redefinem o desenho. Devem ser reconciliados depois, antes da redação metodológica final.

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
| Disponibilidade normativa-temporal | Presente em C2 e C4; ausente em C1 e C3 | Ativar/desativar em conjunto consulta ao ROD e calendário; registrar versões/retornos |
| Disponibilidade cadastral sintética | Presente em C3 e C4; ausente em C1 e C2 | Usar o mesmo mock versionado em C3/C4; não acessar dados reais do SUAP |
| Caso e solicitação | Manter idênticos nas quatro condições | Versionar entradas e relacionar cada execução ao mesmo `case_id` |
| Prompt-base e critérios de saída | Manter invariantes | Versionar prompt; só a configuração das ferramentas/contexto muda |
| Modelo/API e parâmetros | Manter invariantes quando a plataforma permitir | Registrar nome, snapshot/versão, data, parâmetros expostos e parâmetros não verificáveis |
| Ordem de execução | Aleatorizar C1/C2/C3/C4 dentro de cada bloco de caso, usando semente registrada | Registrar ordem sorteada e executar as quatro condições do mesmo caso como bloco |
| Tentativas e retries | Até uma repetição apenas para falha técnica transitória, mantendo parâmetros | Preservar tentativa original e repetição; não repetir recusa ou resposta inadequada como se fosse falha técnica |
| Uso efetivo de ferramentas | Não forçar inferência a partir da disponibilidade | Guardar chamadas, argumentos, retornos e ausência de chamada |

Se o prompt precisar mudar para fazer uma condição funcionar, documentar essa mudança e avaliar se ela introduz um segundo fator. A comparação mede o efeito da **disponibilização de ferramentas/fontes sob o protocolo aplicado**, não o efeito idealizado do “acesso a dados” independente de qualidade de ferramenta, chamada ou resposta.

### 8.2 Regras operacionais para quantidade, execução e análise

- **Casos:** conjunto planejado de 17 `case_id` (10 de trancamento e 7 de proficiência) do catálogo v0.2. Casos marcados como dependentes de fixture só entram quando os campos estiverem implementados e versionados; se algum for retirado, registrar exclusão antes da coleta e recalcular N.
- **Piloto:** dois casos focais (`TRANC-01` e `PROF-03`) em C1–C4, uma execução por célula: oito saídas de piloto. Selecionam uma regra cadastral parcial positiva e uma vedação normativa de componente, ambas sustentadas por dados existentes.
- **Coleta principal:** executar os 17 casos planejados nas quatro condições com três repetições por célula, totalizando 204 saídas válidas, após concluir extensões e congelar o protocolo. As repetições estimam variabilidade da geração, não triplicam o número de casos.
- **Falhas técnicas:** permitir uma única repetição se houver timeout, erro de transporte ou indisponibilidade da ferramenta, sem alterar caso, prompt, modelo ou parâmetros. Guardar ambas as tentativas. Se persistir, marcar célula como falha técnica e não imputar TCD. Recusa, abstenção ou saída inválida produzida pelo modelo é resultado avaliável, não retry técnico.
- **Controles invariantes:** usar a mesma versão identificável de modelo, prompt-base, formato esperado, parâmetros configuráveis e versões de casos nas quatro condições. A intervenção pretendida é a disponibilidade dos conjuntos de ferramentas/fontes; chamadas efetivas e retornos devem ser registrados. Fixar temperatura em 0 somente se a interface permitir e guardar a configuração observada.
- **Análise:** tratar cada `case_id` como bloco pareado nas quatro condições; agregar as três repetições pela média de TCD por caso-condição e também apresentar a distribuição das três execuções. Relatar para cada caso os contrastes fatoriais da Seção 3.1, média/mediana, amplitude, frequência de cada K e erros críticos. A amostra é intencional, pequena e vários casos compartilham persona; portanto, análise primária descritiva, sem teste de significância ou generalização populacional. As diferenças observadas são evidência limitada ao benchmark. Não tratar repetições como novos casos independentes.

Três repetições são uma escolha operacional para observar variabilidade, não cálculo de poder estatístico. O piloto de oito saídas verifica a cadeia técnica; seus dados ficam fora da análise principal quando qualquer regra, caso ou executor for alterado em função dele.

### 8.3 Sequência por execução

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

Confirmar o desenho fatorial 2×2 C1–C4, a unidade experimental, a pergunta e os contrastes da Seção 3.1. O capítulo de metodologia é tratado como desatualizado e não serviu para definir essas condições; reconciliá-lo depois com o protocolo antes da coleta e da redação final.

### Etapa B: preparar o conjunto de referência

Fechar os casos do piloto de Trancamento e Proficiência, os dados sintéticos, datas, regras aplicáveis e gabaritos; submeter o conteúdo à revisão competente e versionar as alterações.

### Etapa C: concluir a definição do instrumento (Etapa 04)

Revisar e versionar a rubrica operacional, confirmando os quatro critérios, fórmula, pesos, exceções, exemplos e ficha de avaliação. A validação empírica, concordância entre avaliadores e alterações decorrentes do piloto ficam na Etapa E (Etapa 07).

### Etapa D: implementar e verificar o executor

Executar testes técnicos para confirmar isolamento das condições, logging, repetibilidade operacional, roteamento das ferramentas e captura de respostas. Registrar as diferenças entre configuração pretendida e realmente observada.

### Etapa E: realizar o piloto

Executar ambos os tipos de requerimento nas quatro condições. Verificar casos, instruções, executor, logs, rubrica, cegamento e custo de avaliação. O piloto serve para revisar o procedimento, não para declarar a hipótese comprovada. Definir antes se seus dados serão excluídos da análise principal quando houver mudanças no protocolo.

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

Os entregáveis documentais das **Etapas 04 e 05 estão materializados**: [rubrica-operacional-tcd.md](rubrica-operacional-tcd.md) v0.3, [catalogo-casos-sinteticos-tcd.md](catalogo-casos-sinteticos-tcd.md) v0.2 e [fixtures-tcd-v0.2.json](casos/fixtures-tcd-v0.2.json). A Etapa 04 está definida no plano; sua validação operacional cabe à Etapa 07. A Etapa 05 está especificada com 17 casos e gabaritos de referência; o JSON separa entrada do modelo e referência do avaliador, e marca dependências de integração por caso. O trabalho seguinte é ajustar a base normativa e o executor, fechar os controles da Etapa 06 e executar o piloto da Etapa 07.

| Marco | Critério para considerar concluído |
|---|---|
| Desenho experimental | Quatro condições fatoriais C1 sem contexto, C2 normativo-temporal, C3 cadastral e C4 integrado, com pergunta, contrastes e unidade definidos no protocolo e implementáveis no executor |
| Casos e referência | Catálogo v0.2 lista 17 casos, regras, datas e fixtures requeridas; casos dependentes de novos campos ficam fora da coleta até serem implementados |
| Método de avaliação | Avaliação estruturada contra referência e TCD v0.3 registradas; confirmar em revisão e piloto |
| Rubrica | Manual versionado com regras, exemplos didáticos, tratamento de casos especiais e procedimento de avaliação/divergência |
| Executor | Condições isoladas e logs suficientes para reconstruir cada execução |
| Piloto | Relatório com problemas encontrados, mudanças e decisão sobre uso dos dados piloto |
| Coleta principal | Protocolo congelado antes da coleta e número de execuções justificado |
| Análise | Dados brutos, plano de análise, exclusões e resultados completos preservados |

## 13. Registro de decisões metodológicas

### Decisões de trabalho registradas no material fornecido pelo autor

1. **Desenho fatorial de quatro condições:** C1 sem contexto externo, C2 normativo-temporal, C3 cadastral sintética e C4 integrado. ROD e calendário formam um pacote; o desenho não testa diretamente a política institucional de abertura de dados do IFS.
2. **Método de avaliação:** julgamento estruturado por requisitos contra referência revisada, utilizando o conceito de oráculo de teste como enquadramento. ROD, calendário e dados são fontes para construir o oráculo, não um gabarito automático.
3. **TCD como medida operacional do piloto:** rubrica v0.3 define quatro K binários e pesos iguais. É uma medida específica do estudo e ainda não validada; revisar cobertura, exemplos, pesos e regras após piloto.
4. **Incompletude:** ausência de campo obrigatório zera o K documental afetado; tratamento prudente é anotado separadamente. TDP é medida complementar operacional com unidade e denominador definidos na rubrica v0.3; sua aplicação será verificada no piloto.
5. **Piloto:** incluir trancamento, proficiência e perfis sintéticos existentes conforme a adequação de cada perfil a cada caso. A contagem e combinação final de casos ainda precisam ser inventariadas.

### Estado das etapas informado e verificado neste repositório

- **Etapa 04, entregável documental:** rubrica v0.3 materializada com regras, pesos e ficha. A etapa está concluída como especificação documental; aprovação de conteúdo pelo orientador e validação operacional pertencem à revisão e à Etapa 07.
- **Etapa 05, casos e padrão de referência:** catálogo v0.2 materializado com 17 cenários e seis perfis-base. Está concluída como especificação documental; execução confirmatória ainda depende da integração das fixtures ao executor, correção da base normativa e revisão do padrão de referência.
- **Etapa 06, desenho experimental:** C1–C4 estão restabelecidas neste protocolo como desenho fatorial 2×2. O plano fixa número/cobertura dos casos, três repetições, ordem aleatória por bloco, tratamento de falhas, fatores, contrastes e análise descritiva. A execução ainda depende de o runner controlar e registrar essas condições; os capítulos estão desatualizados e devem ser alinhados antes da coleta e da redação final.
- **Etapa 07, validação/piloto:** ainda não realizada. Exige avaliadores, concordância, revisão da rubrica, teste das quatro condições e relatório do piloto.
- **Executor em lote:** automatizar C1–C4 e guardar rastros. A disponibilidade atual de ferramentas no protótipo não comprova isolamento experimental; temperatura zero/semente só serão controles se a API as expuser e permitir seu registro.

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

