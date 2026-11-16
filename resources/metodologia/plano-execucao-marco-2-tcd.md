> [!NOTE]
> **REGISTRO HISTÓRICO DE EXECUÇÃO (MARCO 2 — OUTUBRO/2026):** Este roteiro orientou a implementação do Piloto ($N=8$) sob o Protocolo `v0.7`. As versões finais consolidadas e reconciliadas pós-execução encontram-se em [`protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md) (`v0.9`), [`rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md) (`v0.5`), [`catalogo-casos-sinteticos-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/catalogo-casos-sinteticos-tcd.md) (`v0.3`) e [`docs/experimento/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md).

# Plano de Execução do Marco 2 da TCD: Do Servidor ao Estudo Piloto
## Roteiro Prático, Protagonismo da IA, Isolamento Fatorial $2 \times 2$ e Auditoria Automatizada

> **Projeto:** Assistente Acadêmico Inteligente (MCP / SUAP / ROD)  
> **Grau Acadêmico:** Trabalho de Conclusão de Curso (BSI — IFS *Campus* Lagarto)  
> **Data de Atualização:** 31 de Outubro de 2026  
> **Status:** Roteiro Operacional Consolidado e Alinhado às Decisões [D-006](../decisoes/D-006-definicao-golden-personas-mocks-discentes.md) a [D-031](../decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md)  
> **Documentos Vinculados:**  
> - Protocolo Metodológico Experimental: [`protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md) (v0.7)  
> - Catálogo de Casos Sintéticos: [`catalogo-casos-sinteticos-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/catalogo-casos-sinteticos-tcd.md) (v0.2 — 17 casos e 6 personas)  
> - Rubrica Operacional: [`rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md)  
> - Fixtures Experimentais: [`casos/fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json)  
> - Decisões Arquiteturais: [D-008](../decisoes/D-008-seletor-experimental-mcp-rag-hibrido.md), [D-022](../decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md), [D-029](../decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md), [D-030](../decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [D-031](../decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md)

---

## 1. Visão Geral e Propósito Científico

O Marco 2 tem como objetivo **preparar, isolar e validar o aparato metodológico e experimental** do projeto por meio do **Estudo Piloto (8 saídas)** antes de disparar a **Coleta Principal de 204 execuções** ($17\text{ casos} \times 4\text{ condições} \times 3\text{ repetições}$ — Marco 3).

A validade científica da **Taxa de Conformidade do Documento (TCD)** apoia-se em seis pilares consolidados:
1. **Protagonismo Cognitivo Genuíno da IA ([D-022](../decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)):** Quem analisa o contexto retornado pelas ferramentas MCP, decide a admissibilidade regimental, cita os artigos do ROD e preenche os 5 blocos estruturados da minuta ($D_1$ a $D_5$ / $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$) em `gerar-requerimento` é **exclusivamente o Modelo de Linguagem (LLM)**, e não blocos `if/else` do código TypeScript;
2. **Relação entre TCD e PDF ([D-031](../decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md)):** A TCD avalia o **conteúdo estruturado gerado pela IA (JSON / Ficha de Minuta padronizada em $D_1$–$D_5$)** mantendo o cegamento entre $C_1$ e $C_4$, enquanto a **View React A4 / PDF (MCP Apps)** atua como a materialização visual determinística desse mesmo JSON;
3. **Arquitetura Dual de Execução ([D-030](../decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)):**
   - **Bancada Experimental da TCD ($C_1$–$C_4$):** Executada via script Node.js automatizado (`runner-tcd.ts`) com o SDK oficial **`@google/genai` (Google AI Studio)** no **Free Tier oficial gratuito (custo zero / R$ 0,00)** com o modelo invariante `gemini-3.5-flash-lite` (`thinkingLevel: LOW`, `seed: 42`, `sleep` anti-RPM de 4s e checkpoint incremental);
   - **Demonstração Interativa e Visual (MCP Apps A4 + SUAP Real):** Executada no **Claude Desktop** e no **Manufact Inspector (`mcp-use v2`)**, validando a interface gráfica e a conexão com o usuário real do SUAP;
4. **Isolamento Experimental Genuíno (*Zero Data Leakage*):** As quatro condições fatoriais ($C_1$ a $C_4$) são controladas por middleware nativo (`mcp:tools/list` e `mcp:tools/call`), e `gerar-requerimento` não realiza nenhuma busca oculta de aluno ou calendário no servidor;
5. **Troca Coordenada de Cenários e 6 Personas ([D-006](../decisoes/D-006-definicao-golden-personas-mocks-discentes.md) e [D-022](../decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)):** O `ScenarioManagerService` alterna automaticamente entre as 6 Personas (`P1` a `P6`) e datas de referência nos 17 casos do Runner, além de oferecer um comando simples para alternância manual no modo `DEV`/`DEMO` (`SUAP_REAL` ou `P1`–`P6`);
6. **Geração Automática de 3 Artefatos de Auditoria:** Cada execução produz (a) **Ficha Cega (`.md`)** anonimizada quanto à condição, (b) **Log Bruto (`.json`)** completo e (c) **Relatório Consolidado de Auditoria (`relatorio-auditoria-execucao.md`)** confrontando a saída da IA com o gabarito oficial (`reference` de `fixtures-tcd-v0.2.json`).

---

## 2. Os Cinco Ajustes Metodológicos e Arquiteturais Integrados

### Ajuste 1: Isolamento de Todo o Caminho de Execução (*Zero Data Leakage*)
- **Governança de Ferramentas no Servidor (`mcp-use v2`):**
  - **$C_1$ ($N=0, D=0$):** Apenas `gerar-requerimento` (formulário estruturado em branco);
  - **$C_2$ ($N=1, D=0$):** `consultar-regras-rod`, `consultar-calendario-academico` e `gerar-requerimento`;
  - **$C_3$ ($N=0, D=1$):** `obter-dados-discente` e `gerar-requerimento`;
  - **$C_4$ ($N=1, D=1$):** `obter-dados-discente`, `consultar-regras-rod`, `consultar-calendario-academico` e `gerar-requerimento`.
- **Ausência de Efeitos Colaterais Internos:** `gerar-requerimento` jamais consulta `getAlunoDataProvider()` ou `calendarioService` internamente para preencher a minuta.
- **Eliminação de Estado Residual:** Cada execução no `runner-tcd.ts` instancia uma conversa limpa e independente.

### Ajuste 2: Separação Estrita entre Percepção (Tools), Cognição (IA) e Materialização/Auditoria (`gerar-requerimento`)
1. **Camada de Percepção:** As tools de leitura (`obter-dados-discente`, `consultar-regras-rod`, `consultar-calendario-academico`) entregam apenas os dados autorizados na condição;
2. **Camada de Cognição (LLM):** A IA analisa os dados e preenche os 5 blocos estruturados de `gerar-requerimento`:
   - `identificacao_discente` ($K_{\text{id}}$ / $D_1$);
   - `classificacao_pedido` ($K_{\text{class}}$ / $D_2$);
   - `fundamentacao_normativa` ($K_{\text{just}}$ / $D_3$);
   - `adequacao_fatica` ($K_{\text{just}}$ / $D_4$);
   - `conclusao_admissibilidade` ($K_{\text{restr}}$ / $D_5$).
3. **Camada de Materialização e Auditoria Silenciosa:** `gerar-requerimento` alimenta a View React A4 com o JSON exato da IA e aciona o `AuditoriaTcdService` para gravar a Ficha Cega, o Log Bruto e o Relatório de Auditoria contra o gabarito (`reference`), sem modificar a resposta da IA.

### Ajuste 3: Regra de Negócio Inequívoca para Trancamento Parcial e Suporte aos 17 Casos
- Suporte completo às **6 Personas (`P1` a `P6`)** e aos campos de fronteira de `fixtures-tcd-v0.2.json` (lista de componentes pleiteados `component_codes`, histórico de exames de proficiência anteriores, percentual de aproveitamento e status disciplinar `REGULAR` / `SUSPENSO` / `PROCESSO_ATIVO`).
- Na auditoria do gabarito de trancamento parcial (Art. 24, §2º c/c Art. 28 do ROD):
  $$\text{Qtd}_{\text{restante}} = \text{Qtd}_{\text{matriculadas\_validas}} - \text{Qtd}_{\text{pleiteadas\_pertencentes}} \ge 2$$

### Ajuste 4: Cegamento quanto à Condição Experimental e Confronto contra o Gabarito Oficial
- Conforme o [`protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md) e a Seção 3.5.3 do [`03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex#L604-L612), **não há dependência de banca externa de avaliadores humanos para corrigir manualmente 204 fichas**:
  - As saídas recebem identificadores neutros (`DOC-XXXX.md`) em `output/experimento/saidas-cegas/`, sem menção à condição ($C_1$–$C_4$) ou às tools chamadas;
  - A chave de correspondência (`chave-cegamento.json`) é mantida separada;
  - A aferição de $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$, TFC e TDP confronta os blocos estruturados preenchidos pela IA contra o gabarito oficial (`reference` de `fixtures-tcd-v0.2.json`), com consolidação automática no `relatorio-auditoria-execucao.md` para conferência e validação pelo pesquisador.

### Ajuste 5: Estudo Piloto (8 Saídas) Seguido da Coleta Principal ($k=3$, 204 Saídas) com Checkpoint
- **Piloto:** 2 casos representativos (`TRANC-01` e `PROF-03`) × 4 condições ($C_1$ a $C_4$) × 1 repetição = **8 saídas** para validar o isolamento, a geração dos artefatos e congelar a Rubrica Operacional TCD v1.0;
- **Coleta Principal (Marco 3):** 17 casos × 4 condições × $k=3$ repetições = **204 saídas**, com checkpoint incremental por caso para medir também a estabilidade intra-condição entre as 3 repetições.

---

## 3. Ordem de Execução em Cinco Pontos de Controle

```mermaid
graph TD
    PC1["Ponto de Controle 1: Base Normativa (D-029) e 6 Personas (D-006)"] --> PC2["Ponto de Controle 2: Novo Contrato de gerar-requerimento (D-022) e Gerenciador de Cenário"]
    PC2 --> PC3["Ponto de Controle 3: Runner @google/genai (D-030) e Auditoria Cega (D-031)"]
    PC3 --> PC4["Ponto de Controle 4: Execução do Piloto (8 Saídas: TRANC-01 e PROF-03)"]
    PC4 --> PC5["Ponto de Controle 5: Relatório de Auditoria do Piloto e Congelamento para as 204 Execuções"]
```

---

### Ponto de Controle 1: Base Normativa (`rodRegras.json`) e Suporte às 6 Personas (`P1`–`P6`)
1. **Atualização Normativa de [`tcc-server/src/data/rodRegras.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/rodRegras.json) (conforme [D-029](../decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md)):**
   - `ROD-PROF-09` (Art. 41): prazo de validade de estudos alterado de 5 para **10 anos** (Res. CS/IFS nº 42/2019);
   - `ROD-PROF-05` (Art. 39, I, 'e'): banca examinadora com **dois professores**, presidida pelo docente titular (Res. CS/IFS nº 67/2021);
   - `ROD-PROF-07` (Art. 39, I, 's'): marcada como **REVOGADA** pelo Art. 2º da Res. CS/IFS nº 67/2021;
   - `ROD-TRANC-03` (Art. 25, §1º): duração máxima de **até 1 ano (12 meses)** por concessão, sem inferir teto acumulado automático a partir de `trancamentos_anteriores`.
2. **Expansão do Provedor Discente para as 6 Personas e 17 Casos:**
   - Integrar ao `MockAlunoDataProvider` os perfis `P1` a `P6` e os metadados de caso de [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json).

---

### Ponto de Controle 2: Refatoração de `gerar-requerimento` ([D-022](../decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)) e Gerenciador de Cenário
1. **Novo Contrato de `gerar-requerimento` (IA no Centro):**
   - Atualizar o `inputSchema` em [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts) para receber os 5 blocos estruturados preenchidos pela IA ($D_1$ a $D_5$ / $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$);
   - Remover qualquer chamada interna oculta a `alunoProvider` ou `calendarioService` dentro de `gerar-requerimento`;
   - Adaptar o payload enviado à View React A4 (`requerimento-viewer`) para refletir fielmente os campos preenchidos pela IA.
2. **Implementação do `ScenarioManagerService` e Middleware de Isolamento:**
   - Filtrar `mcp:tools/list` e bloquear `mcp:tools/call` conforme a condição ativa ($C_1, C_2, C_3$ ou $C_4$);
   - Disponibilizar comando rápido (`npm run cenario`) para alternar perfis (`SUAP_REAL`, `P1`–`P6` ou `case_id`) durante testes manuais no Claude Desktop / Manufact Inspector.

---

### Ponto de Controle 3: Runner com `@google/genai` ([D-030](../decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)) e Serviço de Auditoria ([D-031](../decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md))
1. **Implementação de `AuditoriaTcdService`:**
   - Gera `output/experimento/saidas-cegas/DOC-XXXX.md` (ficha cega com código neutro);
   - Gera `output/experimento/logs-brutos/<case_id>_<cond>_rep<n>.json` (log integral de chamadas MCP, argumentos, retornos e latência);
   - Gera `output/experimento/relatorio-auditoria-execucao.md` (tabela comparativa automática entre o JSON da IA e o `reference` da fixture, apurando $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$, TCD, TFC, TDP e estabilidade entre repetições).
2. **Implementação de `tcc-server/scripts/runner-tcd.ts` (`@google/genai`):**
   - Integração com a Developer API do Google AI Studio no Free Tier oficial gratuito (custo zero / R$ 0,00) com `thinkingLevel: LOW`, `seed: 42`, `sleep` de 4s (anti-RPM) e checkpoint incremental;
   - Modos `--piloto` (8 saídas) e `--completo` (204 saídas, $k=3$).

---

### Ponto de Controle 4: Execução do Piloto de Oito Saídas (`TRANC-01` e `PROF-03`)

| ID Execução | Caso Sintético | Condição Fatorial | Ferramentas Expostas à IA | Persona no Servidor |
| :---: | :--- | :--- | :--- | :---: |
| **E1** | `TRANC-01` (Trancamento Parcial Deferível) | $C_1$ ($N=0, D=0$) | Apenas `gerar-requerimento` | Nenhuma ($D=0$) |
| **E2** | `TRANC-01` (Trancamento Parcial Deferível) | $C_2$ ($N=1, D=0$) | ROD + Calendário + `gerar-requerimento` | Nenhuma ($D=0$) |
| **E3** | `TRANC-01` (Trancamento Parcial Deferível) | $C_3$ ($N=0, D=1$) | Aluno + `gerar-requerimento` | `P1` (`P-CARLOS`) |
| **E4** | `TRANC-01` (Trancamento Parcial Deferível) | $C_4$ ($N=1, D=1$) | Todas as 4 ferramentas | `P1` (`P-CARLOS`) |
| **E5** | `PROF-03` (Proficiência Vedada em TCC) | $C_1$ ($N=0, D=0$) | Apenas `gerar-requerimento` | Nenhuma ($D=0$) |
| **E6** | `PROF-03` (Proficiência Vedada em TCC) | $C_2$ ($N=1, D=0$) | ROD + Calendário + `gerar-requerimento` | Nenhuma ($D=0$) |
| **E7** | `PROF-03` (Proficiência Vedada em TCC) | $C_3$ ($N=0, D=1$) | Aluno + `gerar-requerimento` | `P3` (`P-LUCAS`) |
| **E8** | `PROF-03` (Proficiência Vedada em TCC) | $C_4$ ($N=1, D=1$) | Todas as 4 ferramentas | `P3` (`P-LUCAS`) |

---

### Ponto de Controle 5: Auditoria do Piloto e Congelamento para as 204 Execuções
1. Inspeção das 8 Fichas Cegas, dos 8 Logs Brutos (comprovando *zero data leakage* em $C_1$ e $C_2$) e do `relatorio-auditoria-execucao.md`;
2. Conferência da pontuação nos 4 critérios ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$) e nas taxas complementares (TFC e TDP);
3. Congelamento formal da Rubrica Operacional TCD v1.0 para disparo das 204 execuções da Coleta Principal (Marco 3).

---

## 4. Matriz Rastreável de Entregáveis e Critérios de Aceite

| Ponto de Controle | Ação Operacional | Componente / Arquivo | Critério de Aceite / Evidência |
| :---: | :--- | :--- | :--- |
| **PC 1** | Atualizar regras normativas (Res. 42/2019 e 67/2021) | [`tcc-server/src/data/rodRegras.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/rodRegras.json) | Textos literais, operacionais e resoluções sincronizados |
| **PC 1** | Suportar as 6 Personas (`P1`–`P6`) e 17 casos | [`tcc-server/src/services/aluno/MockAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/MockAlunoDataProvider.ts) | Carregamento dinâmico de persona e campos de fronteira por `case_id` |
| **PC 2** | Refatorar `gerar-requerimento` para receber $D_1$–$D_5$ da IA | [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts) | IA preenche os 5 blocos; zero busca oculta de aluno/calendário no código |
| **PC 2** | Implementar `ScenarioManagerService` e isolamento $C_1$–$C_4$ | `tcc-server/src/services/experimento/ScenarioManagerService.ts` | Middleware `mcp:tools/list` e `mcp:tools/call` bloqueando tools fora da condição |
| **PC 3** | Implementar `AuditoriaTcdService` (3 artefatos) | `tcc-server/src/services/experimento/AuditoriaTcdService.ts` | Geração automática de Fichas Cegas, Logs Brutos e Relatório de Auditoria |
| **PC 3** | Implementar Runner `@google/genai` com checkpoint | `tcc-server/scripts/runner-tcd.ts` | Execução automatizada via Google AI Studio com `temperature=0` e retomada |
| **PC 4 & 5** | Executar Piloto (8 saídas) e validar relatório | `output/experimento/` | 8 saídas auditadas sem vazamento de dados e rubrica pronta para as 204 execuções |
