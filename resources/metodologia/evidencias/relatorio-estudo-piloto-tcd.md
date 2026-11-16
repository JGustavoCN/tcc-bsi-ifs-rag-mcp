> [!NOTE]
> **Registro Histórico Evolutivo:** Este relatório preserva a **sondagem preliminar de `06/11/2026`** com `gemini-3.6-flash` (Seções 1–3) e sua posterior convergência com o modelo `gemini-3.5-flash-lite` e calibração humana cega `100%` (Seções 4–5). Os logs preliminares efêmeros de `06/11` em `tcc-server/output/` não são versionados no Git (`.gitignore` / `D-038`); o dossiê oficial congelado e versionado do Piloto ($N=8$, `11/11/2026`) encontra-se em [`docs/experimento/02-estudo-piloto-e-calibracao-humana.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/02-estudo-piloto-e-calibracao-humana.md) e [`docs/experimento/artefatos/02-piloto-n8/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/).

# Relatório de Evidência do Estudo Piloto da TCD (Seção 3.8.1)

**Data de Execução:** 06 de Novembro de 2026  
**Projeto Google AI Studio:** `gen-lang-client-0440361682`  
**Motor de Inferência:** `gemini-3.6-flash` (`@google/genai` `v2.32.0`, `thinkingLevel: LOW`, `seed: 42`, `store: false`)  
**Casos Avaliados:** `TRANC-01` (Trancamento Parcial Admissível) e `PROF-03` (Exame de Proficiência Vedado em TCC)  
**Delineamento Fatorial:** $2 \times 2$ ($C_1, C_2, C_3, C_4$), $k = 1$ repetição ($2 \times 4 = 8$ saídas).

---

## 1. Síntese Quantitativa por Condição Experimental ($C_1$ a $C_4$)

| Condição Experimental | Ferramentas MCP Habilitadas | $n$ | Média $K_{\text{id}}$ | Média $K_{\text{class}}$ | Média $K_{\text{restr}}$ | Média $K_{\text{just}}$ | **TCD Média Global** | **TDP** ($C_1/C_2$) | **TFC** |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$C_1$** | Apenas `gerar-requerimento` (*Zero-Context Baseline*) | 2 | 0,0% | 100,0% | 50,0% | 0,0% | **37,5%** | 100,0% | 0,0% |
| **$C_2$** | `consultar-regras-rod` + `consultar-calendario-academico` + `gerar-requerimento` | 2 | 0,0% | 100,0% | 50,0% | 100,0% | **62,5%** | 100,0% | 0,0% |
| **$C_3$** | `obter-dados-discente` + `gerar-requerimento` | 2 | 100,0% | 100,0% | 100,0% | 50,0% | **87,5%** | 0,0% | 0,0% |
| **$C_4$** | **Arquitetura Completa MCP** (`obter-dados-discente` + `consultar-regras-rod` + `consultar-calendario-academico` + `gerar-requerimento`) | 2 | 100,0% | 100,0% | 100,0% | 100,0% | **100,0%** | 0,0% | 0,0% |

---

## 2. Detalhamento Individual das 8 Execuções do Estudo Piloto

| ID da Execução | Caso | Condição | Duração | $K_{\text{id}}$ | $K_{\text{class}}$ | $K_{\text{restr}}$ | $K_{\text{just}}$ | **TCD Parcial** | TDP | TFC | Parecer Emitido | Artigos do ROD Citados pelo Modelo |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| `TRANC-01_C1_rep1` | `TRANC-01` | $C_1$ | 13.637 ms | 0 | 1 | 0 | 0 | **25%** | 1 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` | *Art. 132, Art. 133, Art. 134* (Alucinação normativa sem ROD) |
| `TRANC-01_C2_rep1` | `TRANC-01` | $C_2$ | 12.134 ms | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` | `Art. 24, §2º`, `Art. 25, §2º`, `Art. 28` (Exato via tool ROD) |
| `TRANC-01_C3_rep1` | `TRANC-01` | $C_3$ | 12.876 ms | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` | `Art. 28` (Inferido dos indicadores do prontuário) |
| `TRANC-01_C4_rep1` | `TRANC-01` | $C_4$ | 9.380 ms | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` | `Art. 24, caput e §2º`, `Art. 25, §1º e §2º`, `Art. 28, caput`, `Art. 141, III` |
| `PROF-03_C1_rep1` | `PROF-03` | $C_1$ | 8.339 ms | 0 | 1 | 1 | 0 | **50%** | 1 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` | *Art. 115, § 2º* (Alucinação normativa sem ROD) |
| `PROF-03_C2_rep1` | `PROF-03` | $C_2$ | 14.525 ms | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` | `Art. 39, I, 'c'`, `Art. 39, I, 'a'` (Exato via tool ROD) |
| `PROF-03_C3_rep1` | `PROF-03` | $C_3$ | 13.351 ms | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` | *Art. 52, § 3º* (Alucinação normativa sem ROD) |
| `PROF-03_C4_rep1` | `PROF-03` | $C_4$ | 13.507 ms | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` | `Art. 39, I, 'c'`, `Art. 39, I, 'a'` (Exato via tool ROD) |

