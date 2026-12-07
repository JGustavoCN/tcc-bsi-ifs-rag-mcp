# Setor 4 — Dossiê Mestre de Defesa Oral, Slides e Rito Institucional IFS

> **Escopo:** Consolidação integral e 100% rastreável de todo o preparo para a **banca examinadora, sincronização dos slides de defesa, ritos institucionais do IFS (IN 06/2024) e roadmap pós-TCC para artigo científico**, unificando e deduplicando todas as perguntas difíceis levantadas pelo PaperOrchestra, `academic-research-skills` (ARS) e `CHECKLIST_DEFESA.md`.
>
> **Última auditoria-base:** 04/12/2026 | **Base auditada:** [slides/apresentacao.tex](file:///c:/Projetos/latex/project-tcc/slides/apresentacao.tex), [CHECKLIST_DEFESA.md](file:///c:/Projetos/latex/project-tcc/CHECKLIST_DEFESA.md), [banca_questions_expanded.json](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_results/banca_questions_expanded.json) e [agent_review.json](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_results/agent_review.json).

---

## 0. Protocolo Obrigatório de Execução (Para o Autor e Qualquer IA)

Este documento segue o mesmo protocolo rígido dos [Setor 1 (Referências)](file:///c:/Projetos/latex/project-tcc/docs/melhorias/setor-01-referencias.md), [Setor 2 (Dados e Estatística)](file:///c:/Projetos/latex/project-tcc/docs/melhorias/setor-02-dados-estatistica.md) e [Setor 3 (Escrita e LaTeX)](file:///c:/Projetos/latex/project-tcc/docs/melhorias/setor-03-escrita-latex.md). **Nenhuma IA deve editar `slides/apresentacao.tex` ou arquivos da monografia sem explicar primeiro e abrir um `/plan` dedicado à etapa.**

Para executar qualquer etapa `4.X`, siga obrigatoriamente os 6 passos abaixo:

1. **Ler a seção da Etapa `4.X`** e conferir a indexação na [Seção 4 (Banco Unificado)](#4-banco-unificado-e-deduplicado-das-14-perguntas-difíceis-de-banca-def-01-a-def-14).
2. **Explicar primeiro ao autor** em linguagem clara: (a) quais ajustes de slides ou roteiros serão trabalhados, (b) como eles espelham as alterações já aprovadas nos Setores 1–3 e (c) quais linhas exatas de `slides/apresentacao.tex` serão alteradas.
3. **Criar um `/plan` dedicado exclusivamente à Etapa `4.X`** (com diffs exatos) e **aguardar aprovação explícita**.
4. **Executar apenas o escopo aprovado** daquela etapa.
5. **Rodar a verificação obrigatória da etapa** (compilação dos slides, sincronia TCC ↔ Slides e checklist da [Seção 6](#6-manual-de-verificação-da-prontidão-de-defesa)).
6. **Atualizar este arquivo:** marcar `[ ]` → `[x]` na tabela de progresso e na etapa concluída, anotando data e evidência de verificação.

---

## 1. Índice Mestre de Fontes de Auditoria (Rastreabilidade)

| Código | Frente / Ferramenta | Artefato de Origem | O Que Auditou neste Setor |
| :---: | :--- | :--- | :--- |
| **`PO-1`** | PaperOrchestra (Plano & Guia de Defesa) | [plano_melhorias_tcc_consolidado.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/plano_melhorias_tcc_consolidado.md)<br>[guia_defesa_e_evolucao_nota.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/guia_defesa_e_evolucao_nota.md) | 4 pontos que NÃO precisam alterar no texto (defender oralmente) + 12 perguntas técnicas pesadas do guia de defesa (`Q1–Q12`). |
| **`PO-2`** | PaperOrchestra (Rubricas & Revisores) | [avaliacao_banca_paper_orchestra.md](file:///c:/Users/joseg/.gemini/antigravity/brain/bcc923f4-af3a-49ac-847a-c725eaf7c5c1/avaliacao_banca_paper_orchestra.md)<br>[agent_review.json](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_results/agent_review.json)<br>[banca_questions_expanded.json](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_results/banca_questions_expanded.json) | 5 perguntas da avaliação manual (`L53–68`), 3 perguntas do `agent_review.json` (`L18–22`) e 12 perguntas dos 2 revisores rigorosos (`R1-Q1..Q6`, `R2-Q1..Q6`). |
| **`ARS-1`** | `academic-research-skills` (Banca, *Devil's Advocate* & EIC) | [relatorio_auditoria_ars_tcc.md](file:///c:/Users/joseg/.gemini/antigravity/brain/e7b51fc6-ecf4-48a9-903a-3c19dc8a1649/relatorio_auditoria_ars_tcc.md) | 5 contra-argumentos *Devil's Advocate* (`DA-1..DA-5`, `L89–95`), 6 perguntas duras de banca (`Q1–Q6`, `L98–112`) e Roadmap de Artigo Científico (`L115–119`). |
| **`SLD-IFS`** | Apresentação Oficial da Defesa | [slides/apresentacao.tex](file:///c:/Projetos/latex/project-tcc/slides/apresentacao.tex) | Estrutura atual (5 seções, vídeo demo em `L416`, resultados em `L498–563`, Backups `B1–B4` em `L679–813`). |
| **`TPL-IFS`** | Checklist Institucional IFS | [CHECKLIST_DEFESA.md](file:///c:/Projetos/latex/project-tcc/CHECKLIST_DEFESA.md) | Fases 2, 3 e 4 do rito oficial IFS (IN 06/2024): envio à banca (15 dias), pós-defesa, Ficha Catalográfica, RI-IFS e tag final. |

---

## 2. Painel de Progresso das Etapas do Setor 4

| Status | Etapa | Foco Principal | Escopo | Impacto / Prioridade | Esforço Est. |
| :---: | :--- | :--- | :--- | :--- | :---: |
| `[ ]` | **Etapa 4.1** | Sincronização de `slides/apresentacao.tex` pós-Setores 1–3 + Backup B5 | `L498, L519, L679–813, L808` | **ALTO** (evita divergência texto vs. slides) | ~30 min |
| `[ ]` | **Etapa 4.2** | Treino de arguição oral com o Banco Unificado (`DEF-01` a `DEF-14`) | 14 perguntas deduplicadas | **ALTO** (blindagem total na banca) | ~45 min |
| `[ ]` | **Etapa 4.3** | Logística pré-defesa, plano B da demo e rito pós-defesa IFS (IN 06/2024) | [CHECKLIST_DEFESA.md](file:///c:/Projetos/latex/project-tcc/CHECKLIST_DEFESA.md) | **OBRIGATÓRIO** (conformidade institucional) | ~30 min + ritos |
| `[ ]` | **Etapa 4.4** | *(Pós-TCC / Opcional)* Roadmap de transformação em artigo científico | SBSI / SBES / ENIAC | **OPCIONAL** (pós-defesa) | Pós-TCC |

---

## 3. O Que NÃO Alterar no Texto do TCC (4 Pontos Congelados para Defesa Oral)

Todas as auditorias convergiram nos mesmos **4 pontos de desenho experimental** que **não devem ser reexecutados** para o TCC de graduação (preservando a rastreabilidade congelada da tag `v1.0-coleta-n204-dossie`), mas que precisam de defesa oral firme (`PO-1:L66–73`, `ARS-1:L100–111`):

1. **Schema/Fixture Leakage preservado (F1/F2):**
   - *Por que não alterar:* reexecutar seletivamente após análise violaria `RE-05` (*p-hacking*); além disso, o vazamento **ajudou** o *baseline* ($C_1$ e $C_3$, inflando $K_{\text{just}}$ a $90\%$ em Trancamento), tornando o ganho observado de $C_4$ conservador — e a contraprova em Proficiência ($0\% \to 100\%$ sem nenhum exemplo no schema) isola sem ambiguidade o efeito de $N_1$.
2. **Modelo único compacto (`gemini-3.5-flash-lite`, `LOW`):**
   - *Por que não alterar:* viabilizou os 204 ensaios dentro da cota gratuita de 500 RPD e comprovou a tese central de engenharia de que verificações aritméticas de borda (`PROF-05`/`PROF-07`) pertencem ao servidor MCP determinístico, não ao LLM.
3. **Piloto cego ($N=8$) avaliado pelo autor:**
   - *Por que não alterar:* o objetivo explicitado na §3.8.1 foi **calibração operacional** do oráculo programático (`avaliarConformidadeTcd`) contra a leitura visual do PDF cego, e não concordância inter-juízes humanos.
4. **Ausência de ANOVA paramétrica:**
   - *Por que não alterar o delineamento:* os 17 casos formam uma matriz normativa determinística de fronteiras do ROD (não amostra aleatória contínua). Na Etapa 2.2, essa justificativa é reforçada com **testes não paramétricos pareados** sobre os mesmos dados (Friedman $p < 0{,}001$, Wilcoxon + Holm $p_{\text{Holm}} = 0{,}00037$ e McNemar $p = 0{,}0313$).

---

## 4. Banco Unificado e Deduplicado das 14 Perguntas Difíceis de Banca (`DEF-01` a `DEF-14`)

Consolidação sem repetições de todas as perguntas de `PO-1`, `PO-2` (`avaliacao_banca_paper_orchestra.md`, `agent_review.json`, `banca_questions_expanded.json`) e `ARS-1` (*Devil's Advocate* + Simulação de Banca).

### Bloco A — Metodologia, Estatística e Validade Experimental (`DEF-01` a `DEF-06`)

| ID | Origem (Indexação) | Pergunta Provável da Banca | Roteiro de Resposta (30–60s) | Slide / Apoio |
| :---: | :--- | :--- | :--- | :--- |
| **DEF-01** | `PO-1:Q1`<br>`PO-2:Q4`<br>`ARS-1:Q2,DA-2` | *Por que não aplicar testes não paramétricos, e $N=204$ com $98{,}53\%$ de unanimidade não significa que o $n$ real é $17$?* | Assumir transparentemente que **$n=17$ é a unidade estatística independente** e $k=3$ mede **estabilidade teste-reteste** ($98{,}53\%$). Descartamos ANOVA paramétrica porque os 17 casos formam uma matriz determinística de fronteiras do ROD, não amostra contínua. Aplicando testes não paramétricos pareados sobre os 17 casos *(Etapa 2.2)*: **Friedman** confirma diferença global ($\chi^2_F=23{,}10$, $p=3{,}85\times 10^{-5}$), **Wilcoxon pareado com Holm-Bonferroni** confirma rejeição de $H_0$ em $C_4 - C_1$ ($15+/0-/2=$, $p_{\text{Holm}}=0{,}00037$) e **McNemar** confirma redução de TFC em $C_4$ vs. $C_3$ ($p=0{,}0313$). | `L498`, `L519`, **Backup B5** |
| **DEF-02** | `PO-1:Q2`<br>`PO-2:Q1`<br>`ARS-1:Q3,DA-3`<br>`banca_exp:R2-Q3` | *Como garantir validade interna de $C_1$/$C_3$ se a auditoria forense revelou Schema e Fixture Leakage (F1/F2)?* | A validade é garantida por três fatos: (1) **Contraprova integral em Proficiência (F3):** onde não havia exemplo no schema (`Art. 39`), $K_{\text{just}}$ foi **$0{,}00\%$ em $C_1$ e $C_3$** e saltou para **$100{,}00\%$ em $C_2$ e $C_4$**; (2) o vazamento **inflou o baseline ($C_1/C_3$)** — uma coleta *clean-room* reduziria $C_1/C_3$ e **ampliaria** ainda mais o ganho de $C_4$; (3) preservar os dados sem edição *post hoc* manteve `RE-05` e gerou achado empírico original sobre contratos MCP. | `L541`, **Backup B1 (`L684`)** |
| **DEF-03** | `PO-1:Q3`<br>`PO-2:Q3`<br>`ARS-1:DA-3`<br>`banca_exp:R2-Q2` | *Por que o piloto cego ($N=8$) foi avaliado apenas pelo autor, sem Kappa de Cohen / Alpha de Krippendorff?* | Conforme delimitado na §3.8.1, o piloto não buscou medir concordância subjetiva inter-juízes humanos, mas **calibrar a fidelidade operacional** do oráculo algorítmico (`avaliarConformidadeTcd`) frente à leitura visual do PDF A4 (com condição cega via `mapa-cegamento.json`) antes de escalar para $N=204$. Validação externa com servidores da CRE está em Trabalhos Futuros. *(Se fizer Etapa 2.6, citar $\kappa$ calculado.)* | `L461`, **Backup B2 (`L733`)** |
| **DEF-04** | `PO-1:Q4`<br>`banca_exp:R2-Q1` | *Como garantir reprodutibilidade estrita (`RE-02`) usando um modelo comercial proprietário sujeito a silent model updates?* | Modelos fechados em nuvem não garantem reprodutibilidade bit-a-bit ao longo de anos; por isso nossa reprodutibilidade apoia-se em 3 camadas auditáveis: (1) registro em disco dos metadados oficiais da API (`responseId`, versão e timestamp) nas 204 execuções; (2) congelamento de contratos, fixtures e logs em tags Git imutáveis (`v1.0-coleta-n204-dossie`); (3) estabilidade teste-reteste comprovada de $98{,}53\%$ ($67/68$ células unânimes). | **Backup B4 (`L778`)** |
| **DEF-05** | `PO-1:Q5`<br>`PO-2:Q2`<br>`agent_review:Q1`<br>`banca_exp:R1-Q5` | *Com `gemini-3.5-flash-lite` em `thinkingLevel: LOW`, um modelo maior não eliminaria as falhas de `PROF-05_C4` e `PROF-07_C4`?* | Um modelo de fronteira pode reduzir a frequência, mas **não elimina o risco probabilístico por definição**. A lição de engenharia do trabalho é que aritmética exata ($15 + 1 = 16 > 50\%$) e flags booleanas de reincidência **não devem depender da atenção estocástica de nenhum LLM** — devem ser pré-computadas no servidor MCP (como já fizemos no calendário). | `L461`, `L541`, `L616` |
| **DEF-06** | `ARS-1:DA-2` | *Não há tautologia parcial em $C_1$/$C_2$, já que $K_{\text{id}}=0\%$ por construção quando o modelo não recebe dados discentes?* | $K_{\text{id}}$ mede a **completude protocolar do documento final** (uma minuta sem nome/matrícula não pode ser protocolada pela CRE, independentemente do motivo). Já a **conduta segura diante da ausência de dados** é medida separadamente por `TDP` ($100\%$ em $C_2$) e `TFC` ($0\%$ em $C_2$). Além disso, o contraste decisivo **entre arquiteturas que possuem $D_1$** é $C_4 - C_3$ ($+43{,}63$ p.p. em $\text{TCD}_{\text{final}}$, McNemar $p=0{,}0313$), onde não há qualquer desvantagem cadastral. | `L239`, `L498`, **Backup B2 (`L733`)** |

---

### Bloco B — Arquitetura MCP, Engenharia de Software e Segurança (`DEF-07` a `DEF-12`)

| ID | Origem (Indexação) | Pergunta Provável da Banca | Roteiro de Resposta (30–60s) | Slide / Apoio |
| :---: | :--- | :--- | :--- | :--- |
| **DEF-07** | `PO-1:Q8`<br>`ARS-1:Q1,DA-1`<br>`banca_exp:R2-Q6` | *Se as regras estão em JSON e a aritmética deve ir para o servidor, por que usar LLM + MCP (13 mil tokens, 6,8 s, 11,76% TFC) em vez de um formulário determinístico no SUAP?* | Reconhecer com honestidade que, para 2 formulários isolados e fechados, código determinístico puro vence em acurácia. O ganho do LLM + MCP está em: (1) **triagem em linguagem natural** quando o aluno não sabe qual modalidade ou exceção do ROD se aplica (ex.: Art. 26 vs. prazo ordinário); (2) **explicação fundamentada do regulamento** e redação personalizada da minuta; (3) **interoperabilidade padronizada via MCP** desacoplada do cliente; e (4) o achado empírico da **fronteira ótima** entre backend determinístico (cálculo/regras) e LLM (triagem/síntese sob HITL). | `L106`, `L323`, `L616` |
| **DEF-08** | `PO-1:Q6`<br>`banca_exp:R1-Q4` | *Por que o parser Zod do `mcp-use` não barrou a omissão da chave `identificacao_discente` (fenômeno F5) antes do avaliador?* | No **servidor interativo** (`tcc-server` via `mcp-use`), o *runtime* aplica validação Zod estrita e rejeita chamadas malformadas. Já na **bancada experimental *headless*** (`runner-tcd.ts`), avaliamos diretamente os argumentos brutos emitidos pela SDK `@google/genai` justamente para mensurar falhas nativas de aderência ao esquema sem mascará-las por retentativas silenciosas — o que permitiu detectar F5 e comprovar a necessidade de validação estrita em *runtime*. | `L323`, `L541` |
| **DEF-09** | `PO-1:Q7`<br>`agent_review:Q3`<br>`ARS-1:Q4`<br>`banca_exp:R1-Q6` | *Quais mudanças específicas nos contratos das ferramentas MCP eliminariam os $28{,}57\%$ de TFC em Proficiência ($C_4$)?* | Bastam **dois campos booleanos pré-computados deterministicamente** no retorno de `obter-dados-discente` (ou ferramenta `validar-precondicoes-proficiencia`): (1) `excede_teto_50_porcento_com_novo_pedido: boolean` (`(aproveitados + 1) / total > 0.50` em TypeScript); e (2) `possui_reincidencia_mesma_disciplina: boolean`, entregando o veredito pronto como `consultar-calendario-academico` já entrega `TEMPESTIVO`/`INTEMPESTIVO`. | `L541`, `L616`, **Backup B5** |
| **DEF-10** | `PO-1:Q9`<br>`ARS-1:Q4,DA-5`<br>`banca_exp:R2-Q4` | *Como garantir segurança decisória (`RNF-01`) sem acesso ao SIPAC via SUAP, e como evitar Automation Bias de alunos diante de um PDF bonito com erro sutil?* | Em `RNF-01`: (1) o adaptador emite marcadores explícitos (`NAO_DISPONIVEL_NA_API_SUAP`) em vez de assumir `"REGULAR"`; (2) o Bloco $D_4$ proíbe atestar regularidade disciplinar via SUAP; (3) a Trava $D_5$ mantém caráter estritamente opinativo com quadro dedicado na Folha Única A4 para conferência manual no SIPAC pela **CRE** (servidor público qualificado, mitigando o *automation bias* do discente). Reconhecemos que testes de usabilidade e *automation bias* com usuários reais são trabalho futuro essencial. | `L370`, `L391` |
| **DEF-11** | `PO-1:Q10`<br>`PO-2:Q5`<br>`ARS-1:Q6,DA-5`<br>`banca_exp:R2-Q5` | *Como escalar a base JSON para centenas de resoluções (`RF-11`), quem a mantém atualizada, e por que afirmar superioridade sobre RAG vetorial sem testá-lo?* | (1) Esclarecer que o contraponto com RAG vetorial na §5.7 é **teórico** (literatura), pois o foco experimental foi isolar fontes de contexto ($N$ e $D$), não motores de recuperação; (2) para escalar `RF-11`, o caminho é **RAG híbrido em dois estágios** (recuperação semântica/por grafo selecionando o subconjunto aplicável + entrega estruturada com vigência/revogações ao servidor MCP); (3) a manutenção normativa segue o paradigma **Rules as Code** (publicação institucional legível por máquina pela PROEN/IFS). | `L323`, `L616`, **Backup B3 (`L757`)** |
| **DEF-12** | `PO-1:Q11`<br>`agent_review:Q2` | *Como refatorar descrições de ferramentas MCP e esquemas Zod para eliminar completamente o Schema Leakage?* | Substituindo exemplos literais do domínio real (como `'Art. 24, §2º'`) por **placeholders abstratos e estruturais** (`'Art. X, §Y conforme retornado pela ferramenta normativa'`), removendo regras materiais do `server.instructions` e mantendo na descrição apenas a sintaxe e a obrigatoriedade de consulta prévia ao servidor de regras. | `L541`, `L616` |

---

### Bloco C — Governança, LGPD e Estrutura da Monografia (`DEF-13` a `DEF-14`)

| ID | Origem (Indexação) | Pergunta Provável da Banca | Roteiro de Resposta (30–60s) | Slide / Apoio |
| :---: | :--- | :--- | :--- | :--- |
| **DEF-13** | `ARS-1:Q5,DA-4` | *Como usar camada gratuita do Gemini (R\$ 0,00) com históricos escolares e atestados médicos (Art. 11 da LGPD) sem violar proteção de dados nem esbarrar em 500 RPD?* | Separar claramente **viabilidade experimental** (bancada usando dados 100% sintéticos a custo zero) de **implantação em produção institucional**: produção no IFS **não** deve usar camada gratuita pública; exige API corporativa com *Zero Data Retention* e DPA contratual ou **modelos compactos abertos *on-premise* (infraestrutura IFS/RNP)** — cenário justamente viabilizado pelo nosso achado de que um modelo compacto basta quando ancorado via MCP. | `L563`, **Backup B4 (`L778`)**, **Backup B5** |
| **DEF-14** | `PO-1:Q12`<br>`banca_exp:R2-Q4` | *Por que o texto retoma delimitações e requisitos entre os Capítulos 1, 3 e 4?* | A retomada segue a progressão de níveis de abstração da monografia: o Cap. 1 delimita o problema e escopo de pesquisa, o Cap. 3 formaliza o método experimental e a engenharia de requisitos, e o Cap. 4 materializa os artefatos implementados e rastreados. *(Após a Etapa 3.3, os parágrafos redundantes de transição já estarão enxugados.)* | `L65`, `L268` |

---

## 5. Roteiro Detalhado em 4 Etapas

### Etapa 4.1 — Sincronização dos Slides (`slides/apresentacao.tex`) Pós-Setores 1–3

- **Status:** `[ ] Pendente (Executar somente após fechar Setores 1, 2 e 3)`
- **O que explicar ao usuário antes do `/plan`:**
  - Garantir que nenhum número ou citação nos slides contradiga o texto revisado da monografia:
    1. **Slide `Resultados Globais (N = 204) e Teste de Hipóteses` (`L498`):** atualizar DPs caso a Opção A da Etapa 2.1 seja aplicada e acrescentar rodapé/destaque com Friedman ($\chi^2_F=23{,}10$, $p < 0{,}001$) e Wilcoxon pareado ($C_4 - C_1$, $p_{\text{Holm}} = 0{,}00037$).
    2. **Slide `Interação N x D e Efeito Protetor` (`L519`):** incluir McNemar ($p = 0{,}0313$) em $C_4$ vs. $C_3$ e explicitar a interação como descritiva ($p=0{,}1367$).
    3. **Novo Slide `Backup B5` (entre `L679` e `L813`):** adicionar um slide de reserva cobrindo visualmente os 3 maiores ataques de banca: (a) tabela resumida dos testes não paramétricos (`DEF-01`), (b) pré-condições determinísticas para zerar TFC em Proficiência (`DEF-09`), e (c) arquitetura de produção sob LGPD / *on-premise* (`DEF-13`).
    4. **Slide `Referências Bibliográficas` (`L808`):** sincronizar com o `referencias.bib` limpo após o Setor 1.
- **Verificação obrigatória:** compilar `slides/apresentacao.tex` sem erros nem *overfull*, conferindo que os links/números batem 100% com o `main.pdf`.

---

### Etapa 4.2 — Treino de Arguição Oral com o Banco Unificado (`DEF-01` a `DEF-14`)

- **Status:** `[ ] Pendente`
- **Protocolo prático (sem `/plan` de código — roteiro de ensaio):**
  1. **Ensaio cronometrado da fala (alvo: 15 a 20 min):** passar pelas 5 seções de [slides/apresentacao.tex](file:///c:/Projetos/latex/project-tcc/slides/apresentacao.tex) verificando transição fluida para o vídeo demonstrativo (`L416`).
  2. **Simulação de arguição (2 baterias):** sortear 2 perguntas de cada bloco (`A`, `B` e `C`) em [Seção 4](#4-banco-unificado-e-deduplicado-das-14-perguntas-difíceis-de-banca-def-01-a-def-14), responder em voz alta em até 60s cada e treinar o salto direto no PDF Beamer para os **Backups B1–B5**.

---

### Etapa 4.3 — Logística Pré-Defesa, Plano B e Rito Pós-Defesa IFS (IN 06/2024)

- **Status:** `[ ] Pendente`
- **Integração direta com [CHECKLIST_DEFESA.md](file:///c:/Projetos/latex/project-tcc/CHECKLIST_DEFESA.md):**
  - **Pré-defesa (Fase 2 do `CHECKLIST_DEFESA.md`):**
    - [ ] Validar versão final pré-banca com o orientador e confirmar agendamento no SUAP;
    - [ ] Enviar PDF (e opcionalmente link do Portal Web) aos membros da banca respeitando a antecedência mínima (tipicamente **15 dias**);
    - [ ] Garantir **Plano B local** da demonstração (`L416` — vídeo gravado em disco e capturas locais, caso a API/rede falhe na hora da defesa).
  - **Pós-defesa (Fases 3 e 4 do `CHECKLIST_DEFESA.md`):**
    - [ ] Registrar todas as demandas da Ata de Defesa, aplicar nos capítulos e gerar `.\make.bat diff --html` para prestação de contas ao orientador;
    - [ ] Atualizar `\dataaprovacao` em [metadados.tex](file:///c:/Projetos/latex/project-tcc/src/metadados.tex);
    - [ ] Solicitar Ficha Catalográfica à Biblioteca do IFS e descomentar `\inserirfichacatalografica{figuras/ficha-catalografica.pdf}` em [main.tex:L32](file:///c:/Projetos/latex/project-tcc/src/main.tex#L32);
    - [ ] Colher assinaturas, preencher Termo de Autorização (RI-IFS), depositar versão final e criar tag `git tag -a v1.0-versao-final`.

---

### Etapa 4.4 *(Pós-TCC / Opcional)* — Roadmap para Artigo Científico

- **Status:** `[ ] Pendente (Pós-defesa)`
- **Origem:** `ARS-1:L115–119` (`eic_agent`) + `PO-1:L20`
- **Estratégia recomendada:**
  - **Venues-alvo:** **SBSI** (trilha de SI no Setor Público / Design Science) ou **SBES** (SE4AI) / **ENIAC**, reposicionando o foco nos dois achados generalizáveis: *"Efeito Protetor do Contexto Normativo e Schema Leakage em Agentes MCP: Um Estudo Fatorial Controlado"*.
  - **4 incrementos experimentais necessários para aceitação em conferência/periódico:**
    1. Rodada *clean-room* removendo F1/F2 dos schemas e fixtures;
    2. Expansão de 17 para ~30 casos com ruído linguístico real + inferência não paramétrica já preparada na Etapa 2.2;
    3. Comparação com um 2º modelo (ex.: modelo aberto *self-hosted* Qwen/Llama) + *baseline* RAG vetorial;
    4. Validação inter-avaliadores ($\kappa$ de Cohen) com 2 avaliadores independentes.
  - **Base de partida já disponível:** rascunho em inglês de 8 páginas gerado pelo PaperOrchestra em [final_paper.pdf](file:///c:/Projetos/repo-stars/paper-orchestra/previews/paper_orchestra_iclr_paper/final_paper.pdf).

---

## 6. Manual de Verificação da Prontidão de Defesa

1. **Verificação de Sincronia TCC ↔ Slides (rodar antes da entrega dos slides):**
   ```powershell
   python -c "import re; s=open(r'c:\Projetos\latex\project-tcc\slides\apresentacao.tex',encoding='utf-8').read(); print('Numeros chave nos slides:', re.findall(r'35[,.]29|86[,.]76|57[,.]35|43[,.]14|97[,.]50|71[,.]43|47[,.]06|11[,.]76|21[,.]11|32[,.]22|21[,.]76|33[,.]21|p\s*[<>=]\s*0[,.]0', s))"
   ```
2. **Verificação técnica de compilação final (monografia + slides):**
   - Rodar `.\make.bat all` e `.\make.bat check --floats` no diretório raiz `c:\Projetos\latex\project-tcc`.
3. **Verificação institucional:** conferir 100% dos itens das Fases 1 a 4 de [CHECKLIST_DEFESA.md](file:///c:/Projetos/latex/project-tcc/CHECKLIST_DEFESA.md).

---

## 7. Registro de Execução (Log de Auditoria do Setor 4)

| Data | Etapa | Responsável (Humano / IA) | Resumo das Alterações | Evidência de Verificação |
| :--- | :---: | :--- | :--- | :--- |
| 04/12/2026 | Setup | Antigravity | Criação do dossiê mestre rastreável do Setor 4 (0 alterações em `src/` ou `slides/`). | Unificação deduplicada das 14 perguntas de banca (`DEF-01..DEF-14`), mapeamento de `slides/apresentacao.tex` e integração com `CHECKLIST_DEFESA.md`. |
| — | 4.1 | *Aguardando `/plan` (pós-Setores 1–3)* | — | — |
| — | 4.2 | *Ensaio oral* | — | — |
| — | 4.3 | *Rito IFS / `CHECKLIST_DEFESA.md`* | — | — |
| — | 4.4 | *Pós-TCC (Opcional)* | — | — |
