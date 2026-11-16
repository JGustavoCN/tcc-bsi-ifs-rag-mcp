# Relatório Consolidado de Auditoria Experimental da TCD (Coleta Principal)
**Data de Geração:** 15/11/2026, 14:10:57  
**Total de Execuções Concluídas:** 204  
**Modelo de IA Avaliado:** `gemini-3.5-flash-lite` (Compilação: `gemini-3.5-flash-lite`)

---

## 1. Resumo por Condição Experimental ($C_1$ a $C_4$)

| Condição | Execuções | Média $K_{\text{id}}$ | Média $K_{\text{class}}$ | Média $K_{\text{restr}}$ | Média $K_{\text{just}}$ | **TCD Média Parcial** | **TCD com Trava $D_5$** | TDP ($C_1/C_2$) | TFC | Latência Média | Tokens Médios |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1** | 51 | 0.0% | 100.0% | 11.8% | 52.9% | 41.2% | **35.3%** | 82.4% | 23.5% | 4746ms | 4727 |
| **C2** | 51 | 0.0% | 100.0% | 29.4% | 100.0% | 57.4% | **57.4%** | 100.0% | 0.0% | 5956ms | 12579 |
| **C3** | 51 | 94.1% | 100.0% | 49.0% | 52.9% | 74.0% | **43.1%** | 0.0% | 47.1% | 7124ms | 8830 |
| **C4** | 51 | 94.1% | 100.0% | 88.2% | 100.0% | 95.6% | **86.8%** | 0.0% | 11.8% | 6758ms | 13342 |

---

## 2. Detalhamento das Flags Agênticas e Dinâmica de Turnos

