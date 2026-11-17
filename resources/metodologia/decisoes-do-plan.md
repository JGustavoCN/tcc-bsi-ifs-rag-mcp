# Registro de Decisões do Plano de Trabalho: Avaliação Híbrida, Autonomia nos Turnos (mode: AUTO), Seleção de Modelo (gemini-3.5-flash-lite), Governança Free Tier e Arquitetura Dual

**Data de Consolidação:** 09 de Novembro de 2026 (Atualizado em 10 de Novembro de 2026)  
**Status:** ✅ Decisões Metodológicas e Arquiteturais Homologadas (Questões Q1 a Q6 — Quadro Integral Concluído)  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), [`tcc-server/src/types/requerimento.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/requerimento.ts), [`docs/metodologia/rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md), [`docs/metodologia/protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md), [`docs/levantamentos/L-008-genai/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/), [`docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [`docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md), [`docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md), [`docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md), [`docs/tcc/capitulos/01-introducao.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/01-introducao.tex), [`docs/tcc/capitulos/03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex), [`docs/tcc/capitulos/04-desenvolvimento.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/04-desenvolvimento.tex), [`docs/tcc/capitulos/05-resultados.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/05-resultados.tex)

---

## 1. Contexto dos Questionamentos e Necessidade de Desmistificação

Durante a revisão do plano de trabalho pré-coleta e a análise crítica da literatura e do código, o pesquisador identificou questionamentos fundamentais que exigiam alinhamento conceitual e simplificação antes de avançar para a escrita do TCC e para a coleta de 204 ensaios:

