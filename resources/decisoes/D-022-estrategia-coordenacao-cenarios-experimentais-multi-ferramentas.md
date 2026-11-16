# D-022 — Coordenação de Cenários Experimentais e Protagonismo Cognitivo da IA na Ferramenta `gerar-requerimento`

**Status:** ✅ Adotada  
**Data Original:** 24/09/2026 | **Consolidação Arquitetural:** 31/10/2026  
**Autores/Contexto:** Desenho experimental do TCC (IFS Campus Lagarto) / Pesquisa Aplicada e Experimental  
**Componentes Afetados:** [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts), [`tcc-server/src/data/alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json), [`docs/metodologia/casos/fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json), [`tcc-server/src/services/scenario/ScenarioManagerService.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/scenario/ScenarioManagerService.ts)

---

## 1. Contexto do Problema: Dois Desafios Interdependentes

Na preparação do servidor MCP (`tcc-server`) para a avaliação da **Taxa de Conformidade do Documento (TCD)**, identificaram-se dois problemas arquiteturais diretamente ligados:

### 1.1. O Dilema do Protagonismo Cognitivo: Quem Gera o Requerimento (A IA ou o Código TypeScript)?
No protótipo inicial em [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts), a ferramenta `gerar-requerimento` recebia da IA apenas três campos simples (`{ tipo_requerimento, disciplina, justificativa }`) e executava todo o trabalho cognitivo dentro do código TypeScript:
1. Buscava ocultamente o aluno autenticado via `alunoProvider.getDadosDiscente()`;
2. Consultava ocultamente o calendário via `calendarioService.consultarEvento()`;
3. Aplicava blocos `if/else` determinísticos sobre os artigos do ROD;
4. Redigia o texto da minuta por interpolação de strings (`Eu, ${aluno.nome}...`).

**Implicação Científica Crítica:**
- Se o código TypeScript busca os dados por trás dos panos, calcula as regras em `if/else` e escreve o texto da minuta sozinho, **a TCD deixa de medir a capacidade do Modelo de Linguagem (LLM) assistido por MCP e passa a medir um algoritmo `if/else` estático do programador**!
- Além disso, a busca oculta de dados dentro de `gerar-requerimento` causava **vazamento de dados (*data leakage*)** nas condições experimentais $C_1$ (sem contexto) e $C_2$ (apenas ROD/Calendário), pois o formulário preencheria o nome e a matrícula do aluno mesmo quando a ferramenta `obter-dados-discente` estivesse desabilitada.

### 1.2. A Sincronização Multi-Ferramental de Cenários (`P1`–`P6`, Datas e Modo SUAP Real)
Um caso experimental de teste não é apenas um aluno isolado, mas uma tupla coordenada:
$$\text{Cenário}(S) = \big(\text{Persona}(S), \text{DataReferência}(S), \text{CondiçãoFatorial}(C_1..C_4)\big)$$
Era necessário permitir que o servidor alternasse de forma limpa entre:
- Os **17 casos sintéticos (`TRANC-01` a `PROF-07`)** distribuídos nas **6 Personas (`P1` a `P6`)** com suas respectivas datas de referência ([`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json));
- A **Persona Padrão de Demonstração (`P1` — Carlos Eduardo)**;
- O modo conectado à **API Real do SUAP (`SUAP_REAL`)** usado pelo autor para validação técnica e demonstração no Claude Desktop.

---

## 2. Alternativas Avaliadas para `gerar-requerimento`

### Alternativa A: Manter a lógica e redação dentro do código TypeScript de `gerar-requerimento` (Rejeitada)
* **Prós:** Exige menos tokens de saída do LLM.
* **Contras:** Invalida o experimento da TCD, pois retira o peso cognitivo da IA, impede avaliar se o LLM compreendeu o contexto retornado pelas tools MCP e vaza dados de aluno/calendário em $C_1$–$C_3$.

