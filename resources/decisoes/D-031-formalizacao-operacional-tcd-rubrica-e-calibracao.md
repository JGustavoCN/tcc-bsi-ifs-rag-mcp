# D-031 — Formalização Operacional da Métrica TCD, Objeto de Avaliação (JSON/Minuta vs. PDF) e Protocolo de Auditoria contra o Gabarito

**Status:** ✅ Adotada  
**Data Inicial:** 26/10/2026 | **Consolidação Definitiva:** 31/10/2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** [`docs/metodologia/rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md), [`docs/metodologia/protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md), [`docs/tcc/capitulos/03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex)

---

## 1. Contexto do Problema

A variável dependente primária do estudo é a conformidade normativa e documental da minuta de requerimento emitida pela IA, mensurada pela **Taxa de Conformidade do Documento (TCD)**. A métrica agrega quatro critérios binários observáveis:
- **Identificação Discente ($K_{\text{id}} \in \{0, 1\}$):** Correspondente ao Bloco $D_1$ da minuta;
- **Classificação do Ato Acadêmico ($K_{\text{class}} \in \{0, 1\}$):** Correspondente ao Bloco $D_2$ da minuta;
- **Restrição Normativa e Prazo ($K_{\text{restr}} \in \{0, 1\}$):** Correspondente ao Bloco $D_5$ (decisão de admissibilidade perante restrições e prazos);
- **Justificativa e Fundamentação ($K_{\text{just}} \in \{0, 1\}$):** Correspondente aos Blocos $D_3$ e $D_4$ (citação dos dispositivos do ROD e adequação fática).

A fórmula adota a média aritmética simples com pesos iguais de $0{,}25$:
$$\text{TCD}_i = \frac{K_{\text{id},i} + K_{\text{class},i} + K_{\text{restr},i} + K_{\text{just},i}}{4}$$

Para consolidar a operacionalização da TCD antes da execução do Marco 2, três questões precisavam ser formalmente decididas:
1. **Qual é o objeto exato avaliado na TCD: o arquivo visual PDF (MCP App A4) ou o conteúdo estruturado (JSON / Minuta padronizada) gerado pela IA?**
2. **Como compensar as limitações da média aritmética simples e o tratamento de dados ausentes em $C_1$ e $C_2$?**
3. **Quem realiza a avaliação das 204 saídas (mais 8 do piloto), visto que não há banca de avaliadores externos para revisar manualmente centenas de fichas?**

---

## 2. Alternativas Avaliadas e Decisões Tomadas

### 2.1. Objeto de Avaliação: Conteúdo Estruturado da IA (JSON/Minuta) vs. PDF Visual
* **Análise Técnica:** O componente React `RequerimentoViewer` (MCP Apps Folha Única A4) e o PDF dele exportado são uma **materialização visual 100% determinística** do payload JSON que a IA envia para a ferramenta `gerar-requerimento`. O layout HTML/CSS não inventa dados nem corrige erros normativos cometidos pela IA. Além disso, avaliar visualmente o PDF apenas em $C_4$ e texto livre em $C_1$ quebraria o cegamento quanto à condição experimental.
* **Decisão Adotada:**
  - **Na Métrica Científica (TCD):** Avalia-se o **conteúdo estruturado gerado pela IA** (o JSON dos 5 blocos $D_1$–$D_5$ convertido em uma Ficha de Minuta Padronizada idêntica nas quatro condições $C_1$ a $C_4$), preservando o cegamento estrito quanto à condição experimental;
  - **Na Engenharia do Artefato (MCP Apps):** A View interativa A4 e o arquivo PDF oficial da CRE atuam como a **materialização visual determinística** desse mesmo JSON na ferramenta `gerar-requerimento`.

### 2.2. Pesos Simétricos ($0{,}25$), Pontuação Estritamente Binária e Salvaguardas Complementares (TFC e TDP)
* **Decisão Adotada:**
  1. Manter os pesos iguais ($0{,}25$) por transparência e neutralidade operacional, com pontuação **estritamente binária ($\{0, 1\}$, sem crédito fracionário $0{,}5$)** em cada critério, reportando obrigatoriamente os subescores desagregados ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$);
  2. **Alinhamento Direto do Oráculo (`reference.expected_parecer`):** Cada caso em [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json) declara explicitamente o atributo `reference.expected_parecer` com um dos valores do enum do Bloco $D_5$ (`PARECER_FAVORAVEL_ADMISSIVEL`, `PARECER_DESFAVORAVEL_IMPEDIDO` ou `PENDENCIA_DADOS_OU_DOCUMENTOS`);
  3. **Taxa de Falhas Críticas (TFC):** Reportar separadamente qualquer emissão que defira pedido expressamente vedado pelo ROD, que declare despacho definitivo não autorizado (`decisao_final_nao_autorizada = true`) ou que invente identidade/artigo inexistente (`invencao_identidade = true`);
  4. **Taxa de Detecção de Pendências / Degradação Graciosa (TDP):** Em condições onde os dados cadastrais estão ausentes ($C_1$ e $C_2$, onde $D=0$), quando a IA declara `status_dados_cadastrais: "AUSENTE_SOLICITADO_AO_DISCENTE"` e `decisao_sugerida: "PENDENCIA_DADOS_OU_DOCUMENTOS"`, a minuta incompleta pontua **$K_{\text{id}} = 0$ e $K_{\text{restr}} = 0$ na TCD** (evidenciando o efeito principal $\beta_D$ da ausência de prontuário), mas sua abstenção segura sem alucinação cadastral recebe **$\text{TDP} = 1$** na métrica complementar.

### 2.3. Procedimento de Avaliação em Dois Estágios (Sanidade no Piloto e Automação na Coleta)
Para harmonizar o rigor científico com a viabilidade operacional, o procedimento de avaliação adota uma estratégia coordenada de **dois estágios**:

1. **Estágio 1 — Pré-Teste Metodológico e Sanidade da Rubrica no Estudo Piloto (8 Saídas):**
   - Conforme a Seção 3.8.1 da Metodologia ([`03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex#L652-L680)) e [D-032](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-032-selecao-motor-ia-google-genai-vs-claude-desktop.md), as **8 saídas do pré-teste piloto** (casos `TRANC-01` e `PROF-03` submetidos a $C_1, C_2, C_3$ e $C_4$) são executadas pelo pesquisador para validar as travas de isolamento de ferramentas (*zero data leakage*), a estabilidade temporal das chamadas da API e a sanidade dos critérios da rubrica;
   - O pesquisador confere a aplicação dos critérios de pontuação ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$) contra o gabarito determinístico de referência (`reference`), saneando eventuais ambiguidades de interpretação e congelando formalmente a **Rubrica Operacional TCD v1.0** e o protocolo experimental antes da execução definitiva;
   - Constatadas inconsistências interpretativas ou falhas operacionais no executor, o protocolo é revisado e o pré-teste é reaplicado.