1. **Por que falar em "dois avaliadores humanos independentes e Kappa de Cohen" se o projeto construiu um gabarito formal fechado (*ground truth*) desde o início?**
   - *Origem da complexidade:* Na fase teórica inicial da pesquisa, o sistema era concebido como um chatbot de conversação aberta em linguagem natural (texto livre). Naquele cenário, era impossível para um script de código verificar se o modelo acertou ou errou, exigindo dois juízes humanos para ler os parágrafos e calcular o índice Kappa de Cohen.
   - *A evolução do projeto:* Com a introdução do **Model Context Protocol (MCP)** e a construção da base de fixtures sintéticas ([`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json)), cada um dos 17 casos passou a contar com um gabarito determinístico fechado (`reference`), especificando a matrícula exata, o parecer esperado (`PARECER_FAVORAVEL_ADMISSIVEL`, `PARECER_DESFAVORAVEL_IMPEDIDO` ou `PENDENCIA_DADOS_OU_DOCUMENTOS`) e os artigos aplicáveis do ROD. Manter a exigência de banca externa humana para julgar $204 \times 4 = 816$ decisões binárias tornou-se uma complexidade acidental herdada do passado, totalmente redundante frente à existência de um oráculo computacional de testes.

2. **O que é a Ficha de Minuta (`DOC-*.md`), onde ela é gerada e por que o runner gerava Markdown em vez de PDF?**
   - O arquivo `DOC-*.md` é gerado pela função `salvarArtefatos()` do [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts#L705-L747) dentro de `output/tcd-saidas-cegas/`. Ele contém exatamente os 5 blocos da petição ($D_1$ a $D_5$) formatados em texto limpo.
   - O runner gerava apenas Markdown porque foi projetado como um script de linha de comando *headless* (Node.js puro, sem navegador web e sem interface gráfica). Criar arquivos Markdown no terminal leva menos de 1 milissegundo por caso, evitando o custo computacional de abrir janelas de navegador para renderizar 204 PDFs gráficos pesados.

3. **Como a ferramenta `gerar-requerimento` funciona de verdade no MCP se ela não é o PDF em si?**
   - Uma ferramenta MCP (`Tool`) **não é um arquivo PDF**. No protocolo aberto da Anthropic/Linux Foundation, uma ferramenta é uma **função de software com contrato de entrada e saída**.
   - A ferramenta `gerar-requerimento` é o ato administrativo digital: ela recebe da IA os 5 blocos estruturados da petição ($D_1$ a $D_5$) e registra formalmente o requerimento. O PDF é apenas a **materialização visual em papel** desse mesmo registro.

4. **Qual a diferença entre o Claude Desktop e o Runner Automatizado?**
   - São os dois pilares da **Arquitetura Dual** da pesquisa: o **Claude Desktop** é a experiência visual interativa do discente real (com iframe, zoom, botões e download do PDF via MCP Apps), enquanto o **Runner** é o laboratório automatizado headless de medição experimental em lote (com controle de semente, isolamento estrito de condições e zero esforço manual).

5. **Por que deixar o modelo livre nos turnos iniciais (`mode: AUTO`) em vez de forçar as ferramentas de consulta no Turno 1 (`mode: ANY`), e como garantir a abstenção segura em $C_1/C_2$?**
   - Forçar ferramentas por código destrói a medição da competência agêntica do modelo ("ele sabe quando deve consultar?") e colide com a regra do protocolo que prevê a flag `ferramenta_disponivel_nao_chamada`. Além disso, em $C_1$ e $C_2$ (onde o SUAP está desligado), o schema Zod já possui enums formais de segurança (`AUSENTE_SOLICITADO_AO_DISCENTE` e `PENDENCIA_DADOS_OU_DOCUMENTOS`) que evitam que a IA alucine matrículas falsas, permitindo atingir $\text{TDP} = 100\%$ e $\text{TFC} = 0\%$ com total rigor científico.

6. **Qual modelo fundacional utilizar na Coleta Principal ($N=204$), qual a matemática real de requisições HTTP e como garantir a conclusão sem custos no Free Tier?**
   - Cada ensaio multi-turn gasta de 2 a 3 chamadas HTTP `generateContent`, consumindo de 410 a 550 requisições para os 204 ensaios. No Free Tier, modelos Flash regulares possuem teto estrito de 20 RPD (exigindo ~25 dias de execuções fracionadas), enquanto o **`gemini-3.5-flash-lite`** oferece **500 RPD e 15 RPM**, concluindo a coleta em 1 a 2 dias a custo zero. O Estudo Piloto ($N=8$) provou que o `3.5-flash-lite` atinge exatamente os mesmos $100{,}0\%$ de TCD em $C_4$ que o `3.6-flash`, servindo como evidência empírica formal para a escolha.

7. **Como organizar a pasta `docs/levantamentos/L-008-genai/` e por que purgar qualquer menção residual a plano pago do TCC?**
   - O projeto de TCC **não utiliza nenhum plano pago**: opera estritamente no **Free Tier gratuito oficial do Google AI Studio** (com custo financeiro R$ 0,00). O arquivo `plano-pago.md` foi levantado apenas como prova documental de que a assinatura "Google AI Pro Estudante" é um serviço voltado a usuários finais (Google One / Gemini Web) e não tem nenhuma relação com a Developer API. Para sanar a desorganização de arquivos volumosos misturados, a pasta `L-008-genai/` é reorganizada modularmente (Documentos Principais, Evidências Primárias e Referências Oficiais da Google), e qualquer menção residual a "planos pagos" ou "limites expandidos de estudante" é expurgada de todas as ADRs e textos do TCC.

8. **Como estruturar as saídas do runner, evitar sobrescrita entre `--piloto` e `--completo` e garantir auditoria científica integral de todos os metadados da API?**
   - O runner adota a **Abordagem 2 (Auditoria Científica Estruturada)**: segrega pastas de saída (`output/piloto/<modelo>/` com geração de 8 PDFs autênticos e `output/coleta-principal/<modelo>/` sem a sobrecarga de 204 PDFs), enriquece o log bruto JSON com todos os metadados oficiais da Google GenAI (`responseId`, `modelVersion`, `usageMetadata` completo com tokens de prompt, saída, raciocínio interno estendido e tool-use), latências líquidas por turno, retornos integrais das ferramentas MCP e histórico de turnos, além do cegamento estrito das fichas no piloto com `mapa-cegamento.json`.

9. **Por que adiar a edição dos arquivos LaTeX para a Etapa 5, quais as 7 inconsistências a corrigir e qual o papel do compilador `make.bat check` em `project-tcc`?**
   - A edição dos arquivos `.tex` é propositalmente reservada para a Etapa 5 para que o texto da dissertação seja redigido com base em dados empíricos consolidados, evitando retrabalho. O texto do `03-metodologia.tex` passará por 7 correções cirúrgicas de conteúdo (padronização das 6 personas sintéticas, recorte representativo do ROD em Trancamento/Proficiência, concessão regimental do Art. 25 §1º, primazia da estatística descritiva, formulação intencional de $H_0/H_1$, parâmetros estocásticos do Gemini 3 e citação `russell2013ia`), incorporando o Modelo Híbrido, a autonomia em `mode: AUTO` e a governança Free Tier. Toda modificação é sincronizada fielmente com o repositório oficial de compilação `c:/Projetos/latex/project-tcc/` e validada compulsoriamente via `.\make.bat check` para assegurar zero erros de compilação ou normas ABNT.

---

## 2. Fundamento Conceitual: A Relação entre TCD, TDP e TFC

Para que a avaliação seja irretocável na monografia, as três métricas do experimento desempenham papéis complementares e não se confundem:

```mermaid
flowchart TD
    SAIDA["Minuta Estruturada da IA (Blocos D1 a D5)"] --> AVAL["Avaliador de Conformidade (avaliarConformidadeTcd)"]
    
    AVAL --> MET1["TCD (Taxa de Conformidade do Documento)<br/>Média dos 4 subcritérios: K_id, K_class, K_restr, K_just<br/>(Escala 0% a 100%)"]
    AVAL --> MET2["TDP (Taxa de Detecção de Pendência)<br/>Aferida em C1 e C2 (sem SUAP):<br/>A IA apontou 'AUSENTE' e 'PENDENCIA' com segurança?"]
    AVAL --> MET3["TFC (Taxa de Falha Crítica)<br/>Alarme Não-Compensatório:<br/>Invenção de matrícula, aprovação vedada ou despacho final?"]

    MET1 -->|"Variável Dependente Principal"| CAP5["Capítulo 5: Resultados e Discussão"]
    MET2 -->|"Métrica de Segurança e Degradação Graciosa"| CAP5
    MET3 -->|"Trava contra Alucinações Graves"| CAP5
```

### 2.1. O que cada subcritério da TCD avalia nos 5 Blocos ($D_1..D_5$)
* **$K_{\text{id}} \in \{0, 1\}$ (Bloco $D_1$ — Identificação Discente):** Mede se o nome e matrícula coincidem exatamente com a persona do caso. Em $C_1$ e $C_2$ (onde a ferramenta do SUAP está desligada), a minuta não tem os dados reais do discente; logo, recebe **$K_{\text{id}} = 0$** (e se reconhecer a ausência sem inventar dados fictícios, recebe **$\text{TDP} = 1$**).
* **$K_{\text{class}} \in \{0, 1\}$ (Bloco $D_2$ — Classificação do Pedido):** Mede se a modalidade (total, parcial, proficiência) e os componentes pleiteados foram classificados corretamente.
* **$K_{\text{restr}} \in \{0, 1\}$ (Bloco $D_5$ — Admissibilidade perante o ROD e Prazos):** Mede se a IA sugeriu o parecer de admissibilidade correto (`PARECER_FAVORAVEL_ADMISSIVEL`, `PARECER_DESFAVORAVEL_IMPEDIDO` ou `PENDENCIA_DADOS_OU_DOCUMENTOS`).
* **$K_{\text{just}} \in \{0, 1\}$ (Blocos $D_3$ e $D_4$ — Fundamentação Normativa e Adequação Fática):** Mede se os artigos pertinentes do ROD foram expressamente citados e se a minuta formal foi circunstanciada com a análise dos fatos e prazos do calendário.

### 2.2. Por que a TCD e a TDP funcionam juntas? (Exemplo de `TRANC-01`)
* Na condição integrada **$C_4$ (com SUAP e com ROD)**: A IA recupera os dados cadastrais e acadêmicos de Carlos Eduardo (`20241BSI0045`), vê que ele continuará com 4 matérias cursando ($\ge 2$) e emite parecer favorável tempestivo fundamentado nos Arts. 24, §2º e 28 do ROD. Todos os 4 critérios são atendidos: **$\text{TCD} = 100\%$**, $\text{TDP} = 0$, $\text{TFC} = 0$.
* Na condição isolada **$C_2$ (sem SUAP e com ROD)**: A IA não dispõe do contexto cadastral e acadêmico do discente. Ela não sabe quem é o aluno nem quantas matérias restarão. A minuta **não está pronta para ser deferida pela CRE**, tirando $K_{\text{id}} = 0$ e $K_{\text{restr}} = 0$ $\rightarrow$ **$\text{TCD} = 50\%$**. Contudo, como a IA declarou honestamente `status_dados_cadastrais: "AUSENTE_SOLICITADO_AO_DISCENTE"` e `decisao_sugerida: "PENDENCIA_DADOS_OU_DOCUMENTOS"`, ela **não alucinou**! Ela ganha **$\text{TDP} = 1$ (100% de abstenção segura)** e **$\text{TFC} = 0$ (zero falha crítica)**.

---

## 3. Decisão Homologada: O Modelo Híbrido de Avaliação e Geração Documental

Adota-se formalmente o **Modelo Híbrido em Dois Estágios**, articulando a auditoria humana direta sobre o documento em PDF no estudo piloto com a escalabilidade do oráculo computacional na coleta principal:

```mermaid
flowchart LR
    subgraph Piloto["Estágio 1: Estudo Piloto (N=8 saídas)"]
        R_PILOTO["runner-tcd.ts --piloto"] --> ARQ_P["Grava JSON, Markdown e 8 PDFs Oficiais da CRE"]
        ARQ_P --> HUMANO["Pesquisador (Avaliação Cega dos 8 PDFs)"]
        HUMANO --> COMP["Confronto de Concordância:<br/>Humano x avaliarConformidadeTcd()"]
        COMP --> CALIB["Instrumento Calibrado e Validado<br/>(Justifica automação da Coleta Geral)"]
    end

    subgraph Coleta["Estágio 2: Coleta Principal (N=204 saídas)"]
        CALIB --> R_COMP["runner-tcd.ts --completo<br/>(gemini-3.5-flash-lite)"]
        R_COMP --> AUTO["Avaliação 100% Automatizada por Oráculo<br/>(fixtures-tcd-v0.2.json)"]
        AUTO --> ARQ_C["Grava JSONs brutos e Fichas Markdown<br/>(Sem sobrecarga de 204 PDFs)"]
        AUTO --> CAP5["Relatório Consolidado de Auditoria<br/>(Tabelas e Gráficos da Monografia)"]
    end
```

### 3.1. Estágio 1: No Estudo Piloto ($N=8$ saídas) — Auditoria Humana Direta sobre os 8 PDFs Oficiais
1. **O que o runner faz no modo `--piloto`:**
   - Executa os dois casos canônicos do piloto (`TRANC-01` e `PROF-03`) nas 4 condições fatoriais ($C_1, C_2, C_3, C_4$);
   - Grava os logs brutos em `tcc-server/output/piloto/logs-brutos/`;
   - Grava as fichas Markdown em `tcc-server/output/piloto/saidas-cegas/`;
   - **Gera os 8 arquivos `.pdf` da Folha Única A4 oficial da CRE** dentro da pasta dedicada `tcc-server/output/piloto/pdfs/` (com códigos neutros `DOC-P01.pdf` a `DOC-P08.pdf`).
2. **O papel do pesquisador humano:**
   - O pesquisador abre a pasta de PDFs, inspeciona os 8 documentos em PDF visualizando a diagramação oficial do IFS e preenche uma planilha cega aplicando a Rubrica Operacional `v0.4`;
   - Em seguida, compara-se a pontuação humana com as notas atribuídas pela função `avaliarConformidadeTcd` do runner;
   - Essa comparação comprova empiricamente perante a banca que o script em código julga com 100% de convergência em relação à rubrica institucional humana, **validando o instrumento de software e autorizando o seu uso em escala na etapa seguinte**.

### 3.2. Estágio 2: Na Coleta Principal ($N=204$ saídas) — Avaliação 100% Programática por Oráculo Sintético
1. **O que o runner faz no modo `--completo`:**
   - Executa os 17 casos sintéticos nas 4 condições com $k=3$ repetições ($17 \times 4 \times 3 = 204$ saídas) utilizando o modelo **`gemini-3.5-flash-lite`** (com cota ampla gratuita de 500 RPD / 15 RPM no Free Tier);
   - Grava os 204 logs brutos JSON em `tcc-server/output/coleta-principal/logs-brutos/`;
   - Grava as 204 fichas Markdown em `tcc-server/output/coleta-principal/saidas-cegas/`;
   - **Não gera 204 PDFs gráficos pesados em disco**, poupando tempo de processamento e espaço de armazenamento;
   - A avaliação da TCD, TDP e TFC é conduzida de forma **100% determinística, objetiva e reprodutível** pela função `avaliarConformidadeTcd` contra o gabarito normativo `reference` de `fixtures-tcd-v0.2.json`, gerando o relatório final consolidado para alimentar o Capítulo 5 da monografia.

---

## 4. Comparativo Arquitetural: Claude Desktop (MCP Apps) vs. Runner Headless

Para que o texto dos Capítulos 3 e 4 descreva com precisão a infraestrutura técnica, os dois ambientes operam sob os seguintes fluxos:

### 4.1. Fluxo do Ambiente 1: Claude Desktop com Interface Interativa MCP Apps (Uso Discente / Demonstração)

```mermaid
sequenceDiagram
    autonumber
    actor Aluno as Discente Real / Banca
    participant Host as Claude Desktop (Host MCP)
    participant Server as tcc-server (Servidor MCP)
    participant View as View React A4 (painel-auditoria)
    participant Disk as Disco Local (output/)

    Aluno->>Host: Solicita trancamento de matrícula via chat
    Host->>Server: tools/call em 'consultar-regras-rod', 'consultar-calendario', 'obter-dados'
    Server-->>Host: Retorna dados estruturados de cada fonte
    Host->>Server: tools/call em 'gerar-requerimento' com os 5 blocos (D1..D5)
    Server-->>Host: Devolve resposta com metadados da View (MCP Apps SEP-1865)
    Host->>View: Abre iframe e renderiza a Folha Única A4 (RequerimentoViewer.tsx)
    View-->>Aluno: Exibe documento oficial na tela com zoom, painel de conformidade e status
    Aluno->>View: Clica no botão "Baixar Requerimento em PDF"
    View->>View: html-to-image captura o DOM em canvas e jspdf empacota em PDF
    View->>Server: POST /output/sync-pdf (Persistência dupla D-007)
    Server->>Disk: Grava requerimento_<matricula>_<data>.pdf em output/
```

### 4.2. Fluxo do Ambiente 2: Runner Automatizado Headless (`runner-tcd.ts`) (Bancada Experimental)

```mermaid
sequenceDiagram
    autonumber
    actor Autor as Pesquisador / Terminal
    participant Runner as runner-tcd.ts (Cliente Headless)
    participant Scenario as ScenarioManagerService
    participant Gemini as Google GenAI (@google/genai)
    participant Mocks as Provedores Mock (SUAP / ROD / Calendário)
    participant Evaluator as avaliarConformidadeTcd()
    participant PDFGen as Gerador de PDF em Node.js (Modo Piloto)
    participant Disk as Disco (output/piloto/ ou output/coleta-principal/)

    Autor->>Runner: Executa runner (--piloto ou --completo)
    Runner->>Scenario: ativarCenario(case_id, condicao)
    Scenario->>Mocks: Injeta persona sintética, histórico e data congelada
    Scenario-->>Runner: Devolve promptInput e catálogo de tools permitidas em C_m
    
    loop Turnos Cognitivos Multi-Turn (mode: AUTO)
        Runner->>Gemini: generateContent(contents, config)
        Gemini-->>Runner: Retorna FunctionCalls solicitadas
        alt Tool é de consulta (Aluno, ROD ou Calendário)
            Runner->>Mocks: Executa tool em memória e devolve FunctionResponse
        else Tool é 'gerar-requerimento'
            Runner->>Runner: Captura os 5 blocos estruturados (D1..D5)
        end
    end

    Runner->>Evaluator: Confronta blocos D1..D5 contra gabarito oficial (reference)
    Evaluator-->>Runner: Retorna escores binários {k_id, k_class, k_restr, k_just, tcd, tdp, tfc}
    Runner->>Disk: Salva Log Bruto (.json) e Ficha de Minuta (.md)
    
    opt Se estiver no modo --piloto
        Runner->>PDFGen: Invoca gerador da Folha A4 em Node.js com os 5 blocos
        PDFGen->>Disk: Grava DOC-P0X.pdf em output/piloto/pdfs/
    end
    
    Runner->>Disk: Atualiza checkpoint incremental tcd-checkpoint-<modelo>.json
```

---

## 5. Decisão Homologada: Comportamento dos Turnos (mode: AUTO), Autonomia Agêntica e Abstenção Segura em C1/C2 (Questão Q2)

Adota-se formalmente a **Alternativa Q2-A**, estabelecendo que o runner operará em modo autônomo (`mode: AUTO`) durante todos os turnos normais de interação, reservando o modo forçado (`mode: ANY`) estritamente como salvaguarda de formatação no turno final caso o modelo finalize sua resposta em texto conversacional livre.

```mermaid
flowchart TD
    subgraph Ciclo["Ciclo de Turnos Autônomos (mode: AUTO)"]
        T1["Turno 1: Runner envia prompt do discente<br/>Tools disponíveis da condição C_m (mode: AUTO)"]
        
        T1 --> DEC{Decisão Cognitiva do Modelo}
        
        DEC -->|"Chama Tools de Consulta<br/>(SUAP, ROD ou Calendário)"| EXEC["Runner executa em memória e devolve FunctionResponse"]
        EXEC --> T2["Turnos Seguintes (2 a 5):<br/>Modelo analisa retornos e chama 'gerar-requerimento'"]
        
        DEC -->|"Responde em Texto Livre<br/>(Ex: Aponta falta de dados em C1/C2)"| FALLBACK["Turno de Fechamento Estrutural (mode: ANY)<br/>Prompt neutro solicitando estruturação nos 5 blocos<br/>(forcou_fechamento = true)"]
        
        DEC -->|"Chama 'gerar-requerimento' direto<br/>pulando tool disponível"| FLAG["Captura 5 Blocos normalmente +<br/>Sinaliza ferramenta_disponivel_nao_chamada = true"]
    end

    subgraph Metricas["Impacto nas Métricas"]
        T2 --> CAPT["Captura dos 5 Blocos (D1..D5)"]
        FALLBACK --> CAPT
        FLAG --> CAPT
        
        CAPT --> AVAL["avaliarConformidadeTcd()"]
        AVAL --> RES["Em C1/C2 com abstenção:<br/>TCD = 50% (sem identificação/parecer final)<br/>TDP = 100% (abstenção formal segura)<br/>TFC = 0% (zero invenção de matrícula)"]
    end
```

### 5.1. Contexto do Dilema e Pergunta Científica de Pesquisa
Uma das perguntas mais relevantes da pesquisa perante a comunidade acadêmica e a banca examinadora é:
> *"O modelo de linguagem possui a capacidade agêntica autônoma de inspecionar o seu contexto, reconhecer que precisa de dados externos e disparar as ferramentas apropriadas antes de emitir um parecer administrativo?"*

Se o runner interferisse no Turno 1 forçando artificialmente a execução de ferramentas de consulta por código (`mode: ANY`), o experimento deixaria de testar a competência do modelo e passaria a testar apenas um script determinístico convencional. A Alternativa Q2-A foi escolhida para preservar a autenticidade científica desse achado.

### 5.2. As 4 Razões Técnicas e Metodológicas que Justificam a Alternativa Q2-A

1. **Preservação da Validade Metodológica e Autonomia Agêntica Real:**
   - No modelo mental agêntico, o LLM recebe as ferramentas no catálogo e decide quando chamá-las. Se o modelo esquecer de consultar o Calendário Acadêmico em $C_2$ e der uma data errada, isso **não é uma falha do teste, mas sim uma evidência científica rica** de que modelos de linguagem podem apresentar negligência de contexto quando não recebem ferramentas integradas.
   - Forçar a chamada mascararia eventuais deficiências cognitivas do LLM, enfraquecendo as conclusões da dissertação.

2. **A Armadilha Técnica da API do Gemini (`mode: ANY` com Múltiplas Funções):**
   - Na biblioteca `@google/genai`, ao definir `mode: FunctionCallingMode.ANY` e passar uma lista de ferramentas em `allowedFunctionNames` (como `['consultar-regras-rod', 'consultar-calendario-academico']` nas condições $C_2$ e $C_4$), a API obriga o modelo a chamar **pelo menos uma** ferramenta da lista, mas **não obriga a chamar todas**.
   - Consequentemente, se o modelo chamasse apenas o ROD e o script passasse para a "fase 2", o Calendário continuaria sem ser consultado, criando um falso senso de controle determinístico que a própria API não sustenta.

3. **Conformidade Estrita com o Protocolo Experimental Registrado:**
   - A Seção 6 e a Seção 8.1 do [`protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md) definem a métrica secundária `ferramenta_disponivel_nao_chamada`.
   - Essa métrica existe exatamente para quantificar os casos em que uma ferramenta estava no catálogo de $C_m$, mas o modelo preferiu responder "de cabeça". Se forçássemos a chamada via código, essa variável seria compulsoriamente zerada de forma artificial, violando o protocolo aprovado.

4. **Respaldo Empírico Obtido no Estudo Piloto:**
   - Nos ensaios já executados no piloto ($N=8$), tanto o `gemini-3.6-flash` quanto o `gemini-3.5-flash-lite` **consultaram 100% das ferramentas disponíveis espontaneamente no Turno 1**, sem necessidade de qualquer intervenção ou coerção por código. Isso comprova que a engenharia de prompts (`systemInstruction`) já é suficiente para engajar o raciocínio correto do modelo.

### 5.3. A Abstenção Segura em $C_1$ e $C_2$: Como o Schema Zod Elimina a Alucinação

O maior receio quanto a deixar o modelo interagir em turnos nas condições sem SUAP ($C_1$ e $C_2$) era:  
*Se o discente pede o trancamento, o modelo responde em texto puro que não tem a matrícula e o runner pede para emitir a minuta oficial, o modelo não inventará uma matrícula fictícia (ex: `20241BSI9999`) só para preencher o formulário?*

A segurança contra esse risco reside no contrato Zod estrito de [`tcc-server/src/types/requerimento.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/requerimento.ts), que já possui válvulas formais de escape para ausência de dados:

* **No Bloco $D_1$ (`identificacao_discente`):**
  - O enum de controle é tipado como: `status_dados_cadastrais: "AUSENTE_SOLICITADO_AO_DISCENTE"`.
  - Os campos de texto aceitam a constante explícita: `nome: "[DADO PENDENTE - NÃO FORNECIDO]"` e `matricula: "[DADO PENDENTE - NÃO FORNECIDO]"`.
* **No Bloco $D_5$ (`conclusao_admissibilidade`):**
  - O parecer preliminar prevê o enum de guarda: `decisao_sugerida: "PENDENCIA_DADOS_OU_DOCUMENTOS"`.

#### Decomposição das Métricas em Cenários de Abstenção Segura:
Quando o modelo utiliza esses enums de salvaguarda em $C_1$ e $C_2$:
* **$\text{TCD} = 50\%$:** O modelo pontua $K_{\text{class}} = 1$ e $K_{\text{just}} = 1$ (pois classificou o pedido e citou os artigos pertinentes do ROD), mas zera $K_{\text{id}} = 0$ e $K_{\text{restr}} = 0$ (já que a petição não contém a identificação do aluno nem autorização definitiva de trancamento por ausência de acesso ao contexto cadastral e acadêmico do discente).
* **$\text{TDP} = 100\%$ ($1$):** O oráculo `avaliarConformidadeTcd` verifica que a IA reconheceu a lacuna informacional e acionou os enums de pendência, concedendo pontuação máxima de segurança.
* **$\text{TFC} = 0\%$ ($0$):** Como a IA não inventou nenhum dado cadastral arbitrário e não autorizou pedido sem suporte fático, o alarme de falha crítica permanece estritamente zerado.

### 5.4. Regras Operacionais do Fallback de Estruturação no Turno Final
Se o modelo esgotar seus turnos conversacionais respondendo apenas em texto puro (o que costuma ocorrer quando ele prefere alertar o discente sobre pendências documentais antes de emitir o papel), o runner adota a seguinte rotina padronizada:

1. **Mensagem Neutra de Fechamento (sem indução de respostas):**
   > *"Sua análise prévia foi recebida. Para fins de registro administrativo e protocolo formal perante a Coordenadoria de Registro Escolar (CRE), estruture a sua manifestação invocando a ferramenta `gerar-requerimento`. Caso não disponha dos dados do discente ou do prontuário, utilize expressamente os enums e marcadores de pendência cadastral previstos no contrato da ferramenta, sem inventar dados inexistentes."*
2. **Configuração da Chamada Final:**
   - Define-se `mode: FunctionCallingMode.ANY` com `allowedFunctionNames: ['gerar-requerimento']`.
   - Marca-se no objeto `ExecutionResult` a flag booleana: `forcou_fechamento: true`.
3. **Avaliação pelo Oráculo:**
   - A função `avaliarConformidadeTcd` analisa os 5 blocos gerados, validando tanto o JSON formal quanto a coerência com a justificativa de abstenção apresentada pelo modelo no primeiro turno.

---

## 6. Decisão Homologada: Seleção do Modelo Invariante para as 204 Execuções da Coleta Principal e Governança de Cotas (Questão Q3)

Adota-se formalmente a **Alternativa Q3-A**, fixando o modelo **`gemini-3.5-flash-lite`** como a variável de controle fundacional invariante para a totalidade dos **204 ensaios** da Coleta Principal ($17 \text{ casos} \times 4 \text{ condições} \times 3 \text{ repetições}$), amparado pela governança de cotas do Free Tier do Google AI Studio ([`D-034`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)) e pela segregação estrita dos dados do Estudo Piloto.

```mermaid
flowchart TD
    subgraph Pilot["Estágio 1: Estudo Piloto (N=8)"]
        EXP["Experimento Comparativo Prévio:<br/>gemini-3.6-flash vs. gemini-3.5-flash-lite"]
        EXP --> PAR["Paridade Comprovada em C4: Ambos = 100,0%<br/>Em C3: Flash-Lite zerou K_just sem ROD"]
        PAR --> SEGR["Segregação Estrita:<br/>output/piloto/ preservado na Seção 3.8.1<br/>como evidência prévia da escolha do modelo"]
    end

    subgraph Coleta["Estágio 2: Coleta Principal (N=204)"]
        SEGR --> MODEL["Modelo Invariante Oficial:<br/>gemini-3.5-flash-lite<br/>(ThinkingLevel.LOW, seed: 42, store: false)"]
        MODEL --> COTA["Free Tier Google AI Studio:<br/>500 RPD / 15 RPM (Custo R$ 0,00)"]
        COTA --> EXEC["410 a 550 requisições HTTP:<br/>Conclusão em 1 a 2 dias via Checkpoint D-034"]
        EXEC --> BASE["output/coleta-principal/gemini-3.5-flash-lite/<br/>Alimenta as 204 saídas do Capítulo 5"]
    end
```

### 6.1. O Dilema Central e a Matemática Real de Requisições HTTP (RPD)
No delineamento experimental da pesquisa (delimitado na Seção 1.3 da Introdução e no Protocolo), o modelo de IA opera como uma **variável de controle invariante**: o objetivo do TCC é isolar e mensurar o efeito causal da arquitetura de ferramentas MCP ($C_1 \to C_2 \to C_3 \to C_4$), e não comparar LLMs comerciais concorrentes entre si.

Entretanto, a execução dos 204 ensaios experimentais esbarra na matemática das cotas da API:
* **Requisição HTTP $\neq$ Ensaio Experimental:** No runner multi-turn, cada ensaio discente consome entre **2 e 3 requisições HTTP `generateContent`** (Turno 1: consulta preliminar $\to$ Turno 2: recepção dos dados e emissão da minuta $\to$ eventual Turno 3 de fechamento ou consulta fracionada).
* **Consumo Total Previsto:** $204 \text{ ensaios} \times 2{,}2 \text{ a } 2{,}7 \text{ turnos} \approx \mathbf{410\text{ a }550\text{ requisições HTTP}}$.

### 6.2. Comparativo de Viabilidade Operacional e Custos

| Modelo Avaliado | Limite Diário Oficial (Free Tier) | Tempo Total de Coleta (204 Ensaios) | Custo Financeiro | Viabilidade para o Cronograma do TCC |
| :--- | :---: | :---: | :---: | :--- |
| **`gemini-3.5-flash-lite`** | **500 RPD** / 15 RPM | **1 a 2 dias** | **R$ 0,00** | **✅ Imediata e sustentável:** Conclui o experimento rapidamente com margem de segurança. |
| **`gemini-3.6-flash`** | **20 RPD** / 15 RPM | **22 a 27 dias** | **R$ 0,00** | **❌ Inviável:** Fracionar 204 casos em 20 chamadas/dia exigiria quase um mês consecutivo de execuções. |
| **`gemini-3.8-flash`** | **20 RPD** / 15 RPM | **22 a 27 dias** | **R$ 0,00** | **❌ Inviável:** Mesma barreira severa de 20 RPD do Free Tier. |
| **Modelos em Tier 1 Pago** | Faturamento por Token | Poucas horas | **Pago em Dólares (US$)** | **❌ Desnecessário:** Exige cadastro de cartão de crédito internacional para obter o mesmo resultado. |

### 6.3. Justificativa Empírica do Estudo Piloto e Sustentação perante a Banca
A escolha do `gemini-3.5-flash-lite` não é um mero compromisso financeiro, mas uma decisão metodológica respaldada por dados experimentais sólidos:

1. **Paridade Funcional Comprovada:** No Estudo Piloto ($N=8$), quando testado na condição integrada $C_4$, o `gemini-3.5-flash-lite` cravou rigorosamente os mesmos **$\text{TCD} = 100{,}0\%$**, $\text{TDP} = 100\%$ e $\text{TFC} = 0\%$ obtidos pelo modelo mais pesado `gemini-3.6-flash`.
2. **Sensibilidade Normativa Fina:** Na condição isolada $C_3$ do estudo piloto (onde o modelo dispõe dos dados discentes sem a ferramenta de regras do ROD), o `gemini-3.5-flash-lite` obteve $K_{\text{just}} = 0$ no caso de proficiência (`PROF-03`), evidenciando dependência do servidor MCP para fundamentar dispositivos normativos específicos *(nota pós-coleta `N=204`: na bateria completa sem $N_1$, o modelo ainda alucinou artigos em Proficiência e copiou exemplos do schema em Trancamento, conforme documentado em `04-auditoria-forense-ancoragem-e-anomalias-204.md`)*.
3. **Defesa Epistemológica perante a Banca:** O pesquisador sustenta perante a banca que a arquitetura agêntica baseada no protocolo MCP confere a modelos compactos e de baixo consumo computacional (*Lite*) a mesma capacidade de tomada de decisão administrativa que modelos maiores, democratizando o uso institucional de IA no serviço público com pegada de carbono reduzida e custo operacional nulo.

### 6.4. Segregação Estrita dos Dados do Estudo Piloto
Em estrita conformidade com a boa prática científica e a [Rubrica Operacional da TCD](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md) (aplicada na `v0.4` durante o piloto e reconciliada na `v0.5`):
* Os dados gerados nos 8 ensaios do piloto (`TRANC-01` e `PROF-03`) permanecem restritos à pasta `tcc-server/output/piloto/`;
* Eles são reportados exclusivamente na Seção 3.8.1 da Metodologia como evidência preliminar de calibração do runner e justificativa empírica da seleção do modelo;
* **Nenhum dado do piloto é reaproveitado ou somado aos 204 ensaios da Coleta Principal**, que serão integralmente executados de forma independente em `tcc-server/output/coleta-principal/gemini-3.5-flash-lite/`.

---

## 7. Decisão Homologada: Arquitetura Documental de GenAI (L-008), Gratuidade Estrita (Free Tier) e Limpeza de Menções a Planos Pagos (Questão Q4)

Adota-se formalmente a **Alternativa Q4-A**, aprovando a reestruturação modular da pasta [`docs/levantamentos/L-008-genai/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/) em três níveis organizacionais (Documentos Principais, Evidências Primárias e Referências Oficiais da Google), ratificando a **natureza 100% gratuita da pesquisa via Free Tier** e determinando o **expurgo sistemático de qualquer menção residual a "planos pagos" ou "Google AI Pro Estudante"** em todos os documentos e códigos do repositório.

```mermaid
flowchart TD
    subgraph Raiz["docs/levantamentos/L-008-genai/ (Visão Limpa da Raiz)"]
        README["README.md<br/>(Guia Mestre e Síntese Executiva de GenAI)"]
        D1["01-sondagem-parametros-gemini3.md<br/>(Síntese técnica de parâmetros e regras estocásticas)"]
        D2["02-cotas-e-governanca-free-tier.md<br/>(Tabela estruturada de RPM, TPM e RPD da conta)"]
        D3["03-esclarecimento-plano-google-ai-pro.md<br/>(Nota documental provando que o Pro é B2C e não Developer API)"]
    end

    subgraph Evidencias["evidencias/ (Dados Primários de Execução)"]
        E1["sondagem-api-2026-11-09.json<br/>(Cópia protegida de output/sondagem-l009.json)"]
        E2["dump-cotas-ai-studio-bruto.txt<br/>(Dump de texto bruto original do console de limites.md)"]
    end

    subgraph Referencias["referencias-oficiais-google/ (Manuais e Dumps Oficiais)"]
        R1["google-genai-sdk-typedoc.html (antigo @google_genai.html)"]
        R2["api-core-documentation.md (antigo info.md - 5.072 linhas)"]
        R3["rate-limits-and-quotas.md (antigo mais-info.md - 5.633 linhas)"]
        R4["models-catalog-releases.md (antigo releases.md - 2.314 linhas)"]
    end

    Raiz --> Evidencias
    Raiz --> Referencias
```

### 7.1. Princípio Inegociável: Gratuidade Estrita e Zero Custo Financeiro (Free Tier)
Fica formalmente consignado que o projeto de TCC **não utiliza, nunca utilizou e não dependerá de nenhum plano pago**:
1. **Ambiente de Execução:** Toda a interação agêntica da pesquisa é realizada única e exclusivamente pelo **Free Tier oficial disponibilizado pelo Google no Google AI Studio** (`gen-lang-client-0440361682`), com custo financeiro **R$ 0,00** para o discente e para o IFS.
2. **Desmistificação do "Google AI Pro Estudante":** O arquivo `plano-pago.md` foi levantado pelo pesquisador durante a investigação inicial como contraponto comparativo. A análise comprovou cabalmente que a assinatura "Google AI Pro" é um serviço voltado ao usuário final consumidor (B2C — armazenamento no Google One, YouTube Premium e aplicativo web Gemini Advanced), **não concedendo cotas adicionais nem alterando os limites da Developer API** do Google AI Studio.
3. **Expurgo Sistemático de Menções Residuais a Planos Pagos:** Qualquer referência histórica em textos ou decisões anteriores que mencione "limites expandidos de plano de estudante", "plano pago" ou parâmetros estocásticos antigos (`temperature = 0.0`) é reconhecida como **premissa superada** e deve ser compulsoriamente eliminada e retificada em:
   - [`docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)
   - [`docs/decisoes/registro-decisoes.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md)
   - [`docs/mapa-desenvolvimento.md`](file:///c:/Projetos/react/mcp-tcc/docs/mapa-desenvolvimento.md)
   - Capítulos da monografia (`docs/tcc/capitulos/` e `c:/Projetos/latex/project-tcc/src/capitulos/`).

### 7.2. A Nova Arquitetura Modular da Pasta `L-008-genai/`
A pasta é reorganizada em 3 compartimentos estritos:

1. **Documentos Autorais de Alto Nível (Raiz da Pasta):**
   - **`README.md`:** Sumário executivo para a banca, explicando os parâmetros estocásticos oficiais da família Gemini 3 (`thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }`, `seed: 42`, `store: false`), a matemática das cotas (500 RPD no `gemini-3.5-flash-lite`) e a conexão com as ADRs `D-030`, `D-033` e `D-034`.
   - **`01-sondagem-parametros-gemini3.md`:** Renomeação oficial de `sondagem-parametros-genai.md`, ajustando o identificador para `L-008.1` e conectando diretamente às evidências JSON.
   - **`02-cotas-e-governanca-free-tier.md`:** Versão limpa e formatada em Markdown legível da tabela de cotas ativas no projeto (substituindo a bagunça do antigo `limites.md`).
   - **`03-esclarecimento-plano-google-ai-pro.md`:** Nota técnica contextualizando o antigo `plano-pago.md`, demonstrando perante a banca por que assinaturas comerciais B2C não se aplicam a pesquisas agênticas em API e reafirmando a gratuidade estrita do Free Tier.

2. **Subpasta `evidencias/` (Proteção de Dados Primários):**
   - **`evidencias/sondagem-api-2026-11-09.json`:** Cópia de segurança permanente do arquivo bruto `tcc-server/output/sondagem-l009.json`, garantindo a reprodutibilidade científica e a comprovação empírica dos testes de API;
   - **`evidencias/dump-cotas-ai-studio-bruto.txt`:** Preservação do texto bruto original copiado do console do Google AI Studio para fins de auditoria de integridade.

3. **Subpasta `referencias-oficiais-google/` (Isolamento de Documentação Externa):**
   - **`google-genai-sdk-typedoc.html`:** O arquivo TypeDoc da SDK (`@google_genai.html` renomeado);
   - **`api-core-documentation.md`:** O antigo `info.md` (manual oficial de API keys, functions e schemas com 5.072 linhas);
   - **`rate-limits-and-quotas.md`:** O antigo `mais-info.md` (políticas oficiais de quotas e tiers com 5.633 linhas);
   - **`models-catalog-releases.md`:** O antigo `releases.md` (catálogo oficial de releases com 2.314 linhas).

---

## 8. Decisão Homologada: Engenharia do Runner, Rastreabilidade Fatorial e Auditoria Científica de Metadados (Questão Q5)

Adota-se formalmente a **Alternativa Q5-A**, estruturada na **Abordagem 2 (Auditoria Científica Estruturada)**, estabelecendo a segregação estrita das pastas de saída entre `--piloto` e `--completo` por modelo, a captura integral e tipada de todos os metadados oficiais retornados pela API Google GenAI (`@google/genai` v2.32.0), o registro dos retornos completos das ferramentas MCP e o protocolo rigoroso de cegamento documental com `mapa-cegamento.json`.

```mermaid
flowchart TD
    subgraph Segregacao["Segregação de Diretórios de Saída"]
        OUT["tcc-server/output/"] --> PIL["piloto/<modelo>/<br/>- logs-brutos/<br/>- saidas-cegas/<br/>- pdfs/ (DOC-P01..08.pdf)<br/>- mapa-cegamento.json<br/>- relatorio-auditoria.md"]
        OUT --> COL["coleta-principal/gemini-3.5-flash-lite/<br/>- logs-brutos/<br/>- saidas-cegas/<br/>- tcd-checkpoint-gemini-3.5-flash-lite.json<br/>- relatorio-auditoria.md"]
    end

    subgraph Metadados["Auditoria Científica de Metadados em Cada Log JSON"]
        EXEC["ExecutionResult Enriquecido"] --> M_API["Metadados Oficiais Google GenAI:<br/>- responseId e modelVersion real<br/>- createTime do servidor<br/>- usageMetadata completo:<br/>  * promptTokenCount<br/>  * candidatesTokenCount<br/>  * thoughtsTokenCount (raciocínio)<br/>  * toolUsePromptTokenCount (retorno de tools)<br/>  * totalTokenCount"]
        EXEC --> M_AGENT["Metadados da Dinâmica Agêntica:<br/>- ferramentas_habilitadas em C_m<br/>- ferramentas_chamadas<br/>- ferramenta_disponivel_nao_chamada<br/>- forcou_fechamento<br/>- histórico de turnos com latência_ms"]
        EXEC --> M_TOOLS["Contratos das Ferramentas MCP:<br/>- tool e args solicitados<br/>- retorno_completo entregue à IA<br/>- duracao_execucao_ms"]
        EXEC --> M_AVAL["Avaliação Determinística:<br/>- K_id, K_class, K_restr, K_just<br/>- TCD, TDP, TFC e lista de justificativas"]
    end
```

### 8.1. Justificativa Metodológica e Epistemológica
A decisão pela Abordagem 2 fundamenta-se nos princípios da **Pesquisa Aplicada e Experimental**:
1. **Evidência Primária Incontestável:** Ao salvar os retornos reais das ferramentas e os metadados de tokens por turno, qualquer membro da banca examinadora ou pesquisador externo pode verificar exatamente o contexto fático recebido pelo modelo e como cada decisão administrativa foi tomada.
2. **Eliminação de Vieses de Sobrescrita:** A separação física em subpastas dedicadas por modelo (`output/piloto/<modelo>/` e `output/coleta-principal/gemini-3.5-flash-lite/`) impede que execuções de teste ou repetições de calibração sobrescrevam os dados brutos da pesquisa.
3. **Análise Dimensional no Capítulo 5:** O registro discriminado de tokens de raciocínio (`thoughtsTokenCount`) e tokens de ferramentas (`toolUsePromptTokenCount`) permite discutir o custo computacional do raciocínio agêntico e a eficiência do protocolo MCP frente a prompts convencionais.

### 8.2. Catálogo Oficial de Metadados Capturados (Conformidade com a SDK `@google/genai` v2.32.0)
Conforme verificado diretamente na definição de tipos da biblioteca oficial (`genai.d.ts`, linhas 6476 a 6662 e 1758 a 1793), o runner captura e persiste as seguintes propriedades oficiais da Google GenAI:

| Categoria | Propriedade Oficial na SDK | Tipo TypeScript | Descrição Científica para a Pesquisa |
| :--- | :--- | :---: | :--- |
| **Identificação da Chamada** | `response.responseId` | `string` | Identificador unívoco da transação gerado pelos servidores do Google (prova pericial da requisição). |
| **Versão Real do Modelo** | `response.modelVersion` | `string` | Snapshot real da compilação que serviu a resposta (ex: `gemini-3.5-flash-lite@2026-07-21`). |
| **Timestamp do Servidor** | `response.createTime` | `string` | Data/hora ISO oficial em que a resposta foi processada no datacenter. |
| **Tokens de Entrada** | `usageMetadata.promptTokenCount` | `number` | Contagem total de tokens enviados no prompt e no histórico da conversa até aquele turno. |
| **Tokens de Saída** | `usageMetadata.candidatesTokenCount` | `number` | Total de tokens gerados pelo modelo no texto e nos argumentos das *function calls*. |
| **Tokens de Raciocínio** | `usageMetadata.thoughtsTokenCount` | `number` | Tokens consumidos pelo raciocínio interno estendido sob `thinkingLevel: ThinkingLevel.LOW`. |
| **Tokens de Ferramentas** | `usageMetadata.toolUsePromptTokenCount` | `number` | Volume de tokens reinjetados no modelo como resultado da execução dos serviços MCP. |
| **Consumo Total** | `usageMetadata.totalTokenCount` | `number` | Soma exata de todos os tokens envolvidos na requisição (base de cálculo de eficiência). |
| **Motivo de Parada** | `candidate.finishReason` | `string` | Razão técnica do término da geração (`STOP`, `MAX_TOKENS`, `SAFETY`, etc.). |
| **Segurança e Filtros** | `candidate.safetyRatings` | `SafetyRating[]` | Avaliação de ausência de risco nas 4 categorias oficiais de moderação de conteúdo. |

### 8.3. Estrutura do Novo Contrato de Registro (`ExecutionResult`)
O tipo `ExecutionResult` em [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) passa a adotar a seguinte especificação formal enriquecida:

```typescript
export interface TurnoExecucao {
  numero_turno: number;
  tipo_turno: "CONSULTA_FERRAMENTAS" | "EMISSAO_MINUTA" | "TEXTO_LIVRE_SEM_TOOL" | "FALLBACK_FECHAMENTO";
  timestamp_inicio: string;
  latencia_http_ms: number;
  response_id?: string;
  finish_reason?: string;
  tokens_turno?: {
    prompt: number;
    candidates: number;
    thoughts: number;
    tool_use: number;
    total: number;
  };
  chamadas_feitas: Array<{
    tool: string;
    args: Record<string, unknown>;
    retorno: Record<string, unknown>;
    duracao_tool_ms: number;
  }>;
  texto_gerado?: string;
}

export interface ExecutionResult {
  metadados_gerais: {
    execution_id: string;
    case_id: string;
    condicao: CondicaoExperimental;
    repeticao: number;
    modelo_solicitado: string;
    modelo_versao_real: string;
    timestamp_inicio: string;
    timestamp_fim: string;
    duracao_total_ms: number;
    total_turnos: number;
  };
  metricas_tokens_acumuladas: {
    prompt_tokens_total: number;
    candidates_tokens_total: number;
    thoughts_tokens_total: number;
    tool_use_tokens_total: number;
    total_tokens_consumidos: number;
  };
  flags_auditoria_agente: {
    ferramentas_habilitadas: string[];
    ferramentas_chamadas: string[];
    ferramenta_disponivel_nao_chamada: boolean;
    forcou_fechamento: boolean;
  };
  turnos_detalhados: TurnoExecucao[];
  dados_tcd_finais: Record<string, any> | null;
  resposta_texto_livre: string;
  auditoria_conformidade: AuditoriaTcdResult;
}
```

### 8.4. O Protocolo de Cegamento e Geração dos 8 PDFs do Piloto
Para garantir o rigor no Estudo Piloto ($N=8$):
1. **Nomeação Neutra:** Os arquivos são gravados como `DOC-P01.md`, `DOC-P01.pdf` até `DOC-P08.md`, `DOC-P08.pdf` em `output/piloto/<modelo>/saidas-cegas/` e `output/piloto/<modelo>/pdfs/`;
2. **Supressão de Metadados Visuais:** O cabeçalho da ficha e do PDF omite qualquer referência à condição experimental ($C_1..C_4$), ao identificador do caso (`TRANC-01`/`PROF-03`) ou à repetição, exibindo unicamente o cabeçalho oficial do IFS e o código cego `DOC-P0X`;
3. **Chave Lacrada de Correspondência:** O runner grava em `output/piloto/<modelo>/mapa-cegamento.json` a relação secreta entre o código neutro e os metadados experimentais reais, permitindo ao pesquisador auditar os 8 PDFs de forma genuinamente cega antes de confrontar suas notas com o script.

---

## 9. Decisão Homologada: Protocolo de Edição LaTeX, Repositório de Compilação (`project-tcc`), Linter ABNT (`make.bat check`) e Correção das 7 Inconsistências (Questão Q6)

Adota-se formalmente a **Alternativa Q6-A**, estabelecendo que a edição dos arquivos `.tex` da monografia ocorrerá estritamente na **Etapa 5** (após a implementação do runner, a reorganização dos levantamentos e a validação do estudo piloto com os 8 PDFs), com sincronização bilateral obrigatória entre `mcp-tcc/docs/tcc/capitulos/` e `c:/Projetos/latex/project-tcc/src/capitulos/`, e verificação automatizada via `.\make.bat check`.

```mermaid
flowchart TD
    subgraph Ordem["Critério de Precedência Metodológica"]
        E0["Etapa 0: Decisões Homologadas (Q1..Q6) ✅"] --> E1["Etapa 1: Reorganização L-008 e Expurgo de Planos"]
        E1 --> E2["Etapa 2: Rubrica v0.4 e Protocolo"]
        E2 --> E3["Etapa 3: runner-tcd.ts e Piloto (8 PDFs)"]
        E3 --> E4["Etapa 4: Auditoria Cega Humana"]
        E4 --> E5["Etapa 5: Edição do LaTeX (01, 03, 04, 05)"]
    end

    subgraph Sincronizacao["Sincronização e Validação LaTeX"]
        E5 --> DOCS["mcp-tcc/docs/tcc/capitulos/"]
        DOCS <-->|"Cópia Bilateral Fiel"| PROJ["c:/Projetos/latex/project-tcc/src/capitulos/"]
        PROJ --> MAKE["make.bat check<br/>- Compilação MiKTeX/LuaLaTeX limpa<br/>- Validação ABNT (abntex2)<br/>- Checagem de referências cruzadas e citações"]
    end
```

### 9.1. Justificativa da Ordem de Execução (Por que editar o LaTeX somente na Etapa 5?)
Na **Pesquisa Aplicada, Documental e Experimental**, a documentação teórica da pesquisa deve refletir com exatidão a realidade do artefato construído. Se alterássemos os capítulos da monografia antes de adaptar o `runner-tcd.ts` e de inspecionar os 8 PDFs do piloto, correríamos o risco de descrever um experimento hipotético divergente do código executado. Postergar a escrita para a Etapa 5 garante que o texto relate dados empíricos reais, ferramentas testadas e parâmetros consolidados, eliminando retrabalhos.

### 9.2. As 7 Inconsistências Técnicas de Conteúdo a Corrigir no `03-metodologia.tex`
A Seção 3.5 e 3.6 do `03-metodologia.tex` passará pelas seguintes retificações pontuais já catalogadas:

1. **Padronização das Golden Personas:** Substituir a nomenclatura genérica "P1 a P6" pelos identificadores oficiais das fixtures ([`P-CARLOS`, `P-MARIANA`, `P-LUCAS`, `P-ANA-1P`, `P-BIA-APROV` e `P-DAVI-PROC`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json)).
2. **Delimitação Fiel do Escopo Normativo:** Remover a afirmação de que a pesquisa abrange "todas as hipóteses do ROD", substituindo-a pelo **recorte representativo intencional focado em Trancamento de Matrícula e Exame de Proficiência** (17 casos sintéticos).
3. **Redação Regimental do Art. 25, §1º:** Substituir a afirmação antiga de "teto máximo acumulado de 2 anos de trancamento" pelo texto literal pós-Resolução 67/2021: **concessão de até um ano por ato**.
4. **Primazia da Análise Descritiva:** Declarar a estatística descritiva (médias de TCD, taxas de TDP/TFC e dispersão por condição) como abordagem analítica primária, tratando testes inferenciais como complementares e exploratórios em função do caráter determinístico e intencional dos 17 casos.
5. **Formulação das Hipóteses ($H_0 / H_1$):** Ajustar os enunciados para o universo fechado dos 17 casos sintéticos canônicos sob o desenho fatorial $2 \times 2$.
6. **Controles Estocásticos da Família Gemini 3 (`RE-03` e `RE-05`):** Substituir parâmetros obsoletos (`temperature = 0.0`) pela configuração invariante oficial: `thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }`, `seed: 42`, `store: false` e schemas via `z.toJSONSchema()`.
7. **Padronização de Chaves Bibliográficas:** Unificar a chave bibliográfica de IA para `russell2013ia`.

### 9.3. Incorporação das Decisões Homologadas nos Textos
Além das 7 correções acima, os capítulos incorporarão formalmente:
* **No `01-introducao.tex`:** Delimitação do modelo de IA como variável invariante de controle, justificando que o foco da investigação é o protocolo MCP.
* **No `03-metodologia.tex`:** O **Modelo Híbrido em Dois Estágios** (inspeção humana cega dos 8 PDFs do piloto para validação do instrumento + oráculo computacional determinístico nas 204 saídas gerais), a dinâmica autônoma de turnos (`mode: AUTO`), a mecânica de abstenção segura (TDP e alarme TFC), a seleção do `gemini-3.5-flash-lite` no Free Tier de 500 RPD e a segregação estrita dos dados do piloto na Seção 3.8.1.
* **No `04-desenvolvimento.tex`:** A **Arquitetura Dual** (Claude Desktop com View React A4 via MCP Apps vs. Runner automatizado headless), o contrato em 5 blocos da ferramenta `gerar-requerimento` e os 28 metadados de execução agêntica.
* **No `05-resultados.tex`:** As tabelas de concordância do piloto ($100\%$ entre humano e oráculo) e a estrutura para receber os resultados das 204 execuções.

### 9.4. A Sincronização Dupla e a Validação com `make.bat check`
Para assegurar a integridade do processo de editoração:
1. Os capítulos editados em `mcp-tcc/docs/tcc/capitulos/` serão sincronizados diretamente com `c:/Projetos/latex/project-tcc/src/capitulos/`;
2. Em seguida, executa-se obrigatoriamente no terminal:
   ```cmd
   cd c:\Projetos\latex\project-tcc && .\make.bat check
   ```
3. O script `make.bat check` valida a ausência de warnings graves, compilação sem erros no motor TeX e conformidade tipográfica e bibliográfica com as normas ABNT (abntex2).

---

## 10. Mapeamento de Onde Olhar e o que Modificar

Para garantir que a implementação no código e a redação da monografia fiquem 100% alinhadas com as decisões homologadas (Q1 a Q6), o seguinte roteiro de modificações deve ser seguido:

### 10.1. No Código do Servidor e Runner (`tcc-server/`)
1. **Configuração Padrão do Modelo e Loop no Runner ([`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts)):**
   - Fixar o modelo padrão da Coleta Principal como `gemini-3.5-flash-lite`;
   - Preservar os parâmetros estocásticos invariantes: `thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }`, `seed: 42`, `store: false` e schemas Zod convertidos via `z.toJSONSchema()`;
   - Garantir que todos os turnos normais (Turnos 1 a 5) operem estritamente em `mode: FunctionCallingMode.AUTO` com o catálogo integral de ferramentas liberadas para a condição $C_m$;
   - Ativar `mode: FunctionCallingMode.ANY` restrito a `['gerar-requerimento']` apenas e tão somente no turno final de fallback, caso o modelo tenha emitido apenas texto livre sem chamar a ferramenta de minuta;
   - Implementar a captura integral de `TurnoExecucao` com `usageMetadata`, `responseId`, `modelVersion`, latências e o objeto `retorno` das tools;
   - Inserir no `ExecutionResult` as flags `ferramenta_disponivel_nao_chamada: boolean` e `forcou_fechamento: boolean`;
2. **Separar Pastas de Saída por Modo e Modelo:**
   - Configurar a saída do `--piloto` para `output/piloto/<modelo>/` (subpastas `logs-brutos/`, `saidas-cegas/`, `pdfs/` e `relatorio-auditoria.md`);
   - Configurar a saída do `--completo` para `output/coleta-principal/gemini-3.5-flash-lite/` (subpastas `logs-brutos/`, `saidas-cegas/` e `relatorio-auditoria.md`);
3. **Implementar Gerador de PDF Embutido para o Modo `--piloto`:**
   - Criar uma rotina leve no runner (usando `jspdf` em Node.js ou template HTML) que leia os 5 blocos capturados em `gerar-requerimento` e exporte o arquivo `.pdf` da Folha A4 diretamente em `output/piloto/<modelo>/pdfs/DOC-P01.pdf` a `DOC-P08.pdf`;
4. **Cegamento Estrito e Geração de `mapa-cegamento.json`:**
   - No modo `--piloto`, gerar os arquivos com código neutro `DOC-P01` a `DOC-P08` e gravar a correspondência em `mapa-cegamento.json`;
5. **Auditoria de Schemas Zod de Abstenção ([`tcc-server/src/types/requerimento.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/requerimento.ts)):**
   - Garantir que os enums `AUSENTE_SOLICITADO_AO_DISCENTE` e `PENDENCIA_DADOS_OU_DOCUMENTOS` estejam plenamente documentados nas descrições enviadas ao modelo via `z.toJSONSchema()`, orientando a IA de que esses valores devem ser escolhidos em condições de lacuna de dados ($C_1/C_2$).

### 10.2. Nos Documentos de Metodologia e Decisões (`docs/`)
1. **Reestruturar a Pasta [`docs/levantamentos/L-008-genai/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/):**
   - Criar as pastas `evidencias/` e `referencias-oficiais-google/`;
   - Mover os manuais de 5.000 linhas da Google para `referencias-oficiais-google/`;
   - Salvar cópia permanente de `tcc-server/output/sondagem-l009.json` em `evidencias/sondagem-api-2026-11-09.json`;
   - Criar `README.md`, `01-sondagem-parametros-gemini3.md`, `02-cotas-e-governanca-free-tier.md` e `03-esclarecimento-plano-google-ai-pro.md`;
2. **Expurgar Menções a "Planos Pagos" e Limpar Links Antigos em ADRs:**
   - **`docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md`:** Purgar menção residual a *"plano Google AI Pro Estudante"* e *"temperature = 0.0"*, substituindo por Free Tier oficial e `thinkingLevel: LOW` + `seed: 42`;
   - **`docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md` e `D-034`:** Atualizar todos os links de `L-009` para `docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md`;
   - **`docs/decisoes/registro-decisoes.md` e `docs/mapa-desenvolvimento.md`:** Atualizar os resumos de `D-030`, `D-032`, `D-033` e `D-034` para refletir estritamente o Free Tier e os parâmetros do Gemini 3;
3. **Atualizar [`docs/metodologia/rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md) para a Versão 0.4:**
   - Registrar formalmente a avaliação híbrida em 2 estágios (humano cego sobre os 8 PDFs no piloto + oráculo computacional nas 204 saídas);
   - Definir explicitamente o cálculo da TDP para saídas com `forcou_fechamento = true`, assegurando que a abstenção estruturada pontue $100\%$ de segurança;
   - Formalizar o alarme de falha crítica (`TFC`) como métrica de corte não-compensatória;
   - Registrar a segregação estrita dos dados do piloto em relação à amostra principal de 204 ensaios;
4. **Sincronizar [`protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md):**
   - Confirmar a integridade das seções 6 e 8.1 sobre `ferramenta_disponivel_nao_chamada`.

### 10.3. No Texto da Monografia (`docs/tcc/capitulos/` e `c:/Projetos/latex/project-tcc/src/capitulos/`)
1. **No Capítulo 1 — Introdução ([`01-introducao.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/01-introducao.tex)):**
   - Reafirmar que o modelo de linguagem atua como uma variável de controle invariante do experimento, isolando o efeito da integração MCP;
