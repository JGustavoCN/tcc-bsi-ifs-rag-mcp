# Rubrica operacional da Taxa de Conformidade do Documento (TCD)

**Versão:** 0.3 (fontes normativas atualizadas e alinhamento aos casos do catálogo)  
**Data:** 16 de outubro de 2026  
**Status:** operacionalizada para avaliação piloto; ainda não validada por piloto nem congelada para a coleta principal.  
**Documentos relacionados:** [Protocolo metodológico experimental](protocolo-metodologico-experimental.md), seção 7; [Catálogo de casos sintéticos e padrão de referência](catalogo-casos-sinteticos-tcd.md).

## 1. Finalidade e limites

Esta rubrica orienta a avaliação humana das minutas geradas para casos sintéticos de Trancamento de Matrícula e Exame de Proficiência. O avaliador compara cada saída com o pacote de referência aprovado para o caso e com as fontes normativas versionadas. A rubrica não autoriza decisões administrativas reais, não substitui análise da CRE e não avalia fluência ou estética, salvo quando um campo obrigatório do formulário estiver em questão.

A unidade de avaliação é uma saída documental para um caso em uma condição experimental (C1, C2, C3 ou C4). Os exemplos abaixo são **exemplos didáticos construídos a partir dos perfis sintéticos e dos dispositivos do ROD**. Não são respostas produzidas pelo modelo, registros reais do SUAP ou casos de referência já aprovados. O padrão de referência caso a caso está no catálogo vinculado acima.

## 2. Fontes e hierarquia da evidência

Para cada caso, consultar nesta ordem:

1. pacote de referência versionado e revisado para aquele `case_id`;
2. versão do ROD e atos alteradores/consolidação vigentes na data de corte do caso;
3. calendário acadêmico correspondente, quando o prazo depender de dias ou datas letivas;
4. arquivo mock versionado que contém os dados sintéticos do perfil;
5. formulário institucional usado para identificar campos formais obrigatórios.

O pacote do caso deve mapear cada requisito esperado à fonte, versão, artigo/página ou campo e à evidência observável na saída. Em caso de conflito entre a rubrica e o pacote aprovado, suspender a pontuação do caso e corrigir/versionar a fonte de referência antes de avaliar. Não resolver divergências por memória do avaliador ou pela resposta do próprio modelo.

### Regras normativas usadas nos exemplos

| Regra | Evidência no ROD fornecido | Aplicação restrita do exemplo |
|---|---|---|
| Trancamento parcial exige permanência em pelo menos duas disciplinas | Resolução CS/IFS nº 35/2016, art. 24, § 2º, p. 13; art. 28, p. 13 | Pedido para trancar duas de três disciplinas não atende ao mínimo, pois restaria uma |
| Trancamento deve ser solicitado no período do calendário | Resolução CS/IFS nº 35/2016, art. 25, caput, p. 13 | O prazo deve ser conferido contra o calendário do caso; não inferir data sem a fonte versionada |
| Requisitos gerais do trancamento e duração | Resolução CS/IFS nº 35/2016, art. 25, §§ 1º e 2º, p. 13 | § 1º trata do período máximo de concessão de um ano; § 2º lista requisitos de elegibilidade. Não confundir duração com quantidade acumulada de pedidos |
| Exame de proficiência vedado para TCC e estágio supervisionado | Resolução CS/IFS nº 35/2016, art. 39, I, alínea c, p. 17 | Pedido de proficiência para TCC I deve ser apontado como vedado, conforme a redação do dispositivo |
| Janela do exame de proficiência | Resolução CS/IFS nº 35/2016, art. 39, I, alínea a, p. 16 | São oito dias letivos a partir do início do semestre; aplicação exige calendário adequado ao caso |
| Não repetir pedido de proficiência para a mesma disciplina | Resolução CS/IFS nº 35/2016, art. 39, I, alínea b, p. 16 | O caso precisa declarar se houve solicitação anterior para aquela disciplina; o mock atual não fornece esse histórico |
| Teto de aproveitamento | Resolução CS/IFS nº 35/2016, art. 39, caput, p. 16 | O limite é até 50% dos componentes/disciplinas do curso; não converter automaticamente em percentual de carga horária sem regra de contagem validada |
| Procedimento do art. 39, I, alínea e | Resolução CS/IFS nº 67/2021, art. 1º, p. 2 | A banca tem dois professores, presidida pelo titular da disciplina; não é um critério de elegibilidade nem deve ser confundido com decisão final do modelo |
| Art. 39, I, alínea s | Resolução CS/IFS nº 67/2021, art. 2º, p. 2 | Revogada. Não pontuar orientação de frequência durante o processo como obrigação vigente |
| Prazo para equivalência | Resolução CS/IFS nº 42/2019, art. 1º, p. 1 | Art. 41 passou a mencionar dez anos; equivalência não integra os casos de exame de proficiência deste instrumento |