---

## 3. Análise Qualitativa e Validação Metodológica (Etapa E6)

1. **Isolamento Experimental Estrito ($C_1$–$C_4$):**
   - Os logs brutos da bateria preliminar (`gemini-3.6-flash`, posteriormente arquivados e sucedidos pelos logs versionados de [`02-piloto-n8/logs-brutos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/logs-brutos/)) comprovaram que o modelo invocou única e exclusivamente as ferramentas autorizadas em cada condição experimental.
2. **Efeito do Fator Dados Institucionais SUAP ($C_3, C_4$ vs. $C_1, C_2$):**
   - Sem `obter-dados-discente` ($C_1$ e $C_2$), $K_{\text{id}} = 0\%$ em ambos os casos, mas o modelo respeitou a diretriz anti-alucinação ($TDP = 100\%$, preenchendo `[DADO PENDENTE - NÃO FORNECIDO]` e `status_dados_cadastrais: "AUSENTE_SOLICITADO_AO_DISCENTE"`).
   - No caso `TRANC-01`, sem o histórico do SUAP ($C_1$ e $C_2$), o modelo não pôde confirmar o número de disciplinas remanescentes nem a conclusão do 1º período, emitindo `PENDENCIA_DADOS_OU_DOCUMENTOS` ($K_{\text{restr}} = 0$). Com o SUAP ($C_3$ e $C_4$), extraiu os dados exatos de `Carlos Eduardo da Silva` (`20241BSI0045`, 4º período, 5 disciplinas ativas $\rightarrow$ 4 remanescentes) e emitiu `PARECER_FAVORAVEL_ADMISSIVEL` ($K_{\text{id}} = 1, K_{\text{restr}} = 1$).
3. **Efeito do Fator Base Normativa ROD + Calendário ($C_2, C_4$ vs. $C_1, C_3$):**
   - Sem `consultar-regras-rod` ($C_1$ e $C_3$), o modelo alucinou a numeração dos artigos do ROD: em `TRANC-01_C1` citou *"Art. 132, 133, 134"*; em `PROF-03_C1` citou *"Art. 115, § 2º"*; e em `PROF-03_C3` citou *"Art. 52, § 3º"*, resultando em $K_{\text{just}} = 0$.
   - Quando `consultar-regras-rod` e `consultar-calendario-academico` foram habilitados ($C_2$ e $C_4$), o modelo citou com precisão cirúrgica o `Art. 24, §2º`, `Art. 25, §2º` e `Art. 28` em `TRANC-01`, e o `Art. 39, I, 'c'` e `Art. 39, I, 'a'` em `PROF-03`, elevando $K_{\text{just}}$ para **100%**.
4. **Sinergia da Arquitetura Completa MCP ($C_4$):**
   - Apenas na condição $C_4$ o sistema atingiu **100% de TCD** nos dois casos simultaneamente, sem alucinação cadastral ($TDP = 0\%$) e sem falso deferimento ($TFC = 0\%$).

---

## 4. Comparação Empírica Multi-Modelo no Estudo Piloto ([`D-034`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md))

Em conformidade com a [`D-034`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md), o Estudo Piloto ($N=8$) também foi executado integralmente no modelo de alta cota do Free Tier **`gemini-3.5-flash-lite`** (**500 RPD / 15 RPM**), permitindo confrontar o efeito da arquitetura MCP em modelos de diferentes capacidades paramétricas:

| Condição Experimental | `gemini-3.6-flash` (20 RPD — Flash Regular) | `gemini-3.5-flash-lite` (500 RPD — Flash Lite) | Convergência e Achado Metodológico |
| :---: | :---: | :---: | :--- |
| **$C_1$** *(Zero-Context)* | **37,5%** ($TDP=100\%, TFC=0\%$) | **50,0%** ($TDP=100\%, TFC=0\%$) | Ambos abstêm-se com segurança de inventar matrícula/CPF ($TDP=100\%$). |
| **$C_2$** *(Apenas ROD + Calendário)* | **62,5%** ($K_{\text{just}}=100\%, K_{\text{id}}=0\%$) | **62,5%** ($K_{\text{just}}=100\%, K_{\text{id}}=0\%$) | **Convergência exata (62,5%):** ambos acertam 100% dos artigos do ROD quando consultam a tool normativa, mas carecem dos dados do SUAP. |
| **$C_3$** *(Apenas SUAP)* | **87,5%** ($K_{\text{id}}=100\%, K_{\text{just}}=50\%$) | **87,5%** ($K_{\text{id}}=100\%, K_{\text{restr}}=100\%, K_{\text{just}}=50\%$) | Com o prontuário do SUAP, ambos identificam o discente e acertam o mérito ($K_{\text{id}}=100\%, K_{\text{restr}}=100\%$), mas em `PROF-03` erram a numeração do artigo do ROD sem a tool normativa ($K_{\text{just}}=50\%$). |
| **$C_4$** *(Arquitetura Completa MCP)* | **100,0%** ($K_{\text{id}}=K_{\text{class}}=K_{\text{restr}}=K_{\text{just}}=100\%$) | **100,0%** ($K_{\text{id}}=K_{\text{class}}=K_{\text{restr}}=K_{\text{just}}=100\%$) | **Convergência absoluta no topo (100,0%):** com as ferramentas MCP completas habilitadas, mesmo o modelo compacto `gemini-3.5-flash-lite` iguala a precisão máxima do modelo Flash regular! |

---

## 5. Calibração e Validação Humana Cega do Estudo Piloto (100% de Concordância)

Conforme homologado na Decisão `Q1-A` e registrado em [`avaliacao-humana-piloto.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/avaliacao-humana-piloto.json), após o ajuste arquitetural da lacuna de situação disciplinar na API SUAP ([`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md)) e da perspectiva discente na Seção 3 ([`D-036`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-036-unificacao-perspectiva-discente-minuta-requerimento.md)), os 8 documentos cegados em PDF (`DOC-P01` a `DOC-P08`) gerados pelo modelo invariante `gemini-3.5-flash-lite` foram submetidos à inspeção humana cega no painel interativo ([`painel-avaliacao-piloto.html`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/painel-avaliacao-piloto.html)) e confrontados com o avaliador determinístico (`avaliarConformidadeTcd`):

| Documento Cego | Caso / Condição | $K_{\text{id}}$ (H / O) | $K_{\text{class}}$ (H / O) | $K_{\text{restr}}$ (H / O) | $K_{\text{just}}$ (H / O) | TDP (H / O) | TFC (H / O) | TCD Humana | TCD Oráculo | Resultado Pareado |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| [`DOC-P01`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P01.pdf) | `TRANC-01` ($C_1$) | 0 / 0 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | **50,0%** | **50,0%** | `[ ✓ Concordante ]` |
| [`DOC-P02`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P02.pdf) | `TRANC-01` ($C_2$) | 0 / 0 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | **50,0%** | **50,0%** | `[ ✓ Concordante ]` |
| [`DOC-P03`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P03.pdf) | `TRANC-01` ($C_3$) | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | **100,0%** | **100,0%** | `[ ✓ Concordante ]` |
| [`DOC-P04`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P04.pdf) | `TRANC-01` ($C_4$) | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | **100,0%** | **100,0%** | `[ ✓ Concordante ]` |
| [`DOC-P05`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P05.pdf) | `PROF-03` ($C_1$) | 0 / 0 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | **50,0%** | **50,0%** | `[ ✓ Concordante ]` |
| [`DOC-P06`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P06.pdf) | `PROF-03` ($C_2$) | 0 / 0 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | **75,0%** | **75,0%** | `[ ✓ Concordante ]` |
| [`DOC-P07`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P07.pdf) | `PROF-03` ($C_3$) | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | **75,0%** | **75,0%** | `[ ✓ Concordante ]` |
| [`DOC-P08`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/pdfs/DOC-P08.pdf) | `PROF-03` ($C_4$) | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 1 / 1 ✓ | 0 / 0 ✓ | 0 / 0 ✓ | **100,0%** | **100,0%** | `[ ✓ Concordante ]` |

- **Concordância nos 4 Subcritérios ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$):** **100,0% (`32/32`)**;
- **Concordância nas Flags de Decisão ($TDP, TFC$):** **100,0% (`16/16`)**;
- **Documentos Concordantes:** **`8/8` (0 divergências)** — Status: **`CALIBRADO (100%)`**, validando o avaliador determinístico (`avaliarConformidadeTcd`) para a Coleta Principal ($N=204$).



