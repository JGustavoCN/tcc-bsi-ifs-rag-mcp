# D-028 — Disponibilização de MCP Prompts Padronizados para Simulação de Cenários Experimentais e Demonstração Acadêmica

**Status:** ✅ Adotada  
**Data:** 30/09/2026 | **Consolidação TCD:** Outubro de 2026  
**Autores/Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `tcc-server/index.ts`, `docs/decisoes/registro-decisoes.md`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema e Motivação Científica

No ecossistema do **Model Context Protocol (MCP)**, a especificação oficial estabelece três primitivas operacionais canônicas:
1. **Tools:** Funções executáveis invocadas pelo modelo para ler dados ou realizar ações computacionais (ex: `obter-dados-discente`, `consultar-calendario-academico`, `gerar-requerimento`);
2. **Resources / Views:** Conteúdos e interfaces interativas consumíveis pelo modelo e pelo cliente (ex: a Folha Única A4 do `painel-auditoria` via MCP Apps / SEP-1865);
3. **Prompts:** Modelos pré-definidos de mensagens parametrizadas disponibilizados pelo servidor para guiar clientes e usuários na condução de fluxos complexos.

No âmbito do Trabalho de Conclusão de Curso (TCC) em Sistemas de Informação (IFS Campus Lagarto), intitulado *"Avaliação de uma Arquitetura Híbrida RAG-MCP na Validação Normativa de Requerimentos Acadêmicos"*, o pesquisador necessita de um mecanismo padronizado e imediatamente reprodutível para demonstrar a solução ao seu orientador (Prof. Diego Armando de Oliveira Meneses) e à banca examinadora.

Sem prompts padronizados no servidor, a apresentação do sistema depende de digitação manual de comandos no chat pelo usuário, introduzindo riscos de:
* Variação textual não intencional que altere a orquestração do LLM;
* Omissão de instruções essenciais de verificação normativa (ROD, calendário e SUAP);
* Dificuldade de replicação rápida e consistente dos cenários do dataset experimental (Caso 1: Carlos Eduardo - Trancamento de Matrícula).

---

## 2. Alternativas Avaliadas

### Alternativa 1: Instrução Textual Manual Via Chat (Status Quo)
* O pesquisador copia e cola um texto de instrução longo no chat do Claude Desktop a cada demonstração.
* **Prós:** Não exige código adicional no servidor.
* **Contras:** Propenso a erros humanos de digitação; gera atrito durante a apresentação para a banca; não aproveita o recurso nativo de Prompts do protocolo MCP.

### Alternativa 2: Prompt Estático Rígido sem Argumentos
* Criação de um prompt sem schema Zod que sempre envia uma mensagem idêntica para trancamento total.
* **Prós:** Fácil de invocar com um clique.
* **Contras:** Impede variar entre trancamento total e parcial ou customizar a justificativa para testar a resposta do modelo a diferentes situações discentes.

### Alternativa 3: MCP Prompt Parametrizado com `completable()` e Persona Oficial do TCC (Adotada)
* Registro declarativo no servidor através do método `server.prompt(...)` do `mcp-use v2`, disponibilizando o prompt `demonstracao-trancamento`:
  - **Schema:** Permite selecionar a modalidade (`total` vs. `parcial`), sugerir disciplinas matriculadas com autocompletar (`completable`) e inserir justificativa circunstanciada opcional;
  - **Mensagem:** Gera um prompt altamente qualificado contextualizando a pesquisa, a persona oficial (Carlos Eduardo da Silva - 4º período BSI), o amparo ao ROD (Arts. 24 a 28), o Calendário 2026.1 e a convocação formal de todas as ferramentas e da View interativa em Folha Única A4.
* **Prós:**
  - Demonstração perfeita, fluida e com 1 clique diretamente no menu nativo do Claude Desktop;
  - Cobertura integral das 3 primitivas MCP (Tools, Resources/Views e Prompts);
  - Reprodutibilidade científica dos testes de bancas e experimentos controlados (alinhado aos requisitos do TCC).
* **Contras:** Nenhuma desvantagem técnica identificada.

---

## 3. Decisão Proposta

