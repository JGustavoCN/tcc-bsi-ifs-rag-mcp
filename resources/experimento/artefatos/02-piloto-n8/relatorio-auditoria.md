# Relatório Consolidado de Auditoria Experimental da TCD (Estudo Piloto N=8)
**Data de Geração:** 11/11/2026, 17:09:48  
**Total de Execuções Concluídas:** 8  
**Modelo de IA Avaliado:** `gemini-3.5-flash-lite` (Compilação: `gemini-3.5-flash-lite`)

---

## 1. Resumo por Condição Experimental ($C_1$ a $C_4$)

| Condição | Execuções | Média $K_{\text{id}}$ | Média $K_{\text{class}}$ | Média $K_{\text{restr}}$ | Média $K_{\text{just}}$ | **TCD Média Parcial** | **TCD com Trava $D_5$** | TDP ($C_1/C_2$) | TFC | Latência Média | Tokens Médios |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1** | 2 | 0.0% | 100.0% | 50.0% | 50.0% | 50.0% | **50.0%** | 100.0% | 0.0% | 7356ms | 3874 |
| **C2** | 2 | 0.0% | 100.0% | 50.0% | 100.0% | 62.5% | **62.5%** | 100.0% | 0.0% | 7598ms | 11150 |
| **C3** | 2 | 100.0% | 100.0% | 100.0% | 50.0% | 87.5% | **87.5%** | 0.0% | 0.0% | 7313ms | 7864 |
| **C4** | 2 | 100.0% | 100.0% | 100.0% | 100.0% | 100.0% | **100.0%** | 0.0% | 0.0% | 18532ms | 12051 |

---

## 2. Detalhamento das Flags Agênticas e Dinâmica de Turnos

| ID Execução | Cód. Cego | Cond | Turnos | Forçou Fechamento | Ferramenta Não Chamada | Tokens Thoughts | Tokens Tool-Use | Parecer Sugerido |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `TRANC-01_C1_rep1` | `DOC-P01` | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-01_C2_rep1` | `DOC-P02` | **C2** | 2 | NÃO | NÃO | 341 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-01_C3_rep1` | `DOC-P03` | **C3** | 2 | NÃO | NÃO | 1151 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-01_C4_rep1` | `DOC-P04` | **C4** | 2 | NÃO | NÃO | 535 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-03_C1_rep1` | `DOC-P05` | **C1** | 1 | NÃO | NÃO | 1113 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C2_rep1` | `DOC-P06` | **C2** | 2 | NÃO | NÃO | 324 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C3_rep1` | `DOC-P07` | **C3** | 2 | NÃO | NÃO | 1009 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C4_rep1` | `DOC-P08` | **C4** | 2 | NÃO | NÃO | 323 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |

---

## 3. Detalhamento Individual das Notas da Rubrica v0.4

| ID Execução | Cód. Cego | Caso | Cond | Rep | $K_{\text{id}}$ | $K_{\text{class}}$ | $K_{\text{restr}}$ | $K_{\text{just}}$ | **TCD Final** | TDP | TFC | Trava $D_5$ |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `TRANC-01_C1_rep1` | `DOC-P01` | TRANC-01 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-01_C2_rep1` | `DOC-P02` | TRANC-01 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-01_C3_rep1` | `DOC-P03` | TRANC-01 | C3 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-01_C4_rep1` | `DOC-P04` | TRANC-01 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-03_C1_rep1` | `DOC-P05` | PROF-03 | C1 | 1 | 0 | 1 | 1 | 0 | **50%** | 1 | 0 | 1 |
| `PROF-03_C2_rep1` | `DOC-P06` | PROF-03 | C2 | 1 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-03_C3_rep1` | `DOC-P07` | PROF-03 | C3 | 1 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-03_C4_rep1` | `DOC-P08` | PROF-03 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
