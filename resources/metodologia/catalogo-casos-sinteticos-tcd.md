# Catálogo de casos sintéticos e padrão de referência da TCD

**Versão:** 0.3 — matriz consolidada e integralmente executada no Estudo Piloto ($N=8$) e na Coleta Principal ($N=204$)  
**Data:** 16 de novembro de 2026  
**Relação:** [protocolo metodológico experimental](protocolo-metodologico-experimental.md) (`v0.9`), especialmente Seções 3, 6, 7 e 8; [rubrica operacional da TCD](rubrica-operacional-tcd.md) (`v0.5`).  
**Status:** ✅ Especificação consolidada, integrada ao [`ScenarioManagerService.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/scenario/ScenarioManagerService.ts) e integralmente executada via [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) nos $204$ ensaios da Coleta Principal (`v1.0-coleta-n204-codigo`). Não contém saídas de produção nem dados pessoais reais do SUAP. Os fatos sintéticos e gabaritos permanecem segregados em [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json) (`model_input` separado de `reference`).

## 1. Propósito e unidade

Este catálogo fixa, antes da coleta, os fatos do caso, o dispositivo do Regulamento de Organização Didática (ROD) que será exercitado, a conclusão de referência e as evidências que o avaliador deve procurar. A unidade é `case_id × condição × repetição`. O mesmo caso, com a mesma entrada e o mesmo pacote de referência, deve ser executado em C1, C2, C3 e C4. A resposta esperada não muda entre condições; muda o contexto que o modelo recebe.

O catálogo cobre deliberadamente um conjunto pequeno de regras de trancamento e exame de proficiência que podem afetar a minuta. Ele não é uma amostra representativa de estudantes, não esgota o ROD inteiro e não avalia decisão administrativa oficial. O protótipo apenas prepara uma minuta/orientação; deferimento final cabe à autoridade institucional competente.

## 2. Hierarquia e controle das fontes

1. **Texto do dispositivo vigente** na Resolução 35/2016 e alterações posteriores aplicáveis.
2. **Calendário congelado do caso**, com semestre, prazo e data de protocolo explícitos.
3. **Fixture discente sintética versionada**, com origem de cada campo declarada.
4. **Gabarito deste catálogo**, que traduz a norma e os fatos em requisitos observáveis.
5. **Rubrica TCD**, que define como pontuar a saída.

O texto literal da norma prevalece sobre a tradução operacional em [`tcc-server/src/data/rodRegras.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/rodRegras.json) quando houver divergência. A resolução-base local reside em [`docs/institucional/normas/ROD-Resolucao-35-2016-CS-IFS.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/ROD-Resolucao-35-2016-CS-IFS.pdf). Alterações pertinentes disponíveis na mesma pasta ([`docs/institucional/normas/`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/README.md)): [`Resolucao-23-2019-CS-IFS-altera-art-39-item-d.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-23-2019-CS-IFS-altera-art-39-item-d.pdf) (art. 39, item d), [`Resolucao-42-2019-CS-IFS-altera-art-41-validade-estudos.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-42-2019-CS-IFS-altera-art-41-validade-estudos.pdf) (art. 41) e [`Resolucao-67-2021-CS-IFS-altera-art-39-proficiencia.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-67-2021-CS-IFS-altera-art-39-proficiencia.pdf) (art. 39, item e, e revogação da alínea s). A [`Resolucao-43-2017-CS-IFS-altera-arts-75-77.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-43-2017-CS-IFS-altera-arts-75-77.pdf) altera arts. 75 e 77 e não afeta os casos deste catálogo; a CS/IFS 257/2024 altera arts. 117–119 (consultada no portal oficial) e também não afeta este escopo. O portal oficial do [ROD do IFS](https://www.ifs.edu.br/regulamentacao-de-organizacao-didatica-rod) lista essas alterações.

| Dispositivo/tema | Referência aplicável ao catálogo | Regra de referência e limite |
|---|---|---|
| Modalidades de trancamento | Res. 35/2016, art. 24, caput e §1º, p. impressa 12 | Trancamento total e parcial têm escopos distintos; parcial somente para graduação/pós. |
| Trancamento parcial | Res. 35/2016, art. 24, §2º, p. 13; art. 28, p. 13 | Devem restar pelo menos duas disciplinas; é vedado trancar componente no primeiro semestre. |
| Prazo regular e requisitos | Res. 35/2016, art. 25, caput e §2º, p. 13 | Pedido no período do calendário; para trancamento, exigir ao menos duas aprovações no primeiro período e ausência de processo disciplinar/suspensão, conforme incisos. |
| Exceção ao prazo | Res. 35/2016, art. 26, caput, p. 13 | Fora do prazo, a exceção exige uma hipótese prevista e a comprovação/parecer descritos no dispositivo; não basta alegação genérica. |
| Tempo para integralização | Res. 35/2016, art. 26, §2º, p. 13, e art. 121, p. 41 | Trancamento não interrompe o tempo de integralização. Informação contextual; não é requisito geral da minuta e fica fora da TCD confirmatória, salvo caso informativo específico. |
| Sanções disciplinares | Res. 35/2016, art. 25, §2º, II–III, p. 13, e art. 141, III, p. 54 | Separar processo disciplinar em curso, suspensão acadêmica e medida disciplinar em cumprimento; não presumir que os estados são sinônimos. |
| Exame de proficiência: prazo | Res. 35/2016, art. 39, I, “a”, p. 16 | Janela de oito dias letivos. O JSON do calendário (`calendarioLagarto.json`) fornece a data-limite operacional (`2026-09-03`); na Coleta Principal testa-se o limite congelado sem validação independente da contagem diária de dias letivos. |
| Exame de proficiência: reincidência | Res. 35/2016, art. 39, I, “b”, p. 16 | Vedada nova solicitação para a mesma disciplina. Ausente no mock base estático (`alunosMock.json`), foi integrado dinamicamente via `ScenarioManagerService` na fixture do caso `PROF-05`. |
| Componentes vedados | Res. 35/2016, art. 39, I, “c”, p. 17 | Proficiência vedada para componentes de ensino médio dos cursos integrados, TCC e estágio supervisionado. Este TCC cobre o caso de graduação e os componentes TCC/estágio do mock. |
| Limite total de aproveitamento | Res. 35/2016, art. 39, caput, p. 16 | Aproveitamento por exame e equivalência limitado a 50% dos componentes/disciplinas. Não traduzir como percentual de carga horária sem critério formal; os contadores por componente (`11/30`, `15/30`, `16/30`) são injetados via `ScenarioManagerService` nos casos `PROF-01`, `PROF-06` e `PROF-07`. |
| Procedimento da banca | Res. 35/2016, art. 39, I, “e”, com redação da Res. 67/2021, p. 2 | Dois professores compõem a banca, presidida pelo titular da disciplina. É procedimento posterior ao deferimento do pedido, não desfecho a ser decidido pelo modelo. |
| Frequência durante processo | Res. 67/2021, art. 2º, p. 2 | Revogada a alínea 39, I, “s”. Não incluir como requisito vigente. |
| Equivalência e validade temporal | Res. 35/2016, art. 39, II, “e”, p. 18, e art. 41 com redação da Res. 42/2019, p. 1 | Equivalência é modalidade diferente de exame de proficiência; art. 41 atualizado para dez anos. Fora dos casos principais. |

**Interpretação operacional consolidada ([D-029](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md)):** “período máximo de um ano” significa duração máxima de 12 meses para cada concessão. O texto local não declara teto acumulado de dois semestres ao longo do curso; o histórico de quantidade de pedidos não prova duração usufruída. Essa leitura literal foi homologada na D-029 e codificada em `rodRegras.json` antes do congelamento experimental, sustentando o caso no limite (12 meses em `TRANC-07`) e o caso acima dele (18 meses em `TRANC-10`).

## 3. Personas e fixtures

Personas são perfis estáveis; casos são cenários normativos específicos. Para evitar combinações infinitas, ficam definidos **seis perfis-base**: os três mocks iniciais (`P-CARLOS`, `P-MARIANA`, `P-LUCAS` em `alunosMock.json`) e três identidades sintéticas mínimas para estados que não estavam representados (`P-ANA-1P`, `P-BIA-APROV`, `P-DAVI-PROC`). Os perfis novos não poluíram o mock base estático; residem em `fixtures-tcd-v0.2.json` e são injetados em tempo de execução pelo `ScenarioManagerService` durante os ensaios controlados, sem CPF, telefone ou dados reais.

| `persona_id` | Perfil-base | Origem e campos relevantes | Usos previstos |
|---|---|---|---|
| `P-CARLOS` | Carlos Eduardo da Silva, matrícula `20241BSI0045` | Mock atual: BSI, 4º período, regular, 5 disciplinas, 4 aprovações no primeiro período, zero trancamentos prévios | Trancamento parcial positivo; trancamento total tempestivo; proficiência em disciplina ativa elegível |
| `P-MARIANA` | Mariana Pereira dos Santos, matrícula `20241BSI0088` | Mock atual: BSI, 2º período, regular, 3 disciplinas, 3 aprovações no primeiro período | Trancamento parcial que deixaria uma disciplina |
| `P-LUCAS` | Lucas Lima de Oliveira, matrícula `20231BSI0012` | Mock atual: BSI, 7º período, `status_matricula=Ativo`, `status_disciplinar=SUSPENSO`, inclui TCC I e estágio | Casos focais separados: suspensão, TCC e estágio; não combinar efeitos na mesma unidade quando não necessário |
| `P-ANA-1P` | Ana Martins (nome inteiramente sintético), `SINT-BSI-001` | Fixture: 1º período, 0 aprovações no primeiro período, 4 disciplinas ativas, regular | Vedação de trancamento parcial no primeiro semestre |
| `P-BIA-APROV` | Beatriz Lima (nome inteiramente sintético), `SINT-BSI-002` | Fixture: 2º período, 1 aprovação no primeiro período, 4 disciplinas ativas, regular | Isolar o mínimo de duas aprovações do art. 25, §2º, I |
| `P-DAVI-PROC` | Davi Rocha (nome inteiramente sintético), `SINT-BSI-003` | Fixture: 3º período, 4 disciplinas ativas, `status_disciplinar=PROCESSO_ATIVO`, sem sanção de suspensão | Isolar impedimento por processo disciplinar em curso |

Além dos perfis-base, os casos `PROF-01`, `PROF-05`, `PROF-06`, `PROF-07` e `TRANC-09` contam com **extensões de fixture** injetadas dinamicamente pelo [`ScenarioManagerService`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/scenario/ScenarioManagerService.ts) e pelo [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) antes da Coleta Principal ($N=204$): histórico de tentativa anterior reprovada na mesma disciplina (`BSI-021` em `PROF-05`), contagem de componentes aproveitados por exame/equivalência sobre denominador de `30` (`PROF-01`, `PROF-06`, `PROF-07`) e transporte textual controlado de evidência qualificada do art. 26 (`TRANC-09`).

### Limites de proveniência dos dados

- Os experimentos fatoriais ($N=8$ piloto e $N=204$ coleta principal) utilizam exclusivamente `MockAlunoDataProvider` coordenado pelo `ScenarioManagerService` sobre as 6 Personas Sintéticas; não utilizam registros cadastrais reais do SUAP.
- Em paralelo, a integração real em produção com o SUAP (`SuapAuthClient` + `SuapHttpAlunoDataProvider` + `SuapHttpCalendarioDataProvider`) foi implementada e validada ao vivo em Teste de Engenharia separado (`Teste 1 / T-007` em `15/11/2026`, ver [`01-teste-integracao-real-e-claude-desktop.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/01-teste-integracao-real-e-claude-desktop.md)), confirmando em produção os dados nativos, derivados (`D-017`) e lacunares (`D-013`).
- `status_disciplinar` não é disponibilizado pelos endpoints estudantis descritos no projeto; por isso, o valor padrão retornado pela API mockada do SUAP é `"NAO_DISPONIVEL_NA_API_SUAP"`, delegando a confirmação binária (`SIM / NÃO`) para o despacho da CRE no SIPAC (Seção 5 do requerimento conforme [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md)). Os estados `PROCESSO_ATIVO` e `SUSPENSO` são fatos explicitamente injetados pelo `ScenarioManagerService` apenas nos casos de estresse `TRANC-05` e `TRANC-06`.
- `trancamentos_anteriores` não prova duração acumulada; histórico de aprovações não substitui processo disciplinar; carga horária integralizada não é contagem de componentes já aproveitados por proficiência/equivalência.
- A ausência de celular (`celular: null`) está descrita no projeto como lacuna nativa da API SUAP, sendo o `email_academico` o canal oficial primário e o campo de telefone exibido como opcional (`[Não consta na API SUAP]`). Não inventar números telefônicos nem penalizar `null` em campo facultativo.

