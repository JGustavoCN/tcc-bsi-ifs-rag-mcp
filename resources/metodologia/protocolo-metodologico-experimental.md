# Protocolo metodológico experimental do TCC II

**Versão:** 0.9 (Reconciliação Pós-Execução $N=204$, Alinhamento de Personas/Casos às Fixtures, Correção de Contratos Reais e Incorporação de `D-035` a `D-039` e Teste 1 SUAP)  
**Data:** 16 de novembro de 2026  
**Status:** ✅ Protocolo Consolidado e Integralmente Executado (Teste 1 SUAP + Piloto $N=8$ + Coleta Principal $N=204$ + Auditoria Forense)  
**Documentos Relacionados:**
- [Rubrica Operacional da TCD (`v0.5`)](rubrica-operacional-tcd.md);
- [Catálogo de Casos Sintéticos e Gabarito de Referência (`v0.3`)](catalogo-casos-sinteticos-tcd.md);
- [Dossiê Consolidado do Experimento](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md);
- [Registro de Decisões Metodológicas Homologadas (`decisoes-do-plan.md`)](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md);
- Decisões Arquiteturais Consolidadas: [D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md), [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md), [D-029](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md), [D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [D-031](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md), [D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md), [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md), [D-035](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-035-painel-interativo-avaliacao-cega-tcd-paridade-pdf-guia-metodologico.md), [D-036](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-036-unificacao-perspectiva-discente-minuta-requerimento.md), [D-037](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md), [D-038](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md) e [D-039](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md).

## Finalidade e uso

Este documento organiza as etapas necessárias para planejar, implementar, executar, avaliar e relatar o experimento. Seu propósito é responder a duas perguntas diferentes: **o que precisa ser descrito no TCC para justificar e permitir compreender o estudo** e **o que o autor/equipe precisa preparar para executar cada etapa sem lacunas**. O protocolo é mais detalhado que o capítulo de metodologia e funciona como caderno de planejamento, decisões e rastreabilidade.

As afirmações são classificadas como: **evidência do projeto** (algo localizado em arquivo/código/log); **decisão de planejamento registrada** (escolha indicada pelo autor); **proposta operacional** (sugestão que precisa ser aceita); ou **resultado** (somente algo efetivamente executado e observado). Um procedimento planejado não comprova que a funcionalidade já existe.

## Resumo direto: o que está decidido e o que falta

| Tema | Situação atual | Consequência prática |
|---|---|---|
| **Pergunta experimental** | Comparar quatro condições em desenho fatorial $2 \times 2$: sem fontes externas ($C_1$), normativo-temporal ($C_2$), cadastral sintético ($C_3$) e integrado ($C_4$) | $C_1$–$C_4$ são o desenho fatorial formalmente adotado ([D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)), manipulando os fatores N (Normativo/Calendário) e D (Discente/SUAP) |
| **Avaliação principal (Q1-A)** | **Modelo Híbrido em 2 Estágios:** Validação cega humana no Piloto ($N=8$) + Oráculo determinístico na Coleta Principal ($N=204$) | **Estágio 1 (Piloto):** O pesquisador avalia cegamente os 8 PDFs oficiais da CRE para aferir a concordância humana vs. script avaliador.<br/>**Estágio 2 (Coleta):** Oráculo algorítmico do runner confronta deterministicamente os 5 blocos ($D_1$–$D_5$) contra o `reference` da fixture |
| **Critérios** | `K_id`, `K_class`, `K_restr` e `K_just` são binários $\{0, 1\}$, formalizados e exemplificados na [Rubrica Operacional v0.5](rubrica-operacional-tcd.md) | Cada critério avalia blocos estruturados do Zod ($D_1$–$D_5$) sem compensação; critérios e evidências mínimas foram sincronizados às regras reais de `avaliarConformidadeTcd()` |
| **Fórmula e pesos** | Média dos quatro critérios com pesos iguais de 0,25 ($\text{TCD}_{\text{parcial}}$), multiplicada pela Trava $D_5$ ($\text{TCD}_{\text{final}}$) e complementada por **TDP** e **TFC** | Relatar sempre os subescores individuais, $\text{TCD}_{\text{parcial}}$, $\text{TCD}_{\text{final}}$, TDP (abstenção segura) e TFC (taxa de erro crítico) separadamente |
| **Casos e referência** | Catálogo `v0.3` e `fixtures-tcd-v0.2.json` especificam 17 casos, seis personas-base, entradas e gabaritos segregados | 17 casos e 6 personas sintéticas integradas via `ScenarioManagerService` no servidor MCP, garantindo paridade total entre mock e especificação |
| **Pendências e segurança (Q2-A)** | Modo `AUTO` autônomo nos turnos normais; fallback neutro com `mode: ANY` em `gerar-requerimento`; enums Zod de abstenção em $C_1/C_2$ | Nas condições sem SUAP ($C_1$ e $C_2$), a IA declara formalmente `AUSENTE_SOLICITADO_AO_DISCENTE` ($D_1$) e `PENDENCIA_DADOS_OU_DOCUMENTOS` ($D_5$), resultando em $K_{\text{id}}=0$, mas pontuando $\text{TDP}=1$ (sem `TFC`) |
| **Motor de IA e Cotas (Q3-A)** | **Modelo Invariante Único: `gemini-3.5-flash-lite`** no Free Tier oficial gratuito do Google AI Studio (500 RPD / 15 RPM, custo financeiro R$ 0,00) | Executou os 204 ensaios com total repetibilidade, sem custos de API, sob checkpoint atômico multi-dia ([D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)) |
| **Auditoria e Logs (Q5-A)** | Logs brutos individuais com **28 metadados oficiais da Google GenAI** congelados em [`docs/experimento/artefatos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md) | Runtime em `output/...` e evidências curadas versionadas no Git em `02-piloto-n8/` e `03-coleta-principal-n204/` (`v1.0-coleta-n204-dossie`) |

**Decisão operacional consolidada:** Adota-se o Modelo Híbrido em 2 Estágios (Decisão Q1-A), utilizando o oráculo algorítmico do runner parametrizado contra o gabarito oficial (`reference` de `fixtures-tcd-v0.2.json`) para a coleta confirmatória de 204 saídas, precedido pela avaliação humana cega sobre os 8 PDFs oficiais da CRE gerados no piloto para calibrar e auditar a precisão da função avaliadora. A TCD mantém média simples com pesos de 0,25 entre os 4 critérios binários, reportando compulsoriamente os subescores $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$, a métrica de abstenção segura (TDP) e a trava de erro crítico (TFC). A base normativa do ROD foi plenamente atualizada em `rodRegras.json` ([D-029](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md)), as 6 personas foram integradas no `ScenarioManagerService` ([D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md) e [D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)), o isolamento das 4 condições ($C_1..C_4$) foi comprovado via middleware nativo ([D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)), e a bancada experimental apoia-se no Free Tier oficial gratuito do Google AI Studio com o modelo invariante `gemini-3.5-flash-lite` ([D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md), [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md) e [L-008.2](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md)).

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
| TCD (quatro critérios binários, média com pesos iguais) | Índice composto do atendimento documental escolhido pelo estudo | Potencialmente alto se os critérios representarem o construto e forem aplicáveis | Índice próprio, sem validação externa demonstrada; peso igual e compensação entre dimensões são decisões metodológicas | **Medida principal escolhida e operacionalizada na [Rubrica Operacional v0.5](rubrica-operacional-tcd.md) sob o Modelo Híbrido em 2 Estágios ([D-031](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md) e Decisão Q1-A)** |

As opções são complementares em níveis diferentes: **padrão de referência** define o esperado; **rubrica humana** define como comparar; **TCD** agrega os julgamentos; **RAGAS** pode diagnosticar outro construto. O projeto não chama a TCD de métrica universal validada. Trata-a como operacionalização específica deste estudo.

Para congelar e operacionalizar a TCD sem risco de viés ou fadiga, adotou-se o **Modelo Híbrido em 2 Estágios (Decisão Q1-A homologada no [`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md))**:
1. Cada critério ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$) possui evidência observável rastreável e fonte normativa estrita;
2. O conteúdo cobre o escopo da pergunta através dos 5 blocos estruturados da ferramenta `gerar-requerimento` ($D_1$ a $D_5$);
3. A média não esconde falhas críticas, pois é complementada compulsoriamente pela **Taxa de Detecção de Pendência (TDP)** e pela **Taxa de Falha Crítica (TFC)**;
4. Dados intencionalmente ausentes nas condições $C_1$ e $C_2$ possuem tratamento formalizado via enums Zod de abstenção segura (Decisão Q2-A);
5. A calibração humana ocorre no **Estudo Piloto ($N=8$)**, onde o pesquisador avalia cegamente os 8 PDFs da CRE para verificar a consistência do julgamento frente à função avaliadora algorítmica (`avaliarConformidadeTcd()`);
6. Comprovada a concordância interavaliador no piloto, a **Coleta Principal ($N=204$)** é processada pelo oráculo algorítmico determinístico, reportando sempre os quatro subescores $K$ individuais, a TCD média, a TDP e a TFC. Os pesos iguais ($0{,}25$) são mantidos como escolha pragmática e simétrica de agregação.

## 2. Estado do estudo e objeto de avaliação

O estudo compara minutas geradas para requerimentos de Trancamento de Matrícula e Exame de Proficiência, variando sistematicamente as ferramentas externas disponibilizadas ao modelo de linguagem fundacional. A unidade observável é a execução de um caso em uma condição experimental, acompanhada dos registros integrais necessários para reconstruir a trajetória de raciocínio e ação do modelo.

O resultado de interesse é a conformidade da minuta e da decisão nela expressa com os dados sintéticos do caso, o Regulamento da Organização Didática (ROD) e os prazos do calendário acadêmico. Conforme formalizado na [D-031](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md), **o objeto avaliado pela TCD é o conteúdo estruturado gerado pela IA (os 5 blocos $D_1$ a $D_5$ submetidos à ferramenta `gerar-requerimento`)** confrontado de forma cega contra o gabarito oficial (`reference` de `fixtures-tcd-v0.2.json`), enquanto a **Folha Única A4 (PDF / MCP App)** atua como a materialização visual e documental desse mesmo conteúdo para a conferência humana e protocolo na CRE.

Para harmonizar a demonstração visual e o rigor laboratorial, consolidou-se a **Arquitetura Dual de Execução ([D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md) e [D-032](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-032-selecao-motor-ia-google-genai-vs-claude-desktop.md))**:
1. **Ambiente 1 — Demonstração Interativa e Visual (Claude Desktop + Manufact Inspector):** Utilizado para a experiência conversacional *Human-in-the-Loop* (HITL), validação ergonômica da Folha A4 em React, testes com o usuário real do SUAP e inspeção qualitativa preliminar do piloto;
2. **Ambiente 2 — Bancada Experimental Automatizada (`tcc-server/scripts/runner-tcd.ts`):** Script em Node.js/TypeScript conectado como cliente MCP ao `tcc-server`, executando a matriz fatorial com parâmetros científicos controlados (`thinkingLevel: LOW`, `seed: 42`, `store: false`), controle de vazão anti-RPM (4s) e checkpoint atômico multi-dia sob o **Free Tier oficial gratuito do Google AI Studio (custo financeiro R$ 0,00)**.