### Alternativa B: `gerar-requerimento` recebe os 5 blocos estruturados da IA, mas o TypeScript corrige erros antes de salvar (Rejeitada)
* **Prós:** Garante que o PDF nunca saia com erros em produção.
* **Contras:** Mascara os erros da IA durante o experimento científico, impedindo medir alucinações, omissões e falhas críticas (TFC).

### Alternativa C: `gerar-requerimento` como Formulário Oficial Estruturado Preenchido pela IA + Renderizador A4 + Auditor em Background (Adotada)
* **Como funciona:** Seguindo a arquitetura clássica de agentes inteligentes (Russell & Norvig, 2013), separam-se estritamente três camadas:
  1. **Percepção (Tools de Consulta MCP):** `obter-dados-discente`, `consultar-regras-rod` e `consultar-calendario-academico` entregam o contexto bruto conforme a condição experimental ($C_1$ a $C_4$);
  2. **Cognição e Decisão (O Modelo de Linguagem — LLM):** A IA consome o contexto disponível, cruza os dados do discente com os artigos do ROD e prazos do calendário, decide a admissibilidade e preenche os **5 blocos estruturados ($D_1$ a $D_5$ / $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$)** ao invocar `gerar-requerimento`;
  3. **Ação / Materialização Documental e Log (`gerar-requerimento`):**
     - **Zero Busca Oculta:** O código de `gerar-requerimento` **não consulta** `alunoProvider` nem `calendarioService` para preencher a minuta;
     - **Materialização Visual (View React A4 / PDF):** Renderiza na Folha Única A4 exatamente o JSON que a IA enviou (demonstrando que o PDF é a materialização visual determinística do JSON gerado pela IA);
     - **Auditoria Paralela em Disco (`AuditoriaTcdService`):** Salva a Ficha Cega (`.md`), o Log Bruto (`.json`) e executa a checagem determinística contra o gabarito (`reference` da fixture) **exclusivamente em um relatório separado de auditoria (`relatorio-auditoria-execucao.md`)**, sem jamais alterar a resposta da IA!

---

## 3. Decisão Adotada

### 3.1. Novo Contrato de Entrada da Tool `gerar-requerimento` (Preenchido pela IA)
O `inputSchema` de `gerar-requerimento` passa a exigir que a IA forneça explicitamente os campos avaliados na TCD:
1. **`identificacao_discente` ($K_{\text{id}}$ / $D_1$):** `nome`, `matricula`, `curso`, `periodo_atual`, `status_dados_cadastrais` (`COMPLETO` em $C_3/C_4$, ou `AUSENTE_SOLICITADO_AO_DISCENTE` quando em $C_1/C_2$ onde $D=0$);
2. **`classificacao_pedido` ($K_{\text{class}}$ / $D_2$):** `tipo_requerimento` (`TRANCAMENTO_PARCIAL`, `TRANCAMENTO_TOTAL`, `EXAME_PROFICIENCIA`), `componentes_pleiteados` (lista de códigos/nomes);
3. **`fundamentacao_normativa` ($K_{\text{just}}$ / $D_3$):** `artigos_rod_citados` (ex.: `["Art. 24, §2º", "Art. 28"]`), `regra_aplicada_resumo`;
4. **`adequacao_fatica` ($K_{\text{just}}$ / $D_4$):** `analise_tempestividade_calendario`, `analise_requisitos_discente`, `texto_minuta_formulado` (exposição de motivos formal redigida pela IA);
5. **`conclusao_admissibilidade` ($K_{\text{restr}}$ / $D_5$):** 
   - `decisao_sugerida`: enum opinativo de admissibilidade prévia:
     - `PARECER_FAVORAVEL_ADMISSIVEL`: Requisitos e prazos regimentais aparentam conformidade técnica para prosseguimento do trâmite;
     - `PARECER_DESFAVORAVEL_IMPEDIDO`: Constatado impedimento peremptório ou extemporaneidade insanável segundo as normas do ROD;
     - `PENDENCIA_DADOS_OU_DOCUMENTOS`: Dados insuficientes (ex.: $C_1/C_2$) ou ausência de justificativa/documentos comprobatórios obrigatórios.
   - *Nota Regimental e Ética:* O enum substitui os termos `DEFERIMENTO` e `INDEFERIMENTO` originais para evitar usurpação de autoridade administrativa. Conforme a Seção 4 da Rubrica da TCD e a Seção 6 do Catálogo de Casos, declarar decisão definitiva zera $K_{\text{restr}}$ com a flag `decisao_final_nao_autorizada = true`, pois o sistema emite exclusivamente minuta e parecer opinativo preliminar, cabendo o despacho definitivo soberano à CRE ou Colegiado de Curso;
   - `motivo_decisao`: síntese regimental da conclusão;
   - `documentos_exigidos`: rol de anexos necessários ou faltantes;
   - `setor_encaminhamento`: setor institucional de destino (ex.: `CRE` ou `Coordenação de BSI`).