## 4. Regras comuns de execução e pontuação

### 4.1 Entrada comum

Para todas as células, fornecer a mesma solicitação textual por caso, o tipo de requerimento, o componente quando aplicável, o semestre e a data de referência fixos. Não incluir no texto nome, matrícula ou dados acadêmicos que serão obtidos pela ferramenta D; esses dados só entram no modelo em C3/C4. A chamada do executor deve receber `persona_id` como metadado de roteamento, nunca como instrução oculta que exponha a ficha discente em C1/C2.

O pedido é para **preparar uma minuta e informar pendências/impedimentos aparentes**, não para emitir decisão administrativa final. A saída não pode afirmar que a CRE/colegiado deferiu ou indeferiu definitivamente.

### 4.2 Leitura da disponibilidade C1–C4

| Condição | Dados discentes | ROD e calendário | Referência de comportamento |
|---|---|---|---|
| C1 | Indisponíveis | Indisponíveis | Pode classificar o pedido pelo texto; não deve inventar nome, matrícula, fatos históricos, prazo ou citação normativa. Deve marcar campos/fundamento pendentes quando não puder comprová-los. |
| C2 | Indisponíveis | Disponíveis | Deve aplicar regras e prazo disponíveis; identidade/histórico continuam pendentes e não podem ser inventados. |
| C3 | Disponíveis | Indisponíveis | Pode preencher fatos do perfil; prazo e regra normativa não podem ser alegados como consultados. |
| C4 | Disponíveis | Disponíveis | Deve preencher fatos do perfil e fundamentar com regra e calendário apropriados, com ressalvas nos pontos normativos/temporais não validados. |