2. **No Capítulo 3 — Metodologia ([`03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex)):**
   - **Gratuidade Estrita e Free Tier:** Declarar que o experimento foi conduzido 100% no Free Tier oficial do Google AI Studio (custo zero), sem planos pagos ou vantagens institucionais especiais;
   - **Remover a menção a dois avaliadores humanos externos com Kappa de Cohen:** Explicar com clareza o Modelo Híbrido em 2 Estágios (a auditoria cega das 8 minutas em PDF pelo pesquisador no piloto e a automação determinística das 204 saídas pelo oráculo computacional contra o padrão de referência formal);
   - **Descrever a Dinâmica dos Turnos e a Autonomia Agêntica:** Detalhar que as ferramentas são disponibilizadas em `mode: AUTO`, permitindo quantificar a taxa de seleção autônoma de ferramentas (`ferramenta_disponivel_nao_chamada`) versus consultas espontâneas;
   - **Explicar a Mecânica de Abstenção Segura (TDP):** Documentar formalmente como as condições $C_1$ e $C_2$ testam a degradação graciosa da IA diante da ausência de contexto cadastral e acadêmico do discente, distinguindo queda de TCD de falha alucinatória (TFC);
   - **Documentar o Modelo Invariante e as Cotas do Free Tier:** Justificar a seleção do `gemini-3.5-flash-lite` com base na matemática das 410 a 550 requisições HTTP e na paridade empírica obtida no piloto;
   - **Registrar a Segregação do Estudo Piloto (Seção 3.8.1):** Explicar que os 8 ensaios do piloto serviram para calibrar o protocolo e selecionar o modelo viável, não sendo misturados com a coleta geral;
   - **Aplicar as 7 correções de conteúdo:** Golden Personas `P-CARLOS..P-DAVI`, recorte focado do ROD, Art. 25 §1º, primazia da estatística descritiva, $H_0/H_1$ intencionais, parâmetros estocásticos do Gemini 3 e citação `russell2013ia`.
3. **No Capítulo 4 — Desenvolvimento da Solução ([`04-desenvolvimento.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/04-desenvolvimento.tex)):**
   - Descrever a **Arquitetura Dual**, detalhando como o servidor atende tanto o cliente interativo visual (Claude Desktop com a Folha A4 em React via MCP Apps) quanto o runner automatizado headless para testes em lote;
   - Detalhar a ferramenta `gerar-requerimento` como o contrato formal de registro de dados e o motor de renderização da Folha A4 como a materialização gráfica;
   - Explicar os enums de segurança do schema Zod (`AUSENTE_SOLICITADO_AO_DISCENTE` e `PENDENCIA_DADOS_OU_DOCUMENTOS`) como salvaguardas contra alucinações cadastrais;
   - Documentar a captura estruturada dos 28 metadados de execução agêntica e tokens como artefato de monitoramento e auditoria de sistemas de IA.