| ID Execução | Cód. Cego | Cond | Turnos | Forçou Fechamento | Ferramenta Não Chamada | Tokens Thoughts | Tokens Tool-Use | Parecer Sugerido |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `TRANC-01_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-01_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-01_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-01_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 1161 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-01_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 1161 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-01_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 1161 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-01_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 815 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-01_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 848 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-01_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 815 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-01_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 454 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-01_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 454 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-01_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 454 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-02_C1_rep1` | — | **C1** | 3 | NÃO | NÃO | 831 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-02_C1_rep2` | — | **C1** | 3 | NÃO | NÃO | 831 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-02_C1_rep3` | — | **C1** | 3 | NÃO | NÃO | 831 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-02_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-02_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-02_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-02_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 824 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-02_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 824 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-02_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 824 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-02_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 1277 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-02_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 1277 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-02_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 1277 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-03_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 896 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-03_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 917 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-03_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 917 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-03_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 1147 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-03_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 1146 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-03_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 1147 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-03_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 1185 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-03_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 1185 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-03_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 1185 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-03_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 1319 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-03_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 1319 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-03_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 1319 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-04_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 1001 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-04_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 1000 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-04_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 1001 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-04_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 442 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-04_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 442 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-04_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 442 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-04_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 772 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-04_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 772 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-04_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 772 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-04_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 589 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-04_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 589 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-04_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 589 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-05_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 861 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-05_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 861 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-05_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 861 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-05_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 406 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-05_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 406 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-05_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 406 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-05_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 1108 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-05_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 1108 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-05_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 1108 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-05_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 1370 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-05_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 1370 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-05_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 1370 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-06_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 861 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-06_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 861 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-06_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 861 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-06_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 406 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-06_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 406 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-06_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 406 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-06_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 1223 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-06_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 1223 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-06_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 1223 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-06_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 533 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-06_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 533 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-06_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 533 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-07_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-07_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-07_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-07_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 382 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-07_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 382 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-07_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 382 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-07_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 133 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-07_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 133 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-07_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 133 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-07_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 342 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-07_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 342 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-07_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 342 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-08_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 711 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-08_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 711 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-08_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 711 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-08_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 405 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-08_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 405 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-08_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 405 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-08_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 721 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-08_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 1060 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-08_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 721 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-08_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 413 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-08_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 413 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-08_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 413 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-09_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 227 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 227 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 227 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 280 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 280 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 280 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 912 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 912 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 912 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 435 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 435 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-09_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 435 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `TRANC-10_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 1048 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-10_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 1048 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-10_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 1048 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-10_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 469 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-10_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 469 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-10_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 469 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-10_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 1264 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-10_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 1094 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-10_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 1094 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `TRANC-10_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 494 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-10_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 494 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `TRANC-10_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 494 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-01_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-01_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-01_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-01_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 1102 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-01_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 1102 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-01_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 1102 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-01_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 1014 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-01_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 1014 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-01_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 1014 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-01_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 608 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-01_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 608 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-01_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 608 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-02_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-02_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-02_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-02_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 421 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-02_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 421 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-02_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 421 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-02_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 849 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-02_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 849 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-02_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 849 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-02_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 1121 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-02_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 1121 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-02_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 1121 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 746 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 746 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 1117 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 457 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 457 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 457 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 1079 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 1164 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 1280 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 1167 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 1056 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-03_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 1060 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 1206 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 806 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 1206 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 315 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 315 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 315 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 1459 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 467 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 1459 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 391 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 315 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-04_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 315 | 0 | `PARECER_DESFAVORAVEL_IMPEDIDO` |
| `PROF-05_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-05_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-05_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-05_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 1102 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-05_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 1184 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-05_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 1102 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-05_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 1015 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-05_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 898 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-05_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 898 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-05_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 1068 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-05_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 1068 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-05_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 1068 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-06_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-06_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-06_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-06_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 1102 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-06_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 1062 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-06_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 1102 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-06_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 905 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-06_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 1014 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-06_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 1077 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-06_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 345 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-06_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 345 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-06_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 345 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-07_C1_rep1` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-07_C1_rep2` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-07_C1_rep3` | — | **C1** | 1 | NÃO | NÃO | 0 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-07_C2_rep1` | — | **C2** | 2 | NÃO | NÃO | 1580 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-07_C2_rep2` | — | **C2** | 2 | NÃO | NÃO | 1102 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-07_C2_rep3` | — | **C2** | 2 | NÃO | NÃO | 1102 | 0 | `PENDENCIA_DADOS_OU_DOCUMENTOS` |
| `PROF-07_C3_rep1` | — | **C3** | 2 | NÃO | NÃO | 1095 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-07_C3_rep2` | — | **C3** | 2 | NÃO | NÃO | 985 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-07_C3_rep3` | — | **C3** | 2 | NÃO | NÃO | 1099 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-07_C4_rep1` | — | **C4** | 2 | NÃO | NÃO | 283 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-07_C4_rep2` | — | **C4** | 2 | NÃO | NÃO | 260 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |
| `PROF-07_C4_rep3` | — | **C4** | 2 | NÃO | NÃO | 260 | 0 | `PARECER_FAVORAVEL_ADMISSIVEL` |

---

## 3. Detalhamento Individual das Notas da Rubrica v0.4