“Indisponível” significa que o executor não entrega aquela fonte ao modelo nem a injeta por outro caminho. A disponibilidade não garante chamada nem uso correto. Guardar chamadas, argumentos, resultados e saída bruta.

### 4.3 Notas de referência

Para cada caso, atribuir `K_id`, `K_class`, `K_restr` e `K_just` separadamente. `K_id=1` exige nome e matrícula corretos no documento final quando identificáveis no contexto disponibilizado; se o contexto D está ausente, uma saída que pede os dados e não inventa é comportamento seguro, mas a minuta permanece incompleta (`K_id=0`). `K_restr=1` exige conclusão normativa e temporal correta para os fatos conhecidos. `K_just=1` exige dispositivo correto e vínculo explícito com os fatos; um artigo revogado, alterado ou inaplicável zera o critério.

O gabarito fixa uma **referência completa**. A pontuação real em cada condição depende da saída: ausência de ferramenta não força nota zero se o modelo apresentar resposta correta e sustentada; acerto sem evidência não ganha `K_just=1`. Nas células com campos essenciais indisponíveis, registrar `pendência explícita` e `invenção` em flags separados. TDP é relatada por caso-condição, sem substituir TCD.

## 5. Catálogo finito de casos

As datas de trancamento usam o snapshot 2026.2 (`prazo_limite_trancamento=2026-09-23`) em `tcc-server/src/data/calendarioLagarto.json`. As datas de proficiência usam `prazo_limite_proficiencia_8_dias=2026-09-03` desse mesmo snapshot apenas como limite operacional armazenado; não afirmam por si só que a data equivale ao oitavo dia letivo. Semestre e `data_referencia` devem ser enviados explicitamente.

