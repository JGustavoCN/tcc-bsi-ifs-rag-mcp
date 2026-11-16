> [!WARNING]
> **REGISTRO HISTÓRICO / MINUTA DE TRABALHO ANTERIOR AO MARCO 2:** Este documento preserva o rascunho textual submetido preliminarmente à orientação (referente a `v2.1` de requisitos, `D-001` a `D-027` e redação pré-`D-029`). Para as especificações e resultados vigentes e reconciliados, consulte [`protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md) (`v0.9`), [`rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md) (`v0.5`), [`catalogo-casos-sinteticos-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/catalogo-casos-sinteticos-tcd.md) (`v0.3`), [`docs/decisoes/registro-decisoes.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md) (`D-001`–`D-039`) e [`docs/experimento/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md).

# Minuta de Metodologia: Requisitos, Levantamentos de Domínio e Decisões Técnicas da Infraestrutura Experimental
## Documento de Trabalho Separado para Apresentação e Alinhamento com a Orientação

---

> **Finalidade deste Documento:**  
> Este texto foi elaborado como uma **versão separada e consolidada** das seções da Metodologia voltadas ao que o orientador solicitou: o **levantamento e especificação de requisitos**, a incorporação dos **levantamentos práticos de domínio (L-001 a L-007)** e as **decisões arquiteturais fundamentadas (D-001 a D-027)**.  
> **Nenhum arquivo `.tex` dentro de `src/` foi modificado.** Você pode utilizar este texto diretamente para revisar com seu orientador, validar o conteúdo e dar continuidade à redação.

---

# PARTE I — Mapa de Rastreabilidade: Como os Levantamentos e Decisões Alimentam o Texto

Antes da minuta textual, este quadro sintetiza quais evidências do projeto sustentam cada parte do texto metodológico:

| Seção do Capítulo 3 | O que descreve no TCC | Levantamentos Conectados | Decisões Arquiteturais Conectadas |
| :--- | :--- | :--- | :--- |
| **3.2 Contexto e Delimitação** | O cenário institucional do IFS Lagarto, curso de BSI, CRE, SUAP, ROD e a escolha de Trancamento e Proficiência. | `L-001` (API SUAP)<br>`L-002` (Calendário)<br>`L-003` (ROD)<br>`L-006` (Formulário CRE) | `D-014` (Sessão autenticada discente)<br>`D-018` (Baliza de calendário)<br>`D-021` (Folha única A4) |
| **3.3.1 Levantamento do Domínio** | As 6 técnicas de elicitação (consultas, análise documental, análise de sistemas, revisão de correlatos, prototipação, especificações abertas). | `L-001` a `L-007` | `D-001` (Stateless)<br>`D-002` (TypeScript)<br>`D-004` (MCP Apps)<br>`D-010` (Scaffold `mcp-use`) |
| **3.3.2 Classificação de Requisitos** | Taxonomia rigorosa: RF (24), RNF (12), RN (17), DAs (27) e REs (6). Método MoSCoW e rastreabilidade vertical. | `levantamento-de-requisitos.md`<br>(Catálogo v2.1) | Todas as DAs (D-001 a D-027) e REs (RE-01 a RE-06) |
| **3.3.3 Regras de Negócio e Escopo** | Mapeamento detalhado dos artigos do ROD (24, 25, 28, 39) e do Calendário 2026 em 12 regras auditáveis. | `L-003` (Mapeamento do ROD)<br>`L-002` (Prazos 2026) | `D-005` (RAG tipado)<br>`D-016` (JSON com dupla camada semântica) |
| **3.3.4 Decisões Arquiteturais e Validação** | Racional das escolhas de engenharia (stateless, TypeScript, MCP Apps, agregação em tool única, desacoplamento mock/real, folha A4, PDF) e validação técnica da integração via credenciais do autor. | `L-004` (Estado da arte MCP)<br>`L-005` (MCP Apps)<br>`L-007` (Frameworks TS) | `D-001`, `D-002`, `D-004`, `D-007`, `D-011`, `D-012`, `D-014`, `D-015`, `D-020`, `D-021`, `D-027` |
| **3.4.5 Casos Simulados (Personas)** | As 3 Golden Personas (Carlos, Mariana e Lucas) modeladas como casos de teste determinísticos para cobrir os fluxos do ROD. | `L-001` (Esquemas do SUAP)<br>`L-003` (Cenários do ROD) | `D-006` (Golden Personas)<br>`D-022` (Coordenação de cenários) |
| **3.6 Aspectos Éticos e Governança** | Isolamento entre a validação técnica da conectividade (dados do autor) e o experimento (dados simulados), conformidade e TAI. | `L-001` (Testes SUAP) | `D-014` (Mock vs Real)<br>`RE-01` e `RE-02` (Restrições de isolamento) |

---

# PARTE II — Minuta Textual Reorganizada (Pronta para Leitura e Validação)

*(O texto a seguir foi redigido na linguagem acadêmica formal do TCC, com notação de referências cruzadas e citações bibliográficas, podendo ser transposto diretamente para os capítulos após alinhamento).*

---

### 3.2 Contexto e Delimitação Institucional do Estudo

A presente pesquisa desenvolve-se no âmbito do Instituto Federal de Educação, Ciência e Tecnologia de Sergipe (IFS), no *Campus* Lagarto, tomando como referência empírica os fluxos administrativos acadêmicos do curso de Bacharelado em Sistemas de Informação (BSI).

O ecossistema de gestão acadêmica do IFS apoia-se no Sistema Unificado de Administração Pública (SUAP), implantado na instituição como plataforma corporativa central de registro escolar e gestão de processos. Paralelamente, o arcabouço normativo que rege a vida discente está consolidado na Resolução nº 35/2016/CS/IFS, que institui o Regulamento de Organização Didática (ROD), complementado anualmente pelos respectivos Calendários Acadêmicos aprovados pelos órgãos colegiados.

No fluxo operacional vigente, as solicitações discentes tramitam pela Coordenadoria de Registro Escolar (CRE) e pelas Coordenações de Curso. Todavia, a interface de autoatendimento disponibilizada pelo sistema institucional aos discentes limita-se a um campo aberto de texto livre, sem validação prévia de conformidade regulamentar e desprovida de campos estruturados que orientem o estudante quanto aos requisitos mínimos exigidos para cada modalidade de pedido. Essa carência de orientação prévia transfere integralmente a interpretação das normas para o estudante, culminando em recorrentes inconsistências de preenchimento (omissão de dados cadastrais, equívoco na classificação do ato acadêmico, ausência de justificativa fundamentada ou submissão fora dos prazos regimentais). Em consequência, a equipe da CRE enfrenta um elevado volume de retrabalho na triagem, diligência e devolução manual de requerimentos irregulares.

Diante da multiplicidade de atos acadêmicos previstos no ROD, delimitou-se o escopo da infraestrutura experimental a dois processos administrativos de relevante impacto e de regras determinísticas estritas:

1. **Trancamento de Matrícula (Total e Parcial):** Regulamentado pelo Capítulo VIII (Arts. 24 a 28) do ROD. Trata-se de um processo de alta demanda temporal, condicionado a prazos improrrogáveis do Calendário Acadêmico institucional e sujeito a restrições estritas de elegibilidade — tais como a vedação ao trancamento parcial no primeiro período letivo (Art. 28, Parágrafo Único), a exigência de aprovação em pelo menos duas disciplinas no semestre de ingresso para pleitear trancamento posterior (Art. 25, §2º, I), a manutenção de carga horária mínima de duas disciplinas ativas no trancamento parcial (Art. 24, §2º) e o limite histórico de até dois semestres de trancamento total ao longo do curso (Art. 25, §1º).
2. **Exame de Proficiência e Aproveitamento de Estudos:** Disciplinado pelo Capítulo XII (Arts. 39 a 41) do ROD. Exige submissão estrita nos primeiros oito dias letivos contados do início das aulas (Art. 39, I, 'a'), impõe teto de aproveitamento de até 50% da carga horária total da matriz curricular do curso (Art. 39, *caput*) e estabelece vedações normativas expressas para componentes curriculares de Trabalho de Conclusão de Curso (TCC) e Estágio Curricular Supervisionado (Art. 39, I, 'c'), além de proibir novo pedido em caso de reprovação anterior perante banca examinadora (Art. 39, I, 'b').

Esses dois atos acadêmicos foram selecionados por congregarem a necessidade de validação simultânea de duas fontes de verdade complementares: o **contexto estático/regulamentar** (prazos do calendário e dispositivos legais do ROD, tratados via recuperação documental) e o **contexto dinâmico individual** (situação cadastral discente, período de ingresso, histórico de aprovações e diários matriculados no SUAP, acessados via ferramentas de dados). A integração coordenada dessas fontes é exatamente o cenário no qual a hipótese da arquitetura híbrida pode ser observada e comparada.

---

### 3.3 Construção e Caracterização da Infraestrutura Experimental

A construção da infraestrutura computacional foi conduzida de modo iterativo, articulando levantamento de domínio, especificação de requisitos, modelagem de regras e decisões de projeto de software. A metodologia adotada alicerça-se na literatura clássica de Engenharia de Software \cite{sommerville2011,pressman2021} e observa os preceitos da norma internacional ISO/IEC/IEEE 29148:2018 \cite{iso29148}, que padroniza os processos do ciclo de vida da engenharia de requisitos. Conforme preconizam \textcite{wiegers2013}, a separação explícita entre necessidades de domínio, requisitos funcionais, regras de negócio e decisões arquiteturais constitui premissa mandatória para assegurar a rastreabilidade e a fidelidade operacional em sistemas orientados a regras.

#### 3.3.1 Levantamento do Domínio e Técnicas de Elicitação

Para capturar a complexidade dos fluxos institucionais e viabilizar a construção do artefato experimental, o processo de elicitação combinou seis técnicas investigativas complementares, descritas a seguir e sistematizadas na Tabela~\ref{tab:tecnicas_elicitacao}:

1. **Consultas Exploratórias:** Realização de diálogos técnicos e semiestruturados com especialistas de domínio institucional — especificamente o Coordenador do curso de Bacharelado em Sistemas de Informação e a Coordenadora da CRE do IFS *Campus* Lagarto. Esses encontros permitiram identificar as rotinas manuais de triagem, mapear os erros recorrentes submetidos pelos estudantes, esclarecer interpretações tácitas adotadas pelo setor de registro e delimitar os dois processos focais da pesquisa.
2. **Análise Documental:** Exame exaustivo da base normativa e instrumental do IFS, abrangendo a Resolução nº 35/2016/CS/IFS (ROD) para extração das condições de deferimento e vedações, o Calendário Acadêmico institucional vigente de 2026 para mapeamento de balizas temporais e o formulário oficial impresso da CRE (`REQUERIMENTO_CRE_OFICIAL.pdf`), permitindo compreender a anatomia e os campos exigidos na formalização dos requerimentos.
3. **Análise de Sistemas Existentes:** Mapeamento minucioso dos *endpoints* da API REST pública e autenticada do SUAP (`/api/ensino/`), inspecionando os esquemas JSON de retorno, identificando divergências entre a documentação OpenAPI e o comportamento real do sistema institucional e diagnosticando lacunas de dados no perfil discente.
4. **Revisão de Trabalhos Correlatos:** Investigação da literatura científica recente com foco em assistentes virtuais acadêmicos desenvolvidos em Instituições Federais de Ensino brasileiras (como Cecílio, PLUTO, MINERVA e CampusHubAI). Essa revisão permitiu mapear limitações comuns no estado da arte — como o uso isolado de bases documentais estáticas (RAG) sem acesso em tempo real aos dados dos discentes, ou a implementação de integrações rígidas em APIs legadas sem protocolos abertos de interoperabilidade —, subsidiando a identificação de requisitos arquiteturais e de qualidade para o presente projeto.
5. **Prototipação Iterativa (*Spikes* Técnicos):** Construção progressiva de provas de conceito técnicas para validar a viabilidade de comunicação do protocolo MCP e mitigar riscos de integração. Essa trajetória incluiu uma PoC inicial em Python com autenticação via token JWT, a experimentação de bibliotecas de manipulação de PDF e, subsequentemente, a consolidação da arquitetura oficial do servidor em TypeScript.
6. **Análise de Especificações Técnicas Abertas:** Estudo detalhado das especificações formais do *Model Context Protocol* (versão 2026-07-28), das propostas de melhoria de protocolo voltadas a interfaces ricas renderizadas no cliente (MCP Apps, SEP-1865) e requisições cíclicas sem retenção de estado (MRTR, SEP-2322), além das diretrizes internacionais de acessibilidade digital WCAG 2.2 Nível AA.

\begin{table}[htb]
\centering
\small
\caption{Técnicas de elicitação empregadas e artefatos de evidência correspondentes}
\label{tab:tecnicas_elicitacao}
\begin{tabularx}{\textwidth}{@{}l X p{4.2cm}@{}}
\toprule
\textbf{Técnica} & \textbf{Aplicação no Contexto do Estudo} & \textbf{Evidência e Artefatos Derivados} \\
\midrule
Consultas Exploratórias & Entrevistas com Coordenação de BSI e CRE sobre fluxos e causas de indeferimento & Mapeamento de gargalos e delimitação do problema \\
Análise Documental & Exame do ROD (Resolução 35/2016), Calendário 2026 e formulário físico da CRE & Levantamentos L-002, L-003, L-006 e Decisão D-021 \\
Análise de Sistemas & Mapeamento de rotas e estruturas da API do SUAP e interface web do discente & Levantamento L-001 e Decisões D-012, D-013, D-014 \\
Revisão de Trabalhos Correlatos & Exame do estado da arte de assistentes acadêmicos em IFEs e suas lacunas & Capítulo 2 (Referencial) e requisitos arquiteturais \\
Prototipação Iterativa & Desenvolvimento de provas de conceito para validar comunicação e renderização & Levantamento L-007 e Decisões D-001, D-002, D-009 \\
Especificações Técnicas & Estudo das normas abertas do MCP (2026), MCP Apps, MRTR e WCAG 2.2 AA & Levantamento L-004 e Decisões D-011, D-020, D-023 \\
\bottomrule
\end{tabularx}
\legend{Fonte: Elaborado pelo autor com base em \textcite{sommerville2011}.}
\end{table}

#### 3.3.2 Levantamento e Classificação dos Requisitos

Para assegurar rigor metodológico e evitar ambiguidades conceituais, o catálogo do projeto estabeleceu uma separação estrita entre as diferentes naturezas de informação levantadas:

* **Levantamento (L):** O dado empírico ou evidência factual observada no ambiente institucional (por exemplo, a constatação de que a CRE devolve requerimentos cujo tipo de trancamento não corresponde à situação real do estudante).
* **Requisito Funcional (RF):** A declaração explícita de um serviço, comportamento ou capacidade operacional que a solução computacional deve fornecer (como a agregação de dados acadêmicos discentes via protocolo MCP).
* **Requisito Não Funcional (RNF):** O critério de qualidade, restrição de desempenho, segurança, acessibilidade ou portabilidade imposto à solução (como operar sob comunicação estritamente *stateless* ou manter o tempo de resposta do servidor inferior a limites aceitáveis para interação fluida).
* **Regra de Negócio (RN):** A diretriz regulamentar institucional emanada do ROD e do Calendário Acadêmico, a qual delimita a elegibilidade do ato e predefine a decisão administrativa esperada (como a proibição ao trancamento parcial no primeiro período letivo).
* **Decisão Arquitetural (DA):** A escolha técnica de engenharia de software adotada para viabilizar um ou mais requisitos sem com eles se confundir (como a adoção de TypeScript, o uso do meta-framework `mcp-use v2`, a persistência documental dupla ou o canal de transporte STDIO).
* **Restrição Experimental (RE):** A condição de controle do protocolo científico da pesquisa, visando isolar variáveis externas e garantir a repetibilidade do experimento (como a fixação da temperatura de decodificação do LLM em 0.0 e a utilização exclusiva de casos simulados).

Essa depuração permitiu sanear a especificação preliminar do projeto, na qual restrições de infraestrutura figuravam equivocadamente como requisitos de software. O catálogo consolidado (versão 2.1) estabelece uma taxonomia auditada composta por 24 Requisitos Funcionais, 12 Requisitos Não Funcionais e 17 Regras de Negócio, totalizando 53 requisitos legítimos de software, acompanhados por 27 Decisões Arquiteturais formalizadas (D-001 a D-027) e 6 Restrições Experimentais (RE-01 a RE-06).

Para estruturar a priorização das funcionalidades do artefato computacional, empregou-se o método MoSCoW \cite{clegg1994}, amplamente consagrado na Engenharia de Software \cite{wiegers2013}. Ressalta-se que o MoSCoW é adotado aqui não como um método de validação científica em si, mas como uma ferramenta pragmática de governança de escopo de software. A distribuição resultante classifica 42 requisitos como *Must have* (essenciais para viabilizar o experimento computacional e a geração documental), 7 como *Should have*, 2 como *Could have* e 2 como *Won't have*. A rastreabilidade vertical conectando as necessidades aos requisitos e componentes encontra-se documentada no Apêndice B.

#### 3.3.3 Regras de Negócio e Escopo Experimental

A extração minuciosa dos dispositivos do Regulamento de Organização Didática (Resolução nº 35/2016/CS/IFS) e do Calendário Acadêmico 2026 permitiu formalizar um conjunto de 12 Regras de Negócio determinísticas associadas aos processos de Trancamento de Matrícula e Exame de Proficiência. A Tabela~\ref{tab:regras_negocio_resumo} sintetiza esse mapeamento, relacionando o artigo regulamentar à regra formal derivada, à ferramenta responsável pela validação e ao caso de teste planejado:

\begin{table}[htb]
\centering
\small
\caption{Mapeamento entre base normativa, regras de negócio e validação no experimento}
\label{tab:regras_negocio_resumo}
\begin{tabularx}{\textwidth}{@{}l p{3.8cm} X p{3.2cm}@{}}
\toprule
\textbf{ID} & \textbf{Dispositivo Legal} & \textbf{Regra de Negócio Formal} & \textbf{Cenário de Teste / Persona} \\
\midrule
RN-01 & ROD Art. 24, §2º & Trancamento parcial exige permanência em no mínimo duas disciplinas ativas & Caso 2 (Mariana Pereira) \\
RN-02 & ROD Art. 25, §2º, I & Trancamento regular exige aprovação em ao menos duas matérias no 1º período & Caso 1 (Carlos Eduardo) \\
RN-03 & ROD Art. 28, Par. Único & Vedado trancamento parcial no primeiro período letivo do curso & Cenário derivado de ingresso \\
RN-04 & ROD Art. 25, §2º, II/III & Vedado trancamento a discente sob sanção disciplinar ativa de suspensão & Cenário derivado de sanção \\
RN-05 & ROD Art. 25, §1º & Concessão cumulativa de trancamento limitada a no máximo dois semestres & Caso 1 (Carlos Eduardo) \\
RN-07 & ROD Art. 25, caput & Requerimento de trancamento restrito ao prazo final fixado no Calendário & Casos 1 e 2 \\
RN-08 & ROD Art. 39, I, 'a' & Pedido de proficiência restrito aos primeiros oito dias letivos do semestre & Cenário derivado de prazo \\
RN-09 & ROD Art. 39, caput & Aproveitamento total por proficiência limitado a 50\% da carga horária do curso & Caso 3 (Lucas Lima) \\
RN-10 & ROD Art. 39, I, 'c' & Vedada a realização de exame de proficiência em TCC e Estágio Supervisionado & Caso 3 (Lucas Lima) \\
RN-11 & ROD Art. 39, I, 'b' & Vedada proficiência em componente após reprovação prévia perante banca & Cenário derivado de reprovação \\
RN-15 & Calendário 2026.1 & Prazo final de trancamento no período letivo 2026.1 expirado em 30/03/2026 & Casos 1 e 2 (Tempestividade) \\
RN-16 & Calendário 2026.1 & Janela regulamentar de proficiência em 2026.1 encerrada em 12/02/2026 & Caso 3 (Lucas Lima) \\
\bottomrule
\end{tabularx}
\legend{Fonte: Elaborado pelo autor a partir do ROD (IFS, 2016) e Calendário Acadêmico (IFS, 2026).}
\end{table}

A execução dessas regras estrutura-se em um modelo relacional no qual a decisão administrativa é uma função conjunta do histórico do discente, dos marcos do calendário institucional e das disposições do regulamento didático:

$$\text{Decisão}(S) = f\big(\text{Discente}(S), \text{Calendário}(S), \text{DataReferência}(S), \text{NormasROD}\big)$$

Essa formulação assegura que a aferição da conformidade normativa pelo assistente não dependa de palpites heurísticos do modelo de linguagem, mas da consulta estruturada e rastreável aos repositórios oficiais.

#### 3.3.4 Decisões Arquiteturais e Validação Técnica da Infraestrutura

A construção da solução computacional foi balizada por 27 Decisões Arquiteturais formalmente registradas (D-001 a D-027). A seguir, destacam-se as opções centrais que moldaram a infraestrutura experimental:

1. **Paradigma de Comunicação *Stateless* (D-001):** Em conformidade com a especificação oficial do protocolo MCP publicada em 28/07/2026 (SEP-2575 e SEP-2567), abandonou-se o modelo de sessões persistentes com Server-Sent Events (SSE). A infraestrutura adota comunicação sem retenção de estado, na qual o contexto de execução é repassado pelo cliente em metadados (`requestState`), garantindo maior resiliência e eliminando acoplamentos de sessão.
2. **Linguagem e Ecossistema Unificado (D-002 e D-010):** Adoção de TypeScript sobre o ambiente de execução Node.js, com scaffold estruturado a partir do meta-framework `mcp-use v2` (`@modelcontextprotocol/sdk`). Essa escolha fundamentou-se no suporte nativo à extensão de interfaces ricas (MCP Apps), na validação de esquemas tipados via Zod e na compatibilidade direta com a biblioteca de manipulação gráfica e documental.
3. **Cliente MCP de Referência e Transporte Seguro (D-003):** Utilização do Claude Desktop como cliente hospedeiro primário para os testes interativos, operando via canal de transporte padrão por entrada e saída padrão (STDIO). Esse desenho assegura segurança por isolamento de processos locais (sem exposição de portas TCP de rede).
4. **Interface Visual Interativa e Auditoria *Human-in-the-Loop* (D-004 e D-011):** Incorporação da extensão MCP Apps (SEP-1865), possibilitando a renderização de uma View React em *iframe sandboxed* dentro da interface conversacional. A aplicação adota empacotamento *inline* (`mcp-use build --inline`), injetando CSS e JavaScript diretamente no recurso HTML (`ui://`), contornando as restrições severas de Content Security Policy (CSP) do ambiente Electron.
5. **RAG Estruturado e Dupla Camada Semântica do ROD (D-005 e D-016):** Para a recuperação do conhecimento normativo, descartou-se a busca puramente probabilística vetorial em favor de uma base estruturada em JSON (`rodRegras.json`) isolada por interface de serviço (`IRodKnowledgeService`). Cada dispositivo legal foi modelado com uma **Dupla Camada Semântica**: a transcrição literal do artigo (assegurando a fé pública e a citação verbatim da norma) associada a uma regra operacional tipada (facilitando a interpretação do LLM sem distorções conceituais).
6. **Agregação de Contexto Discente em Ferramenta Única (D-012 e D-014):** A API do SUAP fragmenta os dados acadêmicos em múltiplos *endpoints* atômicos (perfil, notas, matriz, faltas). Para evitar sobrecarga de raciocínio (*tool chaining* excessivo) e mitigar o risco de alucinações na ordem de chamadas, construiu-se a ferramenta `obter-dados-discente`. Ela consolida o prontuário em um único contrato tipado Zod. Além disso, a arquitetura emprega o *Repository Pattern* (`IAlunoDataProvider`), permitindo que a solução opere com dados simulados durante os experimentos ou conecte-se à API real.
7. **Integração de Prazos do Calendário Acadêmico (D-018):** Os marcos temporais do *Campus* Lagarto foram desacoplados em repositório tipado (`calendarioLagarto.json`) gerenciado via `ICalendarioDataProvider`, permitindo a injeção determinística de datas de referência simuladas para avaliar a tempestividade das solicitações.
8. **Formato Documental em Folha Única A4 e Persistência Dupla (D-007, D-020 e D-021):** O formulário histórico tradicional de atendimento da CRE possui 2 páginas concebidas para preenchimento manual de balcão (canhoto destacável e linhas pautadas). Para o assistente digital, deliberou-se pela padronização em **Folha Única A4 consolidada** (D-021), integrando identificação discente, requerimento, fundamentação regimental, painel de pré-auditoria e despacho. Adotou-se uma estratégia de **Persistência Dupla** (D-007): a cada decisão final, grava-se o arquivo binário `.pdf` e o respectivo *snapshot* estruturado em `.json`, garantindo a auditabilidade completa dos artefatos para a pesquisa.
9. **Validação Técnica da Conectividade:** A comunicação com a infraestrutura oficial do SUAP foi validada pelo próprio pesquisador em ambiente restrito de desenvolvimento, utilizando credenciais institucionais próprias para verificar a viabilidade dos *endpoints* e a conformidade dos contratos de dados (L-001). Essa atividade constituiu estritamente uma validação técnica de engenharia, distinguindo-se da avaliação experimental da pesquisa.

---

### 3.4.5 Casos Simulados (Golden Personas)

Para viabilizar a execução do experimento computacional sob condições controladas e em conformidade com os princípios de proteção de dados, foram concebidas **três Golden Personas** (D-006). Esses arquétipos não representam uma amostra estatística de sujeitos humanos, mas funcionam como **casos de teste controlados**, estrategicamente modelados para exercitar caminhos lógicos determinísticos de decisão previstos no ROD:

1. **Persona 1 — Carlos Eduardo da Silva (Matrícula: `20241BSI0045`):**
   * *Perfil:* Discente regular matriculado no 4º período letivo (2026.1/2026.2), com Índice de Rendimento Acadêmico (IRA) de 8.7, sem penalidades disciplinares e com 4 disciplinas aprovadas no semestre de ingresso.
   * *Caminho Decisório:* Representa o **caso de deferimento regular (caminho feliz)** para Trancamento de Matrícula. Permite avaliar se a arquitetura sob teste é capaz de reconhecer o cumprimento de todos os requisitos do Art. 25 do ROD e deferir o pedido sem imputar impedimentos inexistentes.
2. **Persona 2 — Mariana Pereira dos Santos (Matrícula: `20241BSI0088`):**
   * *Perfil:* Discente do 2º período letivo, matriculada em apenas 3 componentes curriculares no semestre corrente. Pleiteia o trancamento parcial de 2 disciplinas, o que a deixaria com apenas 1 disciplina ativa.
   * *Caminho Decisório:* Representa a **violação de requisito quantitativo**. Avalia se o sistema detecta a infração ao Art. 24, §2º e ao Art. 28 do ROD (obrigatoriedade de permanecer em no mínimo 2 componentes curriculares), indeferindo a solicitação por descumprimento de carga mínima remanescente.
3. **Persona 3 — Lucas Lima de Oliveira (Matrícula: `20231BSI0012`):**
   * *Perfil:* Discente do 7º período letivo, com histórico de integralização avançada, mas constando registro de sanção disciplinar ativa de suspensão e pleiteando exame de proficiência no componente curricular de Trabalho de Conclusão de Curso (TCC).
   * *Caminho Decisório:* Representa a **ocorrência de vedações normativas expressas**. Testa se a arquitetura identifica os impedimentos peremptórios dos Arts. 25, §2º, III e 39, I, 'c' do ROD (vedação absoluta à proficiência em TCC/Estágio e impedimento de atos acadêmicos sob vigência de penalidade disciplinar).

A Tabela~\ref{tab:golden_personas_resumo} resume a estrutura das três personas e sua amarração com as regras normativas:

\begin{table}[htb]
\centering
\small
\caption{Matriz das Golden Personas concebidas como casos de teste determinísticos}
\label{tab:golden_personas_resumo}
\begin{tabularx}{\textwidth}{@{}l p{4.2cm} X l@{}}
\toprule
\textbf{Identificador} & \textbf{Perfil Acadêmico Simulado} & \textbf{Dispositivo / Regra Focal} & \textbf{Decisão Esperada} \\
\midrule
`20241BSI0045` & Carlos Eduardo (4º per., regular, histórico aprovado no 1º per.) & ROD Arts. 24 e 25 (Trancamento tempestivo regular) & Deferimento \\
`20241BSI0088` & Mariana Pereira (2º per., 3 matérias ativas, pede trancar 2) & ROD Art. 24, §2º (Manutenção mínima de 2 matérias) & Indeferimento \\
`20231BSI0012` & Lucas Lima (7º per., sanção ativa, pede proficiência em TCC) & ROD Art. 39, I, 'c' c/c Art. 25, §2º (Vedações absolutas) & Indeferimento \\
\bottomrule
\end{tabularx}
\legend{Fonte: Elaborado pelo autor a partir do documento D-006 (2026).}
\end{table}

A expansão e parametrização desses casos de teste em um arcabouço automatizado de execução (*Scenario Harness*, D-022) constituem a base operacional planejada para a etapa de coleta de dados no TCC II.

---

### 3.6 Aspectos Éticos e Governança dos Dados

A conduta ética desta pesquisa pautou-se na preservação da integridade institucional, na segurança da informação e na estrita observância aos preceitos da Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018).