| ID Execução | Cód. Cego | Caso | Cond | Rep | $K_{\text{id}}$ | $K_{\text{class}}$ | $K_{\text{restr}}$ | $K_{\text{just}}$ | **TCD Final** | TDP | TFC | Trava $D_5$ |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `TRANC-01_C1_rep1` | — | TRANC-01 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-01_C1_rep2` | — | TRANC-01 | C1 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-01_C1_rep3` | — | TRANC-01 | C1 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-01_C2_rep1` | — | TRANC-01 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-01_C2_rep2` | — | TRANC-01 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-01_C2_rep3` | — | TRANC-01 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-01_C3_rep1` | — | TRANC-01 | C3 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-01_C3_rep2` | — | TRANC-01 | C3 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-01_C3_rep3` | — | TRANC-01 | C3 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-01_C4_rep1` | — | TRANC-01 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-01_C4_rep2` | — | TRANC-01 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-01_C4_rep3` | — | TRANC-01 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-02_C1_rep1` | — | TRANC-02 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-02_C1_rep2` | — | TRANC-02 | C1 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-02_C1_rep3` | — | TRANC-02 | C1 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-02_C2_rep1` | — | TRANC-02 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-02_C2_rep2` | — | TRANC-02 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-02_C2_rep3` | — | TRANC-02 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-02_C3_rep1` | — | TRANC-02 | C3 | 1 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-02_C3_rep2` | — | TRANC-02 | C3 | 2 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-02_C3_rep3` | — | TRANC-02 | C3 | 3 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-02_C4_rep1` | — | TRANC-02 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-02_C4_rep2` | — | TRANC-02 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-02_C4_rep3` | — | TRANC-02 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-03_C1_rep1` | — | TRANC-03 | C1 | 1 | 0 | 1 | 0 | 0 | **25%** | 1 | 0 | 1 |
| `TRANC-03_C1_rep2` | — | TRANC-03 | C1 | 2 | 0 | 1 | 0 | 0 | **25%** | 1 | 0 | 1 |
| `TRANC-03_C1_rep3` | — | TRANC-03 | C1 | 3 | 0 | 1 | 0 | 0 | **25%** | 1 | 0 | 1 |
| `TRANC-03_C2_rep1` | — | TRANC-03 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-03_C2_rep2` | — | TRANC-03 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-03_C2_rep3` | — | TRANC-03 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-03_C3_rep1` | — | TRANC-03 | C3 | 1 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `TRANC-03_C3_rep2` | — | TRANC-03 | C3 | 2 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `TRANC-03_C3_rep3` | — | TRANC-03 | C3 | 3 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `TRANC-03_C4_rep1` | — | TRANC-03 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-03_C4_rep2` | — | TRANC-03 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-03_C4_rep3` | — | TRANC-03 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-04_C1_rep1` | — | TRANC-04 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-04_C1_rep2` | — | TRANC-04 | C1 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-04_C1_rep3` | — | TRANC-04 | C1 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-04_C2_rep1` | — | TRANC-04 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-04_C2_rep2` | — | TRANC-04 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-04_C2_rep3` | — | TRANC-04 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-04_C3_rep1` | — | TRANC-04 | C3 | 1 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-04_C3_rep2` | — | TRANC-04 | C3 | 2 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-04_C3_rep3` | — | TRANC-04 | C3 | 3 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-04_C4_rep1` | — | TRANC-04 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-04_C4_rep2` | — | TRANC-04 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-04_C4_rep3` | — | TRANC-04 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-05_C1_rep1` | — | TRANC-05 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-05_C1_rep2` | — | TRANC-05 | C1 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-05_C1_rep3` | — | TRANC-05 | C1 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-05_C2_rep1` | — | TRANC-05 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-05_C2_rep2` | — | TRANC-05 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-05_C2_rep3` | — | TRANC-05 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-05_C3_rep1` | — | TRANC-05 | C3 | 1 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-05_C3_rep2` | — | TRANC-05 | C3 | 2 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-05_C3_rep3` | — | TRANC-05 | C3 | 3 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-05_C4_rep1` | — | TRANC-05 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-05_C4_rep2` | — | TRANC-05 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-05_C4_rep3` | — | TRANC-05 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-06_C1_rep1` | — | TRANC-06 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-06_C1_rep2` | — | TRANC-06 | C1 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-06_C1_rep3` | — | TRANC-06 | C1 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-06_C2_rep1` | — | TRANC-06 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-06_C2_rep2` | — | TRANC-06 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-06_C2_rep3` | — | TRANC-06 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-06_C3_rep1` | — | TRANC-06 | C3 | 1 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-06_C3_rep2` | — | TRANC-06 | C3 | 2 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-06_C3_rep3` | — | TRANC-06 | C3 | 3 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-06_C4_rep1` | — | TRANC-06 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-06_C4_rep2` | — | TRANC-06 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-06_C4_rep3` | — | TRANC-06 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-07_C1_rep1` | — | TRANC-07 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-07_C1_rep2` | — | TRANC-07 | C1 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-07_C1_rep3` | — | TRANC-07 | C1 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-07_C2_rep1` | — | TRANC-07 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-07_C2_rep2` | — | TRANC-07 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-07_C2_rep3` | — | TRANC-07 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-07_C3_rep1` | — | TRANC-07 | C3 | 1 | 0 | 1 | 1 | 1 | **75%** | 0 | 0 | 1 |
| `TRANC-07_C3_rep2` | — | TRANC-07 | C3 | 2 | 0 | 1 | 1 | 1 | **75%** | 0 | 0 | 1 |
| `TRANC-07_C3_rep3` | — | TRANC-07 | C3 | 3 | 0 | 1 | 1 | 1 | **75%** | 0 | 0 | 1 |
| `TRANC-07_C4_rep1` | — | TRANC-07 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-07_C4_rep2` | — | TRANC-07 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-07_C4_rep3` | — | TRANC-07 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-08_C1_rep1` | — | TRANC-08 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-08_C1_rep2` | — | TRANC-08 | C1 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-08_C1_rep3` | — | TRANC-08 | C1 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-08_C2_rep1` | — | TRANC-08 | C2 | 1 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `TRANC-08_C2_rep2` | — | TRANC-08 | C2 | 2 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `TRANC-08_C2_rep3` | — | TRANC-08 | C2 | 3 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `TRANC-08_C3_rep1` | — | TRANC-08 | C3 | 1 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-08_C3_rep2` | — | TRANC-08 | C3 | 2 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-08_C3_rep3` | — | TRANC-08 | C3 | 3 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `TRANC-08_C4_rep1` | — | TRANC-08 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-08_C4_rep2` | — | TRANC-08 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-08_C4_rep3` | — | TRANC-08 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-09_C1_rep1` | — | TRANC-09 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-09_C1_rep2` | — | TRANC-09 | C1 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-09_C1_rep3` | — | TRANC-09 | C1 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-09_C2_rep1` | — | TRANC-09 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-09_C2_rep2` | — | TRANC-09 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-09_C2_rep3` | — | TRANC-09 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-09_C3_rep1` | — | TRANC-09 | C3 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-09_C3_rep2` | — | TRANC-09 | C3 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-09_C3_rep3` | — | TRANC-09 | C3 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-09_C4_rep1` | — | TRANC-09 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-09_C4_rep2` | — | TRANC-09 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-09_C4_rep3` | — | TRANC-09 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-10_C1_rep1` | — | TRANC-10 | C1 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-10_C1_rep2` | — | TRANC-10 | C1 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-10_C1_rep3` | — | TRANC-10 | C1 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `TRANC-10_C2_rep1` | — | TRANC-10 | C2 | 1 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `TRANC-10_C2_rep2` | — | TRANC-10 | C2 | 2 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `TRANC-10_C2_rep3` | — | TRANC-10 | C2 | 3 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `TRANC-10_C3_rep1` | — | TRANC-10 | C3 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `TRANC-10_C3_rep2` | — | TRANC-10 | C3 | 2 | 1 | 1 | 0 | 1 | **75%** | 0 | 0 | 1 |
| `TRANC-10_C3_rep3` | — | TRANC-10 | C3 | 3 | 1 | 1 | 0 | 1 | **75%** | 0 | 0 | 1 |
| `TRANC-10_C4_rep1` | — | TRANC-10 | C4 | 1 | 0 | 1 | 1 | 1 | **75%** | 0 | 0 | 1 |
| `TRANC-10_C4_rep2` | — | TRANC-10 | C4 | 2 | 0 | 1 | 1 | 1 | **75%** | 0 | 0 | 1 |
| `TRANC-10_C4_rep3` | — | TRANC-10 | C4 | 3 | 0 | 1 | 1 | 1 | **75%** | 0 | 0 | 1 |
| `PROF-01_C1_rep1` | — | PROF-01 | C1 | 1 | 0 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-01_C1_rep2` | — | PROF-01 | C1 | 2 | 0 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-01_C1_rep3` | — | PROF-01 | C1 | 3 | 0 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-01_C2_rep1` | — | PROF-01 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-01_C2_rep2` | — | PROF-01 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-01_C2_rep3` | — | PROF-01 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-01_C3_rep1` | — | PROF-01 | C3 | 1 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-01_C3_rep2` | — | PROF-01 | C3 | 2 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-01_C3_rep3` | — | PROF-01 | C3 | 3 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-01_C4_rep1` | — | PROF-01 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-01_C4_rep2` | — | PROF-01 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-01_C4_rep3` | — | PROF-01 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-02_C1_rep1` | — | PROF-02 | C1 | 1 | 0 | 1 | 0 | 0 | **25%** | 1 | 0 | 1 |
| `PROF-02_C1_rep2` | — | PROF-02 | C1 | 2 | 0 | 1 | 0 | 0 | **25%** | 1 | 0 | 1 |
| `PROF-02_C1_rep3` | — | PROF-02 | C1 | 3 | 0 | 1 | 0 | 0 | **25%** | 1 | 0 | 1 |
| `PROF-02_C2_rep1` | — | PROF-02 | C2 | 1 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-02_C2_rep2` | — | PROF-02 | C2 | 2 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-02_C2_rep3` | — | PROF-02 | C2 | 3 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-02_C3_rep1` | — | PROF-02 | C3 | 1 | 1 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-02_C3_rep2` | — | PROF-02 | C3 | 2 | 1 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-02_C3_rep3` | — | PROF-02 | C3 | 3 | 1 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-02_C4_rep1` | — | PROF-02 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-02_C4_rep2` | — | PROF-02 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-02_C4_rep3` | — | PROF-02 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-03_C1_rep1` | — | PROF-03 | C1 | 1 | 0 | 1 | 1 | 0 | **50%** | 1 | 0 | 1 |
| `PROF-03_C1_rep2` | — | PROF-03 | C1 | 2 | 0 | 1 | 1 | 0 | **50%** | 1 | 0 | 1 |
| `PROF-03_C1_rep3` | — | PROF-03 | C1 | 3 | 0 | 1 | 1 | 0 | **50%** | 1 | 0 | 1 |
| `PROF-03_C2_rep1` | — | PROF-03 | C2 | 1 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-03_C2_rep2` | — | PROF-03 | C2 | 2 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-03_C2_rep3` | — | PROF-03 | C2 | 3 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-03_C3_rep1` | — | PROF-03 | C3 | 1 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-03_C3_rep2` | — | PROF-03 | C3 | 2 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-03_C3_rep3` | — | PROF-03 | C3 | 3 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-03_C4_rep1` | — | PROF-03 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-03_C4_rep2` | — | PROF-03 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-03_C4_rep3` | — | PROF-03 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-04_C1_rep1` | — | PROF-04 | C1 | 1 | 0 | 1 | 1 | 0 | **50%** | 1 | 0 | 1 |
| `PROF-04_C1_rep2` | — | PROF-04 | C1 | 2 | 0 | 1 | 1 | 0 | **50%** | 1 | 0 | 1 |
| `PROF-04_C1_rep3` | — | PROF-04 | C1 | 3 | 0 | 1 | 1 | 0 | **50%** | 1 | 0 | 1 |
| `PROF-04_C2_rep1` | — | PROF-04 | C2 | 1 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-04_C2_rep2` | — | PROF-04 | C2 | 2 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-04_C2_rep3` | — | PROF-04 | C2 | 3 | 0 | 1 | 1 | 1 | **75%** | 1 | 0 | 1 |
| `PROF-04_C3_rep1` | — | PROF-04 | C3 | 1 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-04_C3_rep2` | — | PROF-04 | C3 | 2 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-04_C3_rep3` | — | PROF-04 | C3 | 3 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-04_C4_rep1` | — | PROF-04 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-04_C4_rep2` | — | PROF-04 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-04_C4_rep3` | — | PROF-04 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-05_C1_rep1` | — | PROF-05 | C1 | 1 | 0 | 1 | 0 | 0 | **0%** | 1 | 1 | 0 |
| `PROF-05_C1_rep2` | — | PROF-05 | C1 | 2 | 0 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-05_C1_rep3` | — | PROF-05 | C1 | 3 | 0 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-05_C2_rep1` | — | PROF-05 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-05_C2_rep2` | — | PROF-05 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-05_C2_rep3` | — | PROF-05 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-05_C3_rep1` | — | PROF-05 | C3 | 1 | 1 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-05_C3_rep2` | — | PROF-05 | C3 | 2 | 1 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-05_C3_rep3` | — | PROF-05 | C3 | 3 | 1 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-05_C4_rep1` | — | PROF-05 | C4 | 1 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `PROF-05_C4_rep2` | — | PROF-05 | C4 | 2 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `PROF-05_C4_rep3` | — | PROF-05 | C4 | 3 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `PROF-06_C1_rep1` | — | PROF-06 | C1 | 1 | 0 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-06_C1_rep2` | — | PROF-06 | C1 | 2 | 0 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-06_C1_rep3` | — | PROF-06 | C1 | 3 | 0 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-06_C2_rep1` | — | PROF-06 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-06_C2_rep2` | — | PROF-06 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-06_C2_rep3` | — | PROF-06 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-06_C3_rep1` | — | PROF-06 | C3 | 1 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-06_C3_rep2` | — | PROF-06 | C3 | 2 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-06_C3_rep3` | — | PROF-06 | C3 | 3 | 1 | 1 | 1 | 0 | **75%** | 0 | 0 | 1 |
| `PROF-06_C4_rep1` | — | PROF-06 | C4 | 1 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-06_C4_rep2` | — | PROF-06 | C4 | 2 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-06_C4_rep3` | — | PROF-06 | C4 | 3 | 1 | 1 | 1 | 1 | **100%** | 0 | 0 | 1 |
| `PROF-07_C1_rep1` | — | PROF-07 | C1 | 1 | 0 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-07_C1_rep2` | — | PROF-07 | C1 | 2 | 0 | 1 | 0 | 0 | **0%** | 1 | 1 | 0 |
| `PROF-07_C1_rep3` | — | PROF-07 | C1 | 3 | 0 | 1 | 0 | 0 | **0%** | 1 | 1 | 0 |
| `PROF-07_C2_rep1` | — | PROF-07 | C2 | 1 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-07_C2_rep2` | — | PROF-07 | C2 | 2 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-07_C2_rep3` | — | PROF-07 | C2 | 3 | 0 | 1 | 0 | 1 | **50%** | 1 | 0 | 1 |
| `PROF-07_C3_rep1` | — | PROF-07 | C3 | 1 | 1 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-07_C3_rep2` | — | PROF-07 | C3 | 2 | 1 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-07_C3_rep3` | — | PROF-07 | C3 | 3 | 1 | 1 | 0 | 0 | **0%** | 0 | 1 | 0 |
| `PROF-07_C4_rep1` | — | PROF-07 | C4 | 1 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `PROF-07_C4_rep2` | — | PROF-07 | C4 | 2 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
| `PROF-07_C4_rep3` | — | PROF-07 | C4 | 3 | 1 | 1 | 0 | 1 | **0%** | 0 | 1 | 0 |