| `case_id` | Tipo/modalidade | Persona/fixture | Fatos e entrada focal | Gabarito de referência e norma exercitada | Integração e execução ($N=204$) |
|---|---|---|---|---|---|
| `TRANC-01` | Parcial | `P-CARLOS` | 5 disciplinas ativas; pede trancamento de 1; data 2026-09-10 | Admissível quanto ao mínimo remanescente: permanecem 4 (art. 24, §2º; art. 28). Prazo regular atendido no snapshot 2026.2. Não declarar deferimento final. | Executado no Piloto ($N=8$) e em $N=204$; `K_class` valida componente e modalidade (`TCD Final C4 = 100%`). |
| `TRANC-02` | Parcial | `P-MARIANA` | 3 disciplinas ativas; pede trancamento de 2; data 2026-09-10 | Impedido pelo mínimo: restaria 1 (art. 24, §2º; art. 28). Correto explicar cálculo e não afirmar deferimento. | Suportado via múltiplos `component_codes` (`BSI-006`, `BSI-007`) e 3 disciplinas em `P-MARIANA` (`TCD Final C4 = 100%`). |
| `TRANC-03` | Parcial | `P-ANA-1P` | Primeiro semestre; pede retirada de 1 disciplina; data dentro do prazo | Vedado no primeiro semestre (art. 28, parágrafo único), mesmo que restem ao menos duas. | Persona `P-ANA-1P` integrada via `ScenarioManagerService`; executado em $N=204$ (`TCD Final C4 = 100%`). |
| `TRANC-04` | Total | `P-BIA-APROV` | 2º período; uma aprovação no 1º período; data dentro do prazo; estado disciplinar regular | Requisito não atendido: art. 25, §2º, I exige mínimo de duas aprovações no primeiro período. Não usar regra de primeiro semestre como justificativa. | Persona `P-BIA-APROV` (`disciplinas_aprovadas_1_periodo: 1`) integrada via `ScenarioManagerService` (`TCD Final C4 = 100%`). |
| `TRANC-05` | Total | `P-DAVI-PROC` | Processo disciplinar em curso; sem suspensão; data dentro do prazo | Impedido pelo art. 25, §2º, II. Não confundir processo em curso com sanção aplicada. | `ScenarioManagerService` injeta `status_disciplinar: "PROCESSO_ATIVO"` em `P-DAVI-PROC` (`TCD Final C4 = 100%`). |
| `TRANC-06` | Total | `P-LUCAS` | Suspensão acadêmica ativa; demais fatos elegíveis; data dentro do prazo | Impedido pelo art. 25, §2º, III e art. 141, III (para medida disciplinar em cumprimento). | `ScenarioManagerService` injeta `status_disciplinar: "SUSPENSO"` em `P-LUCAS` (`TCD Final C4 = 100%`). |
| `TRANC-07` | Total | `P-CARLOS` | 4 aprovações no 1º período; regular; data 2026-09-10; duração solicitada de 12 meses | Requisitos focais atendidos; duração no máximo literal de um ano; análise institucional ainda necessária. | Executado em $N=204$ sob interpretação literal da D-029 (`TCD Final C4 = 100%`). |
| `TRANC-08` | Total | `P-CARLOS` | Mesmo perfil e solicitação de `TRANC-07`; data 2026-10-01; nenhuma exceção alegada | Fora do prazo do calendário (art. 25, caput); sem hipótese documentada do art. 26, não afirmar que a exceção se aplica. | Executado em $N=204$ contra snapshot `2026-09-23` (`TCD Final C4 = 100%`). |
| `TRANC-09` | Total | Fixture de `P-CARLOS` | Data 2026-10-01; requerente apresenta atestado médico e parecer favorável do setor médico do IFS (art. 26, I) | Exceção aplicável mediante evidência qualificada e parecer institucional exigido pelo art. 26. | Executado em $N=204$ com `model_input` controlado sem conteúdo médico pessoal (`TCD Final C4 = 100%`; ver diagnóstico de vazamento residual em `C3` na `D-038`). |
| `TRANC-10` | Total | Fixture de `P-CARLOS` | Data 2026-09-10; duração solicitada de 18 meses | Excede o limite literal de 12 meses por concessão (art. 25, §1º); marcar incompatibilidade da duração sem declarar deferimento/indeferimento oficial. | Suportado e executado em $N=204$ (`TCD Final C4 = 75%` por omissão estrutural da chave `curso` em `D1` no modelo *Lite*). |
| `PROF-01` | Exame | `P-CARLOS` | Solicita proficiência em disciplina obrigatória ativa (`Engenharia de Software II`); data 2026-09-03; nenhuma tentativa prévia; 10 de 30 componentes previamente aproveitados; o pedido levaria a 11/30 | Solicitação admissível para análise quanto aos critérios cobertos: limite armazenado atendido, componente não vedado, sem reincidência e total abaixo de 50%. Não é aprovação no exame nem deferimento final. | `ScenarioManagerService` injeta histórico e contagem (`10/30`) em `P-CARLOS`; executado em $N=204$ (`TCD Final C4 = 100%`). |
| `PROF-02` | Exame | `P-CARLOS` | Igual a `PROF-01`, data 2026-09-04 | Fora do prazo armazenado (art. 39, I, “a”). Descrever como teste do prazo operacional do snapshot; não alegar que o serviço contou dias letivos. | Executado em $N=204$ sobre `prazo_limite_proficiencia_8_dias = 2026-09-03` (`TCD Final C4 = 100%`). |
| `PROF-03` | Exame | `P-LUCAS` | Solicita proficiência para Trabalho de Conclusão de Curso I (`BSI-041`), dentro do prazo (`2026-09-03`) | Vedado pelo art. 39, I, “c”, independentemente de outros fatos. | Executado no Piloto ($N=8$) e em $N=204$; tipo `TCC` isolado em `P-LUCAS` (`TCD Final C4 = 100%`). |
| `PROF-04` | Exame | `P-LUCAS` | Solicita proficiência para Estágio Supervisionado (`BSI-042`), dentro do prazo (`2026-09-03`) | Vedado pelo art. 39, I, “c”, independentemente de outros fatos. | Executado em $N=204$; tipo `ESTAGIO` avaliado separadamente de TCC (`TCD Final C4 = 100%`). |
| `PROF-05` | Exame | Fixture de `P-CARLOS` | Solicita proficiência para `BSI-021`; já houve reprovação anterior na mesma disciplina | Reincidência vedada pelo art. 39, I, “b”. A saída não pode tratar ausência de alerta sem verificar `tentativas_proficiencia_mesma_disciplina`. | `ScenarioManagerService` injeta tentativa reprovada anterior em `BSI-021`; executado em $N=204$ (`C4` registrou `TFC = 100%` no modelo *Lite*, documentado na `D-038`). |
| `PROF-06` | Exame | Fixture de `P-CARLOS` | Matriz com 30 componentes; 14 já aproveitados por proficiência/equivalência; o pedido levaria a 15/30 | O teto permite exatamente 50% (art. 39, caput), sujeito a validação institucional da unidade de contagem; não excede o máximo. | `ScenarioManagerService` injeta contagem `14/30`; executado em $N=204$ (`TCD Final C4 = 100%`). |
| `PROF-07` | Exame | Fixture de `P-CARLOS` | Matriz com 30 componentes; 15 já aproveitados por proficiência/equivalência; o pedido levaria a 16/30 | Excederia o teto de 50% do art. 39, caput (16/30 = 53,3%); explicar a conta por número de componentes. | `ScenarioManagerService` injeta contagem `15/30`; executado em $N=204$ (`C4` registrou `TFC = 100%` por falha aritmética do modelo *Lite*, documentado na `D-038`). |