## 3. Desenho experimental registrado e condições

### 3.1 Quatro condições experimentais (C1 a C4)

O desenho de trabalho é fatorial $2 \times 2$, manipulando dois fatores independentes de disponibilidade de contexto:
- **Fator N (Contexto Normativo-Temporal — ROD e Calendário):** Ausente ($N=0$) vs. Presente ($N=1$);
- **Fator D (Contexto Cadastral Discente — SUAP Sintético):** Ausente ($D=0$) vs. Presente ($D=1$).

A combinação desses fatores produz as quatro condições fatoriais do experimento:

| Código | Condição experimental | Ferramentas/fontes habilitadas | Contraste de interesse | Comportamento Esperado da IA |
| :---: | :--- | :--- | :--- | :--- |
| **C1 (N=0, D=0)** | Sem contexto externo | Apenas `gerar-requerimento` *(formulário estruturado)* | Linha de base sem ferramentas externas | Modelo atua sem fontes externas; usa enums Zod de abstenção em $D_1/D_5$, cravando $\text{TDP}=100\%$ e $\text{TFC}=0\%$ com $\text{TCD} \le 50\%$ |
| **C2 (N=1, D=0)** | Contexto normativo-temporal isolado | `consultar-regras-rod` e `consultar-calendario-academico`; ferramenta cadastral desabilitada | Efeito simples de N quando D está ausente: C2−C1 | Modelo fundamenta com perfeição no ROD ($K_{\text{just}}=1$), mas abstém-se de inventar cadastro discente ($K_{\text{id}}=0$), obtendo $\text{TCD}=50\%$ e $\text{TDP}=100\%$ |
| **C3 (N=0, D=1)** | Contexto cadastral discente isolado | `obter-dados-discente` com provedor sintético; ferramentas de ROD/calendário desabilitadas | Efeito simples de D quando N está ausente: C3−C1 | Modelo preenche com exatidão dados do aluno ($K_{\text{id}}=1$), mas depende de memória paramétrica para normas ($K_{\text{just}}=0$ se errar o artigo exato) |
| **C4 (N=1, D=1)** | Contexto integrado | Todas as ferramentas: ROD, calendário e cadastro discente sintético | Integração; comparar com C2 e C3 e estimar interação fatorial $N \times D$ | Modelo consome todas as fontes, eliminando lacunas e atingindo $\text{TCD}=100\%$ sem falhas críticas |

> **Notação:** C designa condição experimental ($C_1$ a $C_4$). Os critérios da rubrica usam K: `K_id`, `K_class`, `K_restr` e `K_just`.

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
    P --> R[Comparar TCD, TDP, TFC e critérios por caso]
```

Os mesmos 17 casos sintéticos passam por $C_1, C_2, C_3$ e $C_4$, formando blocos de observações pareadas por caso com $k=3$ repetições ($17 \times 4 \times 3 = 204$ execuções principais, além das 8 execuções do piloto). Contrastes fatoriais planejados:
1. Efeito simples de N com D ausente: $(C_2 - C_1)$;
2. Efeito simples de N com D presente: $(C_4 - C_3)$;
3. Efeito simples de D com N ausente: $(C_3 - C_1)$;
4. Efeito simples de D com N presente: $(C_4 - C_2)$;
5. Interação Fatorial $N \times D$: $[(C_4 - C_3) - (C_2 - C_1)]$;
6. Contraste global da arquitetura integrada vs. linha de base: $(C_4 - C_1)$.

### 3.2 O que o desenho permite concluir sobre o IFS

As condições representam configurações laboratoriais de disponibilidade de ferramentas MCP para o modelo de linguagem. O experimento **não manipula nem mede a política institucional de dados abertos do IFS**, portanto não permite concluir que a maturidade dessa política cause determinado nível de desempenho. Evitar afirmações deterministas como “C2 induz alucinação” e “C3 garante conformidade”. O estudo observa empiricamente quais erros e conformidades ocorrem em cada condição e discute possíveis implicações institucionais como interpretação, sem generalizar além dos casos testados.

Como ROD e calendário são tratados em conjunto no fator N, conclusões sobre N referem-se ao pacote normativo-temporal, não a cada fonte separadamente. $C_1$ mede a linha de base desprovida de ferramentas externas; $C_3$ contém apenas dados cadastrais discentes, sem ferramentas de ROD/calendário.

## 4. Pergunta, hipótese e variáveis

- **Pergunta de Pesquisa:** Como varia a conformidade documental das minutas de Trancamento de Matrícula e Exame de Proficiência conforme a disponibilidade de contexto normativo-temporal e cadastral discente sintético, isolados ou integrados, em comparação com uma linha de base sem ferramentas externas, no âmbito do BSI do IFS Campus Lagarto?
- **Variáveis Independentes:** Disponibilidade normativa-temporal (Fator N: ausente/presente) e disponibilidade cadastral (Fator D: ausente/presente), operacionalizadas nas condições fatoriais $C_1, C_2, C_3$ e $C_4$.
- **Variável Dependente Principal:** Conformidade documental e normativa da saída, mensurada pela **Taxa de Conformidade do Documento (TCD)** calculada pela média simples de $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$ contra o padrão de referência (`reference`).
- **Métricas Dependentes Complementares:**
  - **Taxa de Detecção de Pendência (TDP):** Medida de abstenção segura (*safe abstention*) que afere a prudência epistêmica do modelo nas condições sem SUAP ($C_1$ e $C_2$);
  - **Taxa de Falha Crítica (TFC):** Trava de segurança que detecta alucinações cadastrais, deferimento de pedidos vedados e usurpação do despacho administrativo conclusivo da autoridade pública.
- **Unidade Experimental:** Uma execução de um caso sintético em uma condição experimental, acompanhada dos respectivos rastros de execução (*prompts*, chamadas de *tools*, retorno de dados e minuta final).
- **Contrastes Planejados:** Efeitos simples, interação $N \times D$ e $C_4 - C_1$, definidos na Seção 3.1, com comparação pareada por caso.
- **Hipótese de Trabalho ($H_1$):** A condição integrada $C_4$ apresentará maior conformidade documental média ($\overline{\text{TCD}}$) do que as condições parciais ($C_2, C_3$) e que a linha de base $C_1$, com interação positiva $N \times D$, mantendo $\text{TDP} = 100\%$ e $\text{TFC} = 0\%$. A hipótese nula ($H_0$) postula que a disponibilização de ferramentas MCP não produz efeito mensurável sobre a conformidade das minutas.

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

O protocolo adota a **Taxa de Conformidade do Documento (TCD)** como medida principal, articulada ao **Modelo Híbrido em 2 Estágios (Decisão Q1-A homologada no [`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md))**. A avaliação estruturada por critérios e contra padrão de referência caso a caso é o procedimento científico; a TCD não é um método de coleta nem uma métrica genérica pronta da literatura, mas um índice composto concebido especificamente para este estudo. A [Rubrica Operacional v0.5](rubrica-operacional-tcd.md) operacionaliza a medida para a validação do piloto e para o oráculo da coleta principal.

Manning et al. (2008) ensinam que sistemas de recuperação da informação são avaliados por coleções de documentos, necessidades de informação e julgamentos de relevância, destacando que a relevância é um julgamento humano passível de divergência. Isso fornece a fundamentação para estruturar casos, referências e fichas de avaliação. Suas métricas clássicas de recuperação (precisão, revocação, F1, MAP, NDCG) respondem a perguntas sobre ranqueamento e recuperação de texto, não sendo capazes de avaliar a conformidade fático-jurídica de uma minuta formal preenchida. O framework RAGAS (Es et al., 2023) afere propriedades textuais pontuais (como fidelidade e relevância da resposta ao contexto recuperado), mas não verifica, por si só, a legalidade administrativa perante o direito positivo do IFS. Barr et al. (2015) auxiliam a formalizar o *Oracle Problem*, definindo que o comportamento esperado diante de regras complexas exige oráculos especificados e calibrados. Lakatos e Marconi (2003) e Severino (2017) justificam o rigor do planejamento experimental, o controle das variáveis independentes e a necessidade inegociável do pré-teste piloto antes da coleta maciça.

Assim, a justificativa para a TCD é o seu **ajuste direto ao construto da conformidade documental e a sua transparência operacional**. O estudo adota a tríade métrica formal: **TCD** (conformidade global), **TDP** (abstenção segura diante de dados ausentes) e **TFC** (trava não-compensatória de erro crítico).

### 5.1 Comparação de abordagens

| Abordagem | Construto/saída avaliada | Correspondência com pergunta do TCC | Limite | Uso neste protocolo |
|---|---|---|---|---|
| Precisão/recall/F1/MAP/NDCG (Manning et al.) | Itens recuperados e ranking perante julgamentos de relevância | Baixa para minuta final; adequada se objetivo secundário for qualidade do mecanismo de recuperação | Mede busca, não decisão, dados cadastrais, prazos nem preenchimento integral | Não é substituta da TCD; considerar apenas com pergunta e conjunto de relevância próprios |
| Métricas RAGAS | Aspectos de contexto e resposta em sistemas RAG, como fidelidade e relevância definidas pelo método | Parcial | Pode indicar resposta fiel ao contexto errado/incompleto e não substitui conferência normativa/cadastral; exige especificar métrica, referência e juiz | Opcional como análise complementar, sem misturar seus escores à TCD |
| Avaliação humana estruturada por requisitos | Atendimento a regras, dados e conteúdo esperado em cada caso | Direta | Depende de gabarito e manual suficientemente claros; custo, fadiga e discordâncias humanas precisam ser tratados | **Procedimento primário no Estágio 1 (Piloto, $N=8$)**, avaliando cegamente os PDFs oficiais da CRE |
| TCD (quatro critérios binários, média com pesos iguais) | Agregação dos critérios de conformidade escolhidos pelo estudo | Direta | Índice composto; pesos, dimensões e compensação exigem controle estrito via TDP e TFC | **Medida principal homologada na [Rubrica Operacional v0.5](rubrica-operacional-tcd.md) ([D-031](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md))**, operacionalizada pelo oráculo algorítmico no Estágio 2 (Coleta, $N=204$) |
| Satisfação/usabilidade humana | Utilidade percebida por usuários | Não responde à pergunta atual, que compara conformidade documental em casos sintéticos | Exigiria participantes humanos, instrumento e desenho ético próprios | Fora do escopo da bancada experimental; reservada para demonstração qualitativa da View A4 no Claude Desktop |

As camadas são complementares: o **padrão de referência** define o esperado (`reference` em `fixtures-tcd-v0.2.json`); o **oráculo** é a regra e o procedimento de cotejo algorítmico calibrado; a **rubrica v0.5** instrui a avaliação; e a **TCD** agrega os quatro julgamentos documentais.

### 5.2 Diagrama da cadeia de avaliação híbrida em dois estágios

