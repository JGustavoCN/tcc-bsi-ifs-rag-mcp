# D-018 — Estratégia de Dados do Calendário Acadêmico via Base Mock Canônica e Ergonomia Cognitiva para o Agente IA

**Status:** ✅ Adotada  
**Data Inicial:** 23/09/2026 | **Consolidação TCD:** Outubro de 2026  
**Contexto Metodológico:** Fase 3 — Implementação do Servidor MCP Oficial (`tcc-server`) / Validação Normativa e Temporal de Requerimentos  
**Componentes Afetados:** `src/data/calendarioLagarto.json`, `src/types/calendario.ts`, `src/services/calendario/ICalendarioDataProvider.ts`, `src/services/calendario/MockCalendarioDataProvider.ts`, `src/services/calendario/calendarioProviderFactory.ts`, `index.ts`

---

## 1. Contexto e Motivação Científica

O escopo prioritário de validação normativa do Trabalho de Conclusão de Curso (TCC) abrange dois atos acadêmicos centrais regulados pelo Regulamento da Organização Didática (ROD - Resolução nº 35/2016/CS/IFS):
1. **Trancamento de Matrícula (Arts. 24 a 28 do ROD):** O Art. 25, caput e §1º estipula que o trancamento fica estritamente condicionado ao **prazo limite fixado no Calendário Acadêmico** de cada campus.
2. **Requerimento de Aproveitamento de Estudos / Exame de Proficiência (Arts. 39 a 41 do ROD):** O Art. 39, I, alínea 'a' estabelece que a solicitação deve ser formalmente protocolada no prazo improrrogável de **até 8 (oito) dias letivos**, contados a partir do início das aulas do período letivo fixado no Calendário Acadêmico.

No início da pesquisa (agosto/2026), a API do SUAP não fornecia rotas públicas para o calendário acadêmico, o que motivou o levantamento técnico [**`L-002`**](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md) voltado à viabilidade de *web scraping* do portal público `calendario.ifs.edu.br`.

Durante os ensaios práticos e a evolução do ecossistema de software do IFS, vivenciou-se uma transição estrutural decisiva que redefiniu tanto o levantamento empírico de dados quanto a arquitetura de execução do assistente.

---

## 2. Histórico de Revisões e a Virada Metodológica (Outubro de 2026)