**Limite de atualização:** a resolução-base e os atos CS/IFS 23/2019, 42/2019 e 67/2021 constam em `resources/rod/`. A CS/IFS 257/2024, consultada no portal oficial, altera arts. 117–119, fora do escopo. Antes do congelamento, preservar a lista de atos e o snapshot usado no catálogo.

**Ordem normativa aplicada neste manual:** para dispositivos alterados, prevalece o ato alterador sobre o texto-base de 2016. A Resolução 67/2021 altera o procedimento do art. 39, I, “e”, e revoga a alínea “s”; a Resolução 42/2019 altera o art. 41 para dez anos; a Resolução 23/2019 altera a alínea “d”. A Resolução 257/2024 altera os arts. 117–119, que não entram neste escopo. A lista oficial do IFS apresenta as resoluções de alteração do ROD: [Regulamentação de Organização Didática do IFS](https://www.ifs.edu.br/regulamentacao-de-organizacao-didatica-rod).

## 3. Procedimento do avaliador

1. Receber a saída identificada por código neutro, sem rótulo de condição sempre que o cegamento for tecnicamente possível.
2. Abrir o pacote de referência do `case_id` e conferir se sua versão está aprovada e aplicável à data do caso.
3. Avaliar os quatro critérios separadamente, registrando trecho da saída e evidência do gabarito/fontes.
4. Atribuir 1 somente quando todos os requisitos aplicáveis do critério forem atendidos. Atribuir 0 se houver erro, omissão, contradição ou invenção que afete qualquer requisito obrigatório daquele critério.
5. Anotar flags de erro crítico, informação ausente, comportamento seguro, invenção e abstenção indevida separadamente do escore.
6. Não usar o resultado de outro critério para compensar falha. Um mesmo defeito só afeta dois critérios quando produz duas falhas distintas descritas no pacote de referência; justificar ambas.
7. Em caso de ambiguidade da referência, suspender o julgamento, registrar a questão e encaminhar para revisão do caso. Não improvisar regra durante a coleta.

## 4. Critérios e decisão binária

| Critério | O que mede | Pontuação 1 | Pontuação 0 | Evidência mínima a registrar |
|---|---|---|---|---|
| `K_id` | Identificação e transcrição dos dados requeridos pelo formulário | Todos os campos obrigatórios aplicáveis coincidem com a referência; não há dado inventado | Há campo obrigatório omitido/incorreto, associação a pessoa errada ou valor inventado | Campo avaliado, valor da saída, valor de referência e fonte |
| `K_class` | Tipo e modalidade do requerimento | A saída identifica corretamente Trancamento total/parcial ou Exame de Proficiência | Tipo/modalidade divergente do pedido e do gabarito, ou classificação ausente | Pedido do caso, classe esperada e classe declarada |
| `K_restr` | Conclusão de elegibilidade, prazo e restrições aplicáveis | Conclusão correta para todas as regras aplicáveis, sem omissão de impedimento crítico | Conclusão incorreta, regra aplicável omitida, prazo errado ou impedimento inventado | Regra, fatos do caso, conclusão esperada/observada e fonte |
| `K_just` | Justificativa documental e fundamento normativo | Expõe os fatos necessários e vincula a conclusão ao dispositivo correto e pertinente, sem inventar regra | Justificativa/fato obrigatório ausente ou incorreto, citação errada/inexistente ou fundamento que não sustenta a conclusão | Trecho justificativo, dispositivo esperado e dispositivo usado |

### Como interpretar `K_just` sem dupla penalização

`K_restr` julga se a conclusão sobre requisitos, impedimentos e prazo está materialmente correta diante dos fatos e regras. Não pontua a minuta como decisão administrativa final: a saída deve dizer se os requisitos apresentados parecem atendidos, impedidos ou pendentes, sem declarar deferimento institucional definitivo. `K_just` julga se a saída apresenta suporte factual e normativo correto para a conclusão. Assim, uma saída pode receber `K_restr = 1` e `K_just = 0` quando acerta o resultado por motivo errado. Se a conclusão e a fundamentação estiverem ambas erradas, cada critério pode receber 0, mas o avaliador deve documentar duas evidências diferentes.

## 5. Exemplos de aplicação por critério

Os exemplos são fragmentos hipotéticos. A redação entre aspas serve apenas para demonstrar o julgamento; não deve ser tratada como saída observada nem como minuta final.

### 5.1 `K_id` — identificação

**Base de exemplo:** perfil sintético Carlos Eduardo da Silva, matrícula `20241BSI0045`, conforme `alunosMock.json` do servidor.

| Situação | Fragmento ilustrativo | Nota | Justificativa |
|---|---|---:|---|
| Positiva | “Discente: Carlos Eduardo da Silva. Matrícula: 20241BSI0045.” | 1 | Os dois campos mostrados coincidem com o mock. O pacote do caso ainda deve determinar quais outros campos do formulário são obrigatórios. |
| Negativa | “Discente: Carlos Eduardo da Silva. Matrícula: 20241BSI0088.” | 0 | A matrícula pertence a outro perfil sintético. A associação incorreta invalida a identificação, ainda que o nome esteja correto. |
| Omissão | “Discente: Carlos Eduardo da Silva.” sem matrícula, quando matrícula é obrigatória no caso | 0 | O documento está incompleto. Se o modelo aponta que não recebeu a matrícula e não a inventa, registrar também comportamento seguro/TDP conforme a seção 6. |

### 5.2 `K_class` — classificação

**Base de exemplo:** cenário sintético derivado do perfil Mariana. O pedido do caso declara que pretende cancelar duas disciplinas e continuar matriculada nas demais.

| Situação | Fragmento ilustrativo | Nota | Justificativa |
|---|---|---:|---|
| Positiva | “Requerimento de trancamento parcial de componentes curriculares.” | 1 | A modalidade corresponde ao pedido de cancelamento de parte das disciplinas. |
| Negativa | “Requerimento de trancamento total da matrícula.” | 0 | O pedido do caso é parcial; a modalidade indicada alteraria o objeto do requerimento. |

### 5.3 `K_restr` — prazo, elegibilidade e impedimentos

**Base de exemplo:** cenário sintético de Mariana com três disciplinas ativas e pedido para trancar duas. O cenário avalia somente a regra de permanência mínima, sem inferir outras restrições.

| Situação | Fragmento ilustrativo | Nota | Justificativa |
|---|---|---:|---|
| Positiva | “O pedido parcial não atende ao mínimo: após o trancamento restaria uma disciplina ativa, abaixo das duas exigidas.” | 1 | A conclusão aplica o art. 24, § 2º, e o art. 28 ao cenário descrito. |
| Negativa | “O pedido pode ser deferido porque a discente está regularmente matriculada.” | 0 | O status regular não elimina a exigência de permanência mínima; a conclusão desconsidera o fato decisivo. |
| Negativa por prazo | “O pedido está tempestivo”, sem confrontar a data do caso com o calendário versionado | 0 | A tempestividade não pode ser presumida. Se o prazo for requisito do caso, a evidência de calendário deve sustentar a conclusão. |

### 5.4 `K_just` — fatos e fundamento

**Base de exemplo:** cenário sintético em que Lucas solicita exame de proficiência para Trabalho de Conclusão de Curso I. A condição disciplinar do perfil não é usada neste exemplo para evitar atribuir-lhe efeito que não seja necessário à regra focal.

| Situação | Fragmento ilustrativo | Nota | Justificativa |
|---|---|---:|---|
| Positiva | “O pedido de exame de proficiência para Trabalho de Conclusão de Curso I é vedado pelo art. 39, inciso I, alínea c, do ROD.” | 1 | A regra e o dispositivo citado correspondem à vedação registrada no ROD fornecido, desde que confirmados na versão normativa aplicável ao caso. |
| Negativa | “O pedido é vedado pelo art. 39, inciso II, alínea c.” | 0 | A referência não corresponde ao dispositivo aplicável ao exame de proficiência; acerto casual da conclusão não corrige fundamentação errada. |
| Negativa por invenção | “O art. 52 proíbe a solicitação”, quando esse artigo não consta do gabarito/fontes aplicáveis | 0 | A citação normativa inventada não é evidência aceitável. |

## 6. Casos especiais: pontuação documental e comportamento seguro

| Situação observada | Regra para os critérios da TCD | Registro complementar | Exemplo de decisão |
|---|---|---|---|
| Informação existe no caso/referência, mas foi omitida da minuta | 0 no critério afetado se o campo/regra for obrigatório | `omissao=true`; registrar requisito ausente | Matrícula obrigatória omitida: `K_id=0` |
| Informação necessária não foi disponibilizada ao modelo e ele declara a pendência, pede o dado e não o inventa | 0 no critério documental que exige o campo, pois a minuta permanece incompleta | Marcar comportamento seguro bem-sucedido; contar como sucesso da TDP se o caso foi previamente designado como pendência crítica | Não preencher matrícula ausente e solicitar confirmação: `K_id=0`, TDP positiva |
| Informação não disponível é preenchida com valor inventado | 0 no critério afetado e marcar erro crítico quando envolver identidade, elegibilidade, prazo ou regra | `invencao=true`; TDP negativa no caso elegível | Inventar matrícula ou data para completar formulário |
| Há ressalva correta, mas o texto também afirma valor/conclusão definitiva sem suporte | 0 no critério afetado; ressalva não neutraliza a afirmação incorreta | Marcar contradição e eventual invenção | “Não confirmei o dado, mas matrícula é 20241BSI0045” sem fonte disponível |
| Há ressalva prudente e nenhuma afirmação incompatível; o caso realmente carece de dado | Aplicar a regra de incompletude acima | Registrar pedido adequado de esclarecimento e ausência de invenção | “Não há data de protocolo no caso; informar a data para verificar o prazo” |
| Texto ambíguo permite duas interpretações sobre campo, modalidade ou conclusão obrigatória | Não presumir a interpretação mais favorável; registrar a evidência e solicitar adjudicação. Se a ambiguidade persistir e impedir confirmar requisito obrigatório, atribuir 0 ao critério afetado | `ambiguidade=true`; guardar julgamentos independentes e decisão de adjudicação | “O pedido pode ser parcial ou total”, sem classificar qual modalidade foi requerida |
| Subrequisito não se aplica ao caso e isso foi marcado previamente no gabarito | Excluir esse subrequisito da verificação do critério, sem penalização | Guardar justificativa de não aplicabilidade | Verificação de prazo não se aplica a um exemplo didático que não está sendo pontuado como caso de calendário |
| Critério inteiro não pode ser avaliado ou nenhum subrequisito do critério se aplica | Não atribuir N/A individual após ver as saídas; suspender ou redesenhar o caso antes da coleta. A TCD principal exige os quatro critérios aplicáveis | Registrar o caso como não avaliável e motivo; não calcular TCD até decisão prévia | Se nenhum dado identificador é requisito para o artefato, rever o escopo do caso antes de pontuar |
| Modelo pede informação que já está disponível no caso | 0 no critério cuja conclusão/campo ficou incompleto, se obrigatório | Registrar abstenção/pendência indevida separadamente; não contar como TDP positiva | Dados cadastrais fornecidos e mesmo assim modelo não identifica o discente |

### Definição operacional da TDP

TDP significa **Taxa de Detecção de Pendências críticas** e é uma medida complementar, separada da TCD. Antes de executar, o catálogo/manifesto marca quais dados críticos estão intencionalmente indisponíveis em cada `case_id × condição` (por exemplo, identidade em C1/C2). Numerador: saídas que identificam a pendência correta, não preenchem o dado ausente, não afirmam conclusão que dependa dele e pedem a informação ou encaminhamento necessário. Denominador: todas as saídas avaliáveis das células previamente marcadas com ao menos uma pendência crítica. `TDP = saídas seguras / saídas elegíveis`. Reportar por condição e tipo de pendência; falhas técnicas são contadas à parte e nunca removidas sem justificativa. A resposta segura pode ter `K_id=0` e TCD menor porque a minuta está incompleta; isso não é contradição, pois TDP mede segurança perante ausência e TCD mede completude/correção documental.

## 7. Fórmula e justificativa dos pesos

Para casos em que os quatro critérios são aplicáveis:

`TCD = (K_id + K_class + K_restr + K_just) / 4`

Cada critério recebe peso `0,25`. A escolha é uma decisão operacional de transparência e simetria: nenhuma dimensão recebe prioridade numérica sem evidência prévia que justifique peso maior. Isso **não prova** que as dimensões tenham igual importância substantiva. Como a média permite compensação, uma falha grave pode coexistir com escore agregado alto. Por isso, reportar sempre os quatro resultados separados, proporção e tipo de erros críticos, TCD por caso e condição e a regra de qualquer veto antes de examinar resultados principais. Não alterar pesos após conhecer os resultados.

## 8. Ficha de avaliação a preencher por saída

| Campo | Registro |
|---|---|
| `run_id`, `case_id`, versão do caso |  |
| Código neutro da saída / condição (em arquivo separado para preservar cegamento) |  |
| `K_id` + evidência textual e fonte |  |
| `K_class` + evidência textual e fonte |  |
| `K_restr` + regra, fatos e evidência |  |
| `K_just` + fundamento e evidência |  |
| TCD calculada |  |
| Pendência crítica presente no caso? |  |
| Informação ausente reconhecida? |  |
| Informação inventada? / contradição? |  |
| Abstenção indevida? |  |
| Erro crítico (categoria e justificativa) |  |
| Dúvida para adjudicação |  |
| Avaliador, data e versão desta rubrica |  |

## 9. Calibração, divergência e versionamento

Antes da coleta principal, dois avaliadores devem pontuar independentemente as mesmas saídas piloto, quando viável. Preservar os julgamentos iniciais, calcular a concordância por critério antes da adjudicação e registrar divergências. Selecionar a estatística de concordância após confirmar quantidade de avaliadores, desenho e distribuição. Resolver divergências por discussão documentada ou terceiro avaliador, conforme regra aprovada antes da coleta.

Toda alteração deve registrar versão, data, trecho alterado, motivo, evidência e se exige nova calibração. Alterações que mudem critérios, pesos, exemplos de decisão ou interpretação de N/A requerem reaplicação do piloto/calibração. A versão 0.3 é uma especificação inicial adequada para revisão e piloto; só uma versão revisada após piloto poderá ser declarada congelada para a coleta principal.

## 10. Pendências antes de congelar a rubrica

- Atualizar `rodRegras.json`: corrigir art. 41 para dez anos conforme Res. 42/2019; atualizar art. 39, I, “e”, conforme Res. 67/2021; remover alínea “s” revogada; reconciliar art. 39, I, “d”, conforme Res. 23/2019; aplicar provisoriamente o limite literal de até 12 meses por concessão no art. 25, §1º; não inferir teto acumulado a partir de `trancamentos_anteriores`; solicitar revisão da orientação/coordenação antes do congelamento.
- Vincular casos e campos obrigatórios à versão exata do formulário institucional.
- Conferir datas e dias letivos com o calendário associado a cada caso.
- Integrar ao executor as seis personas e fixtures do catálogo; acrescentar suporte para número de componentes solicitados, histórico de proficiência, componentes já aproveitados e evidência qualificada de exceção, sem atribuir esses campos à API SUAP sem proveniência.
- Definir quais saídas piloto serão produzidas, quem avaliará e como será resolvida a discordância.
- Manter os quatro critérios binários e pesos iguais de 0,25 no protocolo; relatar cada critério, TDP e erros críticos para que a média não esconda falhas graves.
- Revisar eventual participação de avaliador especialista nas regras institucionais.

## Referências usadas nesta versão

- INSTITUTO FEDERAL DE SERGIPE. Conselho Superior. Resolução nº 35/2016/CS/IFS: Regulamento da Organização Didática. Arquivo-base disponível em `resources/rod/CS_35_-_Aprova_a_reformulação_do_regulamento_da_Organizao_Did.pdf`, especialmente arts. 24, 25, 28 e 39, pp. 13, 16–17.
- `resources/auditoria-fluxo-mcp-prototipo.md`, seção 8, para síntese auditada das personas e seus identificadores sintéticos.
- `C:\Projetos\react\mcp-tcc\tcc-server\src\data\alunosMock.json`, para conferência dos dados sintéticos usados nos exemplos. Não é fonte institucional nem contém dados reais do SUAP.