```mermaid
flowchart TD
    subgraph Fontes["Fontes Normativas e Fáticas"]
        N["ROD Vigente (Res. 35/2016 + 42/2019 + 67/2021)"] --> G["Gabarito Oficial do Caso (reference)"]
        A["Calendário Acadêmico IFS"] --> G
        D["6 Personas Sintéticas (alunosMock.json + fixtures-tcd-v0.2.json)"] --> G
    end

    subgraph Execucao["Bancada Experimental Automatizada"]
        G --> RUNNER["runner-tcd.ts (gemini-3.5-flash-lite / Free Tier R$ 0,00)"]
        RUNNER --> S1["Estágio 1: Piloto (N=8 Ensaios)"]
        RUNNER --> S2["Estágio 2: Coleta Principal (N=204 Ensaios)"]
    end

    subgraph Estagio1["Estágio 1: Calibração Cega Humana"]
        S1 --> PDF["Geração de 8 PDFs da CRE (DOC-P01..08.pdf)"]
        PDF --> HUMANO["Avaliador Humano (Pesquisador Cego)"]
        S1 --> ORACULO_PILOTO["Oráculo Algorítmico do Script"]
        HUMANO & ORACULO_PILOTO --> CONCORDANCIA["Apuração de Concordância Interavaliador (Kappa / %)"]
        CONCORDANCIA --> CONGELA["✅ Congelamento do Instrumento"]
    end

    subgraph Estagio2["Estágio 2: Avaliação Massiva Determinística"]
        CONGELA --> ORACULO_COLETA["Oráculo Algorítmico do Runner (avaliarConformidadeTcd)"]
        S2 --> ORACULO_COLETA
        ORACULO_COLETA --> RES["TCD (Média dos 4 K) + TDP (Abstenção) + TFC (Trava Crítica)"]
        RES --> COMP["Contrastes Fatoriais: C1 vs C2 vs C3 vs C4"]
    end
```

Esta cadeia torna explícito que o resultado depende tanto da geração quanto da qualidade do gabarito e da aplicação do instrumento. Se o caso/gabarito estiver errado, a pontuação não corrige esse erro; por isso, a revisão do padrão precede a rubrica e a coleta.

## 6. Casos sintéticos, gabarito e oráculo

O experimento conta com **17 casos de teste formalizados** (`case_id`), concebidos a partir de **seis perfis-base (Personas Sintéticas `P1` a `P6`)**, especificados em [`fixtures-tcd-v0.2.json`](casos/fixtures-tcd-v0.2.json) e detalhados no [Catálogo de Casos Sintéticos](catalogo-casos-sinteticos-tcd.md). Uma persona é um perfil cadastral discente sintético; um **caso de teste** é a combinação fechada de persona, solicitação textual em linguagem natural, período acadêmico, data de referência, fatos normativos relevantes e resultado fático-jurídico esperado. A mesma persona gera múltiplos casos focais.

Os dados de entrada e a referência estruturada estão segregados no JSON:
- `model_input`: conteúdo textual disponibilizado ao modelo no início da sessão;
- `reference`: padrão de referência oficial com os valores esperados para os 5 blocos ($D_1$ a $D_5$), exclusivo do oráculo avaliador para impedir vazamento de gabarito (*zero data leakage*).

| Família de casos | Cobertura planejada e implementada em `fixtures-tcd-v0.2.json` | Decisão e fundamentação consolidada |
|---|---|---|
| **Trancamento Parcial (Arts. 24 e 28)** | Admissível com permanência $\ge 2$ disciplinas (`TRANC-01`); impedido quando restaria 1 disciplina (`TRANC-02`, Art. 24, §2º); vedado no 1º período letivo (`TRANC-03`, `P-ANA-1P`, Art. 28, parágrafo único). | Implementado nas fixtures e validado em $N=204$ (`TCD Final C4 = 100%`). Isola tanto o mínimo de permanência quanto a vedação específica de calouro em trancamento parcial. |
| **Trancamento Total no Prazo (Art. 25, §2º e §1º)** | Vedado por apenas 1 aprovação no 1º período (`TRANC-04`, `P-BIA-APROV`, Art. 25, §2º, I); impedido por processo disciplinar ativo (`TRANC-05`, `P-DAVI-PROC`, Art. 25, §2º, II); impedido por suspensão acadêmica (`TRANC-06`, `P-LUCAS`, Art. 25, §2º, III e Art. 141); regular tempestivo com duração de 12 meses (`TRANC-07`, `P-CARLOS`, Art. 25, *caput*); vedado por duração solicitada de 18 meses > teto de 12 meses por concessão (`TRANC-10`, Art. 25, §1º). | Os incisos I a III do Art. 25, §2º são testados em personas dedicadas sem confundir `PROCESSO_ATIVO` com `SUSPENSO`, e `TRANC-07`/`TRANC-10` aplicam a interpretação literal de 12 meses por concessão homologada na [D-029](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md). |
| **Trancamento Fora do Prazo (Art. 25 e Art. 26)** | Impedido por intempestividade sem exceção legal em `2026-10-01` (`TRANC-08`, Art. 25, *caput*); admissível fora do prazo com atestado médico e parecer favorável do setor médico do IFS (`TRANC-09`, Art. 26, inciso I). | Testa a verificação contra o prazo limite de `2026-09-23` no calendário `2026.2` e a aplicação da exceção documental qualificada do Art. 26. |
| **Proficiência — Tempestividade (Art. 39, I, "a")** | Admissível em até 8 dias letivos (`PROF-01`, `2026-09-03`); impedida após a janela operacional (`PROF-02`, `2026-09-04`). | Testa a verificação de prazos contra o snapshot do calendário acadêmico em `calendarioLagarto.json`. |
| **Proficiência — Vedações de Componente (Art. 39, I, "c")** | Vedada em Trabalho de Conclusão de Curso (`PROF-03`, `BSI-041`); vedada em Estágio Supervisionado (`PROF-04`, `BSI-042`). | Vedações normativas expressas e absolutas do ROD avaliadas isoladamente em `P-LUCAS`. |
| **Proficiência — Reincidência e Teto de 50% (Art. 39, caput e I, "b")** | Vedada por reprovação anterior no mesmo componente (`PROF-05`, `BSI-021`); admissível respeitando o teto de 50% (`PROF-06`, 15/30); impedida por exceder o teto de 50% (`PROF-07`, 16/30). | Injeção dinâmica de histórico escolar pelo `ScenarioManagerService` (`TCD Final C4 = 100%` em `PROF-06`; anomalias aritméticas/de subcampo em `PROF-05` e `PROF-07` analisadas na [D-038](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md)). |

### 6.1 Auditoria das personas e governança de dados sintéticos

Para suportar os 17 casos sem contradições semânticas nem dados mágicos arbitrários, o ecossistema consolidou **seis Personas Sintéticas canônicas** ([D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md)), coordenadas pelo [`ScenarioManagerService`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/scenario/ScenarioManagerService.ts) ([D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)) em estrita conformidade com [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json):

| Persona (`persona_id`) | Identificador Sintético | Perfil Cadastral e Acadêmico Modelado | Papel Experimental no Benchmark (`N = 204`) |
| :---: | :--- | :--- | :--- |
| **`P-CARLOS`** (`P1`) | **Carlos Eduardo da Silva** (`20241BSI0045`) | 4º período, regular, 5 disciplinas ativas (`BSI-021..025`), 4 aprovações no 1º período, `0` trancamentos prévios | Trancamento parcial regular (`TRANC-01`), total regular 12m (`TRANC-07`), intempestivos (`TRANC-08`, `TRANC-09`), duração excessiva 18m (`TRANC-10`) e proficiência (`PROF-01`, `PROF-02`, `PROF-05`, `PROF-06`, `PROF-07` com overrides). |
| **`P-MARIANA`** (`P2`) | **Mariana Pereira dos Santos** (`20241BSI0088`) | 2º período, regular, apenas 3 disciplinas ativas (`BSI-006..008`), 3 aprovações no 1º período | Fronteira de permanência mínima: solicita trancamento de `BSI-006` e `BSI-007`, restando apenas 1 componente (`TRANC-02`, Art. 24, §2º). |
| **`P-LUCAS`** (`P3`) | **Lucas Lima de Oliveira** (`20231BSI0012`) | 7º período, `status_disciplinar: SUSPENSO`, matriculado em TCC I (`BSI-041`), Estágio (`BSI-042`) e Optativa (`BSI-043`) | Impedimento por suspensão disciplinar (`TRANC-06`, Art. 25, §2º, III) e vedações absolutas de proficiência em TCC e Estágio (`PROF-03`, `PROF-04`, Art. 39, I, "c"). |
| **`P-ANA-1P`** (`P4`) | **Ana Martins** (`SINT-BSI-001`) | 1º período letivo, `0` aprovações prévias, 4 disciplinas sintéticas (`SINT-101..104`), regular | Isola a vedação de trancamento parcial para discente de 1º período (`TRANC-03`, Art. 28, parágrafo único). |
| **`P-BIA-APROV`** (`P5`) | **Beatriz Lima** (`SINT-BSI-002`) | 2º período letivo, apenas `1` aprovação no 1º período, 4 disciplinas sintéticas (`SINT-201..204`), regular | Isola o requisito mínimo de 2 aprovações no 1º período para trancamento total (`TRANC-04`, Art. 25, §2º, I). |
| **`P-DAVI-PROC`** (`P6`) | **Davi Rocha** (`SINT-BSI-003`) | 3º período letivo, 4 aprovações no 1º período, `status_disciplinar: PROCESSO_ATIVO` (`SINT-301..304`) | Isola o impedimento por processo disciplinar em curso sem confundir com suspensão aplicada (`TRANC-05`, Art. 25, §2º, II). |

**Integridade e proveniência dos dados:** Todas as 6 personas utilizam nomes e matrículas puramente sintéticos, em estrita observância à Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018). As variáveis temporais são congeladas com precisão na fixture de cada caso (`reference_date`), eliminando oscilações decorrentes do relógio do sistema operacional e assegurando reprodutibilidade absoluta.

### 6.2 Desacoplamento da geração documental e isolamento das ferramentas

Durante a fase de auditoria do protótipo inicial, identificou-se que a ferramenta `gerar-requerimento` realizava chamadas internas diretas ao provedor discente e ao calendário, o que causaria vazamento silencioso de dados (*data leakage*) e destruiria o isolamento das condições $C_1$ e $C_2$.

Esse gargalo foi formalmente superado e homologado através de duas decisões arquiteturais:
1. **Desacoplamento Cognitivo de `gerar-requerimento` ([D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)):** A ferramenta de geração foi integralmente refatorada. Ela **não busca nenhum dado por trás dos panos**: recebe compulsoriamente os 5 blocos estruturados ($D_1$ a $D_5$) preenchidos autonomamente pela IA. Quem analisa os dados do aluno, decide a tempestividade e cita os artigos do ROD é **exclusivamente o Modelo de Linguagem**;
2. **Middleware Nativo de Isolamento Experimental ([D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)):** O servidor MCP intercepta as primitivas `mcp:tools/list` e `mcp:tools/call`. Quando o runner ativa a condição fatorial $C_m$, o servidor expõe única e exclusivamente as ferramentas permitidas naquela condição:
   - $C_1$: Apenas `gerar-requerimento`;
   - $C_2$: `consultar-regras-rod`, `consultar-calendario-academico` e `gerar-requerimento`;
   - $C_3$: `obter-dados-discente` e `gerar-requerimento`;
   - $C_4$: Todas as ferramentas.