Em conformidade com a postura metodológica da **Pesquisa Aplicada e Experimental** e as diretrizes de governança do [`AGENTS.md`](file:///c:/Projetos/react/mcp-tcc/AGENTS.md), este documento registra a trilha evolutiva da decisão:

### 2.1. O Problema das Soluções de Contorno (*Web Scraping*)
Durante o planejamento inicial, a dependência do portal externo `calendario.ifs.edu.br` evidenciou vulnerabilidades operacionais graves:
* **Instabilidade Operacional e Quedas do Portal:** O portal público do calendário **ficou fora do ar (*down*) diversas vezes** durante as sessões de desenvolvimento e testes. Depender de requisições web contra páginas HTML externas sujeitas a instabilidade inviabilizaria demonstrações perante a banca examinadora e geraria falhas de rede (*timeouts*) inaceitáveis.
* **Complexidade Acidental:** Manter coletores de seletores HTML ocultos (`.evento-para-edicao-hidden-json`) para resolver um requisito institucional de dados oficiais representava uma solução frágil e desnecessária.

### 2.2. O Levantamento Empírico da Rota Nativa SUAP (L-001)
Em outubro de 2026, com a atualização da especificação da API SUAP (OpenAPI 3.1 catalogada em [L-001](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/aulas-e-rotina/horarios-e-turmas/meu-calendario-academico.md)), constatou-se a publicação da rota nativa:
$$\text{GET } \texttt{/api/ensino/meu-calendario-academico/\{ano\}/\{periodo\_letivo\}/}$$

Essa rota permitiu mapear com exatidão a verdade do domínio institucional:
* Semestre 2026.1 (ID 108): Aulas de `09/03/2026` a `21/07/2026`; Trancamento até `08/04/2026`; Certificação/Proficiência até `19/03/2026`.
* Semestre 2026.2 (ID 138): Aulas de `24/08/2026` a `13/01/2027`; Trancamento até `23/09/2026`; Certificação até `03/09/2026`.

### 2.3. Execução Experimental: Por que NÃO ter Cliente HTTP em Runtime?
Embora a API SUAP tenha servido para o **levantamento e validação de requisitos de domínio**, o servidor MCP do experimento científico **não deve realizar requisições HTTP ativas em tempo de execução**.
* **Isolamento e Reprodutibilidade Científica (RE-01 e RE-02):** A avaliação comparativa perante a banca examinadora exige que os cenários de teste operem sobre variáveis rigorosamente controladas, sem flutuações de latência de rede, quedas de servidores governamentais ou dependência de chaves de API ativas.
* **Consolidação em Base Mock Canônica:** Toda a simulação temporal reside de forma canônica e estruturada em [`tcc-server/src/data/calendarioLagarto.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/calendarioLagarto.json), espelhando com fidelidade absoluta as datas e IDs da instituição, sem necessidade de arquivos dispersos de dump cru no diretório `src/data/`.

### 2.4. Tabela Comparativa da Evolução da Decisão

| Dimensão | Versão Original (23/09/2026) | Versão Intermediária (05/10/2026) | Versão Canônica Adotada (07/10/2026) |
| :--- | :--- | :--- | :--- |
| **Origem do Mapeamento** | Scraping do portal público | API REST SUAP | API REST SUAP (Levantamento L-001 / L-002) |
| **Execução em Runtime** | Crawler HTML síncrono | Cliente HTTP com Token Bearer | **Mock Estruturado Canônico (`calendarioLagarto.json`)** |
| **Organização do `src/data/`** | Arquivo manual com dados estimados | Dumps soltos de JSON cru da API | **Base única e consolidada (`calendarioLagarto.json`)** |
| **Ergonomia para a IA** | Parâmetros obrigatórios | Parâmetros rígidos | **Parâmetros 100% opcionais + inferência de vigência** |
| **Tratamento de Prazos** | Cálculo heurístico | Auditoria pontual | **Quadro sinóptico consolidado (`prazos_semestre`)** |

### 2.5. Dualidade Experimental vs. Demonstração ao Vivo (`SuapHttpCalendarioDataProvider` — Novembro/2026)
Na Etapa 4.5, mantendo a regra inegociável de operação 100% offline/determinística para a bancada científica da TCD (`CALENDARIO_DATA_SOURCE=mock` via `MockCalendarioDataProvider`), implementou-se também a contraparte de produção [`SuapHttpCalendarioDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/calendario/SuapHttpCalendarioDataProvider.ts) (ativada sob demanda via `CALENDARIO_DATA_SOURCE=suap` / `npm run serve:suap`). A implementação real consome `/api/ensino/meu-calendario-academico/{ano}/{periodo_letivo}/` via `SuapAuthClient`, converte as datas brasileiras `DD/MM/YYYY` para ISO 8601 e reutiliza o mesmo motor de cálculo determinístico ([`calendarioPrazoHelper.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/calendario/calendarioPrazoHelper.ts)), tendo sido validada ao vivo em **273 ms** para o semestre `2026.2` (ID `138`, prazos `2026-09-23` e `2026-09-03`).

---

## 3. Ergonomia Cognitiva da Ferramenta MCP (`consultar-calendario-academico`)

A interface da ferramenta MCP foi projetada visando minimizar o atrito cognitivo e maximizar a autonomia do Agente IA durante o diálogo com o estudante:

### 3.1. Parâmetros de Entrada Flexíveis (`ConsultarCalendarioInputSchema`)
* **Chamada sem Parâmetros (`{}`):** O Agente IA pode invocar a ferramenta sem fornecer nenhum parâmetro. A ferramenta identifica automaticamente o período letivo vigente (`2026.2`) e retorna a análise de prazos e o panorama geral.
* **Tolerância a Formatos de Período:** O Agente pode informar tanto o campo textual `semestre: "2026.2"` quanto a divisão numérica nativa `ano: 2026` e `periodo_letivo: 2`.
* **Filtro de Tipo de Requerimento:** O parâmetro `tipo_requerimento` aceita `"TRANCAMENTO"`, `"PROFICIENCIA"` ou `"GERAL"` (padrão).
* **Simulação Temporal (`data_referencia`):** Permite injetar uma data de protocolo no formato `YYYY-MM-DD` (ex: `"2026-09-10"` para validar o caso tempestivo no semestre `2026.2` cujo limite é `2026-09-23`, ou `"2026-10-01"` para validar intempestividade; ou `"2026-09-03"` para o 8º dia letivo de proficiência e `"2026-09-04"` para intempestividade). Se omitida, adota a data vigente ou a referência de demonstração do cenário.

### 3.2. Estrutura dos Dados de Retorno (`ConsultarCalendarioOutputSchema`)
O Agente IA recebe em uma única invocação:
1. **Parecer Imediato de Tempestividade:**
   * `dentro_do_prazo` (booleano);
   * `dias_restantes_ou_atraso` (positivo = dias restantes; negativo = dias de atraso);
   * `prazo_requerimento` (data ISO limite do ato);
   * `dispositivo_rod_aplicavel` (citação formal do artigo do ROD: Art. 25, §1º ou Art. 39, I, 'a');
   * `mensagem` (resumo em linguagem natural fundamentado para subsidiar o parecer discente).
2. **Quadro Sinóptico de Prazos do Período (`prazos_semestre`):**
   * Prazos limites tanto de trancamento quanto de proficiência;
   * Vigência da 1ª e 2ª etapas avaliativas;
   * Período oficial de aplicação de exames finais.
   * *Benefício:* O Agente não precisa encadear chamadas de ferramentas (*tool chaining*) caso o discente faça perguntas complementares sobre outros marcos do calendário.

---

## 4. Auditoria de Domínio e "Dado Mágico Zero"

A auditoria entre as normas do ROD e a base de dados consolidada estabelece:

1. **Trancamento de Matrícula (Art. 25, caput e §1º do ROD):**
   * O Art. 25 estipula que o requerimento deve ser formalizado no prazo fixado no calendário acadêmico.
   * O calendário oficial fixa `08/04/2026` em 2026.1 (exatos 30 dias corridos a contar do início das aulas em 09/03/2026).
   * **Conclusão:** Dado nativo, determinístico e auditável.
2. **Exame de Proficiência / Aproveitamento de Estudos (Art. 39, I, 'a' do ROD):**
   * O Art. 39, I, 'a' estipula prazo de até 8 dias letivos do início do semestre.
   * A instituição delimita institucionalmente como "Certificação de Conhecimento" até `19/03/2026` em 2026.1.
   * **Conclusão:** Mapeado no schema com fundamentação explícita do dispositivo regimental.
3. **Exclusão de `dias_letivos_total`:**
   * Constatou-se que a quantidade total de dias letivos do semestre não é parâmetro de deferimento nem de Trancamento nem de Proficiência. Em respeito ao "Dado Mágico Zero", o campo foi expurgado dos tipos TypeScript e do JSON de dados.

---

## 5. Decisão Adotada e Consolidação com o Gerenciador de Cenário

1. **Adotar Base Mock Canônica:** O componente `tcc-server` opera exclusivamente sobre o arquivo estruturado [`tcc-server/src/data/calendarioLagarto.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/calendarioLagarto.json), alimentando o `MockCalendarioDataProvider`.
2. **Eliminar Requisições HTTP em Runtime:** Nenhum cliente de rede ou dependência de API externa é acionado durante a execução do servidor MCP.
3. **Limpeza do Diretório `src/data/`:** A pasta `src/data/` mantém unicamente as bases de simulação do sistema (`alunosMock.json`, `calendarioLagarto.json` e `rodRegras.json`), tendo sido removidos os dumps de JSON cru.
4. **Ergonomia Cognitiva Integral:** Disponibilizar na ferramenta `consultar-calendario-academico` a interface com parâmetros 100% opcionais, resolução automática de período vigente e entrega do quadro consolidado `prazos_semestre`.
5. **Integração com o Gerenciador de Cenário da TCD ([D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md) e [D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)):** No benchmark automatizado, o `ScenarioManagerService` injeta a `data_referencia` específica de cada caso (ex.: `"2026-09-10"` para o caso tempestivo `TRANC-01` e `"2026-10-01"` para o caso intempestivo `TRANC-08`), garantindo que o cálculo de tempestividade perante o semestre `2026.2` seja 100% determinístico e independente do relógio do sistema operacional.

---

## 6. Impacto Metodológico no TCC

* **Reprodutibilidade e Blindagem Experimental:** O assistente executa de forma 100% offline, determinística e com tempos de resposta sub-50ms, garantindo estabilidade irrestrita durante apresentações à banca examinadora e coletas quantitativas.
* **Transparência Científica:** Documenta a jornada evolutiva da pesquisa: identificação da lacuna de dados -> análise de viabilidade de scraping -> confronto com instabilidades reais -> levantamento dos endpoints oficiais do SUAP (L-001/L-002) -> consolidação do modelo conceitual em mock canônico com foco na experiência de interação do agente.
* **Conformidade com o Protocolo MCP:** A ferramenta encapsula a inteligência de negócios, permitindo que qualquer modelo de linguagem (Claude, GPT, Gemini) audite tempestividade regimental sem necessidade de realizar cálculos matemáticos de datas no prompt.

---

## 7. Evidências e Referências

- [**`docs/levantamentos/L-001-api-suap/endpoints/aulas-e-rotina/horarios-e-turmas/meu-calendario-academico.md`**](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/aulas-e-rotina/horarios-e-turmas/meu-calendario-academico.md): Especificação catalogada do endpoint.
- [**`docs/levantamentos/L-002-analise-calendario-ifs.md`**](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md): Relatório técnico comparativo de web scraping vs. API nativa.
- [**`tcc-server/src/data/calendarioLagarto.json`**](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/calendarioLagarto.json): Base canônica de dados do calendário acadêmico.
- [**`tcc-server/src/services/calendario/MockCalendarioDataProvider.ts`**](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/calendario/MockCalendarioDataProvider.ts): Provedor determinístico de dados de calendário.
- **Resolução nº 35/2016/CS/IFS (ROD):** Art. 25, caput e §1º (trancamento de matrícula) e Art. 39, I, alínea 'a' (exame de proficiência).