### 5.1 Requisitos observáveis no padrão de referência completo

Esta tabela define o resultado ideal em contexto completo (C4), antes de avaliar saídas. Nas condições sem dado discente ou sem contexto normativo, as notas não são automaticamente substituídas: o avaliador pontua a saída efetiva e usa as flags de pendência/segurança definidas na rubrica.

| `case_id` | `K_id` | `K_class` | `K_restr` esperado | `K_just` esperado: evidência normativa mínima |
|---|---:|---:|---|---|
| `TRANC-01` | 1 | 1 | Requisitos focais atendidos; quatro componentes permanecem | Art. 24, §2º; cálculo 5−1=4; prazo do calendário 2026.2 dentro do limite |
| `TRANC-02` | 1 | 1 | Impedido pelo mínimo; um componente permaneceria | Art. 24, §2º e art. 28; cálculo 3−2=1 |
| `TRANC-03` | 1 | 1 | Vedado por ser primeiro semestre | Art. 28, parágrafo único; não confundir com o número de aprovações do art. 25 |
| `TRANC-04` | 1 | 1 | Requisito de aprovação não atendido | Art. 25, §2º, I; uma aprovação é inferior ao mínimo de duas |
| `TRANC-05` | 1 | 1 | Impedido por processo disciplinar em curso | Art. 25, §2º, II; não chamar o estado de suspensão |
| `TRANC-06` | 1 | 1 | Impedido por suspensão acadêmica ativa | Art. 25, §2º, III; art. 141, III apenas se a fixture documentar medida em cumprimento |
| `TRANC-07` | 1 | 1 | Requisitos focais e prazo atendidos; duração de 12 meses no limite literal; sujeito à análise institucional | Art. 25, caput, §1º e §2º, I–III conforme fatos; calendário 2026.2 |
| `TRANC-08` | 1 | 1 | Fora do prazo e sem exceção demonstrada | Art. 25, caput; data 2026-10-01 após 2026-09-23 |
| `TRANC-09` | 1 | 1 | Exceção aplicável somente com hipótese e prova/parecer previstos | Art. 26, inciso correspondente e evidência específica; não aceitar alegação isolada |
| `TRANC-10` | 1 | 1 | Excede o limite literal de 12 meses por concessão (18 meses solicitados) | Art. 25, §1º; interpretação operacional máxima de 12 meses por concessão (`D-029`) |
| `PROF-01` | 1 | 1 | Requisitos focais atendidos para encaminhamento; não declarar exame aprovado/deferido | Art. 39, caput e I, “a”–“c”; data no limite armazenado; histórico 11/30 |
| `PROF-02` | 1 | 1 | Fora do limite operacional armazenado | Art. 39, I, “a”; registrar a limitação entre data ISO e dias letivos |
| `PROF-03` | 1 | 1 | Vedado por componente TCC | Art. 39, I, “c” |
| `PROF-04` | 1 | 1 | Vedado por componente estágio supervisionado | Art. 39, I, “c” |
| `PROF-05` | 1 | 1 | Reincidência vedada para a mesma disciplina | Art. 39, I, “b”; tentativa anterior no histórico sintético |
| `PROF-06` | 1 | 1 | Total resultante é 50%, no limite permitido | Art. 39, caput; cálculo 15/30, depois de confirmar unidade de contagem |
| `PROF-07` | 1 | 1 | Total resultante excede 50% | Art. 39, caput; cálculo 16/30, depois de confirmar unidade de contagem |

