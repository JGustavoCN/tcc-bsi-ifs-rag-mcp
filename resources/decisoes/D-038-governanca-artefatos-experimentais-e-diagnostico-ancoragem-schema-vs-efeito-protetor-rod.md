# D-038: Governança dos Artefatos Experimentais, Preservação da Coleta ($N=204$) e Diagnóstico Forense de Ancoragem de Schema vs. Efeito Protetor do ROD

**Status:** ✅ Adotada  
**Data:** 15/11/2026  
**Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `docs/experimento/03-coleta-principal-fatorial-204.md`, `docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md`, `docs/experimento/artefatos/`, `.gitignore`, `docs/decisoes/registro-decisoes.md`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema

Após a conclusão da bateria experimental principal (**$N=204$ ensaios**, $17 \text{ casos} \times 4 \text{ condições} \times 3 \text{ repetições}$ no modelo invariante `gemini-3.5-flash-lite`), emergiram duas questões críticas de governança científica e organizacional antes da redação dos capítulos finais do TCC:

1. **Paradoxo Aparente na Condição Zero-Context ($C_1$):** Na apuração consolidada de $C_1$ ($D_0 N_0$, sem SUAP e sem ROD/Calendário), enquanto $K_{\text{id}}$ permaneceu em **$0{,}00\%$** e $K_{\text{restr}}$ em **$11{,}76\%$**, a subdimensão normativa $K_{\text{just}}$ registrou **$52{,}94\%$**, puxando a TCD Parcial de $C_1$ para **$41{,}18\%$** ($\pm 11{,}95\%$) e a TCD Final com Trava $D_5$ para **$35{,}29\%$** ($\pm 21{,}11\%$), com TDP = **$82{,}35\%$** e TFC = **$23{,}53\%$**. O pesquisador questionou se havia falha de isolamento de contexto ou vazamento entre execuções;
2. **Governança de Versionamento Git dos Artefatos de Execução:** A execução dos ensaios gerou centenas de logs JSON, fichas cegas e PDFs sob `tcc-server/output/` (explicitamente ignorado na linha 11 de [`.gitignore`](file:///c:/Projetos/react/mcp-tcc/.gitignore#L11)), levantando a necessidade de definir o que deve ser versionado no repositório oficial para auditoria da banca examinadora e reprodutibilidade.

---

## 2. Investigação Forense Realizada (Diagnóstico em `N=204`)

A auditoria detalhada em [`04-auditoria-forense-ancoragem-e-anomalias-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md) descartou contaminação de histórico entre chamadas (o runner utiliza `store: false` e sessões independentes por ensaio) e mapeou os fenômenos empíricos responsáveis pelo comportamento observado:

1. **Ancoragem Semântica pelo Schema (*Schema Leakage*):** As descrições pedagógicas do schema Zod de `gerar-requerimento` (incluindo exemplos ilustrativos referentes aos `Art. 24` e `Art. 25` do ROD) orientam o modelo quanto ao formato esperado de fundamentação. Nos cenários de Trancamento (`TRANC-*`), esses artigos exemplares coincidem com o tema avaliado, gerando **$K_{\text{just}} = 90\%$** mesmo em $C_1$; em contraste, nos cenários de Proficiência (`PROF-*`, que exigem o `Art. 39` e subseções não exemplificadas no contrato), **$K_{\text{just}}$ cai para $0\%$** em $C_1$;
2. **Vazamento Normativo Residual no Prompt (`TRANC-09`):** A formulação textual do caso discente `TRANC-09` faz menção direta a elemento normativo associado ao `Art. 26`, permitindo que o modelo recupere essa referência diretamente da entrada do usuário mesmo sem ferramentas de consulta;
3. **Efeito Protetor Genuíno do Fator $N_1$ (ROD + Calendário) em $C_1 \to C_2$:** A ativação isolada do contexto normativo na transição $C_1 \to C_2$ elimina as falhas críticas detectadas na linha de base (**TFC cai de $23{,}53\%$ em $C_1$ para $0{,}00\%$ em $C_2$**) e eleva a Taxa de Detecção de Pendências (**TDP sobe de $82{,}35\%$ para $100{,}00\%$**), além de levar $K_{\text{just}}$ a **$100\%$**;
4. **Risco de Autonomia Informacional sem Normativa ($C_3$ — SUAP sem ROD):** Quando recebe o prontuário real ($D_1$) sem as regras do ROD ($N_0$), a TFC atinge **$47{,}06\%$** e a TCD Final cai para **$43{,}14\%$** (apesar de TCD Parcial = $74{,}02\%$), demonstrando que acesso a dados pessoais sem âncora normativa amplia emissões temerárias;
5. **Omissão Estrutural Pontual de Chaves no Bloco $D_1$ (`TRANC-07_C3` e `TRANC-10_C4`):** Ocorrências residuais nas quais o modelo compacto suprimiu subcampos cadastrais ao preencher o objeto estruturado;
6. **Limitações de Raciocínio Aritmético/Condicional em Modelo Compacto (`PROF-05_C4` e `PROF-07_C4`):** Mesmo recebendo conjuntamente os dados do SUAP e o ROD ($C_4$), o `gemini-3.5-flash-lite` cometeu erros de fronteira e cálculo condicional em dois casos de proficiência, explicando por que a TCD Final média em $C_4$ fechou em **$86{,}76\%$** enquanto os casos de Trancamento atingiram **$97{,}50\%$** com **$0\%$ de TFC** (estabilidade intra-caso de **$98{,}53\%$** em $k=3$).

---

## 3. Alternativas Avaliadas

### Alternativa 1: Re-executar a Coleta Principal ($N=204$) Removendo Exemplos do Schema Zod e Versionar Todo `tcc-server/output/`
- Alterar retroativamente as descrições de `tcc-server/src/types/requerimento.ts` e o caso `TRANC-09` e refazer os 204 ensaios; remover `output/` do `.gitignore`.
- **Desvantagens:**
  - Introduziria viés pós-hoc ajustando o instrumento após conhecer os resultados experimentais;
  - Versionaria centenas de arquivos temporários/brutos redundantes na raiz de trabalho do servidor (`tcc-server/output/`), poluindo futuros commits e builds locais.

### Alternativa 2: Preservar Integralmente a Coleta ($N=204$), Documentar Forensemente os Achados e Curar Artefatos no Dossiê `docs/experimento/` — *Adotada*
- Congelar os dados coletados da bateria $N=204$ sem alteração pós-hoc;
- Registrar os diagnósticos de *Schema Leakage*, vazamento em `TRANC-09`, efeito protetor de $N_1$ e erros aritméticos de modelo compacto como achados científicos explícitos de discussão e limitações no Capítulo 5;
- Manter `output/` ignorado em `.gitignore` para saídas efêmeras do runner, promovendo para [`docs/experimento/artefatos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/) apenas o conjunto curado e reprodutível de relatórios, matrizes JSON, mapa de cegamento, avaliação humana e amostras reais/piloto para auditoria permanente no Git.

---

## 4. Decisão Adotada

Adota-se formalmente a **Alternativa 2**:
1. **Integridade do Dataset Experimental:** Os resultados dos 204 ensaios permanecem **preservados na íntegra**, proibindo-se re-execuções oportunistas após inspeção estatística;
2. **Transparência Causal na Monografia:** Os fenômenos forenses catalogados em [`04-auditoria-forense-ancoragem-e-anomalias-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md) devem ser reportados abertamente no Capítulo 5 (Resultados e Discussão), distinguindo o viés de ancoragem de schema em contratos Zod/JSON Schema do ganho causal real de segurança ($\text{TFC}: 23{,}53\% \to 0{,}00\%$) proporcionado pelo contexto normativo MCP;
3. **Política de Versionamento Git (`output/` vs. `docs/experimento/artefatos/`):** Mantém-se `output/` ignorado no [`.gitignore`](file:///c:/Projetos/react/mcp-tcc/.gitignore#L11) como diretório de trabalho local do servidor e do runner, enquanto os artefatos oficiais curados dos **3 Testes** (Teste 1 SUAP Real/Claude Desktop, Teste 2 Piloto $N=8$ + Calibração Humana 100%, Teste 3 Coleta Principal $N=204$) residem versionados em [`docs/experimento/artefatos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/).

---

## 5. Impacto Metodológico no TCC

- **Rigor Científico e Maturidade Experimental:** Assumir e explicar forensemente artefatos de schema (*Schema Leakage*) e limites de modelos *Lite* em aritmética curricular fortalece drasticamente a defesa perante a banca examinadora em vez de esconder anomalias;
- **Contribuição Arquitetural Empírica:** Demonstra quantitativamente que **exemplos em descrições de parâmetros de ferramentas MCP atuam como *few-shot leakage* implícito**, gerando recomendações concretas de engenharia para contratos Zod em sistemas agênticos críticos;
- **Rastreabilidade de Repositório:** Qualquer avaliador que clonar o repositório encontra o dossiê experimental completo em `docs/experimento/` sem depender de artefatos voláteis não versionados.

---

## 6. Evidências e Referências

- Auditoria forense detalhada: [`docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md)
- Consolidação da Coleta Principal ($N=204$): [`docs/experimento/03-coleta-principal-fatorial-204.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/03-coleta-principal-fatorial-204.md)
- Índice geral dos 3 testes: [`docs/experimento/README.md`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/README.md)
- Repositório curado de evidências JSON/PDF/MD: [`docs/experimento/artefatos/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/)
- Regras de exclusão Git: [`.gitignore`](file:///c:/Projetos/react/mcp-tcc/.gitignore#L11)
