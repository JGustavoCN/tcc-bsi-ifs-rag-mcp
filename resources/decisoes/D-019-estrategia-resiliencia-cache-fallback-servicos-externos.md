# D-019 — Estratégia de Resiliência e Fallback com Cache Local Persistente (Stale-While-Revalidate) para Fontes Externas (SUAP e Calendário)

**Status:** ⏳ Proposta / Planejamento Futuro  
**Data:** 23/09/2026  
**Contexto Metodológico:** Fase 3 / Fase 5 — Engenharia de Resiliência do Servidor MCP / Integração com Serviços Governamentais  
**Componentes Afetados:** `src/services/calendario/`, `src/services/aluno/`, `docs/levantamentos/L-001-api-suap/`, `docs/levantamentos/L-002-analise-calendario-ifs.md`

---

## 1. Contexto do Problema e Motivação Acadêmica

A evolução natural do assistente acadêmico — que atualmente opera com bases estruturadas desacopladas ([D-014](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md), [D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md) e [D-018](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md)) — para o ambiente de produção institucional exige a conexão com dois sistemas externos mantidos pela Reitoria do IFS:
1. **API REST do SUAP (`suap.ifs.edu.br`):** Fonte de dados cadastrais, diários, matrículas e integralização curricular discente.
2. **Portal do Calendário Acadêmico (`calendario.ifs.edu.br`):** Fonte de eventos, início e término das aulas, feriados e prazos regimentais regimentados pelo ROD.

Entretanto, sistemas governamentais públicos de administração acadêmica apresentam características operacionais conhecidas na literatura de engenharia de software pública:
* **Janelas Frequentes de Manutenção:** Interrupções noturnas ou aos fins de semana para aplicação de patches e fechamento de períodos letivos;
* **Instabilidades de Rede e Carga:** Lentidão severa e timeouts durante semanas de matrícula ou digitação de notas;
* **Mecanismos Agressivos de Defesa (WAF/Rate Limiting):** Bloqueio temporário de requisições de scrapers ou ferramentas automatizadas.

Se o servidor MCP operar sob a premissa ingênua de dependência de rede síncrona 100% disponível (*tight coupling*), **qualquer indisponibilidade temporária do SUAP ou do portal de calendários causará a paralisação completa do assistente**, gerando erros opacos para o LLM e frustrando o autoatendimento do estudante.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Fail-Fast Estrito (Sem Armazenamento Local / Erro Imediato)
Nesta abordagem, qualquer falha HTTP, erro 500, timeout ou recusa de conexão retorna imediatamente um erro `isError: true` via MCP, abortando a interação do agente.
* **Vantagens:**
  - Código do servidor extremamente simples e sem camadas de persistência secundária;
  - Zero risco de entregar dados que não correspondam ao milissegundo atual da base do governo.
* **Desvantagens Severas:**
  - **Experiência de Uso Frágil:** O assistente cai exatamente quando os alunos mais precisam dele (em períodos de alta demanda ou instabilidade institucional);
  - **Sobrecarga Reversa:** Diante de uma instabilidade, múltiplos estudantes ou o próprio LLM realizam retentativas consecutivas, agravando o gargalo do servidor governamental.

---

### Alternativa 2 (Adotada / Proposta): Padrão *Stale-While-Revalidate* com Cache Local Persistente e *Graceful Degradation*
Nesta abordagem, o servidor MCP implementa uma camada intermediária de cache persistente em disco (armazenamento local em diretório seguro e ignorado pelo controle de versão, ex.: `.cache/` ou SQLite local):
1. **Fluxo Nominal (Online com Sucesso):**
   - O servidor consulta a fonte externa (SUAP ou Portal do Calendário);
   - Os dados recebidos são validados contra os contratos Zod e salvos como um **snapshot local versionado**, registrando a data/hora exata da captura e a validade (TTL - *Time-To-Live*).
2. **Fluxo Degradado (Fonte Externa Indisponível / Timeout / Erro 5xx):**
   - O provedor captura a exceção de rede através do padrão *Circuit Breaker*;
   - Em vez de derrubar a ferramenta MCP, ele carrega o **último snapshot local válido** em disco;
   - A resposta da tool é envelopada com uma notificação explícita de proveniência:
     ```json
     {
       "proveniencia": "CACHE_OFFLINE_FALLBACK",
       "alerta": "Portal oficial temporariamente inacessível. Exibindo dados sincronizados em 20/09/2026 às 14h30.",
       "dados": { ... }
     }
     ```
   - O LLM é instruído no prompt a informar ao usuário com total transparência que os dados são recentes, mas foram obtidos via contingência local.

