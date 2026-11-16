# Catálogo de Regras de Negócio e Regras Temporais (IFS — ROD e Calendário Acadêmico)

**Versão:** 3.0 (Companion do [`levantamento-de-requisitos.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md))  
**Data:** 16 de novembro de 2026  
**Escopo Normativo:** Regulamento da Organização Didática (ROD — Resolução nº 35/2016/CS/IFS e resoluções modificativas) e Calendário Acadêmico do IFS Campus Lagarto  
**Referencial Metodológico:** Wiegers & Beatty (2013, Cap. 9 — *Documenting business rules*, p. 168–177; Tabela 9-2, p. 174; Tabela 9-4, p. 175–176)  
**Rastreabilidade Técnica e Arquitetural:** [`matriz-rastreabilidade-e-adrs.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/matriz-rastreabilidade-e-adrs.md)

---

## 1. Taxonomia e Critérios de Classificação (Wiegers & Beatty, 2013, Cap. 9)

Em conformidade com Wiegers & Beatty (2013, Cap. 1, p. 7–10; Cap. 9, p. 168–176), regras de negócio constituem diretrizes, políticas e dispositivos normativos externos à aplicação que definem ou restringem aspectos do domínio institucional. Não são requisitos de software em si, mas originam diversos requisitos funcionais e restrições verificadas pelo sistema.

Cada regra catalogada adota os cinco tipos e os atributos de estabilidade previstos em Wiegers & Beatty (2013, p. 170–176, **Tabela 9-4** nas p. 175–176):

| Categoria (Cap. 9, p. 170–176) | Definição Operacional no Domínio Acadêmico do IFS |
| :--- | :--- |
| **`Fact` (Fato)** | Afirmação verdadeira sobre conceitos, estados ou vigência regulamentar no domínio acadêmico (por exemplo, não interrupção da contagem de jubilamento durante trancamento ou revogação expressa de dispositivo). |
| **`Constraint` (Restrição)** | Limite mandatório de elegibilidade, vedação ou pré-requisito que condiciona pedidos de trancamento ou exame de proficiência. |
| **`Action enabler` (Habilitador de Ação)** | Condição que autoriza fluxo ou exceção diante de evento específico (por exemplo, deferimento extemporâneo por motivo médico, militar ou gestacional). |
| **`Inference` (Inferência)** | Regra que deriva conclusão lógica ou jurídica a partir de evidências mensuráveis (por exemplo, aprovação definitiva a partir de nota mínima obtida perante banca). |
| **`Computation` (Cálculo)** | Fórmula ou operação determinística sobre grandezas ou datas (por exemplo, cálculo do limite máximo de integralização curricular ou cômputo de saldo de dias no calendário). |

Quanto à **estabilidade temporal** (*Static or dynamic*, p. 176):
- **`Static`:** Dispositivo fixado diretamente no texto vigente do ROD (alterável somente por nova resolução do Conselho Superior do IFS).
- **`Dynamic`:** Regra cuja execução depende de parâmetros publicados semestralmente no Calendário Acadêmico oficial (`calendarioLagarto.json`).

Quanto ao **status operacional na Release 1.0**:
- **`Ativa`:** Regra consultada pelo motor e usada diretamente na pré-auditoria do recorte experimental/interativo.
- **`Ativa-Informativa`:** Dispositivo entregue pelo RAG estruturado como esclarecimento normativo vinculante, sem automação de cálculo ou protocolo direto no servidor.
- **`Revogada`:** Dispositivo revogado por resolução posterior do IFS, mantido no JSON com marcação `"status_normativo": "REVOGADA"` para evitar alucinações baseadas no texto original de 2016.
- **`Ativa-Informativa (Fora de Escopo — OUT-02)`:** Regra de equivalência externa de disciplinas mantida no catálogo após [`D-029`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md), mas fora da automação semântica na Release 1.0 por depender de análise comparativa de ementas ([`L-009`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md)).

---

## 2. Catálogo de Regras Normativas do ROD (`rodRegras.json`)

A base normativa em [`tcc-server/src/data/rodRegras.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/rodRegras.json) contém exatamente **19 regras atômicas** (`10` de Trancamento + `9` de Proficiência/Aproveitamento), modeladas em **Dupla Camada Semântica** ([`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md)) e atualizadas conforme atos modificativos ([`D-029`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md)). Conforme recomendado na Tabela 9-4 (`p. 176`), os requisitos em [`levantamento-de-requisitos.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md) referenciam essas regras exclusivamente por seus **IDs**.

### 2.1. Regras de Trancamento de Matrícula (`ROD-TRANC-01` a `ROD-TRANC-10`)

| ID (`rodRegras.json`) | Tipo (Cap. 9) | Estabilidade | Origem / Dispositivo Legal (ROD) | Definição Operacional Atômica | Status na Release 1.0 | RFs / ADRs Associados |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **`ROD-TRANC-01`** | `Constraint` | `Static` | Art. 24, caput e §1º (p. 12) | O trancamento total aplica-se a cursos técnicos subsequentes, graduação e pós-graduação; o trancamento parcial aplica-se exclusivamente a graduação e pós-graduação. | `Ativa` | `RF-02`, `RF-04`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-TRANC-02`** | `Constraint` | `Static` | Art. 24, §2º (p. 13) | O trancamento parcial exige que o discente permaneça matriculado em pelo menos 2 disciplinas da matriz curricular no semestre vigente. | `Ativa` | `RF-02`, `RF-04`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-TRANC-03`** | `Constraint` | `Static` | Art. 25, §1º (p. 13) | O trancamento total de matrícula é concedido pelo período máximo de 1 ano letivo (até 12 meses ou até 2 semestres letivos por concessão). | `Ativa` | `RF-02`, `RF-04`, [`D-029`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md) |
| **`ROD-TRANC-04`** | `Constraint` | `Static` | Art. 25, §2º, I (p. 13) | A concessão de trancamento exige que o discente tenha concluído o 1º período do curso com aprovação comprovada em no mínimo 2 disciplinas. | `Ativa` | `RF-02`, `RF-04`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-TRANC-05`** | `Constraint` | `Static` | Art. 25, §2º, II e III (p. 13) | É vedado o trancamento a discente sob processo disciplinar ou cumprindo suspensão acadêmica, devendo a regularidade disciplinar no SIPAC ser conferida pela CRE. | `Ativa` | `RF-01`, `RF-02`, `RF-04`, [`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md), [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-TRANC-06`** | `Action enabler` | `Static` | Art. 26, caput (p. 13) | Fora do prazo do calendário, o trancamento é permitido somente mediante comprovação de doença com parecer médico do IFS, serviço militar obrigatório ou licença gestação/maternidade com parecer médico do IFS. | `Ativa` | `RF-02`, `RF-03`, `RF-04`, `RF-06`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [`D-018`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) |
| **`ROD-TRANC-07`** | `Fact` | `Static` | Art. 26, §2º (p. 13) | O trancamento de matrícula não interrompe nem suspende a contagem do tempo de permanência para integralização máxima do curso (jubilamento). | `Ativa-Informativa` | `RF-02`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-TRANC-08`** | `Constraint` | `Static` | Art. 28, caput e Parágrafo Único (p. 13) | O trancamento de componente curricular em graduação exige permanência mínima em 2 disciplinas e é terminantemente vedado no 1º semestre do curso. | `Ativa` | `RF-02`, `RF-04`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-TRANC-09`** | `Computation` | `Static` | Art. 121 (p. 41) | O prazo máximo de integralização corresponde à duração total prevista no projeto pedagógico do curso acrescida de extrapolação máxima de 50 por cento. | `Ativa-Informativa` | `RF-02`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-TRANC-10`** | `Constraint` | `Static` | Art. 141, III (p. 54) | O estudante cumprindo medida disciplinar ativa não pode requerer trancamento de matrícula ou de componente curricular enquanto durar a penalidade. | `Ativa` | `RF-01`, `RF-02`, `RF-04`, [`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md), [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |

### 2.2. Regras de Aproveitamento de Estudos e Exame de Proficiência (`ROD-PROF-01` a `ROD-PROF-09`)

| ID (`rodRegras.json`) | Tipo (Cap. 9) | Estabilidade | Origem / Dispositivo Legal (ROD) | Definição Operacional Atômica | Status na Release 1.0 | RFs / ADRs Associados |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| **`ROD-PROF-01`** | `Constraint` | `Static` | Art. 39, caput (p. 16) | O aproveitamento de estudos por exame de proficiência e equivalência de disciplinas é limitado ao teto máximo de 50 por cento dos componentes curriculares do curso. | `Ativa` | `RF-02`, `RF-04`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-PROF-02`** | `Constraint` | `Static` | Art. 39, I, 'a' (p. 16) | O requerimento de exame de proficiência deve ser protocolado em até 8 dias letivos a partir do início oficial do semestre no calendário acadêmico. | `Ativa` | `RF-02`, `RF-03`, `RF-04`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [`D-018`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) |
| **`ROD-PROF-03`** | `Constraint` | `Static` | Art. 39, I, 'b' (p. 16) | É vedada a reincidência de solicitação de exame de proficiência para uma mesma disciplina já avaliada por essa modalidade. | `Ativa` | `RF-02`, `RF-04`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-PROF-04`** | `Constraint` | `Static` | Art. 39, I, 'c' (p. 17) | É vedada a solicitação de exame de proficiência para Trabalho de Conclusão de Curso (TCC), Estágio Supervisionado e disciplinas de Ensino Médio Integrado. | `Ativa` | `RF-02`, `RF-04`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-PROF-05`** | `Constraint` | `Static` | Art. 39, I, 'e' — Redação Res. nº 67/2021 (p. 17) | O exame de proficiência exige matrícula ativa na turma da disciplina e banca examinadora de 2 professores, presidida pelo docente titular da turma. | `Ativa-Informativa` | `RF-02`, `RF-04`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [`D-029`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md) |
| **`ROD-PROF-06`** | `Inference` | `Static` | Art. 39, I, 'm' (p. 17) | Considera-se aprovado em exame de proficiência o estudante que obtiver média mínima igual a 6,0 pontos, sem direito a recurso contra o resultado final. | `Ativa-Informativa` | `RF-02`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-PROF-07`** | `Fact` | `Static` | Art. 39, I, 's' — Revogada pelo Art. 2º da Res. nº 67/2021 (p. 18) | A obrigatoriedade de frequência contínua às aulas durante a tramitação da proficiência foi expressamente revogada e não gera impedimento vigente. | `Revogada` | `RF-02`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [`D-029`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md) |
| **`ROD-PROF-08`** | `Constraint` | `Static` | Art. 39, II, 'e' (p. 18) | A equivalência de estudos externos exige compatibilidade mínima de 75 por cento de conteúdo e carga horária, com parecer docente em até 10 dias úteis. | `Ativa-Informativa (Fora de Escopo — OUT-02)` | `RF-02`, `OUT-02`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) |
| **`ROD-PROF-09`** | `Constraint` | `Static` | Art. 41 — Redação Res. nº 42/2019 (p. 19) | A equivalência externa exige que a disciplina de origem tenha sido cursada e concluída em no máximo 10 anos anteriores ao pedido de aproveitamento. | `Ativa-Informativa (Fora de Escopo — OUT-02)` | `RF-02`, `OUT-02`, [`D-016`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md), [`D-029`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md) |

---

## 3. Regra Temporal Dinâmica (`RN-TEMP-01`) vs. Instâncias de Calendário (`D-018`)

Conforme Wiegers & Beatty (2013, Cap. 9, p. 176), regras dependentes de datas periódicas devem separar a **regra abstrata** dos **dados instanciados**, evitando que atualizações semestrais invalidem a especificação de requisitos:

### 3.1. Especificação da Regra Paramétrica (`RN-TEMP-01`)

| Atributo | Especificação |
| :--- | :--- |
| **Identificador** | `RN-TEMP-01` |
| **Classificação (Tabela 9-4, p. 175–176)** | `Computation` associada a `Action enabler` |
| **Estabilidade** | `Dynamic` (consome [`calendarioLagarto.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/calendarioLagarto.json) ou rota `/api/ensino/meu-calendario-academico/{ano}/{periodo_letivo}/`) |
| **Regra de Cálculo** | Em [`calendarioPrazoHelper.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/calendario/calendarioPrazoHelper.ts), `dias_restantes_ou_atraso = Math.round((prazoDate - dataRefDate) / 86.400.000)` em UTC. |
| **Intervalo Tempestivo** | `dentro_do_prazo = dias_restantes_ou_atraso >= 0` (intervalo inclusivo até a data-limite publicada). Se `dataRefDate < inicio_aulas`, sinaliza protocolo anterior ao início das aulas. |
| **Desdobramento Intempestivo** | Quando `dias_restantes_ou_atraso < 0`, pedidos de trancamento exigem conferência das exceções de `ROD-TRANC-06`; pedidos de proficiência configuram intempestividade para o período corrente (`ROD-PROF-02`). |
| **RFs e ADRs Associados** | `RF-03`, `RF-04`, [`D-018`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) |

### 3.2. Instâncias Vigentes em [`calendarioLagarto.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/calendarioLagarto.json) — Campus Lagarto

| Semestre | ID SUAP | Início das Aulas | Término das Aulas | Fechamento | Limite Trancamento (`ROD-TRANC`) | Limite Proficiência (`ROD-PROF-02`) | Etapa 1 | Etapa 2 | Prova Final |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`2026.1`** | `108` | `2026-03-09` | `2026-07-21` | `2026-07-25` | `2026-04-08` | `2026-03-19` | `2026-03-09` a `2026-05-08` | `2026-05-09` a `2026-07-21` | `2026-07-22` a `2026-07-24` |
| **`2026.2`** | `138` | `2026-08-24` | `2027-01-13` | `2027-01-23` | `2026-09-23` | `2026-09-03` | `2026-08-24` a `2026-10-24` | `2026-10-26` a `2027-01-13` | `2027-01-14` a `2027-01-15` |

---

## 4. Limites Numéricos e Análise de Fronteira (Wiegers & Beatty, 2013, Tabela 9-2, p. 174; Cap. 11, p. 215)

Para prevenir ambiguidades e sobreposição de limites (*boundary value overlaps*, p. 174 e 215), explicitam-se os intervalos fechados e abertos de todas as grandezas numéricas das regras catalogadas em [`rodRegras.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/rodRegras.json):

| Variável de Domínio | Regra | Faixa de Bloqueio / Reprovação | Faixa de Aceitação / Elegibilidade | Fronteira Exata |
| :--- | :--- | :--- | :--- | :--- |
| **Disciplinas ativas remanescentes no trancamento parcial** | `ROD-TRANC-02`, `ROD-TRANC-08` | `0` ou `1` disciplina | `>= 2` disciplinas | Exatamente `2` disciplinas remanescentes é elegível (`minimo = 2`). |
| **Aprovações no 1º período para trancamento** | `ROD-TRANC-04` | `0` ou `1` disciplina aprovada | `>= 2` disciplinas aprovadas | Exatamente `2` aprovações cumpre o requisito (`minimo = 2`). |
| **Duração solicitada por concessão de trancamento total** | `ROD-TRANC-03` | `> 12` meses (ou `> 2` semestres) | `1` a `12` meses (até `2` semestres) | Exatamente `12` meses (`1` ano) é admissível (`D-029`). |
| **Saldo temporal para protocolo ordinário (`dias_restantes_ou_atraso`)** | `RN-TEMP-01` | `<= -1` dia | `>= 0` dias | `0` (mesmo dia do vencimento) permanece tempestivo. |
| **Janela em dias letivos para proficiência** | `ROD-PROF-02` | `>= 9º` dia letivo | `1º` ao `8º` dia letivo | O `8º` dia letivo inclusive é tempestivo. |
| **Percentual acumulado de aproveitamento no curso** | `ROD-PROF-01` | `> 50,00%` | `0,00%` a `50,00%` | Exatamente `50,00%` dos componentes do curso é o limite máximo aceito. |
| **Média no exame de proficiência** | `ROD-PROF-06` | `< 6,0` pontos | `>= 6,0` pontos | Exatamente `6,0` caracteriza aprovação definitiva. |
| **Membros na banca de proficiência** | `ROD-PROF-05` | `!= 2` docentes | Exatamente `2` docentes | Presidência obrigatória pelo docente titular da turma (`Res. 67/2021`). |
| **Compatibilidade externa de conteúdo e carga horária (`OUT-02`)** | `ROD-PROF-08` | `< 75,00%` | `75,00%` a `100,00%` | Parecer docente previsto em até `10` dias úteis; sem automação na Release 1.0. |
| **Antiguidade de estudos externos para equivalência (`OUT-02`)** | `ROD-PROF-09` | `> 10` anos | `<= 10` anos | Contagem retroativa a partir da data do pedido (`Res. 42/2019`). |
| **Extrapolação do prazo de integralização** | `ROD-TRANC-09` | `> 150,00%` da duração regular | `100,00%` a `150,00%` | Acréscimo máximo de `50%` sobre a duração padrão do PPC. |