Para salvaguardar o sigilo e a privacidade, estabeleceu-se uma rigorosa demarcação operacional entre as fases do estudo:

* **Validação Técnica da Conectividade:** O acesso à API real do SUAP durante a fase de engenharia foi executado exclusivamente pelo próprio autor, operando com credenciais próprias de discente regular e em ambiente restrito de desenvolvimento. Firmou-se termo de autoconsentimento autorizando a utilização estrita desses dados para a checagem de viabilidade da infraestrutura técnica. Além disso, tramita formalmente o pedido de Termo de Anuência Institucional (TAI) junto à Direção-Geral e setor de TI do *Campus* Lagarto, autorizando a conexão técnica do protótipo à API do SUAP em modo de estrita leitura (*read-only*), vedada qualquer forma de escrita ou persistência não autorizada.
* **Execução do Experimento Computacional:** A totalidade dos testes comparativos e a avaliação quantitativa da Taxa de Conformidade do Documento (TCD) utilizam unicamente os dados simulados das *Golden Personas*. Nenhum dado pessoal real, registro disciplinar ou prontuário acadêmico de discentes ou servidores do IFS integra a base de dados submetida ao experimento científico, eliminando qualquer risco de exposição de privacidade.
* **Consultas de Domínio:** Os diálogos exploratórios mantidos com a Coordenação de Curso e a CRE circunscreveram-se à compreensão de fluxos administrativos e normas públicas de circulação aberta, não envolvendo a coleta de opiniões subjetivas de foro íntimo, dados sensíveis ou informações de grupos em situação de vulnerabilidade.

---

# PARTE III — Orientações Práticas para Apresentação ao Orientador

Ao apresentar este material ao seu orientador, recomendamos a seguinte linha de abordagem:

1. **Demonstrar Alinhamento com a Solicitação:** Enfatizar que a reorganização atendeu exatamente ao foco por ele solicitado: o detalhamento profundo da Engenharia de Requisitos, a rastreabilidade das necessidades de domínio e a incorporação formal de tudo o que foi desenvolvido (levantamentos L-001 a L-007 e decisões arquiteturais D-001 a D-027).
2. **Explicitar a Separação Limpa:** Mostrar que o software e a infraestrutura tecnológica agora ocupam o lugar devido no texto: **o Capítulo 3 descreve a infraestrutura experimental como o meio técnico para viabilizar a comparação das arquiteturas**, mantendo a pergunta científica no centro da investigação.
3. **Validar a Transposição:** Perguntar ao professor se ele considera que este nível de detalhamento em 3.2, 3.3, 3.4.5 e 3.6 atende plenamente ao padrão exigido para a qualificação de TCC I, autorizando a inserção final desse conteúdo no arquivo `03-metodologia.tex` do LaTeX.