---

## 3. Matriz de Volatilidade de Dados e Políticas de Validade (TTL)

Nem todo dado acadêmico possui a mesma taxa de mutação. A estratégia define prazos de renovação customizados por natureza de informação:

| Categoria do Dado | Fonte Oficial | Volatilidade | TTL Sugerido (Validade) | Comportamento no Fallback |
| :--- | :--- | :---: | :---: | :--- |
| **Calendário Acadêmico** | `calendario.ifs.edu.br` (Scraper) | **Extremamente Baixa** (muda 1 ou 2 vezes ao ano por retificação da Reitoria) | **15 a 30 dias** | Seguro consumir o snapshot local. Probabilidade de erro no prazo de 8 dias do Art. 39 é desprezível. |
| **Matriz Curricular e Requisitos** | `/api/ensino/requisitos-conclusao/` (SUAP) | **Baixa** (alterada apenas com reforma de PPC) | **7 a 15 dias** | Altamente seguro; a lista de matérias obrigatórias/optativas não muda intra-semestre. |
| **Prontuário Discente Geral** | `/api/ensino/meus-dados-aluno/` (SUAP) | **Média** (dados pessoais e IRA mudam ao fechar períodos) | **24 horas** | Seguro para conferência de curso, matrícula e elegibilidade geral. |
| **Diários e Notas do Semestre** | `/api/ensino/disciplinas/{semestre}/` (SUAP) | **Alta** (professores lançam faltas/notas semanalmente) | **2 a 6 horas** | O assistente avisa explicitamente que notas parciais podem ter sofrido atualização recente. |

---

## 4. Decisão Proposta

1. **Formalizar a Arquitetura de Cache com Fallback:** Adotar o padrão de snapshot local persistente (*Stale-While-Revalidate* / *Offline-First Fallback*) para todos os conectores de serviços governamentais externos (`OficialScraperCalendarioDataProvider` e `SuapHttpAlunoDataProvider`).
2. **Isolamento de Segurança e LGPD:** O diretório de cache local em disco deve residir em caminho estritamente ignorado pelo Git (`.cache/`, `.data/`), com restrição de permissões de leitura apenas ao processo do servidor Node.js.
3. **Metadados de Proveniência nas Tools:** Enriquecer os envelopes de resposta MCP (`structuredContent`) com indicadores de integridade:
   - `proveniencia`: `"ONLINE_DIRETO"` | `"SNAPSHOT_LOCAL_VALIDO"` | `"FALLBACK_EMERGENCIAL"`;
   - `sincronizado_em`: Timestamp ISO da última consulta com sucesso;
   - `fonte_oficial_online`: Booleano indicando o estado de saúde (*health check*) do serviço governamental.
4. **Alinhamento com a Demonstração Atual:** Para a demonstração imediata do TCC, as bases estáticas canônicas ([`calendarioLagarto.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/calendarioLagarto.json) e [`alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json)) atuam conceitualmente como os primeiros "snapshots locais canônicos" homologados pelo pesquisador.

---

## 5. Impacto Metodológico no TCC

* **Engenharia de Software Aplicada ao Setor Público:** A pesquisa ganha um forte elemento de sustentabilidade técnica e maturidade arquitetural perante a banca examinadora, abordando de frente o problema crônico de instabilidade em portais universitários federais.
* **Robustez e Confiabilidade Experimental:** Garante que mesmo em cenários de contingência de TI institucional, o assistente inteligente mantenha uma operação tolerante a falhas (*Fault-Tolerant AI Assistant*).
* **Capítulo de Discussão da Monografia:** Fornece subsídio rico para a seção de "Trabalhos Futuros e Implantação em Escala Real", detalhando o algoritmo de invalidação por TTL e mitigação de indisponibilidade governamental.

---

## 6. Evidências e Referências

- [**`docs/levantamentos/L-001-api-suap/`**](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/): Mapeamento das rotas e limitações de conectividade do SUAP.
- [**`docs/levantamentos/L-002-analise-calendario-ifs.md`**](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md): Arquitetura do portal `calendario.ifs.edu.br`.
- [**`docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md`**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md): Repository Pattern e provedor real do SUAP.
- [**`docs/decisoes/D-018-estrategia-dados-calendario-academico.md`**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md): Repository Pattern para o calendário acadêmico.