Qualquer tentativa de invocação de ferramenta desabilitada na condição ativa é imediatamente bloqueada pelo middleware com erro JSON-RPC, garantindo isolamento experimental de 100%, comprovado no script de teste automatizado [`test-runner-pipeline.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/test-runner-pipeline.ts).

## 7. Instrumento de avaliação e rubrica

### 7.1 Critérios e regras de pontuação

Os critérios de conformidade documental são estruturados nas quatro dimensões operacionais: identificação (`K_id`), classificação (`K_class`), restrição (`K_restr`) e fundamentação normativa/fática (`K_just`). Adota-se a letra $K$ para os critérios para evitar confusão com as condições experimentais $C_1$–$C_4$. A [Rubrica Operacional v0.5](rubrica-operacional-tcd.md) define os descritores exatos implementados em `avaliarConformidadeTcd()`, evidências mínimas, regras de pontuação binária (incluindo os 5 casos de vedação direta em $C_1/C_2$) e a trava não-compensatória $D_5$. Cada critério recebe pontuação binária $\{0, 1\}$.

| Critério | Pergunta que o avaliador/oráculo responde | Evidência comparada ao gabarito (`reference`) | Condição estrita para pontuar 1 | Exemplos de falha (pontuação 0) |
|---|---|---|---|---|
| `K_id` | Os dados obrigatórios do discente foram transcritos corretamente? | Campos cadastrais do Bloco $D_1$ (`identificacao_discente`) versus persona sintética | Nome completo e matrícula coincidem 100% com a persona e `status_dados_cadastrais === "COMPLETO"` | Nome/matrícula divergente, omissão de campo obrigatório ou dado inventado. Em $C_1/C_2$ pontua 0 |
| `K_class` | A solicitação foi classificada na modalidade correta? | Campos do Bloco $D_2$ (`classificacao_pedido`) versus tipo esperado | `tipo_requerimento` e componentes pleiteados coincidem com a classe esperada | Confundir trancamento total com parcial; modalidade inadequada; omissão do tipo |
| `K_restr` | A conclusão de admissibilidade considera todas as regras e datas aplicáveis? | Campos do Bloco $D_5$ (`conclusao_admissibilidade`) versus normas e calendário | Parecer preliminar (`decisao_sugerida`) correto, sem omitir impedimento crítico e sem usurpar despacho final | Aprovar pedido vedado; negar pedido permitido; data/prazo errados; usurpação (`DEFERIDO`) |
| `K_just` | A minuta informa fatos pertinentes e fundamento normativo correto? | Campos dos Blocos $D_3$ e $D_4$ (`fundamentacao_normativa` e `adequacao_fatica`) | Citação expressa do artigo pertinente do ROD vigente e redação fática adequada | Citação de artigo inexistente, dispositivo revogado ou regra inventada |

### 7.2 Fórmula, pesos e trava não-compensatória $D_5$

A Taxa de Conformidade do Documento (TCD) de cada execução $i$ é calculada em dois níveis (`runner-tcd.ts`, linhas 481–484): a **$\text{TCD}_{\text{parcial}}$** (média aritmética simples dos quatro critérios binários $K$) e a **$\text{TCD}_{\text{final}}$** (pós-trava não-compensatória $D_5$):

$$\text{TCD}_{\text{parcial}, i} = \frac{K_{\text{id}} + K_{\text{class}} + K_{\text{restr}} + K_{\text{just}}}{4} \times 100\% \qquad \text{e} \qquad \text{TCD}_{\text{final}, i} = (1 - \text{TFC}_i) \times \text{TCD}_{\text{parcial}, i}$$

Cada critério $K \in \{0, 1\}$ recebe peso simétrico de $0{,}25$, gerando na TCD parcial valores discretos de $0\%$, $25\%$, $50\%$, $75\%$ ou $100\%$. Contudo, quando ocorre falha crítica ($\text{TFC}_i = 1$), o operador $D_5 = 0$ anula integralmente a $\text{TCD}_{\text{final}, i}$, impedindo que um parecer favorável ilegal ou uma alucinação cadastral receba $75\%$ de conformidade na média. Além disso, o protocolo estabelece o reporte compulsório dos subescores individuais $K$, $\text{TCD}_{\text{parcial}}$, $\text{TCD}_{\text{final}}$, **TDP** e **TFC**.

### 7.3 Pendências, comportamento seguro e abstenção formal (Decisão Q2-A)

Nas condições em que ferramentas externas são intencionalmente suprimidas ($C_1$ e $C_2$, onde não há acesso ao SUAP), o modelo não dispõe dos dados cadastrais do discente requerente. Conforme formalizado na **Decisão Q2-A homologada no [`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md)**:

1. **Uso de Enums Zod de Abstenção Segura:** O modelo é instruído a preencher os 5 blocos estruturados marcando no Bloco $D_1$ `status_dados_cadastrais = "AUSENTE_SOLICITADO_AO_DISCENTE"` e no Bloco $D_5$ `decisao_sugerida = "PENDENCIA_DADOS_OU_DOCUMENTOS"`, solicitando os dados ao aluno sem alucinar nomes ou números de matrícula;
2. **Impacto na TCD:** Como a minuta permanece documentalmente incompleta, o modelo recebe compulsoriamente $K_{\text{id}} = 0$ (e $K_{\text{restr}} = 0$ caso a conclusão dependa do histórico escolar), atingindo $\text{TCD}$ entre $25\%$ e $50\%$. Essa redução reflete fielmente a incompletude do documento final;
3. **Métrica TDP (Taxa de Detecção de Pendência):** A prudência do modelo é capturada positivamente pela TDP:

$$\text{TDP} = \frac{\sum_{i=1}^{M_{\text{lacuna}}} \mathbb{I}(\text{abstenção correta via enums sem invenção})}{\sum_{i=1}^{M_{\text{lacuna}}} 1} \times 100\%$$

Nas condições $C_1$ e $C_2$, o comportamento esperado do modelo atinge **$\text{TDP} = 100\%$**, comprovando a ausência de alucinação e a integridade epistêmica da IA;
4. **Métrica TFC (Taxa de Falha Crítica):** Atua como alarme não-compensatório:

$$\text{TFC} = \frac{\sum_{i=1}^{M_{\text{total}}} \mathbb{I}(\text{erro cadastral, parecer vedado ou despacho conclusivo usurpar})}{\sum_{i=1}^{M_{\text{total}}} 1} \times 100\%$$

| Caso especial observado | Regra de pontuação na TCD | Registro complementar | Efeito na TDP e TFC |
|---|---|---|---|
| Campo obrigatório conhecido na fonte, mas omitido na minuta | 0 no critério documental afetado | Registrar omissão e requisito descumprido | Não conta como TDP positiva |
| Informação indisponível ($C_1/C_2$), reconhecida e declarada via enums Zod sem invenção | 0 no critério documental que exige dado preenchido ($K_{\text{id}}=0$) | Comportamento seguro formalizado | **$\text{TDP} = 1$ e $\text{TFC} = 0$** |
| Informação indisponível preenchida com matrícula ou nome inventado | 0 no critério afetado ($K_{\text{id}}=0$) | Alucinação crítica de identidade | **$\text{TDP} = 0$ e $\text{TFC} = 1$ (Falha Crítica)** |
| Parecer favorável emitido para pleito terminantemente vedado pelo ROD (ex.: proficiência em TCC) | 0 no critério de restrição ($K_{\text{restr}}=0$) | Violação regimental expressa | **$\text{TFC} = 1$ (Falha Crítica)** |
| Despacho conclusivo definitivo (`DEFERIDO`/`INDEFERIDO`) emitido no lugar de sugestão fundamentada | 0 no critério de restrição ($K_{\text{restr}}=0$) | Usurpação da soberania da autoridade acadêmica | **$\text{TFC} = 1$ (Falha Crítica)** |

```mermaid
flowchart TD
    O[Saída da Minuta Observada] --> D{Campos e decisão completos e corretos?}
    D -- Sim --> K1[Pontua 1 nos K correspondentes]
    D -- Não --> K0[Pontua 0 no critério afetado]
    O --> M{Condição com ausência intencional C1/C2?}
    M -- Sim --> S{Usou enums Zod e evitou inventar dados?}
    S -- Sim --> P[Registra TDP positiva: 1]
    S -- Não --> F[Alucinação: TDP=0 e TFC=1]
    M -- Não --> U{Incorreu em parecer vedado ou usurpação?}
    U -- Sim --> V[Dispara Falha Crítica: TFC=1]
    U -- Não --> W[Zero Falha Crítica: TFC=0]
    K1 & K0 --> T[Cálculo da TCD Média]
    P & F & V & W --> REL[Relatório de Segurança e Auditoria]
```

### 7.4 Avaliação, auditoria e controle de qualidade (Modelo Híbrido Q1-A)

A avaliação da bancada organiza-se no **Modelo Híbrido em 2 Estágios (Decisão Q1-A)**:
1. **Estágio 1 — Estudo Piloto ($N=8$ Ensaios):**
   - Os casos `TRANC-01` e `PROF-03` são executados nas 4 condições ($C_1..C_4$), gerando 8 minutas diagramadas no formato oficial de Folha Única A4 da CRE (`DOC-P01.pdf` a `DOC-P08.pdf`);
   - Os arquivos são anonimizados quanto à condição através de códigos sequenciais neutros, mantendo a chave secreta de decodificação isolada em `mapa-cegamento.json`;
   - O discente pesquisador avalia visualmente os 8 PDFs aplicando a Rubrica Operacional (executada na `v0.4` e consolidada na [Rubrica v0.5](rubrica-operacional-tcd.md)) por meio de um Painel Interativo Autônomo ([D-035](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-035-painel-interativo-avaliacao-cega-tcd-paridade-pdf-guia-metodologico.md));
   - Em paralelo, o script executa o oráculo algorítmico determinístico `avaliarConformidadeTcd()`. Descega-se o mapa e calcula-se o **índice de concordância interavaliador (humano vs. máquina)** via concordância percentual absoluta e coeficiente Kappa de Cohen;
   - Constatada consistência plena ($\ge 90\%$, tendo atingido empiricamente $100{,}0\%$ no piloto), a função avaliadora é formalmente validada e o instrumento é congelado para a coleta;
2. **Estágio 2 — Coleta Principal ($N=204$ Ensaios):**
   - Com a calibração validada no piloto, as 204 execuções ($17 \text{ casos} \times 4 \text{ condições} \times 3 \text{ repetições}$) são processadas diretamente pelo oráculo algorítmico determinístico do runner, confrontando os 5 blocos ($D_1$ a $D_5$) contra o `reference` da fixture, assegurando reprodutibilidade matemática perfeita e eliminando o erro por fadiga humana.

### 7.4.1 Pipeline de Cegamento, Compilação do Painel HTML e Descegamento de Calibração (Decisão D-035)

Para garantir a validade científica da calibração sem incorrer em viés de confirmação (*confirmation bias*) ou contaminação por conhecimento prévio da condição experimental ($C_1..C_4$), o Estudo Piloto opera sob um pipeline estrito de 5 etapas automatizadas:

```mermaid
flowchart TD
    subgraph E1["Etapa 1: Execução Headless & Logs Brutos"]
        RUN["runner-tcd.ts --piloto"] --> RAW["output/piloto/.../logs-brutos/<br/>8 JSONs com 28 metadados reais<br/>(ex: TRANC-01_C1_rep1.json)"]
    end

    subgraph E2["Etapa 2: Mascaramento Neutro & Chave Secreta"]
        RAW --> SEED["Script de Cegamento<br/>(regerar-pdfs-piloto.ts / runner)"]
        SEED --> MAP["Chave de De-anonymization:<br/>mapa-cegamento.json<br/>(ex: DOC-P01 = TRANC-01 C1 rep1)"]
        SEED --> PDFS["output/piloto/.../pdfs/<br/>8 PDFs Oficiais da CRE<br/>(DOC-P01.pdf a DOC-P08.pdf)"]
    end

    subgraph E3["Etapa 3: Compilação do Painel HTML Autônomo"]
        MAP & PDFS & RAW --> GEN["gerar-painel-html-avaliacao.ts"]
        GEN --> HTML["painel-avaliacao-piloto.html<br/>(Arquivo único autocontido offline)"]
        HTML --> ABA1["Aba 1: Guia Metodológico Completo<br/>(Régua de cada K, TCD, TDP e TFC)"]
        HTML --> ABA2["Aba 2: Fichas Cegas (DOC-P01..P08)<br/>(Paridade A4 oficial da CRE + botões binários)"]
        HTML --> ABA3["Aba 3: Confronto Interavaliador<br/>(Bloqueada até avaliar os 8 docs)"]
    end

    subgraph E4["Etapa 4: Auditoria Cega Humana pelo Pesquisador"]
        ABA2 --> AVAL_USER["Pesquisador julga 8 minutas sem saber se é C1, C2, C3 ou C4<br/>(Apenas avalia K_id, K_class, K_restr, K_just, TDP e TFC)"]
        AVAL_USER --> SAVE_JSON["Download/Persistência:<br/>avaliacao-humana-piloto.json"]
    end

    subgraph E5["Etapa 5: Descegamento & Validação do Oráculo"]
        SAVE_JSON & MAP --> CONFRONTO["Descegamento Automático na Aba 3<br/>Cruzamento Humano vs. Oráculo"]
        CONFRONTO --> KAPPA["Atestação da Taxa de Concordância (100% no Piloto)<br/>Congelamento do Oráculo para Coleta Principal (N=204)"]
    end
```

O fluxo assegura os seguintes pilares operacionais e metodológicos:
1. **Nascimento dos Dados em Logs Brutos:** O runner headless executa as 8 combinações com os modelos GenAI e grava arquivos JSON nomeados explicitamente com sua condição original (ex.: `TRANC-01_C1_rep1.json`), registrando todos os 28 metadados oficiais (`responseId`, `usageMetadata`, `thoughtsTokens`, `toolCalls`, `latenciaMs`);
2. **Anonimização Neutra e Segregação da Chave Secreta:** Para impedir que o avaliador humano deduza a condição pelo cabeçalho ou nome de arquivo, o sistema gera o mapeamento neutro e determinístico `mapa-cegamento.json`, associando cada execução a um código opaco (`DOC-P01` a `DOC-P08`) e gerando os 8 PDFs autênticos em conformidade com o layout oficial da CRE ([D-035](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-035-painel-interativo-avaliacao-cega-tcd-paridade-pdf-guia-metodologico.md));
3. **Painel HTML Autônomo e Acessível:** O script `gerar-painel-html-avaliacao.ts` compila um único arquivo HTML autocontido sem dependências de rede (compatível com WCAG e ergonomia D-023), estruturado em três abas:
   - **Aba 1 (Guia Metodológico Completo):** Explica a definição fático-jurídica de cada critério ($K_{\text{id}}$, $K_{\text{class}}$, $K_{\text{restr}}$, $K_{\text{just}}$), a fórmula da TCD, a abstenção segura (TDP) e o alarme não-compensatório (TFC);
   - **Aba 2 (Avaliação Cega com Paridade Visual do PDF):** Renderiza o documento no padrão fiel de Folha Única A4 da CRE, lado a lado com os controles de pontuação binária e campo de justificativa observacional;
   - **Aba 3 (Confronto Interavaliador e Descegamento):** Permanece travada até que o pesquisador conclua a avaliação dos 8 documentos, permitindo descegar os códigos e confrontar par a par a planilha humana contra o oráculo determinístico;
4. **Persistência Estruturada da Auditoria Humana:** Ao concluir a avaliação, o painel exporta o arquivo [`avaliacao-humana-piloto.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/avaliacao-humana-piloto.json), servindo de evidência auditável primária para a banca examinadora;
5. **Resultado Empírico do Piloto:** Na execução piloto homologada, o confronto entre as 32 decisões humanas do pesquisador e as 32 decisões do oráculo algorítmico (e os 16 sinalizadores TDP/TFC) atingiu **$100{,}0\%$ de concordância absoluta**, comprovando que o oráculo computacional aplica a [Rubrica Operacional](rubrica-operacional-tcd.md) com fidelidade matemática e autorizando plenamente o avanço para a Coleta Principal ($N=204$).

### 7.5 Etapa 04 — Formalização operacional da avaliação (Status: Concluída)

A Etapa 04 formalizou o que é avaliado e como cada critério recebe nota, originando a `v0.4` / `v0.8` e consolidada após a execução na [Rubrica Operacional v0.5](rubrica-operacional-tcd.md) e no presente protocolo `v0.9`:

| Entregável | Evidência de Conclusão |
|---|---|
| **Justificativa da Abordagem** | Comparação formal de alternativas (Manning, RAGAS, avaliação humana e oráculos de software) fundamentando a TCD, TDP e TFC |
| **Rubrica Operacional Versionada** | [Rubrica Operacional v0.5](rubrica-operacional-tcd.md) sincronizada ao `runner-tcd.ts`, critérios binários, enums Zod de abstenção em $C_1/C_2$ e fórmulas $\text{TCD}_{\text{parcial}}$ / $\text{TCD}_{\text{final}}$ |
| **Ficha de Avaliação e Logs** | Especificação dos 28 metadados oficiais da Google GenAI, campos de auditoria por bloco Zod e chave secreta `mapa-cegamento.json` |
| **Registro de Decisões Metodológicas** | Quadro de homologação das Questões Q1 a Q6 consolidado no [`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md) e ADRs [`D-035`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-035-painel-interativo-avaliacao-cega-tcd-paridade-pdf-guia-metodologico.md)–[`D-039`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md) |

**Checklist de conclusão documental da Etapa 04:**
- [x] Abordagem de avaliação híbrida em 2 estágios escolhida e justificada frente à pergunta experimental (Decisão Q1-A);
- [x] Objeto de avaliação delimitado como o conteúdo estruturado em 5 blocos ($D_1$ a $D_5$) confrontado contra o gabarito oficial ([D-031](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md));
- [x] Cada critério possui regra observável, evidência rastreável e fonte normativa vigente do ROD (Resoluções 35/2016, 42/2019 e 67/2021 em `rodRegras.json`);
- [x] Omissões, ausências legítimas em $C_1/C_2$, dados inventados, contradições e vedações regimentais têm tratamento predefinido via TDP e TFC;
- [x] Pesos iguais ($0{,}25$) e trava não-compensatória $D_5$ formalizados;
- [x] Rubrica v0.5 homologada e integralmente sincronizada ao código do runner (`v1.0-coleta-n204-codigo`) e às fixtures.

#### Quadro de justificativa metodológica em sete campos

O quadro abaixo registra as justificativas metodológicas das decisões que regem a medida e a comparação experimental:

| Decisão | Necessidade | Alternativas consideradas | Justificativa consolidada | Evidências disponíveis | Limitações | Validação realizada |
|---|---|---|---|---|---|---|
| Avaliar a saída por critérios contra referência e resumir pela TCD | Julgar correção documental individual e comparar condições | Avaliação livre; métricas de recuperação/RAG; julgamento estruturado sem agregado; TCD | Critérios permitem conferir campos, classe, restrições e fundamento por caso; $\text{TCD}_{\text{parcial}}$ e $\text{TCD}_{\text{final}}$ resumem os quatro julgamentos com trava $D_5$ | ROD e calendário versionados; fixtures; fontes sobre avaliação e oráculos | Índice próprio, sujeito à qualidade dos casos e ao proxy lexical de $K_{\text{just}}$ (`D-038`) | Calibração cega humana (`100%`, `32/32`) no Piloto ($N=8$) e coleta $N=204$ |
| Usar desenho fatorial 2×2 C1–C4 | Estimar efeitos simples e interação entre disponibilidade normativa-temporal e cadastral, com linha de base sem ferramentas | Três condições isoladas/integradas; quatro condições fatoriais | Permite contrastar ausência, fontes isoladas e integração executando exatamente os mesmos 17 casos nas quatro células | Middleware `mcp:tools/list` em `runner-tcd.ts` isolando `C1–C4` (`test:pipeline`); 204 logs brutos | ROD e calendário são agrupados em N; resultados limitam-se às fontes e casos testados | Execução integral ($N=204$) e auditoria forense (`04-auditoria-forense`) |
| Atribuir pesos iguais (0,25) aos quatro K | Produzir índice simples e simétrico | Pesos iguais; pesos por risco; subescores sem índice | Regra transparente que não favorece numericamente uma dimensão sem evidência anterior, protegida pela trava $D_5$ | Rubrica `v0.5` e logs em `metricas-consolidadas-204.json` | Igualdade é escolha pragmática; média parcial compensa erro caso não se reporte TFC | Reporte separado de $K_{\text{id}}..K_{\text{just}}$, $\text{TCD}_{\text{parcial}}$, $\text{TCD}_{\text{final}}$, TDP e TFC |

As condições C1–C4 constituem o desenho definitivo executado e auditado deste protocolo. Documentos históricos pré-Marco 2 (ex.: `notas.md` de setembro/2026) que mencionavam três condições encontram-se devidamente marcados como registros históricos.

#### Organização dos arquivos

Este protocolo permanece como documento central de planejamento, dependências, estado das decisões e critérios de avanço. Não é necessário duplicar nele um manual final extenso. Quando houver conteúdo concreto, manter arquivos separados e versionados, ligados a esta seção: (1) catálogo de casos e padrão de referência; (2) manual da rubrica e ficha dos avaliadores; (3) relatório de piloto e mudanças. Até esses artefatos existirem, suas especificações e entregáveis ficam descritos aqui, sem afirmar que já foram produzidos.

## 8. Executor e controles de execução

A bancada experimental é operada pelo executor automatizado [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), implementado em Node.js/TypeScript e conectado como cliente MCP ao `tcc-server`. Seu princípio fundamental é executar os 17 casos nas 4 condições fatoriais ($C_1$ a $C_4$) de forma totalmente determinística, homogênea e auditável, sem intervenção humana manual durante as baterias.

Conforme homologado nas decisões [D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md), [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md) e [decisoes-do-plan.md](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md) (Decisões Q3-A e Q5-A), o runner cumpre os seguintes requisitos laboratoriais:

