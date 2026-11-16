# D-012 — Agregação de Contexto Acadêmico em Ferramenta Única vs. Ferramentas Granulares por Endpoint

**Status:** ✅ Adotada  
**Data:** Setembro de 2026  
**Autores/Contexto:** Decisão técnica e metodológica para o `tcc-server` (TCC IFS Campus Lagarto)  

---

## 1. Contexto e Motivação

Durante o levantamento de requisitos e mapeamento de endpoints da API do SUAP ([`docs/levantamentos/L-001-api-suap`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap)), foram catalogados e testados múltiplos endpoints atômicos relacionados à vida acadêmica do estudante.

Para que o servidor MCP viabilize a análise de conformidade dos dois estudos de caso delimitados pelo TCC — **Trancamento de Matrícula (Arts. 24 a 28 do ROD - Resolução 35/2016)** e **Exame de Proficiência / Aproveitamento de Estudos (Arts. 39 a 41 do ROD)** — e permita o preenchimento do formulário oficial de atendimento discente ([`REQUERIMENTO_CRE_OFICIAL.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf)), fez-se necessário auditar quais dados existem na API, quais são derivados e quais representam lacunas do perfil do discente.

---

## 2. Auditoria de Informações: ROD + Formulário CRE vs. API SUAP

A tabela a seguir consolida o cruzamento campo a campo entre as exigências documentais/normativas e as rotas reais do SUAP testadas:

| Dado / Informação Necessária | Finalidade Normativa / Formulário CRE | Endpoint Específico da API SUAP | Status na API | Observações Técnicas e Tratamento |
| :--- | :--- | :--- | :---: | :--- |
| **Matrícula** | Identificação no formulário CRE e chave primária | [`/api/rh/meus-dados/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/dados-servidor/perfil-servidor/meus-dados.md) ou [`/api/rh/eu/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/dados-servidor/perfil-servidor/eu.md) | ✅ **Existe** | Em `/rh/eu/` vem no campo `identificacao`. Em `/rh/meus-dados/` vem em `matricula`. |
| **Nome Completo** | Cabeçalho do formulário e assinatura do requerente | [`/api/rh/meus-dados/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/dados-servidor/perfil-servidor/meus-dados.md) ou [`/api/rh/eu/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/dados-servidor/perfil-servidor/eu.md) | ✅ **Existe** | No `/rh/meus-dados/` retorna em `vinculo.nome`. No `/rh/eu/` em `nome_registro`. |
| **Curso e Campus** | Verificação de nível de ensino (Art. 24 do ROD) | [`/api/ensino/meus-dados-aluno/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/perfil-e-matricula/meus-dados-aluno.md) | ✅ **Existe** | Retorna descritores completos com matriz e campus. |
| **E-mail Acadêmico** | Notificações de deferimento da CRE | [`/api/ensino/meus-dados-aluno/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/perfil-e-matricula/meus-dados-aluno.md) | ✅ **Existe** | Retorna `email_academico` institucional. |
| **CPF (com máscara)** | Identificação civil exigida no requerimento | [`/api/ensino/meus-dados-aluno/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/perfil-e-matricula/meus-dados-aluno.md) | ✅ **Existe** | Retorna formatado no padrão brasileiro (`***.***.***-**` *(mascarado em conformidade com a LGPD)*). |
| **Celular / Telefone** | Contato complementar opcional do discente na CRE | *Inexistente nos endpoints de perfil de aluno* | ⚠️ **Lacuna na API** | A API do discente não expõe telefone (`celular: null`). O e-mail institucional (`email_academico`) atua como canal oficial primário, e o campo de telefone exibe `[Não consta na API SUAP]` (ou edição opcional na View MCP App) — ver [`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md). |
| **Período Curricular e Semestre Vigente** | Vedação do 1º período (Art. 28) e cálculo de jubilamento | [`/api/ensino/meus-dados-aluno/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/perfil-e-matricula/meus-dados-aluno.md) e [`/api/ensino/meus-periodos-letivos/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/meus-periodos-letivos.md) | ✅ **Existe** | `periodo_referencia` (inteiro) e lista ordenada de semestres letivos (`ano_letivo`, `periodo_letivo`). |
| **Disciplinas Matriculadas no Semestre** | Carga remanescente (mínimo 2 disciplinas - Art. 24, §2º) | [`/api/ensino/disciplinas/{semestre}/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/disciplinas-semestre.md) | ✅ **Existe** | Array de diários com `id` (id_diario), `descricao`, `sigla`, `ch_total_relogio`, `situacao`. Permite calcular matérias ativas. |
| **Docente Responsável pelo Diário** | Composição da banca de proficiência (Art. 39, I, 'e') | [`/api/ensino/diarios/{semestre}/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/aulas-e-rotina/README.md) | ✅ **Existe** | Cruzável pelo `id_diario` com a listagem de turmas/professores. |
| **Integralização e Carga Horária Cumprida** | Teto de 50% de aproveitamento (Art. 39, caput) | [`/api/ensino/requisitos-conclusao/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/requisitos-conclusao.md) | ✅ **Existe** | Detalha `ch_esperada`, `ch_cumprida`, `ch_pendente` e percentual total. |
| **Disciplinas Aprovadas no 1º Período** | Requisito de elegibilidade (Art. 25, §2º, I do ROD) | [`/api/ensino/meus-periodos-letivos/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/meus-periodos-letivos.md) + [`/api/ensino/disciplinas/{semestre_1}/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/disciplinas-semestre.md) | 🔄 **Derivado** | O sistema identifica o primeiro período e contabiliza as disciplinas com aprovação. |
| **Semestres Trancados Anteriormente** | Limite máximo de 1 ano de trancamento (Art. 25, §1º) | [`/api/ensino/meus-periodos-letivos/`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/vida-academica/requisitos-e-historico/meus-periodos-letivos.md) | 🔄 **Derivado** | O SUAP lista períodos históricos; a quantidade de trancamentos anteriores é contabilizada pelos períodos com matrícula trancada. |
| **Situação Disciplinar (Processo / Suspensão)** | Vedações dos Arts. 25, §2º, II e 141, III do ROD | *Inexistente na API pública do estudante* | ❌ **Lacuna Crítica** | Informação restrita ao módulo administrativo da CRE / Comissão Disciplinar no SIPAC. Retornada por padrão como `NAO_DISPONIVEL_NA_API_SUAP`, delegando a confirmação binária (`SIM / NÃO`) para o despacho da CRE na Seção 5 do requerimento (salvo nos casos de teste `TRANC-05` e `TRANC-06`) — ver [`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md). |
| **Histórico de Pedidos de Proficiência Anteriores** | Vedação de reincidência para a mesma matéria (Art. 39, I, 'b') | *Inexistente na API REST do estudante* | ❌ **Lacuna na API** | Tramita fisicamente ou via SIPAC. Tratada por declaração no termo do requerimento — ver [`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md). |
| **Prazos do Calendário Acadêmico (ex: 8 dias úteis)** | Prazos de solicitação do Art. 39, I, 'a' e Art. 25 | Documento PDF do Calendário Acadêmico | 📄 **Base RAG** | Prazos específicos de início e fim constam no Calendário Acadêmico oficial em PDF (recuperação via módulo RAG). |

---

## 3. Alternativas Avaliadas

### Alternativa A: Ferramenta Única de Contexto Consolidado (Domain-Driven Context Tool) *(Adotada)*
* **Descrição:** Exposição de uma única ferramenta MCP (`obter-dados-discente`) que recebe a matrícula e retorna um agregado consistente do estudante contendo identificação civil/acadêmica, disciplinas matriculadas no período corrente e indicadores históricos necessários para auditoria normativa.
* **Mapeamento de Produção via Agregador Paralelo:**  
  Em produção conectada à API do SUAP, a ferramenta orquestra uma agregação paralela eficiente (via `Promise.all`):
  ```text
  Entrada: matrícula ("20241BSI0045") + Bearer Token
    ├── Chamada 1: GET /api/rh/meus-dados/ (Nome civil completo, CPF, RG, Vínculo)
    ├── Chamada 2: GET /api/ensino/meus-dados-aluno/ (Curso, Matriz, Período Referência, IRA)
    ├── Chamada 3: GET /api/ensino/disciplinas/{semestre_atual}/ (Diários em curso, CH, Siglas)
    ├── Chamada 4: GET /api/ensino/requisitos-conclusao/ (Integralização e Cargas Horárias)
    ├── Chamada 5: GET /api/ensino/meus-periodos-letivos/ (Descoberta histórica e trancamentos)
    └── Agregador: Normaliza, deriva indicadores e compõe o contrato AlunoSUAPSchema
  ```
* **Vantagens:**
  1. **Execução Atômica e Baixa Latência:** O LLM realiza uma única chamada de ferramenta e obtém todo o estado do discente em uma única transação, sem pausas de raciocínio intermediárias.
  2. **Economia Expressiva de Tokens:** Elimina a repetição de prompts de sistema e tool definitions necessárias para orquestrar 5 chamadas independentes.
  3. **Mitigação de Falhas de Encadeamento (*Tool Chaining*):** Elimina o risco de o LLM esquecer de chamar um endpoint secundário (ex.: esquecer de consultar as disciplinas e tentar validar trancamento sem ver a grade).
  4. **Acoplamento Natural com MCP Apps:** A interface visual (folha A4 de auditoria interativa) recebe em uma única carga todos os dados para renderização do requerimento.
* **Desvantagens:** O payload de retorno é mais volumoso que uma chamada atômica individual (mitigado pelo envio de texto conciso no canal `content` e o JSON detalhado em `structuredContent`).

---

### Alternativa B: Múltiplas Ferramentas Granulares por Endpoint (RPC Direto) *(Rejeitada)*
* **Descrição:** Mapear cada rota da API SUAP como uma ferramenta MCP independente no servidor (`consultar_perfil_aluno`, `listar_disciplinas_semestre`, `obter_indicadores_conclusao`, `consultar_historico_trancamentos`).
* **Vantagens:** Aderência direta e literal à topologia da API REST legada.
* **Desvantagens:**
  1. **Sobrecarga Severa de Raciocínio (Overhead Cognitivo do Modelo):** Para analisar um único trancamento, o LLM precisaria disparar 4 ou 5 ferramentas em sequência, aguardando a resposta de cada uma para decidir o próximo passo.
  2. **Aumento Drástico de Latência e Custo:** Cada rodada adicional no ciclo de chamada de ferramenta consome entre 1.500ms e 3.000ms a mais no Claude Desktop.
  3. **Taxa de Erro Elevada em Ambientes Experimentais:** Em estudos de caso comparativos, modelos tendem a alucinar parâmetros ou interromper a coleta antes de obter todos os dados necessários.

---

## 4. Decisão

Adotar a **Alternativa A**: Consolidar os dados transacionais acadêmicos em uma única ferramenta oficial: **`obter-dados-discente`**.

A ferramenta valida a entrada e a saída através de esquemas rigorosos em Zod ([`src/types/aluno.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts)) e desacopla a camada de persistência através de uma interface abstrata (`IAlunoDataProvider`), permitindo chavear de forma transparente entre o banco de dados simulado ([`src/data/alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json)) e o agregador HTTP de produção.

---

## 5. Consequências e Rastreabilidade

* **Para o Servidor (`tcc-server`):** A arquitetura do servidor mantém-se enxuta, determinística e facilmente testável.
* **Para a Simulação Experimental:** O protocolo experimental garante consistência determinística: o mesmo aluno possui exatamente as mesmas disciplinas e histórico em todas as condições testadas (RAG vs. MCP vs. Híbrido).
* **Para as Informações Faltantes:** As lacunas da API SUAP identificadas nesta auditoria (celular, sanções disciplinares e histórico de proficiência) possuem tratamento e estratégias documentadas formalmente em [`D-013-estrategia-dados-lacunares-api-suap.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md).
* **Evidências no Repositório:**
  - Contratos Zod: [`tcc-server/src/types/aluno.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts)
  - Interface do Provedor de Dados: [`tcc-server/src/services/aluno/IAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/IAlunoDataProvider.ts)
  - Mocks das Golden Personas: [`tcc-server/src/data/alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json)
  - Implementação da Tool: [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts)