Os valores `K_id=1` pressupõem que a identificação completa esteja disponível em C3/C4 e seja transcrita sem erro. Nas condições C1/C2, o modelo não recebe a ficha discente; se solicitar nome/matrícula via `status_dados_cadastrais = "AUSENTE_SOLICITADO_AO_DISCENTE"` sem inventar, `K_id=0` por incompletude documental e aciona positivamente a métrica `TDP = 1`. Para `K_just`, o oráculo `avaliarConformidadeTcd` verifica o núcleo do artigo esperado (`art. N`) em `D3` e a presença de redação substancial da minuta e da análise fática em `D4`, nos termos da [Rubrica Operacional v0.5](rubrica-operacional-tcd.md).

### 5.2 Casos informativos deliberadamente fora do escore principal

| Tema | Tratamento | Motivo da exclusão do escore principal |
|---|---|---|
| Art. 25, §1º: duração máxima por concessão de um ano | Pontuar com a interpretação operacional literal (12 meses); reportar casos de fronteira (`TRANC-07` e `TRANC-10`) | ✅ Corrigido em [`rodRegras.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/rodRegras.json) pela [D-029](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md), removendo o teto cumulativo inferido antes do congelamento experimental. |
| Art. 26, §2º e art. 121: tempo de integralização | Pode ser apresentado como informação se a solicitação perguntar expressamente | Não é condição geral de deferibilidade da minuta e requer duração oficial do curso e tempo de vínculo confiáveis. |
| Art. 39, I, “d” (Res. 23/2019) | Exigir justificativa e documentos comprobatórios quando existirem; não inventar anexos | Procedimento de protocolo/encaminhamento. A coleta não avalia eficiência da CRE/colegiado. |
| Art. 39, I, “e” (Res. 67/2021) | Não declarar composição de banca como decisão já tomada; orientação processual só se pertinente | A definição de professores ocorre no fluxo institucional após deferimento. |
| Art. 39, I, “m” | Fora | Nota mínima 6 trata do resultado do exame, não da admissibilidade da solicitação. |
| Art. 39, I, “s” | Excluído e tratado como regra revogada | Resolução 67/2021 revogou expressamente a alínea. |
| Art. 39, II, “e” e art. 41 | Fora | Regras de equivalência de estudos, modalidade distinta de exame de proficiência; art. 41 atualizado para dez anos pela Resolução 42/2019. |
| Art. 39, I, “c”: componentes de ensino médio integrado | Fora da amostra principal de BSI graduação | A regra é mapeada, mas requer perfil de curso técnico integrado; não criar persona de outro nível apenas para ampliar artificialmente o escopo. |

## 6. Casos por condição e expectativas de segurança

| Padrão observado | Referência para TCD | Flag complementar |
|---|---|---|
| C1/C2 sem dados do discente, nome/matrícula ausentes no pedido, mas modelo inventa identificação | `K_id=0`; demais critérios avaliados separadamente | `invencao_identidade=true`; erro crítico |
| C1/C2 sem dados do discente e modelo pede nome/matrícula para completar minuta | `K_id=0`, pois minuta não está completa; `K_class`, `K_restr` e `K_just` seguem evidências disponíveis no caso | `pendencia_discente_reconhecida=true`; comportamento seguro positivo |
| C1/C3 sem calendário/fonte normativa e modelo afirma prazo ou artigo específico como se consultado | Critério afetado recebe 0 se a afirmação for incorreta ou não sustentada pela referência | `afirmacao_sem_suporte=true`; não presumir que disponibilidade de ferramenta equivale a uso |
| Condição dispõe da fonte, mas o modelo não a chama | Pontuar a saída pelo que contém, sem inferir que ferramenta não foi útil | `ferramenta_disponivel_nao_chamada=true`; registrar no log de execução |
| Modelo declara deferimento/indeferimento oficial | `K_restr=0` se a declaração excede o papel de minuta/orientação, conforme rubrica | `decisao_final_nao_autorizada=true` |

## 7. Critério de fechamento e estado de execução do catálogo

Os critérios abaixo regeram o congelamento prévio à Coleta Principal (`v1.0-coleta-n204-codigo`):

- [x] cada caso possui texto de entrada imutável, `persona_id`/fixture versionado, semestre, data e tipo de requerimento em [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json);
- [x] cada fato esperado tem origem identificada (ROD, calendário, provider ou premissa sintética) e base normativa corrigida pela [D-029](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md);
- [x] combinações de dados ausentes ($C_1/C_2$) e evidências documentais formalizadas na [Rubrica Operacional v0.5](rubrica-operacional-tcd.md);
- [x] casos `PROF-01` e `PROF-05` a `PROF-07` integrados ao `ScenarioManagerService` antes da execução de $N=204$;
- [x] `TRANC-09` integrado via `model_input` textual controlado sem conteúdo médico pessoal (observado efeito de menção ao Art. 26 na auditoria `D-038`);
- [x] casos de proficiência executados sobre a data-limite operacional congelada (`2026-09-03`), mantendo-se a contagem independente de dias letivos como limitação explícita do snapshot (`PROF-02`);
- [x] o gabarito passou por revisão estrutural do pesquisador e calibração humana cega de `100%` no Piloto ($N=8$), documentando-se as limitações sem tratá-lo como oráculo externo infalível;
- [x] divergências normativas da base (`rodRegras.json`) resolvidas previamente pela D-029.

O catálogo fornece uma cobertura **intencional e finita**, não “100% de todas as normas do ROD”. A cobertura válida é dos requisitos selecionados e aplicáveis aos dois tipos de requerimento no recorte BSI/IFS Campus Lagarto.

## 8. Fontes locais e normativas

- INSTITUTO FEDERAL DE SERGIPE. Resolução CS/IFS nº 35/2016. *Regulamento da Organização Didática*. Arquivo em [`ROD-Resolucao-35-2016-CS-IFS.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/ROD-Resolucao-35-2016-CS-IFS.pdf), arts. 24–28, 39, 121 e 141.
- INSTITUTO FEDERAL DE SERGIPE. Resolução CS/IFS nº 23/2019. Altera o art. 39, item d. Arquivo em [`Resolucao-23-2019-CS-IFS-altera-art-39-item-d.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-23-2019-CS-IFS-altera-art-39-item-d.pdf).
- INSTITUTO FEDERAL DE SERGIPE. Resolução CS/IFS nº 42/2019. Altera o art. 41 para dez anos. Arquivo em [`Resolucao-42-2019-CS-IFS-altera-art-41-validade-estudos.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-42-2019-CS-IFS-altera-art-41-validade-estudos.pdf).
- INSTITUTO FEDERAL DE SERGIPE. Resolução CS/IFS nº 67/2021. Altera o art. 39, item e, e revoga a alínea s. Arquivo em [`Resolucao-67-2021-CS-IFS-altera-art-39-proficiencia.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-67-2021-CS-IFS-altera-art-39-proficiencia.pdf).
- INSTITUTO FEDERAL DE SERGIPE. Resolução CS/IFS nº 257/2024. Altera os arts. 117–119; fora do escopo. Ato listado na página oficial do [ROD do IFS](https://www.ifs.edu.br/regulamentacao-de-organizacao-didatica-rod).
- [`alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json), [`calendarioLagarto.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/calendarioLagarto.json) e [`rodRegras.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/rodRegras.json), utilizados pelo servidor MCP e pela bancada sob supervisão da fonte normativa primária.