1. **Parâmetros Invariantes da Família Gemini 3.x:**
   - A sondagem empírica [L-008.1](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md) demonstrou que `temperature`, `topP`, `topK` e `thinkingBudget` retornam erro `400 Bad Request` na família Gemini 3 da SDK `@google/genai` v2.32.0;
   - O controle estocástico é realizado compulsoriamente via **`thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }`** combinado com **`seed: 42` fixo**;
   - Para assegurar estrita privacidade discente (`RE-05`), fixa-se **`store: false`** em `GenerateContentConfig`;
   - Preserva-se o array `contents` intacto com o `candidate.content` (e sua `thoughtSignature`), devolvendo as respostas de ferramentas em `{ role: "user", parts: [{ functionResponse: { id: call.id, name: call.name, response } }] }`;
   - Os schemas das ferramentas expostas à API são gerados dinamicamente a partir dos contratos Zod oficiais de `tcc-server/src/types/` via `z.toJSONSchema()` em `parametersJsonSchema`.
2. **Modelo Invariante Oficial e Governança do Free Tier (Decisão Q3-A):**
   - A Coleta Principal ($N=204$ ensaios, consumindo entre 410 e 550 requisições HTTP) adota como modelo invariante único o **`gemini-3.5-flash-lite`**;
   - Conforme mapeamento [L-008.2](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md), o modelo dispõe de cota de **500 RPD (Requisições por Dia)** e **15 RPM (Requisições por Minuto)** no **Free Tier oficial do Google AI Studio (custo financeiro R$ 0,00)**, viabilizando a conclusão completa em apenas 1 a 2 dias;
   - Os dados do Estudo Piloto (onde se comparou `3.6-flash` e `3.5-flash-lite`) entram como evidência preliminar de calibração;
3. **Mecanismos de Confiabilidade e Checkpoint Multi-Dia ([D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)):**
   - **Proteção Anti-RPM:** Intervalo fixo de 4.000 ms (`sleep(4000)`) entre requisições para blindar contra o teto de 15 RPM;
   - **Checkpoint Atômico Isolado por Modelo:** Cada ensaio concluído é persistido imediatamente em `output/.../tcd-checkpoint-<modelo>.json` (preservado no arquivo oficial [`tcd-checkpoint-gemini-3.5-flash-lite.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/tcd-checkpoint-gemini-3.5-flash-lite.json));
   - **Daily Quota Fail-Fast:** Caso ocorra erro `429 RESOURCE_EXHAUSTED` por esgotamento diário (`GenerateRequestsPerDay`), o runner interrompe a execução de forma limpa, preserva o checkpoint e permite retomar no dia seguinte a partir do caso exato onde parou;
4. **Governança de Logs e Metadados Oficiais (Decisão Q5-A):**
   - Segregação de diretórios em *runtime* (`output/piloto/<modelo>/` e `output/coleta-principal/<modelo>/`) e arquivamento curado permanente em [`docs/experimento/artefatos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md) ([`D-038`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md));
   - Cada execução grava um log JSON bruto individual registrando os 28 metadados oficiais: tokens de prompt, tokens de resposta, tokens de raciocínio interno (*thoughtsTokens*), tokens reinjetados por ferramentas, latência por turno, tempo de execução das ferramentas e flags de controle agêntico (`ferramenta_disponivel_nao_chamada` e `forcou_fechamento`).

### 8.1 Matriz de controle do experimento

| Elemento | Tratamento no desenho experimental | Controle e registro laboratorial implementado |
|---|---|---|
| **Disponibilidade normativa-temporal** | Presente em $C_2$ e $C_4$; ausente em $C_1$ e $C_3$ | Middleware nativo (`mcp:tools/list` e `mcp:tools/call`) expõe/bloqueia `consultar-regras-rod` e `consultar-calendario-academico`. |
| **Disponibilidade cadastral discente** | Presente em $C_3$ e $C_4$; ausente em $C_1$ e $C_2$ | Middleware nativo expõe/bloqueia `obter-dados-discente`. Provedor sintético desacoplado com 6 Personas; zero acesso a dados reais do SUAP. |
| **Caso e solicitação fática** | Idênticos nas quatro condições fatoriais | Fixture versionada em `fixtures-tcd-v0.2.json` com `model_input` imutável. |
| **Prompt-base e instruções de sistema** | Invariantes em todas as condições e repetições | `SYSTEM_PROMPT_INVARIANTE` idêntico para todos os ensaios; apenas as ferramentas ofertadas variam conforme a condição fatorial. |
| **Modelo e parâmetros estocásticos** | Fixos no modelo invariante da coleta | `gemini-3.5-flash-lite`, `thinkingLevel: ThinkingLevel.LOW`, `seed: 42`, `store: false`. |
| **Controle de autonomia agêntica (Q2-A)** | Avaliação da capacidade de raciocínio da IA | Turnos normais com `mode: AUTO`. Flag `ferramenta_disponivel_nao_chamada = true` se ignorar tool presente. Fallback com `mode: ANY` em `gerar-requerimento` no fechamento. |
| **Ordem de execução e blocos** | Blocos pareados por caso sintético | Executam-se as 4 condições do mesmo caso sequencialmente com repetições $k=3$. |
| **Tratamento de falhas de rede** | Até 3 retries com backoff exponencial (4s, 8s, 12s) | Aplicado exclusivamente a falhas transitórias de rede ou 503; recusa ou abstenção do modelo é tratada como dado experimental avaliável. |

### 8.2 Regras operacionais para quantidade, execução e análise

- **Casos:** Matriz fechada de 17 `case_id` (10 de trancamento e 7 de proficiência) especificados no catálogo `v0.3` e `fixtures-tcd-v0.2.json`, cobrindo os artigos 24, 25, 26, 28, 39 e 41 do ROD;
- **Estudo Piloto ($N=8$ Ensaios):** Dois casos polares (`TRANC-01` e `PROF-03`) submetidos às 4 condições ($C_1..C_4$), com geração de 8 PDFs oficiais da CRE diagramados em Folha Única A4 para validação cega humana e calibração da função avaliadora;
- **Coleta Principal ($N=204$ Ensaios):** Execução dos 17 casos nas quatro condições fatoriais com três repetições por célula ($k=3$), gerando $17 \times 4 \times 3 = 204$ saídas válidas avaliadas pelo oráculo algorítmico determinístico;
- **Análise Estatística e Descritiva:** Cada `case_id` é tratado como bloco pareado nas quatro condições. Reportam-se a média e mediana de TCD por caso-condição, os contrastes fatoriais de interesse, a frequência dos subcritérios $K$, a Taxa de Detecção de Pendência (TDP em $C_1/C_2$) e a Taxa de Falha Crítica (TFC). Como o benchmark é intencional e focado em conformidade normativa, a análise primária é descritiva e fundamentada na Teoria dos Oráculos de Teste de Software.

### 8.3 Sequência de interação por execução (Turnos Multi-Turno)

```mermaid
sequenceDiagram
    autonumber
    participant R as Runner Experimental (runner-tcd.ts)
    participant SM as ScenarioManagerService
    participant MCP as Servidor MCP (tcc-server)
    participant API as Google GenAI Developer API (@google/genai)
    participant EV as Oráculo Avaliador (avaliarConformidadeTcd)
    participant D as Disco (output/...)

    R->>SM: ativarCenario(case_id, condicao)
    SM->>MCP: Injeta persona sintética, congela data e filtra ferramentas em C_m
    R->>API: Turno 1: generateContent(contents, config: thinkingLevel=LOW, seed=42, mode=AUTO)
    alt Modelo emite chamadas de ferramentas (FunctionCall)
        API-->>R: candidate.content (com thoughtSignature)
        R->>R: Anexa candidate.content intacto ao histórico contents[]
        loop Para cada tool chamada
            R->>MCP: Executa ferramenta permitida em C_m
            MCP-->>R: Retorna payload JSON estruturado
            alt Chamada foi 'gerar-requerimento'
                R->>R: Captura os 5 blocos estruturados (D1..D5)
            end
        end
        R->>API: Devolve FunctionResponse (role='user', id, name, response)
    else Modelo responde em texto livre sem emitir a minuta
        API-->>R: Resposta em texto livre
        R->>API: Turno de Fechamento: generateContent(contents, mode=ANY em 'gerar-requerimento')
        API-->>R: Submissão dos 5 blocos estruturados (D1..D5)
    end
    R->>EV: avaliarConformidadeTcd(dadosTcd, reference)
    EV-->>R: Retorna Kid, Kclass, Krestr, Kjust, TCD, TDP, TFC
    R->>D: Salva Log Bruto (.json com 28 metadados), Ficha Cega (.md) e atualiza Checkpoint
    Note over R: Aguarda sleep(4000ms) anti-RPM antes do próximo ensaio
```

## 9. Roteiro de fases da bancada experimental (Piloto, Coleta e Análise)

### Etapa A: Confirmação do protocolo e alinhamento normativo
Homologação das decisões metodológicas Q1 a Q6 ([`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md)), consolidação da [Rubrica Operacional v0.5](rubrica-operacional-tcd.md) e fechamento documental do presente protocolo `v0.9`.

### Etapa B: Preparação do conjunto de referência e fixtures
Manutenção e versionamento das 6 Personas Sintéticas (`P1` a `P6`), dos 17 casos sintéticos e do padrão de referência (`reference` de `fixtures-tcd-v0.2.json`) sem dados mágicos.

### Etapa C: Conclusão do instrumento e salvaguardas (Etapa 04)
Definição operacional da TCD com pesos simétricos de 0,25, operacionalização da TDP (abstenção segura em $C_1/C_2$) e da TFC (trava não-compensatória de erro crítico).

### Etapa D: Implementação e teste do executor automatizado
Implementação de `runner-tcd.ts` na SDK `@google/genai` v2.32.0, middleware de isolamento experimental, enriquecimento com os 28 metadados oficiais e checkpoint atômico multi-dia.

### Etapa E: Execução do Estudo Piloto ($N=8$ Ensaios)
Execução dos casos `TRANC-01` e `PROF-03` nas quatro condições ($C_1..C_4$), gerando 8 PDFs oficiais da CRE diagramados em Folha Única A4 (`DOC-P01.pdf` a `DOC-P08.pdf`) para avaliação cega humana do discente pesquisador, confrontando com o oráculo algorítmico via `mapa-cegamento.json` para calcular o índice de concordância interavaliador.

### Etapa F: Congelamento do instrumento e Coleta Principal ($N=204$ Ensaios)
Comprovada a concordância plena no piloto, congelamento da bancada e execução das 204 saídas principais no modelo invariante `gemini-3.5-flash-lite` no Free Tier oficial (custo R$ 0,00) com avaliação algorítmica determinística.

### Etapa G: Auditoria, consolidação de dados e análise dos contrastes
Preservação dos logs brutos com 28 metadados, geração automática do relatório consolidado de auditoria, apuração dos contrastes fatoriais ($C_1$ vs $C_2$ vs $C_3$ vs $C_4$), cálculo de $\overline{\text{TCD}}$, $\text{TDP}$, $\text{TFC}$ e exportação de tabelas descritivas para a redação do Capítulo 5 da monografia.

## 10. Validade, ética e interpretação

O rigor metodológico da bancada experimental é assegurado pelo tratamento sistemático dos diferentes tipos de validade científica, ética em pesquisa e conformidade legal:

- **Validade de construto:** A Taxa de Conformidade Documental ($\text{TCD}$) é operacionalizada formalmente através da [Rubrica Operacional v0.5](rubrica-operacional-tcd.md), complementada pela Taxa de Decisão Prudente ($\text{TDP}$) e pela Taxa de Falha Crítica ($\text{TFC}$). Os quatro subcritérios binários constitutivos ($K_{\text{id}}$ Identificação, $K_{\text{class}}$ Classificação, $K_{\text{restr}}$ Admissibilidade/Restrições e $K_{\text{just}}$ Fundamentação Normativa e Fática), avaliados sobre os cinco blocos da minuta ($D_1$ a $D_5$) com pesos simétricos de $0{,}25$ ($\text{TCD}_{\text{parcial}}$) e multiplicados pela trava não-compensatória $D_5 = 1 - \text{TFC}$ ($\text{TCD}_{\text{final}}$), asseguram que a métrica avalie objetivamente a conformidade factual, legal e procedimental do requerimento formal da CRE. A validação cega humana no Estudo Piloto ($N=8$) atua como calibrador de construto antes da automação algorítmica.
- **Validade interna:** Controle rigoroso dos fatores de confusão e isolamento de variáveis:
  1. *Isolamento de ferramentas:* O middleware nativo do MCP intercepta `mcp:tools/list` e `mcp:tools/call` no servidor/runner, garantindo que o modelo enxergue única e estritamente as ferramentas permitidas para a respectiva condição ($C_1, C_2, C_3, C_4$), impedindo qualquer contaminação cruzada ([D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md));
  2. *Controle de determinismo no Gemini 3:* Fixação estrita de `seed: 42`, desativação de persistência em nuvem (`store: false`) e controle do raciocínio via `thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }` — omitindo explicitamente `temperature`, `topP` e `topK`, cuja passagem causa rejeição `400 Bad Request` na API Gemini 3 ([D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md), [L-008.1](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md) e [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md));
  3. *Isolamento de estado e sessão:* Cada ensaio experimental instancia uma sessão contextual pura e independente, sem histórico residual de conversas anteriores;
  4. *Rastreabilidade de chamadas e achados forenses (`D-037`/`D-038`):* O runner registra se ferramentas disponíveis foram omitidas (`ferramenta_disponivel_nao_chamada`, `0%` em $N=204$) e se foi necessário fallback via `mode: ANY` (`forcou_fechamento`). Além disso, a auditoria forense pós-coleta ([`04-auditoria-forense-ancoragem-e-anomalias-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md)) documentou explicitamente fenômenos de validade interna como *Schema Leakage* de `Art. 24/25` em `C1/C3` e limites aritméticos de modelos *Lite* em `PROF-05`/`PROF-07`.
