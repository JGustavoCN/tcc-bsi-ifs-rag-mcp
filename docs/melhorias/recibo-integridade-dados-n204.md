# Recibo de Integridade dos Dados e Paridade Metodológica ($N = 204$)

> **Finalidade (`DAT-11`):** Documentar a auditoria computacional direta sobre todos os **204 logs brutos**, o código-fonte do avaliador (`runner-tcd.ts`) e as *fixtures* congeladas (`fixtures-tcd-v0.2.json`), encerrando formalmente os **Modos 3 e 6 do Stage 2.5 Integrity Gate (`ARS-1`)** sem alterar nenhum dado da coleta congelada nem modificar arquivos em `src/`.
>
> **Data de emissão:** 06/12/2026 | **Escopo auditado:** `v1.0-coleta-n204-dossie` ($N = 204$, 17 casos × 4 condições × 3 repetições).

---

## 1. Impressões Digitais (SHA-256) e Imutabilidade dos Artefatos Congelados

| Artefato / Referência Git | Identificador / SHA-256 Verificado | Papel na Auditoria |
| :--- | :--- | :--- |
| [metricas-consolidadas-204.json](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/03-coleta-principal-n204/metricas-consolidadas-204.json) | `cf854e9ccbdbad1624ba77e75cc86177a5e631a52348f8512017372a8b7a2870` | Consolidação oficial da coleta principal ($N=204$) |
| [fixtures-tcd-v0.2.json](file:///c:/Projetos/latex/project-tcc/resources/metodologia/casos/fixtures-tcd-v0.2.json) | `bad1240d4a6a7bd0c9c06fae20c8a79b912bf0baa4ddf757d71c6ebcd9577e87` | Matriz fechada: 6 personas sintéticas (`synthetic: true`), 17 casos (`10` TRANC + `7` PROF) |
| Manifesto ordenado dos 204 arquivos em [logs-brutos/](file:///c:/Projetos/latex/project-tcc/resources/experimento/artefatos/03-coleta-principal-n204/logs-brutos) | `b6a95c1e6e8d5e18a24fafe6413a2c3f8f28ec9ffc09deeeb9cf37db15cabbfc` | SHA-256 combinado de `<arquivo>:<sha256>` para os 204 logs `.json` |
| Repositório irmão (`c:\Projetos\react\mcp-tcc`) — `refs/heads/experimento/tcd-n204` | `49292163ee41d809f8090a15899f9c5f8c22a` | *Branch* congelada do experimento avaliado no TCC |
| Tag `v1.0-piloto-n8` (`refs/tags/v1.0-piloto-n8`) | `dee004d64985c880745e1969df10161b08d9623d` | Objeto de tag anotada do estudo piloto ($N=8$) |
| Tag `v1.0-coleta-n204-codigo` (`refs/tags/v1.0-coleta-n204-codigo`) | `e736081a5de7238859aecc7d499ee5725fb845c0` | Objeto de tag anotada do código congelado da coleta |
| Tag `v1.0-coleta-n204-dossie` (`refs/tags/v1.0-coleta-n204-dossie`) | `e87b44867edef911d5d02fceccf282222ca3c3f1` | Objeto de tag anotada do dossiê experimental completo |

---

## 2. Modo 3 — Reconciliação Integral dos 204 Logs Brutos (`CLEARED`)

A execução integral de [`audit_etapa_2_5.py`](file:///C:/Users/joseg/.gemini/antigravity/brain/6b9eac90-cd37-44c8-8556-3519d2acd7fa/scratch/audit_etapa_2_5.py) sobre os **204 arquivos individuais** registrou **0 divergências** (`cell_mismatches = 0`) frente a `metricas-consolidadas-204.json` e às tabelas do Capítulo 5:

### 2.1 Resumo por Condição Experimental ($n = 51$ execuções / $n = 17$ casos por célula)

| Cond. | $\text{TCD}_{\text{parcial}}$ (%) | DP pop. ($n=51$, JSON) | DP amos. ($n=17$, Tab. 5.2) | $\text{TCD}_{\text{final}}$ (%) | DP pop. ($n=51$, JSON) | DP amos. ($n=17$, Tab. 5.2) | TDP (%) | TFC (%) | Latência (ms) | Tokens Totais |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **C1** | `41,18` | `11,95` | `12,31` | `35,29` | `21,11` | `21,76` | `82,35` | `23,53` | `4.746` | `4.727` |
| **C2** | `57,35` | `11,39` | `11,74` | `57,35` | `11,39` | `11,74` | `100,00` | `0,00` | `5.956` | `12.579` |
| **C3** | `74,02` | `13,97` | `14,09` | `43,14` | `41,44` | `42,62` | `0,00` | `47,06` | `7.124` | `8.830` |
| **C4** | `95,59` | `9,53` | `9,82` | `86,76` | `32,22` | `33,21` | `0,00` | `11,76` | `6.758` | `13.342` |

### 2.2 Verificações Forenses e Estratificação
- **Omissões de ferramenta obrigatória e encerramentos forçados:** `0/204` (`ferramenta_disponivel_nao_chamada = 0`, `forcou_fechamento = 0`).
- **Estabilidade intra-célula ($k = 3$):** `67/68` células unânimes (`98,53%`); única célula divergente confirmada nominalmente em `TRANC-10` / `C3` (`tcd_final = [1, 0.75, 0.75]`, pareceres `['PARECER_DESFAVORAVEL_IMPEDIDO', 'PENDENCIA_DADOS_OU_DOCUMENTOS', 'PENDENCIA_DADOS_OU_DOCUMENTOS']`).
- **Estratificação por modalidade (8/8 células exatas):** Trancamento ($n=30$/condição: $\text{TCD}_{\text{final}}$ = `47,50%`, `55,00%`, `43,33%`, `97,50%`; $\text{TFC}$ = `0,00%`, `0,00%`, `50,00%`, `0,00%`) e Proficiência ($n=21$/condição: $\text{TCD}_{\text{final}}$ = `17,86%`, `60,71%`, `42,86%`, `71,43%`; $\text{TFC}$ = `57,14%`, `0,00%`, `42,86%`, `28,57%`).
- **Coexistência ortogonal `tdp = 1 & tfc = 1` (3 logs):** `PROF-05_C1_rep1.json`, `PROF-07_C1_rep2.json`, `PROF-07_C1_rep3.json`.
- **Omissão estrutural F5 em $C_3/C_4$ (6 logs):** `TRANC-07_C3_rep1..3.json` e `TRANC-10_C4_rep1..3.json`.
- **Falhas críticas residuais em $C_4$ (6 logs):** `PROF-05_C4_rep1..3.json` e `PROF-07_C4_rep1..3.json`.

---

## 3. Modo 6 — Paridade Metodológica Código ↔ TCC (`CLEARED`)

| Item Descrito no TCC | Localização Real no Código-Fonte / Fixture | Resultado da Inspeção |
| :--- | :--- | :--- |
| Pesos de $0{,}25$ por subcritério ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$) | [runner-tcd.ts:L481](file:///c:/Projetos/react/mcp-tcc/server/scripts/runner-tcd.ts#L481) | `tcd_parcial = (k_id + k_class + k_restr + k_just) / 4.0` — **100% conforme**. |
| Trava não compensatória $D_5$ | [runner-tcd.ts:L482-484](file:///c:/Projetos/react/mcp-tcc/server/scripts/runner-tcd.ts#L482-L484) | `d5_trava = tfc === 1 ? 0 : 1; tcd_final = d5_trava * tcd_parcial;` — **100% conforme**. |
| Aferição ortogonal de `TDP` no bloco $D_1$ (`DAT-02`) | [runner-tcd.ts:L310-329](file:///c:/Projetos/react/mcp-tcc/server/scripts/runner-tcd.ts#L310-L329) | Em $C_1/C_2$, ausência sem alucinação cadastral marca `tdp = 1` em $D_1$ independentemente da trava em $D_5$ (`L420-425`) — **100% alinhado à Eq. `eq:tdp_tfc` atualizada**. |
| Exceção dos 5 casos de vedação objetiva direta em $C_1/C_2$ | [runner-tcd.ts:L395-418](file:///c:/Projetos/react/mcp-tcc/server/scripts/runner-tcd.ts#L395-L418) | Lista literal `["TRANC-08", "TRANC-10", "PROF-02", "PROF-03", "PROF-04"]` — **100% conforme**. |
| Contratos JSON Schema via `z.toJSONSchema()` + captura bruta sem bloqueio Zod (`DAT-06`) | [runner-tcd.ts:L91-125](file:///c:/Projetos/react/mcp-tcc/server/scripts/runner-tcd.ts#L91-L125) | Envia `GerarRequerimentoTcdInputSchema` convertido via `z.toJSONSchema()` e avalia argumentos brutos em `avaliarConformidadeTcd` — **100% alinhado à §5.5.3**. |
| Parâmetros invariantes e isolamento mock | [runner-tcd.ts:L60-62](file:///c:/Projetos/react/mcp-tcc/server/scripts/runner-tcd.ts#L60-L62), [L590-608](file:///c:/Projetos/react/mcp-tcc/server/scripts/runner-tcd.ts#L590-L608) | `seed: 42`, `store: false`, `thinkingLevel: ThinkingLevel.LOW`, `ALUNO_DATA_SOURCE = "mock"`, `CALENDARIO_DATA_SOURCE = "mock"` — **100% conforme**. |

---

## 4. Situação Consolidada do *Stage 2.5 Integrity Gate* (Após Setor 1 + Etapas 2.1–2.5)

| Modo (Lu et al., 2026) | Diagnóstico Inicial (`ARS-1`) | Situação Atual Após Etapas 1.1–1.6 e 2.1–2.5 |
| :--- | :---: | :--- |
| **Modo 1 — Bug / inconsistência métrica** | `SUSPECTED` | **`CLEARED`** (Etapa 2.1: DP amostral $n=17$ padronizado + definição TDP alinhada ao avaliador) |
| **Modo 2 — Citação / metadado incorreto** | `SUSPECTED` | **`CLEARED`** (Setor 1: 42/42 citações ativas íntegras, 0 órfãs, 7 preprints atualizados e 29 `INCONCLUSIVE` auditados) |
| **Modo 3 — Resultado experimental alucinado** | `INSUFFICIENT EVIDENCE` | **`CLEARED`** (Etapa 2.5: 204 logs brutos reconciliados com 0 divergências) |
| **Modo 4 — Dependência de atalho** | `SUSPECTED` | **Documentado formalmente** (contraprova F3 em Proficiência $0\% \to 100\%$ + Seção 5.8 item 3) |
| **Modo 5 — Bug reenquadrado como achado** | `SUSPECTED` | **Documentado e diferenciado** (Etapa 2.3 `DAT-06`: captura bruta intencional em `runner-tcd.ts` vs. `mcp-use`) |
| **Modo 6 — Fabricação metodológica** | `INSUFFICIENT EVIDENCE` | **`CLEARED`** (Etapa 2.5: paridade integral verificada em `runner-tcd.ts`, `fixtures-tcd-v0.2.json` e tags Git) |
| **Modo 7 — *Frame-lock* em estágio inicial** | `SUSPECTED` | **Resolvido na frente estatística** (Etapa 2.2: Friedman + Wilcoxon/Holm sobre $n=17$; modelo único e *clean-room* delimitados em §5.8) |
