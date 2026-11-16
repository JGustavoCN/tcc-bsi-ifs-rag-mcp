# D-014 — Abstração da Fonte de Dados Discente: Isolamento do Mock (P1–P6) e Conectividade com a API Real do SUAP

**Status:** ✅ Adotada  
**Data Original:** Setembro de 2026 | **Consolidação TCD:** Outubro de 2026  
**Autores/Contexto:** Arquitetura do `tcc-server` para o TCC (IFS Campus Lagarto)  

---

## 1. Contexto e Foco Atual: Demonstração e Prototipação

O foco central da etapa atual do TCC é a **demonstração prática e científica do Assistente Acadêmico**:
1. Permitir que o Modelo de Linguagem (LLM) consulte o estado do estudante com fidelidade;
2. Auditar com rigor as regras e vedações normativas do ROD (Arts. 24 a 28 para Trancamento e Arts. 39 a 41 para Proficiência);
3. Gerar e apresentar a interface visual interativa (MCP App / View) da folha oficial de requerimento da CRE ([`REQUERIMENTO_CRE_OFICIAL.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf)).

Para viabilizar essa demonstração de forma determinística, sem depender de credenciais externas temporárias, instabilidades de rede do instituto ou acesso administrativo à API durante as bancas, o sistema utiliza **Mocks Estruturados (Golden Personas)**.

---

## 2. O Papel da Abstração no Momento Presente

A única finalidade da camada de abstração criada neste estágio é o **desacoplamento estrutural**:

```text
Tool: obter-dados-discente
        │
        ▼
   alunoDataProviderFactory
        │
        ▼
<<interface>> IAlunoDataProvider
        │
        ▼
MockAlunoDataProvider (Ativo — Fonte Oficial da Demonstração)
```

### O que essa abstração garante:
1. **O Mock como Imitação Fiel:** O `MockAlunoDataProvider` entrega objetos que obedecem rigidamente ao contrato Zod [`AlunoSUAPSchema`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts). Ele reflete com fidelidade o formato que o sistema espera para aplicar a lógica do ROD e preencher o formulário da CRE.
2. **Proteção da Tool MCP:** A ferramenta `obter-dados-discente` em [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts) não possui acoplamento rígido com arquivos locais de mock, dependendo apenas do contrato da interface.
3. **Imutabilidade e Estabilidade:** A demonstração pode ser executada centenas de vezes obtendo exatamente o mesmo resultado para cada persona (`20241BSI0045`, `20241BSI0088`, `20231BSI0012`).

---

## 3. Modelo de Sessão Autenticada: Remoção de Matrícula da Tool

Inicialmente, a ferramenta `obter-dados-discente` aceitava um parâmetro `matricula` para permitir alternar entre os mocks. No entanto, uma análise de domínio revelou uma contradição de experiência de usuário e de modelo conceitual:
- **Autoatendimento Discente:** O assistente acadêmico opera no contexto do estudante que já efetuou login no sistema institucional.
- **Identificação Contextual:** Na API real do SUAP (`/api/ensino/meus-dados-aluno/`), os dados são obtidos diretamente através do token JWT (`Authorization: Bearer <token>`), sem que o usuário informe sua própria matrícula.
- **Eliminação de Atrito:** Forçar o campo `matricula` na entrada da tool fazia com que o LLM agisse como um atendente de balcão da CRE (perguntando o documento do aluno no chat), em vez de atuar como o assistente contextual do próprio aluno.

### Decisão de Modelagem:
1. **Desacoplamento em JSON Canônico (`src/data/alunosMock.json`):** A base de discentes mockados foi extraída de arquivos TypeScript para um JSON independente, permitindo anexá-lo como apêndice da monografia e inspecioná-lo de forma transparente.
2. **Entrada Vazia (`z.object({})`):** A tool `obter-dados-discente` opera com `inputSchema: z.object({})`, refletindo estritamente a identidade da sessão autenticada do discente no SUAP.
3. **Discente Padrão da Demonstração (Carlos Eduardo da Silva - `20241BSI0045`):**
   - Discente regular do 4º período de BSI (Campus Lagarto);
   - IRA 8.7, matriculado em 5 disciplinas;
   - Histórico apto para análise de requerimentos de trancamento e proficiência;
   - **Fidelidade às Lacunas da API Real ([D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md)):** O campo `celular` é explicitamente `null` (exibido como `[Não consta na API SUAP]` / opcional, priorizando o `email_academico` oficial) e `status_disciplinar` é `"NAO_DISPONIVEL_NA_API_SUAP"`, delegando à CRE a conferência disciplinar no SIPAC na Seção 5 do documento.
4. **Descarte de Complexidade de Alternância (Switching) no Chat:** Mecanismos dinâmicos de troca de perfil discente via parâmetros de tool foram descartados para o estágio de demonstração, garantindo previsibilidade e simplicidade operacional nas apresentações acadêmicas. A alternância futura de perfis para o experimento formal (avaliação de cenários de violação, sanção disciplinar ou intempestividade de prazos) exige uma sincronização coordenada entre o discente, os marcos temporais do calendário acadêmico e as regras regimentais auditadas, sendo formalizada na decisão [**D-022**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md).

---

## 4. Integração com a API Real do SUAP e Evolução para o Modelo de Cenários (Marco 2)

### 4.1. Concepção Original (Setembro/2026)
A estratégia de comunicação real de rede com o SUAP permaneceu provisoriamente adiada no início para focar na prototipação da interface MCP Apps. A classe [`SuapHttpAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts) foi mantida inicialmente como um stub/placeholder enquanto as rotas reais eram validadas com credenciais do autor em ambiente restrito de desenvolvimento.

### 4.2. Evolução e Consolidação Metodológica (Outubro/2026)
Com a consolidação do delineamento experimental do TCC (Marco 2 / TCD) e das decisões [D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md) e [D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), definiu-se formalmente:
1. **Modo Experimento (Bancada TCD):** O servidor opera exclusivamente com o `MockAlunoDataProvider` comutado dinamicamente entre as **6 Personas Sintéticas (`P1` a `P6`)** de [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json), garantindo conformidade irrestrita com a LGPD e 100% de determinismo experimental;
2. **Modo Demonstração (Claude Desktop / Inspector):** Suporte à alternância coordenada entre a Persona padrão de demonstração (`P1` Carlos Eduardo) e o perfil **`SUAP_REAL`** do autor (validando a integração técnica real via token JWT mapeada no levantamento L-001);
3. **Gerenciador de Cenário Central ([D-022](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)):** O chaveamento não ocorre via parâmetros poluídos na tool MCP discente, mas por meio do `ScenarioManagerService` (via variável de ambiente ou controle programático do Runner).

### 4.3. Autenticação e Integração Real Implementada (`JWTAuth` + Auto-Refresh em Produção — Novembro/2026)

Na conclusão da **Etapa 4.5 (Pré-Texto)**, substituiu-se o *stub* anterior pela implementação completa de produção em [`SuapAuthClient.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/suap/SuapAuthClient.ts) e [`SuapHttpAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts), validando contra a API REST real do SUAP (`https://suap.ifs.edu.br`).

#### Comparativo das 4 Modalidades de Autenticação do Swagger/OpenAPI do SUAP

| Esquema no Swagger SUAP | Mecanismo Técnico no IFS | Viabilidade para MCP Público/Discente | Justificativa Arquitetural |
| :--- | :--- | :---: | :--- |
| **`JWTAuth` (`http, Bearer`)** *(Adotada)* | Rotas `/api/token/pair` e `/api/token/refresh` (SimpleJWT) aceitam matrícula/senha do discente e emitem par `access` + `refresh`. | **✅ Viável e Adotada** | Única interface oficial acessível diretamente por clientes estudantis sem cadastro prévio na DTI/Reitoria. |
| **`OAuth2TokenAuth` (`http, Bearer`)** | Fluxo OAuth2 via Django OAuth Toolkit; requer `client_id` / `client_secret` cadastrados pela DTI e **não suporta *Dynamic Client Registration* (DCR - RFC 7591)**. | **❌ Descartada** | Como o módulo OAuth nativo do `mcp-use v2` atua como *protected resource server* para servidores com DCR (ex.: Auth0, Keycloak), usar OAuth do SUAP exigiria um broker OAuth externo e aprovação administrativa da Reitoria. |
| **`SessionAuth` (`apiKey: sessionid`)** | Cookie de sessão web acoplado a CSRFToken de navegador. | **❌ Descartada** | Exige extração manual de cookies no DevTools pelo discente e expira com a sessão HTML. |
| **`TrustedAppAuth` (`http, Bearer`)** | Token estático privilegiado *server-to-server* interno da infraestrutura da DTI/Reitoria. | **❌ Inacessível** | Restrito a sistemas corporativos internos (catracas, SIPAC); discentes não têm acesso. |

#### Comparativo das 3 Estratégias de Consumo de Credenciais no MCP (`mcp-builder` Guardrails)

1. **Login via Prompt no Chat ou Tool Parameter:** Rejeitada porque exporia matrícula/senha no histórico conversacional e violaria a modelagem de sessão autenticada (`inputSchema: z.object({})`).
2. **Tela de Login em MCP App (`ui://`):** Rejeitada porque a View (`painel-auditoria.html`) só é renderizada no último turno (`gerar-requerimento`), ao passo que `obter-dados-discente` precisa rodar já no 1º turno.
3. **Autenticação Transparente em Variáveis de Ambiente (`tcc-server/.env` / `claude_desktop_config.json`) + Auto-Refresh no Backend *(Adotada)*:** `SuapAuthClient` lê `SUAP_BASE_URL`, `SUAP_USER`, `SUAP_PWD`, `SUAP_ACCESS_TOKEN` e `SUAP_REFRESH_TOKEN` exclusivamente no backend (`process.env` e [`tcc-server/.env`](file:///c:/Projetos/react/mcp-tcc/tcc-server/.env), documentados em [`tcc-server/.env.example`](file:///c:/Projetos/react/mcp-tcc/tcc-server/.env.example)), renovando e persistindo tokens em HTTP 401 sem que o LLM jamais veja credenciais ou tokens (em estrita conformidade com as diretrizes de segurança do `mcp-use v2`).

#### 4.4. Guia de Configuração (`tcc-server/.env`) e Paridade Estrutural entre API Real e Mock

Todas as variáveis de configuração residem de forma autossuficiente em [`tcc-server/.env`](file:///c:/Projetos/react/mcp-tcc/tcc-server/.env) (com template versionado em [`tcc-server/.env.example`](file:///c:/Projetos/react/mcp-tcc/tcc-server/.env.example)), lidas por `resolveTccServerEnvVar()` em [`SuapAuthClient.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/suap/SuapAuthClient.ts):

| Variável em `tcc-server/.env` | Valores / Formato | Motivo Arquitetural e Comportamento |
| :--- | :--- | :--- |
| `ALUNO_DATA_SOURCE` | `"mock"` *(padrão)* \| `"suap"` | Seleciona em [`alunoDataProviderFactory.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/alunoDataProviderFactory.ts) entre `MockAlunoDataProvider` (controle experimental determinístico `P1`–`P6`) e `SuapHttpAlunoDataProvider` (API REST real do SUAP). |
| `CALENDARIO_DATA_SOURCE` | `"mock"` *(padrão)* \| `"suap"` | Seleciona em [`calendarioProviderFactory.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/calendario/calendarioProviderFactory.ts) entre `MockCalendarioDataProvider` (`calendarioLagarto.json`) e `SuapHttpCalendarioDataProvider` (`/api/ensino/meu-calendario-academico/`). |
| `SUAP_BASE_URL` | `https://suap.ifs.edu.br` | Endpoint raiz da instância institucional do SUAP no IFS. |
| `SUAP_USER` e `SUAP_PWD` | Matrícula e senha SUAP | Usados exclusivamente no backend por `SuapAuthClient.obtainTokenPair()` (`POST /api/token/pair`) quando não há token ativo ou quando o `refresh` expira. |
| `SUAP_ACCESS_TOKEN` e `SUAP_REFRESH_TOKEN` | Strings JWT (`Bearer`) | Persistidos e atualizados automaticamente em `tcc-server/.env` a cada renovação via `POST /api/token/refresh`. |
| `GEMINI_API_KEY` e `GEMINI_MODEL` | Chave AI Studio e `gemini-3.5-flash-lite` | Configuram o cliente `@google/genai` na bancada experimental (`runner-tcd.ts` — [D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md)). |

##### Paridade Estrutural 1:1 entre `SuapHttpAlunoDataProvider` (API Real) e `MockAlunoDataProvider` (`alunosMock.json`)

Para garantir que o contrato [`AlunoSUAPSchema`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts) produza exatamente a mesma estrutura JSON em ambos os modos, o [`SuapHttpAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts) orquestra 7 rotas reais do SUAP:

| Campo em `AlunoSUAPSchema` | Origem no `SuapHttpAlunoDataProvider` (API Real) | Paridade com `alunosMock.json` |
| :--- | :--- | :--- |
| `matricula` e `nome_completo` | `/api/rh/meus-dados/` (`matricula`, `vinculo.nome`) + `/api/ensino/aluno-matriculado/?matricula={m}` (resolve a identidade mesmo quando apenas `SUAP_ACCESS_TOKEN` está definido). | 100% idêntico (`string`). |
| `cpf` | `/api/ensino/meus-dados-aluno/` mascarado por `mascararCpfLgpd()` no formato `***.***.***-**`. | 100% idêntico (anonimizado pela LGPD). |
| `curso`, `campus`, `periodo_atual`, `ira`, `email_academico` | `/api/ensino/meus-dados-aluno/` (`curso`, `periodo_referencia`, `ira` convertido de vírgula para float, `email_academico`) + `/api/rh/meus-dados/` (`vinculo.campus`). | 100% idêntico. |
| `periodo_referencia` | Mais recente em `/api/ensino/meus-periodos-letivos/` (`2026.2`). | 100% idêntico (`"2026.2"`). |
| `celular` e `status_disciplinar` | Explicitamente `null` e `"NAO_DISPONIVEL_NA_API_SUAP"` (lacunas institucionais documentadas em [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md)). | 100% idêntico. |
| `disciplinas_matriculadas[]` (`codigo`, `nome`, `carga_horaria`, `tipo`, `situacao`, `docente`) | `/api/ensino/disciplinas/{semestre}/` cruzado com `/api/ensino/requisitos-conclusao/` (`tipo` via [D-017](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md)) e `/api/ifs/ensino/diarios/{semestre}` (que popula `docente` com o nome real do professor de cada diário, ex.: `"Docente Responsável 1 (Anonimizado LGPD)"` e `"Docente Responsável 2 (Anonimizado LGPD)"`). | 100% idêntico em todas as 6 chaves de cada disciplina. |
| `historico` (`disciplinas_aprovadas_1_periodo`, `trancamentos_anteriores`, `ch_integralizada`, `ch_total_curso`) | `ch_integralizada` (`2580`) e `ch_total_curso` (`3000`) de `/api/ensino/requisitos-conclusao/`; `trancamentos_anteriores` (`0`) e `disciplinas_aprovadas_1_periodo` (`8`) apurados sobre os diários reais de `/api/ifs/ensino/notas-faltas` (contabilizando o 1º semestre com diários registrados no SUAP para tratar alunos migrados do SIGAA em `01/04/2025`), omitindo `tentativas_proficiencia_mesma_disciplina` conforme [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md). | 100% idêntico nas 4 chaves de `historico`. |

#### Evidência de Produção Validada (`15/11/2026`)
O script [`testar-integracao-suap-real.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/testar-integracao-suap-real.ts) (`npm run test:suap-real`) recuperou com êxito em **1.225 ms** os dados reais do discente pesquisador (`202300XXXX`, `8º período / 2026.2`, `IRA: 8.8`, `2580/3000h`, CPF mascarado pela LGPD, `docente` preenchido via `/api/ifs/ensino/diarios/2026.2` e classificação `[OBRIGATORIA]` / `[TCC]`), salvando os artefatos validados em [`docs/experimento/artefatos/01-claude-desktop/`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/).

---

## 5. Próximos Passos Imediatos

* Preservar o `MockAlunoDataProvider` (`ALUNO_DATA_SOURCE=mock`, padrão) como fonte canônica das 6 personas (`P1` a `P6`) para reprodutibilidade da bancada TCD (`--piloto` e `--completo`);
* Utilizar `npm run serve:suap` (`ALUNO_DATA_SOURCE=suap`) sempre que se desejar demonstrar conectividade ao vivo com a API institucional do IFS no Claude Desktop.

---

## 6. Evidências

- Base de Dados JSON dos Discentes: [`tcc-server/src/data/alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json)
- Interface Abstrata: [`tcc-server/src/services/aluno/IAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/IAlunoDataProvider.ts)
- Provedor Mock com Sessão Padrão: [`tcc-server/src/services/aluno/MockAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/MockAlunoDataProvider.ts)
- Cliente JWT com Auto-Refresh: [`tcc-server/src/services/suap/SuapAuthClient.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/suap/SuapAuthClient.ts)
- Provedor Real da API SUAP: [`tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts)
- Script e Artefatos do Teste 1 Real: [`testar-integracao-suap-real.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/testar-integracao-suap-real.ts) e [`suap_real_perfil_validado.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/01-claude-desktop/suap_real_perfil_validado.json)
- Contratos Zod de Entrada e Saída: [`tcc-server/src/types/aluno.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts)
- Registro da Tool: [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts)