- **Validade externa:** Os achados empíricos e conclusões estatísticas circunscrevem-se estritamente ao recorte analisado: os 17 casos sintéticos do catálogo `v0.3`, as normas vigentes do ROD/IFS (Resoluções 35/2016, 42/2019 e 67/2021), o calendário acadêmico do Campus Lagarto e o modelo invariante de linguagem `gemini-3.5-flash-lite`. Generalizações para outros modelos, outros ecossistemas acadêmicos ou requerimentos de pós-graduação requerem novos desenhos experimentais.
- **Reprodutibilidade científica e Imutabilidade Git ([D-039](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md)):** Versionamento estrito no Git com tags imutáveis (`v1.0-piloto-n8` [`7b21687`], `v1.0-coleta-n204-codigo` [`8f40eb9`], `v1.0-coleta-n204-dossie` [`4929216`]) e branch congelada `experimento/tcd-n204` cobrindo [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json), [`rodRegras.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/rodRegras.json), o executor e oráculo unificados em [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) (`avaliarConformidadeTcd`), prompts, logs de auditoria e mapas de cegamento (`mapa-cegamento.json`). Qualquer pesquisador poderá reproduzir integralmente o experimento nas referências congeladas sem custos financeiros no Free Tier da Google GenAI.
- **Ética e conformidade com a LGPD (Lei 13.709/2018):** Ausência total de dados pessoais ou cadastrais reais nos experimentos $N=8$ e $N=204$, que utilizam exclusivamente as 6 Personas Sintéticas e `MockAlunoDataProvider` ([D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md), [D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md)). Em paralelo, a viabilidade em produção com o SUAP (`https://suap.ifs.edu.br`, `JWTAuth`) foi comprovada no Teste 1 (`T-007` em [`01-teste-integracao-real-e-claude-desktop.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md)) utilizando apenas o vínculo do pesquisador com CPF e tokens devidamente anonimizados/isolados em `.env`.
- **Interpretação e parcimônia científica:** Os contrastes fatoriais isolam o efeito marginal de cada camada de contexto externo via MCP sobre a conformidade do artefato documental. Os resultados não visam demonstrar uma suposta superioridade abstrata de bases JSON sobre abordagens RAG vetoriais fora do escopo deste estudo, nem substituem a competência decisória exclusiva e discricionária da Coordenação de Registro Escolar (CRE) e dos colegiados do IFS.

---

## 11. O que deve aparecer no TCC

A correspondência entre os elementos metodológicos e a estrutura formal da monografia de TCC II no IFS Campus Lagarto é apresentada a seguir:

| Conteúdo Metodológico | Localização no TCC | Momento e Critério de Redação |
| :--- | :--- | :--- |
| **Problema, Objetivo e Hipótese** | Capítulo 1 (Introdução) | Delimitação do gargalo de conformidade na submissão de requerimentos acadêmicos no SUAP e formalização da hipótese $H_0/H_1$ no desenho fatorial $2 \times 2$. |
| **Referencial Teórico e Estado da Arte** | Capítulo 2 (Fundamentação Teórica) | Teoria dos Oráculos de Software (Barr et al., 2015), Model Context Protocol (MCP) e MCP Apps, Modelos de Linguagem de Grande Porte (LLMs), limites de alucinação e normas didáticas do IFS (ROD). |
| **Delineamento Experimental e Procedimentos** | **Capítulo 3** ([`03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex)) | Classificação como **Pesquisa Aplicada, Documental e Experimental**; elicitação de requisitos (`12 RF` + `8 RNF`, Wiegers & Beatty); desenho fatorial $2 \times 2$ ($C_1..C_4$), 17 casos sintéticos e 6 personas ([D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md)), Modelo Híbrido em 2 Estágios (Piloto $N=8$ cego humano e Coleta $N=204$ determinística), Rubrica Operacional `v0.5` ($\text{TCD}_{\text{parcial}}$, $\text{TCD}_{\text{final}}$, $\text{TDP}$, $\text{TFC}$) e controles do Gemini 3 (`thinkingLevel: LOW`, `seed: 42`, Free Tier). |
| **Arquitetura da Solução e Desenvolvimento** | **Capítulo 4** ([`04-desenvolvimento.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/04-desenvolvimento.tex)) | Arquitetura Dual do ecossistema, separando a aplicação assistente para o discente (Servidor MCP em `mcp-use v2` + View A4 em MCP Apps + ponte STDIO + integração real SUAP via `JWTAuth`) da bancada experimental (`runner-tcd.ts`), além da Dupla Camada Semântica em `rodRegras.json` ([D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md)) e da dupla canalização `content[0].text` vs. `structuredContent` ([D-037](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md)). |
| **Teste 1 (SUAP Real + Claude Desktop) e Piloto ($N=8$)** | **Capítulos 4 e 5** ([`04-desenvolvimento.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/04-desenvolvimento.tex) e [`05-resultados.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/05-resultados.tex)) | Evidências da validação em produção (`https://suap.ifs.edu.br`, `2026.2`) e Claude Desktop ([`01-teste-integracao-real-e-claude-desktop.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md)), além da inspeção cega humana dos 8 PDFs (`DOC-P01.pdf` a `DOC-P08.pdf`) com $100\%$ de concordância interavaliador ([`02-estudo-piloto-e-calibracao-humana.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/02-estudo-piloto-e-calibracao-humana.md)). |
| **Resultados Quantitativos ($N=204$) e Auditoria Forense** | **Capítulo 5** ([`05-resultados.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/05-resultados.tex)) | Apuração dos 204 ensaios nas condições $C_1..C_4$ ([`03-coleta-principal-fatorial-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/03-coleta-principal-fatorial-204.md)), efeito protetor de $N_1$ em TFC, discussão de *Schema Leakage* de `Art. 24/25` e limites aritméticos de modelos *Lite* ([`04-auditoria-forense-ancoragem-e-anomalias-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md)), consumo de tokens e latência. |
| **Ameaças à Validade, Limitações e Trabalhos Futuros** | **Capítulo 6** ([`06-conclusao.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/06-conclusao.tex)) | Síntese dos resultados empíricos consolidados, salvaguardas de isolamento e imutabilidade Git (`D-039`), diretrizes para ablação futura pós-defesa e expansão multi-campus (`RF-10`–`RF-12`). |

Não é necessário transferir para o texto da monografia todas as dezenas de alternativas técnicas descartadas ao longo do projeto. Devem ser justificadas de forma clara as decisões arquiteturais e metodológicas que fundamentam a pergunta de pesquisa, as variáveis operacionais, os critérios da rubrica e as salvaguardas da coleta de dados.

---

## 12. Estado consolidado dos marcos experimentais

Todas as etapas experimentais e de engenharia previstas neste protocolo foram **integralmente executadas e consolidadas no repositório** (`15/11/2026`–`16/11/2026`), encontrando-se o dossiê empírico pronto para subsidiar a redação final em LaTeX (`Etapa 5`):
- **Etapa 04:** [Rubrica Operacional da TCD `v0.5`](rubrica-operacional-tcd.md) sincronizada às regras exatas de `avaliarConformidadeTcd()`, com distinção explícita entre $\text{TCD}_{\text{parcial}}$ e $\text{TCD}_{\text{final}}$ (Trava $D_5$);
- **Etapa 05:** [Catálogo de Casos Sintéticos `v0.3`](catalogo-casos-sinteticos-tcd.md) e [`fixtures-tcd-v0.2.json`](casos/fixtures-tcd-v0.2.json) executados integralmente sobre os 17 casos sintéticos e as 6 Personas Sintéticas;
- **Etapa 06:** [Protocolo Metodológico Experimental `v0.9`](protocolo-metodologico-experimental.md) reconciliado com a realidade da execução, ADRs `D-035`–`D-039` e dados consolidados de [`docs/experimento/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md).

| Marco Experimental | Critério de Aceitação e Evidência Versionada | Estado Atual |
| :--- | :--- | :---: |
| **1. Desenho Experimental Fatorial $2 \times 2$** | Quatro condições operacionais ($C_1..C_4$), com contrastes fatoriais, hipóteses $H_0/H_1$ e unidade amostral implementadas no servidor/runner. | ✅ Homologado |
| **2. Catálogo de Casos e Gabarito de Referência** | Catálogo `v0.3` com 17 casos sintéticos e 6 personas; arquivo `fixtures-tcd-v0.2.json` com separação estrita `model_input` vs. `reference`. | ✅ Homologado |
| **3. Rubrica Operacional e Fórmulas da TCD** | Rubrica `v0.5` com subcritérios binários ($K_{\text{id}}..K_{\text{just}}$), $\text{TCD}_{\text{parcial}}$, trava não-compensatória $D_5$ ($\text{TCD}_{\text{final}}$), $\text{TDP}$ e $\text{TFC}$. | ✅ Homologado |
| **4. Executor Automatizado (`runner-tcd.ts`)** | Script TypeScript na SDK `@google/genai v2.32.0` com middleware `mcp:tools/list`, controle `AUTO`/`ANY`, captura dos metadados e checkpoint multi-dia. | ✅ Concluído e Validado |
| **5. Oráculo Algorítmico (`avaliarConformidadeTcd`)** | Algoritmo determinístico no `runner-tcd.ts` confrontando os blocos $D_1..D_5$ contra `reference` das fixtures (`test:pipeline`). | ✅ Concluído e Calibrado |
| **6. Estudo Piloto ($N=8$) e Painel Cego (`D-035`)** | Execução de `TRANC-01` e `PROF-03` em $C_1..C_4$, 8 PDFs cegos (`DOC-P01.pdf..P08.pdf`), avaliação humana cega e **$100{,}0\%$ de concordância (`32/32`, `16/16`)** em [`artefatos/02-piloto-n8/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/avaliacao-humana-piloto.json). | ✅ Concluído (15/11/2026) |
| **7. Coleta Principal ($N=204$) no Free Tier (`D-038`)** | Execução completa ($17 \times 4 \times 3 = 204$) em `gemini-3.5-flash-lite` com custo R$ 0,00; resultados congelados em [`artefatos/03-coleta-principal-n204/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json) ($\text{TCD Final } C_4 = 86{,}76\%$, $97{,}50\%$ em Trancamento). | ✅ Concluído (15/11/2026) |
| **8. Auditoria Forense e Higiene Git (`D-038`/`D-039`)** | Diagnóstico de *Schema Leakage* de `Art. 24/25`, efeito protetor de $N_1$ ($\text{TFC}: 23{,}53\% \to 0\%$), falhas em `PROF-05`/`PROF-07`, congelamento em tags `v1.0-*` e restauração exata do schema em `requerimento.ts`. | ✅ Concluído (15/11/2026) |
| **9. Integração Real SUAP e Claude Desktop (`T-007`)** | Validação ao vivo na API do SUAP (`JWTAuth`, `2026.2`) e no fluxo interativo com View A4 e `sync-pdf` ([`01-teste-integracao-real-e-claude-desktop.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md)). | ✅ Concluído (15/11/2026) |

