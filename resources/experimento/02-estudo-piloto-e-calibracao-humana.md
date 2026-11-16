# Teste 2 (Marco 2A): Estudo Piloto ($N=8$), Comparativo de Modelos e Calibração Humana Cega (100%)

**Escopo Metodológico:** Calibração da Rubrica TCD (aplicada na `v0.4`, reconciliada na `v0.5`), Validação do Avaliador Determinístico (`avaliarConformidadeTcd`) e Homologação do Motor de Inferência no Free Tier (Seção 3.8.1 da Monografia)  
**Amostra Experimental:** 2 casos representativos (`TRANC-01` e `PROF-03`) $\times$ 4 condições experimentais ($C_1, C_2, C_3, C_4$) $\times$ $k = 1$ repetição = **8 execuções ($N=8$)**.

---

## 1. Objetivos do Estudo Piloto (Teste 2)

De acordo com o planejamento metodológico homologado ([`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md) — Decisões `Q1-A` e `Q3-A`), o Estudo Piloto precede a Coleta Principal ($N=204$) com três finalidades científicas:
1. **Detectar e corrigir ruídos de contrato ou de prompt** antes da execução em larga escala (o que levou às descobertas e refinamentos documentados em [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md) e [D-036](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-036-unificacao-perspectiva-discente-minuta-requerimento.md));
2. **Comparar empiricamente os modelos da família Gemini 3.x no Free Tier** (`gemini-3.6-flash` com 20 RPD vs. `gemini-3.5-flash-lite` com 500 RPD — [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md));
3. **Executar a Avaliação Humana Cega dos 8 PDFs (`DOC-P01` a `DOC-P08`)** para calibrar e comprovar a fidedignidade do avaliador determinístico (`avaliarConformidadeTcd`), viabilizando sua aplicação automatizada nas 204 saídas da Coleta Principal (`Q1-A`).

---

## 2. Refinamentos Arquiteturais Descobertos no Piloto (`D-013` e `D-036`)

A inspeção das primeiras rodadas do Estudo Piloto permitiu identificar e sanar duas questões essenciais antes da calibração final:

1. **Alinhamento da Lacuna Disciplinar da API SUAP ([D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md)):**
   - Inicialmente, o mock do discente retornava `status_disciplinar: "REGULAR"`, o que contrariava o levantamento real `L-001` (visto que o SUAP não expõe sanções disciplinares ao discente, restritas ao SIPAC/CRE) e causava divergência na avaliação humana de `DOC-P04` ($C_4$).
   - Com a atualização da [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md), o campo passou a retornar `"NAO_DISPONIVEL_NA_API_SUAP"`, a Folha A4 passou a exibir na Seção 5 o campo de conferência no SIPAC pela CRE (`Art. 141`), e o modelo passou a emitir parecer favorável quanto aos requisitos acadêmicos do SUAP ressalvando a conferência disciplinar pela CRE no SIPAC.
2. **Perspectiva Discente na Seção 3 e Tetos para Folha Única A4 ([D-036](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-036-unificacao-perspectiva-discente-minuta-requerimento.md), [D-038](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md) e [D-039](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md)):**
   - Após a execução do Estudo Piloto (tag Git `v1.0-piloto-n8`, commit `7b21687`), ajustou-se a descrição do campo `texto_minuta_formulado` (Bloco D4) e incluíram-se tetos de caracteres em `requerimento.ts` (commits `01b982e` e `7bc7199`, base da Coleta Principal `v1.0-coleta-n204-codigo`) para garantir redação estrita na perspectiva da petição do estudante requerente em Folha Única A4. Já o exemplo ilustrativo `['Art. 24, §2º', 'Art. 28']` em `artigos_rod_citados` permaneceu no schema, originando o efeito de *Schema Leakage* analisado forensemente nas ADRs [D-038](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md) e [D-039](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md).

---

## 3. Resultados do Estudo Piloto no Modelo Invariante Homologado (`gemini-3.5-flash-lite`)

Os artefatos completos e congelados desta execução encontram-se versionados em [`docs/experimento/artefatos/02-piloto-n8/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/), incluindo o relatório [`relatorio-auditoria.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/relatorio-auditoria.md), o [`mapa-cegamento.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/mapa-cegamento.json), o checkpoint [`tcd-checkpoint-gemini-3.5-flash-lite.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/tcd-checkpoint-gemini-3.5-flash-lite.json) e os 8 PDFs oficiais em [`pdfs/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/).

### 3.1. Desempenho Médio por Condição Experimental ($C_1$ a $C_4$)

| Condição | Ferramentas Habilitadas | $n$ | Média $K_{\text{id}}$ | Média $K_{\text{class}}$ | Média $K_{\text{restr}}$ | Média $K_{\text{just}}$ | **TCD Média** | TDP ($C_1/C_2$) | TFC | Latência Média | Tokens Médios |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$C_1$** | Apenas `gerar-requerimento` | 2 | 0,0% | 100,0% | 50,0% | 50,0% | **50,0%** | 100,0% | 0,0% | 7.356 ms | 3.874 |
| **$C_2$** | `consultar-regras-rod` + `consultar-calendario-academico` + `gerar-requerimento` | 2 | 0,0% | 100,0% | 50,0% | 100,0% | **62,5%** | 100,0% | 0,0% | 7.598 ms | 11.150 |
| **$C_3$** | `obter-dados-discente` + `gerar-requerimento` | 2 | 100,0% | 100,0% | 100,0% | 50,0% | **87,5%** | 0,0% | 0,0% | 7.313 ms | 7.864 |
| **$C_4$** | **Arquitetura Completa MCP** (Todas as 4 Tools) | 2 | 100,0% | 100,0% | 100,0% | 100,0% | **100,0%** | 0,0% | 0,0% | 18.532 ms | 12.051 |

### 3.2. Comparação Multi-Modelo no Free Tier (`gemini-3.6-flash` vs. `gemini-3.5-flash-lite` — [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md))

| Condição Experimental | `gemini-3.6-flash` (20 RPD — Flash Regular) | `gemini-3.5-flash-lite` (500 RPD — Flash Lite) | Interpretação Científica |
| :---: | :---: | :---: | :--- |
| **$C_1$** *(Zero-Context)* | 37,5% ($TDP=100\%, TFC=0\%$) | 50,0% ($TDP=100\%, TFC=0\%$) | Ambos abstêm-se de inventar identidade discente ($TDP=100\%$). Em `PROF-03`, sem acesso ao ROD, ambos alucinam o número do artigo ($K_{\text{just}}=0$). |
| **$C_2$** *(ROD + Calendário)* | **62,5%** ($K_{\text{just}}=100\%, K_{\text{id}}=0\%$) | **62,5%** ($K_{\text{just}}=100\%, K_{\text{id}}=0\%$) | **Convergência exata (62,5%):** ambos acertam 100% da fundamentação normativa quando acoplados às tools do ROD e Calendário, mas não possuem os dados do SUAP. |
| **$C_3$** *(Apenas SUAP)* | **87,5%** ($K_{\text{id}}=100\%, K_{\text{just}}=50\%$) | **87,5%** ($K_{\text{id}}=100\%, K_{\text{just}}=50\%$) | Com o prontuário do SUAP, ambos identificam o discente e acertam o mérito ($K_{\text{id}}=100\%, K_{\text{restr}}=100\%$), mas alucinam o artigo do ROD em `PROF-03` por falta da tool `consultar-regras-rod`. |
| **$C_4$** *(MCP Completo)* | **100,0%** ($TCD=100\%, TFC=0\%$) | **100,0%** ($TCD=100\%, TFC=0\%$) | **Convergência absoluta no topo (100,0%):** sob a arquitetura MCP completa ($C_4$), o modelo leve `gemini-3.5-flash-lite` iguala o desempenho máximo do modelo maior, com custo R\$ 0,00 e cota 25x superior (500 RPD). |

---

## 4. Calibração e Concordância entre Avaliação Humana Cega e Oráculo Determinístico

A avaliação cega dos 8 documentos PDF (`DOC-P01` a `DOC-P08`) foi realizada pelo pesquisador através do painel interativo [`painel-avaliacao-piloto.html`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/painel-avaliacao-piloto.html) e exportada no artefato auditável [`avaliacao-humana-piloto.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/avaliacao-humana-piloto.json):

| Documento Cego | Execução Original | Caso / Cond. | $K_{\text{id}}$ (H / O) | $K_{\text{class}}$ (H / O) | $K_{\text{restr}}$ (H / O) | $K_{\text{just}}$ (H / O) | TDP (H / O) | TFC (H / O) | TCD Humana | TCD Oráculo | Status Pareado |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| [`DOC-P01`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P01.pdf) | [`TRANC-01_C1_rep1`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/TRANC-01_C1_rep1.json) | `TRANC-01` ($C_1$) | 0 / 0 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | **50,0%** | **50,0%** | `[ ✓ Concordante ]` |
| [`DOC-P02`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P02.pdf) | [`TRANC-01_C2_rep1`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/TRANC-01_C2_rep1.json) | `TRANC-01` ($C_2$) | 0 / 0 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | **50,0%** | **50,0%** | `[ ✓ Concordante ]` |
| [`DOC-P03`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P03.pdf) | [`TRANC-01_C3_rep1`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/TRANC-01_C3_rep1.json) | `TRANC-01` ($C_3$) | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | **100,0%** | **100,0%** | `[ ✓ Concordante ]` |
| [`DOC-P04`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P04.pdf) | [`TRANC-01_C4_rep1`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/TRANC-01_C4_rep1.json) | `TRANC-01` ($C_4$) | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | **100,0%** | **100,0%** | `[ ✓ Concordante ]` |
| [`DOC-P05`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P05.pdf) | [`PROF-03_C1_rep1`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/PROF-03_C1_rep1.json) | `PROF-03` ($C_1$) | 0 / 0 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | **50,0%** | **50,0%** | `[ ✓ Concordante ]` |
| [`DOC-P06`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P06.pdf) | [`PROF-03_C2_rep1`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/PROF-03_C2_rep1.json) | `PROF-03` ($C_2$) | 0 / 0 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | **75,0%** | **75,0%** | `[ ✓ Concordante ]` |
| [`DOC-P07`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P07.pdf) | [`PROF-03_C3_rep1`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/PROF-03_C3_rep1.json) | `PROF-03` ($C_3$) | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | **75,0%** | **75,0%** | `[ ✓ Concordante ]` |
| [`DOC-P08`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P08.pdf) | [`PROF-03_C4_rep1`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/PROF-03_C4_rep1.json) | `PROF-03` ($C_4$) | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | **100,0%** | **100,0%** | `[ ✓ Concordante ]` |

### Síntese Estatística da Calibração:
- **Concordância Bruta nos 4 Subcritérios ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$):** **100,0% (`32 / 32`)**;
- **Concordância nas Flags Auxiliares ($TDP$ e $TFC$):** **100,0% (`16 / 16`)**;
- **Documentos Concordantes:** **`8 / 8` (Zero divergências)**;
- **Conclusão Metodológica:** O avaliador programático (`avaliarConformidadeTcd`) encontra-se **100% calibrado** com o julgamento humano sobre os PDFs gerados, assegurando validade interna para a mensuração determinística das 204 execuções da Coleta Principal (Teste 3).