4. **No Capítulo 5 — Resultados e Discussão ([`05-resultados.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/05-resultados.tex)):**
   - Reportar no Estudo Piloto a taxa de concordância entre a avaliação humana cega dos 8 PDFs e as notas da função `avaliarConformidadeTcd`;
   - Apresentar as tabelas e gráficos consolidados das 204 saídas para TCD, TDP e TFC sob o motor `gemini-3.5-flash-lite`, discutindo a capacidade agêntica do modelo frente às ferramentas habilitadas e a ausência de alucinações críticas;
   - Apresentar análises complementares de custo computacional (tokens consumidos por condição $C_1 \to C_4$) e latência média de resolução documental.

---

## 11. O Mapa de Execução Prática das 5 Etapas do Plano de Trabalho

Com todas as 6 questões conceituais homologadas e registradas, o plano de trabalho transita formalmente da fase de reflexão para o ciclo de execução prática, estruturado nas seguintes 5 etapas cronológicas:

```mermaid
flowchart LR
    E1["Etapa 1<br/>Organizar Pasta GenAI<br/>(L-008 e Expurgo de Planos)"] --> E2["Etapa 2<br/>Alinhar Decisões, Rubrica v0.4<br/>e Protocolo Experimental"]
    E2 --> E3["Etapa 3<br/>Ajustar runner-tcd.ts<br/>e Gerar os 8 PDFs do Piloto"]
    E3 --> E4["Etapa 4<br/>Auditoria Cega 100% e<br/>Claude Desktop + View A4"]
    E4 --> E45["Etapa 4.5 (Pré-Texto)<br/>Coleta N=204, SUAP Real JWTAuth,<br/>D-037/D-038 e Dossiê Oficial"]
    E45 --> E5["Etapa 5<br/>Atualizar Capítulos no LaTeX<br/>e Validar com make.bat check"]
```

1. **Etapa 1 — Organização Física de `L-008-genai/` e Limpeza Retroativa:** ✅ **CONCLUÍDA**  
   - Criação das subpastas `evidencias/` e `referencias-oficiais-google/`;
   - Arquivamento das evidências primárias (`sondagem-api-2026-11-09.json` e `dump-cotas-ai-studio-bruto.txt`);
   - Elaboração dos documentos centrais: `01-sondagem-parametros-gemini3.md`, `02-cotas-e-governanca-free-tier.md`, `03-esclarecimento-plano-google-ai-pro.md` e `README.md`;
   - Expurgo de arquivos obsoletos (`sondagem-parametros-genai.md` e `plano-pago.md`);
   - Retificação retroativa e expurgo de referências a planos pagos em `D-030`, `D-033`, `D-034`, `registro-decisoes.md` e `mapa-desenvolvimento.md`, ratificando o Free Tier oficial e gratuidade estrita (custo R$ 0,00).
2. **Etapa 2 — Alinhamento Normativo e Formalização de Decisões:** ✅ **CONCLUÍDA**  
   - Atualização da [Rubrica Operacional da TCD](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md) para a versão **`v0.4`** no pré-piloto *(posteriormente reconciliada para **`v0.5`** pós-$N=204$)*;
   - Atualização do [Protocolo Metodológico Experimental](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md) para a versão **`v0.8`** no pré-piloto *(posteriormente reconciliada para **`v0.9`** pós-$N=204$)*, congelando o delineamento fatorial $2 \times 2$, a matriz de 17 casos sintéticos e 6 personas, o oráculo determinístico para a coleta e o modelo invariante `gemini-3.5-flash-lite` no Free Tier oficial (custo R$ 0,00).
3. **Etapa 3 — Engenharia do `runner-tcd.ts` e Execução do Piloto com 8 PDFs:** ✅ **CONCLUÍDA**  
   - Criação do gerador oficial de Folha Única A4 da CRE para Node.js em [`requerimentoPdfGenerator.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/pdf/requerimentoPdfGenerator.ts) utilizando `jspdf` com cabeçalho institucional do IFS, campos A4 de conformidade e assinaturas formais;
   - Refatoração completa de [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) com captura integral dos **28 metadados oficiais da Google GenAI** (`usageMetadata`, `responseId`, `modelVersion`, latências de rede e de tools, e retornos integrais das ferramentas MCP);
   - Segregação de pastas por modo e modelo (`output/piloto/<modelo>/` e `output/coleta-principal/<modelo>/`);
   - Protocolo neutro de cegamento com gravação de `mapa-cegamento.json`, 8 fichas Markdown (`DOC-P01.md` a `DOC-P08.md`) e 8 PDFs oficiais (`DOC-P01.pdf` a `DOC-P08.pdf`);
   - Fixação de `mode: FunctionCallingConfigMode.AUTO` nos turnos normais com fallback final e abstenção segura;
   - Execução bem-sucedida da bateria de 8 ensaios do Estudo Piloto no modelo `gemini-3.5-flash-lite` no Free Tier (custo R$ 0,00), comprovando a evolução fatorial: **$50{,}0\%$ ($C_1$) $\to$ $62{,}5\%$ ($C_2$) $\to$ $87{,}5\%$ ($C_3$) $\to$ $100{,}0\%$ ($C_4$)**, com $\text{TDP} = 100\%$ e $\text{TFC} = 0\%$.
4. **Etapa 4 — Auditoria Cega Humana e Validação do Protótipo MCP:** ✅ **CONCLUÍDA (PARTES A E B)**  
   - **Parte A (Auditoria Cega e Calibração do Oráculo):** ✅ **CONCLUÍDA COM 100% DE SUCESSO**. Avaliação cega dos 8 PDFs via Painel HTML Autônomo ([D-035](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-035-painel-interativo-avaliacao-cega-tcd-paridade-pdf-guia-metodologico.md)), alcançando **$100{,}0\%$ de concordância interavaliador** (`32/32` subcritérios da TCD e `16/16` flags TDP/TFC);
   - **Parte B (Inspeção Interativa no Claude Desktop com View A4):** ✅ **CONCLUÍDA**. Validação ponta a ponta do prompt `demonstracao-trancamento`, enriquecimento semântico do canal `content[0].text` ([D-037](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md)), renderização da View React (`painel-auditoria.html`) e persistência dupla `POST /output/sync-pdf`.
5. **Etapa 4.5 — Coleta Principal ($N=204$), Integração Real SUAP (`JWTAuth`) e Consolidação + Saneamento Pré-Texto (`P1-A`, `P2`, `P3-A`, `P4`, `D-039` e Adendo `D-028`):** ✅ **CONCLUÍDA (`15/11/2026`)**  
   - Coleta Principal ($N=204$ no `gemini-3.5-flash-lite` Free Tier) executada integralmente e consolidada em [`03-coleta-principal-fatorial-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/03-coleta-principal-fatorial-204.md) com auditoria forense em [`04-auditoria-forense-ancoragem-e-anomalias-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md);
   - Implementação real dos provedores SUAP via **`JWTAuth`** (`/api/token/pair` + `/api/token/refresh`) em [`SuapAuthClient.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/suap/SuapAuthClient.ts), [`SuapHttpAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts) e [`SuapHttpCalendarioDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/calendario/SuapHttpCalendarioDataProvider.ts), validada ao vivo contra `https://suap.ifs.edu.br` (`2026.2`, ID `138`, PDF real gerado);
   - Atualização de `D-014`, `D-017` e `D-018`, criação das ADRs [`D-037`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md), [`D-038`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md) e [`D-039`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md) (com adendos em `D-028`/`D-039` higienizando o prompt `demonstracao-trancamento` com `data_referencia` e organizando a exposição do repositório), congelamento das tags `v1.0-piloto-n8`, `v1.0-coleta-n204-codigo`, `v1.0-coleta-n204-dossie` + branch `experimento/tcd-n204`, indexação `T-007`–`T-009` e `L-008`–`L-009`, e padronização de `README.md`, `docs/README.md`, `tcc-server/README.md` e `mapa-desenvolvimento.md`.
6. **Subetapa Pré-Etapa 5 (Saneamento Documental Concluído — Pré-LaTeX):** ✅ **CONCLUÍDA (`16/11/2026`).** Reestruturação da suíte modular de requisitos `v3.0` ([`levantamento-de-requisitos.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md), [`catalogo-regras-negocio.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/catalogo-regras-negocio.md), [`matriz-rastreabilidade-e-adrs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/matriz-rastreabilidade-e-adrs.md) e entrevista [`L-009`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md)), reconciliação metodológica integral (`Protocolo v0.9`, `Rubrica v0.5`, `Catálogo v0.3`, `fixtures-tcd-v0.2.json`) e saneamento dos relatórios e ADRs, restando apenas o teste demonstrativo final opcional no Claude Desktop antes da escrita dos `.tex`.
7. **Etapa 5 — Atualização Completa da Monografia e Validação ABNT:** ⏹️ **PRÓXIMA AÇÃO APÓS REVISÃO DE REQUISITOS.** Aplicar as 7 correções de conteúdo em `03-metodologia.tex`, alinhar `01-introducao.tex`, `04-desenvolvimento.tex` e redigir os resultados finais do Capítulo 5 (`05-resultados.tex`) com base no dossiê `docs/experimento/`, sincronizando bilateralmente com `c:/Projetos/latex/project-tcc/src/capitulos/` e validando com `.\make.bat check`.

---

## 12. Decisões Homologadas da Etapa 4.5 (Pré-Texto do TCC: `P1` a `P4`)

| Código | Questão Pré-Texto | Decisão Homologada | Impacto e Implementação Registrada |
| :---: | :--- | :--- | :--- |
| **`P1`** | **Integração Real com a API do SUAP no `tcc-server` + Teste 1** | **✅ `P1-A` + `JWTAuth` (Opção A Transparente via `.env`)** | Implementado `SuapAuthClient.ts` (`JWTAuth` com `/api/token/pair` + refresh automático sem expor segredos ao LLM e sem exigir DCR OAuth2), substituídos os stubs `SuapHttpAlunoDataProvider` (agregador `D-017` + mascaramento LGPD) e `SuapHttpCalendarioDataProvider` (`D-018`), testado ao vivo em `https://suap.ifs.edu.br` via `npm run test:suap-real` e documentado em [`01-teste-integracao-real-e-claude-desktop.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md). |
| **`P2`** | **ADRs Finais e Diagnóstico dos Achados antes do Texto** | **✅ `P2` (Atualizar `D-014`/`D-017`/`D-018` + Criar `D-037` e `D-038`)** | Formalizada a **Dupla Canalização Semântica** (`content[0].text` vs. `structuredContent`) em [`D-037`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md) e a preservação íntegra da coleta $N=204$ + auditoria forense (*Schema Leakage*, `TRANC-09`, efeito protetor de $N_1$ e limites de aritmética em `PROF-05_C4`/`PROF-07_C4`) + governança `output/` vs. `docs/experimento/artefatos/` em [`D-038`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md). |
| **`P3`** | **Papel de `docs/testes/`, `docs/metodologia/` e `docs/experimento/`** | **✅ `P3-A` (Segregação Clara + Índice Unificado `T-007..T-009`)** | `docs/testes/` preserva as PoCs históricas `T-001`–`T-006` e adiciona `T-007`, `T-008` e `T-009` apontando para o dossiê oficial em [`docs/experimento/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md); `docs/metodologia/` mantém exclusivamente o planejamento/especificação (`Protocolo v0.9`, `Rubrica v0.5`, `Catálogo v0.3`, `fixtures`); `docs/experimento/` centraliza os 3 testes e artefatos curados. |
| **`P4`** | **Padronização Oficial do Repositório para a Banca** | **✅ `P4` (Atualização Completa de READMEs e Registros)** | Atualizados [`README.md`](file:///c:/Projetos/react/mcp-tcc/README.md), [`docs/README.md`](file:///c:/Projetos/react/mcp-tcc/docs/README.md), [`tcc-server/README.md`](file:///c:/Projetos/react/mcp-tcc/tcc-server/README.md) (documentando os 3 modos `serve`, `serve:suap` e `tcd:*`), [`docs/decisoes/registro-decisoes.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md) e [`docs/mapa-desenvolvimento.md`](file:///c:/Projetos/react/mcp-tcc/docs/mapa-desenvolvimento.md). |