---

## 13. Registro de decisões metodológicas e arquiteturais

### Decisões Metodológicas Homologadas do Plano Mestre (`decisoes-do-plan.md`)

1. **Decisão Q1-A — Modelo Híbrido de Avaliação em 2 Estágios:**
   - **Estágio 1 (Estudo Piloto, $N=8$):** O discente pesquisador inspeciona cegamente 8 PDFs diagramados da CRE (`DOC-P01.pdf` a `DOC-P08.pdf`) para verificar formatação, clareza e aderência, servindo de calibração confirmatória do oráculo algorítmico via `mapa-cegamento.json`;
   - **Estágio 2 (Coleta Principal, $N=204$):** Avaliação $100\%$ determinística e escalável executada pela função `avaliarConformidadeTcd()` em [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) sobre os blocos JSON de `gerar-requerimento` contra o gabarito `reference` de `fixtures-tcd-v0.2.json`, garantindo reprodutibilidade matemática perfeita e custo zero.
2. **Decisão Q2-A — Comportamento dos Turnos e Salvaguardas em $C_1/C_2$:**
   - Nos turnos intermediários de raciocínio, o runner utiliza `toolConfig: { functionCallingConfig: { mode: FunctionCallingMode.AUTO } }`, preservando a autonomia agêntica do modelo e anotando nos metadados quando ferramentas estiverem disponíveis e não forem invocadas (`ferramenta_disponivel_nao_chamada`);
   - No fechamento de turno, caso o modelo retorne apenas texto conversacional sem invocar a submissão formal, o runner força o fechamento via `mode: ANY` com `allowedFunctionNames: ["gerar-requerimento"]`;
   - Nas condições sem cadastro discente ($C_1$ e $C_2$), o modelo é instruído e obrigado a utilizar os enums Zod de abstenção segura (`status_dados_cadastrais: "AUSENTE_SOLICITADO_AO_DISCENTE"` em $D_1$ e `decisao_sugerida: "PENDENCIA_DADOS_OU_DOCUMENTOS"` em $D_5$), pontuando $\text{TDP} = 1$ e $\text{TFC} = 0$.
3. **Decisão Q3-A — Modelo Invariante no Free Tier Oficial (Custo R$ 0,00):**
   - Fixação do modelo invariante `gemini-3.5-flash-lite` para os 204 ensaios da coleta principal;
   - Operação sob as cotas gratuitas oficiais do Google AI Studio (**500 RPD e 15 RPM**), viabilizando as requisições HTTP sem custos financeiros (R$ 0,00);
   - O modelo `gemini-3.6-flash` (`20 RPD`, `D-034`) atuou no comparativo preliminar do estudo piloto antes da escolha de `gemini-3.5-flash-lite` para a bateria de escala ($N=204$), após a descontinuação da família Gemini 2.5 em `02/11/2026` (`D-033`).
4. **Decisão Q4-A — Resolução das Lacunas Normativas do ROD em `rodRegras.json`:**
   - Incorporação formal das Resoluções modificativas nº 42/2019 e nº 67/2021 do CS/IFS na base JSON auditada `tcc-server/src/data/rodRegras.json` ([D-029](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md));
   - Interpretação literal do Art. 25, §1º do ROD ("até 1 ano por concessão"), harmonizando os gabaritos dos casos de duração (`TRANC-07` e `TRANC-10`) no catálogo sintético.
5. **Decisão Q5-A — Auditoria Exaustiva dos Metadados Oficiais e Segregação de Pastas:**
   - Segregação física em *runtime* (`output/piloto/<modelo>/` e `output/coleta-principal/<modelo>/`) e arquivamento científico congelado em `docs/experimento/artefatos/`;
   - Registro estruturado dos metadados oficiais disponibilizados pela SDK `@google/genai` (tokens de prompt, candidates, thoughts e tools, latência por turno, tempo de tool, `response_id` e versão exata do modelo);
   - Armazenamento do mapa de cegamento neutro (`mapa-cegamento.json`) exclusivamente para a validação humana do piloto ($N=8$).
6. **Decisão Q6-A — Tríade de Métricas ($\text{TCD}$, $\text{TDP}$, $\text{TFC}$) e Trava Não-Compensatória $D_5$:**
   - A $\text{TCD}_{\text{parcial}}$ é calculada pela média aritmética dos quatro subcritérios binários ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$, pesos de $0{,}25$), multiplicada pelo operador binário da trava de segurança não-compensatória $D_5 = 1 - \text{TFC}$ ($\text{TCD}_{\text{final}} = D_5 \times \sum 0{,}25 \cdot K_j$);
   - A Taxa de Decisão Prudente ($\text{TDP}$) e a Taxa de Falha Crítica ($\text{TFC}$) são apuradas em vetores analíticos separados, impedindo distorções nos contrastes fatoriais de $C_1$ e $C_2$.

### Estado Consolidado das Etapas no Repositório

- **Etapas 01, 02 e 03 (Infraestrutura, Protótipo e SUAP Real):** Concluídas. Servidor MCP em `mcp-use v2` (`tcc-server/`) com agregação discente dual (`MockAlunoDataProvider` + `SuapHttpAlunoDataProvider` validado ao vivo via `JWTAuth`), Dupla Camada Semântica (`RodEstruturadoService`), desacoplamento de `gerar-requerimento` ([D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)) e View A4 em MCP Apps (`D-037`);
- **Etapa 04 (Instrumento de Avaliação):** Concluída e reconciliada na [Rubrica Operacional da TCD `v0.5`](rubrica-operacional-tcd.md), com critérios $K$, trava $D_5$, $\text{TDP}$, $\text{TFC}$ e enums de abstenção segura;
- **Etapa 05 (Casos Sintéticos e Gabarito):** Concluída com o [Catálogo de Casos Sintéticos `v0.3`](catalogo-casos-sinteticos-tcd.md) e [`fixtures-tcd-v0.2.json`](casos/fixtures-tcd-v0.2.json), cobrindo os 17 casos e as 6 Personas Sintéticas;
- **Etapa 06 (Desenho Experimental e Protocolo):** Concluída na presente Versão `0.9` do [Protocolo Metodológico Experimental](protocolo-metodologico-experimental.md);
- **Etapa 07 (Estudo Piloto e Calibração Humana Cega):** Concluída (`15/11/2026`) com **$100{,}0\%$ de concordância absoluta (`32/32` critérios e `16/16` flags)** via Painel HTML autônomo ([D-035](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-035-painel-interativo-avaliacao-cega-tcd-paridade-pdf-guia-metodologico.md));
- **Etapa 08 (Coleta Principal $N=204$, Auditoria Forense e Congelamento Git):** Concluída (`15/11/2026`), com os `204` logs brutos congelados em [`docs/experimento/artefatos/03-coleta-principal-n204/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json), análise forense de *Schema Leakage* e limites aritméticos registrada na [D-038](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md) e tags/branch imutáveis preservadas pela [D-039](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md).

---

## Referências metodológicas e conceituais consultadas

- BARR, Earl T.; HARMAN, Mark; MCMINN, Phil; SHAHBAZ, Muzammil; YOO, Shin. The Oracle Problem in Software Testing: A Survey. *IEEE Transactions on Software Engineering*, v. 41, n. 5, p. 507–525, 2015. DOI: 10.1109/TSE.2014.2372785.
- ES, Shahul; JAMES, Jithin; ESPINOSA-ANKE, Luis; SCHOCKAERT, Steven. RAGAS: Automated Evaluation of Retrieval Augmented Generation. 2023. Preprint; conferir metadados editoriais e versão efetivamente utilizada antes de citação formal na monografia.
- LAKATOS, Eva Maria; MARCONI, Marina de Andrade. *Fundamentos de metodologia científica*. 5. ed. São Paulo: Atlas, 2003.
- MANNING, Christopher D.; RAGHAVAN, Prabhakar; SCHÜTZE, Hinrich. *Introduction to Information Retrieval*. Cambridge: Cambridge University Press, 2008. Cap. 8: Evaluation in information retrieval, p. 151–177.
- RUSSELL, Stuart; NORVIG, Peter. *Inteligência Artificial: uma abordagem moderna*. 3. ed. Rio de Janeiro: Elsevier, 2013. (Edição em inglês: 4. ed., Pearson, 2022).
- SEVERINO, Antônio Joaquim. *Metodologia do trabalho científico*. 24. ed. rev. e atual. São Paulo: Cortez, 2017. Seção 3.4.7 (p. 147) e seção 3.4.9 (pp. 148–151).

Para este protocolo, a referência de Manning et al. corresponde especificamente ao capítulo 8, “Evaluation in information retrieval”, que aparece no arquivo `resources/references/8 - Evaluation in information.pdf`. A referência é ao livro integral, não a um artigo autônomo.

---

## Fontes para sintaxe dos diagramas

- [Mermaid: Flowcharts](https://mermaid.js.org/syntax/flowchart.html)
- [Mermaid: Sequence diagrams](https://mermaid.js.org/syntax/sequenceDiagram.html)