Adotar a **Alternativa 3**, incorporando formalmente o prompt `demonstracao-trancamento` no arquivo principal do servidor ([`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts)).

### 3.1. Estrutura de Parâmetros Resiliente e Autocompletar
```typescript
const DemonstrarTrancamentoSchema = z.object({
  modalidade: completable(
    z
      .string()
      .default("total")
      .describe("Modalidade de trancamento acadêmico pretendida ('total' ou 'parcial')"),
    ["total", "parcial", "Trancamento completo", "Trancamento parcial"]
  ),
  disciplina: completable(
    z
      .string()
      .optional()
      .default("")
      .describe("Nome da disciplina para trancamento parcial (deixe vazio se for trancamento total)"),
    ["Programação Web II", "Engenharia de Software II", "Banco de Dados II", "Redes de Computadores I"]
  ),
  justificativa: z
    .string()
    .optional()
    .default("")
    .describe("Exposição circunstanciada de motivos do estudante para instruir a solicitação (opcional)")
});
```
* **Normalização Semântica Tolerante:** O servidor trata com resiliência entradas como `"Trancamento completo"` ou `"Nenhuma"`, evitando rejeições rígidas de validação do Zod no Claude Desktop.


### 3.2. Roteiro Metodológico da Mensagem Gerada
A mensagem gerada pelo prompt estabelece explicitamente ao LLM o encadeamento das 5 etapas da arquitetura do TCC:
1. `obter-dados-discente` (identificação cadastral no SUAP via MCP);
2. `consultar-calendario-academico` (verificação de tempestividade temporal em 2026.1 com data de referência simulada);
3. `consultar-regras-rod` (auditoria das regras regimentais de trancamento);
4. Parecer didático explicativo da situação normativa;
5. `gerar-requerimento` (abertura da Folha Única A4 no MCP App com conferência discente e supervisão HITL).

### 3.3. Arquitetura Modular e Template Desacoplado em Markdown
Para evitar acoplamento no arquivo de entrada `index.ts`, a infraestrutura de prompts adota:
* **Template Declarativo (.md):** Armazenado em [`tcc-server/src/prompts/templates/demonstracao-trancamento.md`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/prompts/templates/demonstracao-trancamento.md), permitindo fácil auditoria textual e manutenção;
* **Módulo de Registro:** Encapsulado em [`tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts) e consolidado em `src/prompts/index.ts`.

### 3.4. Orientação Procedural no Servidor (`server.instructions` vs. Skills)
Originalmente projetou-se uma skill separada (`tcc-server/skills/auditoria-academica/SKILL.md`); na consolidação da implementação oficial (`tcc-server/index.ts`), a diretriz procedural de orquestração foi centralizada diretamente no campo `instructions` do `MCPServer`, posteriormente higienizado pela [`D-039`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md) para não replicar regras materiais do ROD fora de `consultar-regras-rod`.

### 3.5. Adendo de Higienização Epistêmica, Parametrização Temporal (`data_referencia`) e Precedência de Modalidade (`15/11/2026`)
Após a homologação da [`D-039`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md) e o teste interativo ao vivo no Claude Desktop contra o SUAP real (`202300XXXX`), aplicaram-se três aprimoramentos cirúrgicos em [`demonstracaoTrancamentoPrompt.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts) e [`demonstracao-trancamento.md`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/prompts/templates/demonstracao-trancamento.md):
1. **Parametrização Temporal (`data_referencia`):** Inclusão do argumento opcional `data_referencia` (`default: "2026-09-05"` para simulação controlada tempestiva no semestre `2026.2`), aceitando também `"hoje"` / `"atual"` (aferição na data corrente local de `America/Sao_Paulo`) ou uma data específica `"YYYY-MM-DD"`. Quando em modo simulado ou data específica, o prompt instrui explicitamente o modelo a utilizar apenas aquela data de protocolo sem reconsultar a data do relógio do sistema, eliminando contradições entre o parecer no chat e a Folha A4 em PDF;
2. **Precedência Explícita da Modalidade Total:** Correção da condição booleana de detecção para respeitar escolhas explícitas de `modalidade` contendo `"total"`, `"comp"` ou `"curs"` mesmo quando o cliente MCP enviar preenchimento residual no parâmetro `disciplina`;
3. **Higiene Epistêmica no Passo 3 (Espelho da `D-039`):** Remoção de citações antecipadas de artigos do ROD (`Arts. 24 a 28`, `Art. 141`), limiares numéricos (`2` disciplinas), siglas de ADRs (`D-013`, `D-029`) e enums hardcoded (`PARECER_DESFAVORAVEL_IMPEDIDO` / `PENDENCIA_DADOS_OU_DOCUMENTOS`) do corpo do prompt, garantindo que toda norma material venha exclusivamente da chamada a `consultar-regras-rod`.

---

## 4. Impacto Metodológico no TCC

* **Capítulo 3 (Construção do Artefato):** Formaliza o uso da terceira dimensão do protocolo MCP (Prompts), completando a tríade *Tools + Resources + Prompts* prevista na especificação da Linux Foundation / AAIF;
* **Reprodutibilidade Experimental:** Fornece um disparador estável e determinístico para os testes do Caso 1 com a persona de Carlos Eduardo, reduzindo a variabilidade estocástica no início da conversação;
* **Demonstração para a Banca:** Confere elegância e profissionalismo à defesa do TCC, permitindo ao aluno demonstrar o autoatendimento discente de ponta a ponta sem atritos operacionais.

---

## 5. Relação com Outras Decisões

* **Consome:** [D-006](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md) (Persona Carlos Eduardo - Caso 1 de trancamento).
* **Harmoniza:** [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md) (Folha Única A4 padronizada da CRE).
* **Aciona:** [D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md) e [D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md) (Ciclo de telemetria e refinamento Human-in-the-Loop).