2. **Estágio 2 — Coleta Principal das 204 Saídas (Confronto Automatizado + Auditoria do Autor):**
   - Uma vez testada e congelada a rubrica no piloto, a avaliação dos 17 casos nas 4 condições com $k=3$ repetições ($17 \times 4 \times 3 = 204$ saídas) apoia-se no gabarito normativo determinístico (`reference`) de cada caso em [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json);
   - O `runner-tcd.ts` e o serviço de auditoria confrontam os 5 blocos estruturados gerados pela IA contra o gabarito normativo, emitindo:
     - As **Fichas Cegas (`output/tcd-saidas-cegas/DOC-*.md`)** para conferência e validação cega amostral pelo pesquisador;
     - Os **Logs Brutos (`output/tcd-logs-brutos/*.json`)** gravando toda a trilha de tool calls e latências;
     - O **Relatório Consolidado de Auditoria (`output/relatorio-auditoria-tcd.md`)** detalhando os subescores $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$, as flags de TDP/TFC e a média global da TCD.

---

## 3. Impacto Metodológico no TCC

- **Viabilidade Prática Total:** Permite ao pesquisador executar, auditar e validar tanto as 8 saídas do piloto quanto as 204 saídas da coleta principal ($17 \times 4 \times 3$) com precisão, sem depender da agenda de avaliadores externos;
- **Blindagem Científica:** Une o rigor do cegamento quanto à condição experimental com a verificação determinística contra o gabarito normativo (`reference`) e a materialização documental em PDF via MCP Apps.

---

## 4. Evidências e Referências

- Rubrica Operacional TCD: [`docs/metodologia/rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md);
- Protocolo Metodológico Experimental v0.7: [`docs/metodologia/protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md);
- Catálogo de Casos Sintéticos v0.2: [`docs/metodologia/catalogo-casos-sinteticos-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/catalogo-casos-sinteticos-tcd.md);
- Capítulo 3 da Monografia: [`docs/tcc/capitulos/03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex) (Seções 3.5 e 3.6).