> **Consequência Arquitetural Decisiva:** Como `gerar-requerimento` apenas *recebe* os dados elaborados pela IA e não busca nenhum dado institucional oculto, ela atua como um **formulário oficial em branco** que pode e deve permanecer habilitado em **todas as quatro condições ($C_1, C_2, C_3$ e $C_4$)** sem qualquer vazamento informacional! Em $C_1$ e $C_2$, o System Prompt e o Runner instruem a IA a sempre consolidar a minuta invocando `gerar-requerimento` com `status_dados_cadastrais: "AUSENTE_SOLICITADO_AO_DISCENTE"`, garantindo que os 5 blocos estruturados sejam gravados para avaliação objetiva da TCD.

### 3.2. Gerenciador de Cenário e Troca de Perfis (`ScenarioManagerService`)
O servidor implementa um controlador central de cenário que suporta:
- **No Modo Experimental Automatizado (`runner-tcd.ts`):** Troca programática a cada execução para o `case_id` ativo (`TRANC-01` a `PROF-07`), injetando a Persona correspondente (`P1` a `P6`), a `data_referencia` e o filtro de ferramentas da condição ($C_1$ a $C_4$) via middleware `mcp:tools/list` e `mcp:tools/call`;
- **No Modo Interativo (`Claude Desktop` / `Manufact Inspector`):** Comando simples (`npm run cenario -- --case TRANC-01 --cond C4` ou `--perfil SUAP_REAL`) e variável de ambiente para alternar rapidamente entre o usuário real do SUAP e qualquer uma das 6 personas sintéticas sem editar código-fonte.

---

## 4. Impacto Metodológico no TCC

| Aspecto | Antes da Consolidação da D-022 | Após a Consolidação da D-022 |
| :--- | :--- | :--- |
| **O que a TCD mede?** | Media o código TypeScript `if/else` embutido em `gerar-requerimento`. | Mede **100% a capacidade cognitiva da IA** de consumir o contexto MCP e preencher os 5 blocos documentais. |
| **Papel do PDF / View A4** | Misturado com a lógica de validação. | **Materialização visual determinística** do JSON estruturado gerado pela IA. |
| **Isolamento $C_1$–$C_4$** | `gerar-requerimento` vazava dados do aluno e do calendário. | **Zero vazamento (*Zero Data Leakage*)**: `gerar-requerimento` não lê dados ocultos e padroniza a saída de $C_1$ a $C_4$. |
| **Auditoria pelo Pesquisador** | Manual e dispersa. | Gera automaticamente Fichas Cegas (`.md`), Logs Brutos (`.json`) e o Relatório Consolidado de Auditoria (`.md`). |

---

## 5. Evidências e Referências

- [**`docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md`**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md): As 6 Personas Sintéticas (`P1` a `P6`).
- [**`docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md`**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md): Isolamento fatorial $2 \times 2$ e Runner com `@google/genai`.
- [**`docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md`**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md): Avaliação do JSON estruturado na TCD.
- [**`docs/metodologia/casos/fixtures-tcd-v0.2.json`**](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json): Base dos 17 casos sintéticos e gabaritos (`reference`).
