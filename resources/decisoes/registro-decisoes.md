# Registro de Decisões Arquiteturais

> **Documento vivo.** Atualizar conforme decisões forem tomadas ou revisadas.
> Quando uma decisão estiver madura e for relevante para o TCC, ela poderá ser promovida a uma ADR individual.

---

## D-001 — Arquitetura de Comunicação: Stateful → Stateless

**Status:** ✅ Adotada

**Contexto:**
O projeto iniciou com a especificação MCP legada (2024/2025), que exigia conexões persistentes SSE, handshake `initialize`/`initialized` e cabeçalho `Mcp-Session-Id`. A publicação da especificação 2026-07-28 desmantelou esse modelo.

**Alternativas avaliadas:**
- **Stateful (SSE):** Conexão persistente bidirecional. Exige sticky sessions, armazenamento de sessão e gestão de fluxo SSE.
- **Stateless (HTTP/STDIO direto):** Requisição/resposta sem sessão fixa. Estado encapsulado em `_meta` e `requestState`.

**Decisão:**
Adotar o paradigma **stateless** conforme a especificação 2026-07-28 (SEP-2575 e SEP-2567).

**Justificativa:**
- Elimina necessidade de sticky sessions e objetos persistentes.
- Permite escalar em arquiteturas serverless e contêineres.
- Alinha o projeto com o padrão vigente e com as decisões da AAIF/Linux Foundation.
- Transfere a responsabilidade de manutenção de estado para o cliente (Claude Desktop), que gerencia `requestState`.

**Consequência:**
- O servidor Python stateful foi arquivado (`legacy/antigo-mcp-suap/`).
- O servidor baseline (`legacy/poc-mcp-server/src/main.ts`) cria uma nova instância `McpServer` por requisição HTTP e usa `sessionIdGenerator: undefined`.
- O fluxo MRTR substitui completamente as server-initiated requests.

**Evidências:**
- Servidor antigo: `legacy/antigo-mcp-suap/server.py` (FastMCP Python, `mcp.run()` persistente)
- Servidor atual: `legacy/poc-mcp-server/src/main.ts` (instância por requisição, sem sessão)
- Especificação: `docs/referencias-externas/SEP-2322-mrtr.md`, `docs/levantamentos/L-004-estado-da-arte-mcp.md`

---

## D-002 — Linguagem de Implementação: Go vs. Python vs. TypeScript

**Status:** ✅ Adotada

**Contexto:**
Após a decisão de adotar MCP Apps (SEP-1865), era necessário escolher uma linguagem que suportasse: renderização de interfaces visuais no cliente, manipulação de PDF, validação estrita de schemas e performance aceitável para uso local.

**Alternativas avaliadas:**

| Critério | Go | Python | TypeScript |
|:---------|:---|:-------|:-----------|
| Latência média | ~0,85 ms | ~26,45 ms | ~10,66 ms |
| Throughput | >1.600 RPS | ~290 RPS | ~550 RPS |
| MCP Apps (UI) | Experimental | Indireto/Limitado | **Nativo (Tier 1)** |
| PDF | Limitado | Bom (`reportlab`) | **Excelente (`pdf-lib`)** |
| Validação | Struct Tags | Pydantic | **Zod (Standard Schema)** |

**Decisão:**
Adotar **TypeScript (Node.js)** como linguagem do servidor MCP.

**Justificativa:**
- Única linguagem com ecossistema completo para MCP Apps (`@modelcontextprotocol/ext-apps`).
- `pdf-lib` é 100% JavaScript puro (sem binários C++), permite ler o template PDF oficial e injetar textos/checkboxes com precisão.
- Integração nativa Zod ↔ SDK MCP para validação estrita dos parâmetros das tools.
- React + Vite no mesmo ecossistema, sem precisar combinar linguagens.
- Performance suficiente para uso interativo local (~10ms).

**Consequência:**
- Servidor reescrito em TypeScript: `legacy/poc-mcp-server/`
- O código Python foi arquivado como evidência da PoC de integração SUAP (`legacy/antigo-mcp-suap/`).

**Evidências:**
- Análise comparativa completa: `docs/levantamentos/L-004-estado-da-arte-mcp.md`
- Benchmark: TM Dev Lab (fev/2026), "Multi-Language MCP Server Performance Benchmark"

---

## D-003 — Cliente MCP de Referência: Claude Desktop

**Status:** ✅ Adotada

**Contexto:**
O experimento requer um cliente MCP que suporte nativamente: transporte STDIO local, negociação de MCP Apps (`io.modelcontextprotocol/ui`) e o ciclo MRTR (`input_required`).

**Alternativas consideradas:**
- **Claude Desktop:** Mantido pelos criadores do MCP. Suporte nativo completo.
- **MCP Inspector:** Ferramenta de depuração de mensagens JSON-RPC. Sem suporte a MCP Apps.
- **Outros clientes:** Cursor, Cline, Goose — suporte variável a MCP Apps.

**Decisão:**
Adotar **Claude Desktop** como cliente principal e **MCP Inspector** como ferramenta de depuração.

**Justificativa:**
- É o cliente de referência mantido pelos criadores do protocolo MCP.
- Implementa nativamente transporte STDIO, MCP Apps e MRTR.
- Opera o servidor como subprocesso local sem portas de rede expostas (segurança por isolamento).

**Consequência:**
- A configuração STDIO é o modo padrão do `main.ts`.
- A UI MCP Apps foi projetada para renderizar dentro do iframe do Claude Desktop.

**Evidências:**
- `legacy/antigo-mcp-suap/CONECTAR.md` (configuração desde a versão Python)
- `legacy/poc-mcp-server/src/main.ts` (STDIO como padrão)

**Questão em aberto:**
- Avaliar e comparar outros clientes MCP para a seção de trabalhos futuros ou análise de alternativas.

---

## D-004 — Adoção de MCP Apps (SEP-1865) para Interface Visual

**Status:** ✅ Adotada

**Contexto:**
Respostas puramente textuais do LLM em processos burocráticos geram insegurança para servidores da CRE. É necessário exibir a minuta do requerimento em formato visual (PDF renderizado) com botões de auditoria.

**Alternativas avaliadas:**
- **Texto puro:** O LLM devolve texto formatado. Sem visualização do documento.
- **Link externo:** O servidor expõe uma URL HTTP para abrir o PDF no navegador.
- **MCP Apps (`ui://`):** Renderiza HTML/React em iframe sandboxed dentro do cliente MCP.

**Decisão:**
Adotar **MCP Apps (SEP-1865)** com React + Vite + `vite-plugin-singlefile`.

**Justificativa:**
- Permite exibir o PDF e os botões de aprovação/recusa dentro do próprio Claude Desktop.
- Comunicação bidirecional segura via `postMessage` / `MessagePort`.
- Iframe sandboxed garante auditabilidade e isolamento.
- O build em single-file simplifica a distribuição (um único HTML compilado).

**Consequência:**
- UI React implementada em `legacy/poc-mcp-server/src/ui/` (~19KB `App.tsx`, ~12KB `mcp-app.ts`).
- Recurso registrado como `ui://ifs-lagarto/requerimento-app.html`.
- Tools críticas registradas via `registerAppTool` com referência ao recurso UI.

**Evidências:**
- Especificação: `docs/referencias-externas/SEP-1865-mcp-apps.md`
- Guia oficial: `docs/referencias-externas/guia-build-mcp-app.md`
- Referência clonada: `external/ext-apps/`
- Implementação: `legacy/poc-mcp-server/src/server.ts` (linhas 116-148, 219-292)

---

## D-005 — Estratégia de RAG para o Regulamento da Organização Didática (ROD)

**Status:** ✅ Adotada (RAG Estruturado com Camada de Abstração)

**Contexto:**
A validação de atos normativos exige conformidade estrita aos princípios da administração pública (legalidade, precisão e transparência). O uso de IA puramente probabilística (*zero-shot*) incorre em riscos de alucinação de artigos e omissão de exceções regulamentares.

**Alternativas avaliadas:**
- **RAG Vetorial / Semântico:** Embeddings + banco vetorial. Probabilístico, risco de falso negativo normativo em parágrafos de exceção.
- **RAG Estruturado / Tipado (Adotada):** Mapeamento direto dos dispositivos do ROD em objetos tipados. 100% determinístico e reprodutível.
- **RAG Híbrido:** BM25 + vetorial. Complexidade desnecessária para o escopo delimitado dos requerimentos de trancamento e proficiência.

**Decisão:**
Adotar o **RAG Estruturado / Tipado** isolado por uma camada de abstração (*Strategy Pattern* / `IRodKnowledgeService`).

**Justificativa:**
- Fundamentação nos Três Pilares do Guia de IA do Governo Digital (Gov.br): Precisão Técnica, Conformidade Normativa e Transparência.
- Reprodutibilidade científica e isolamento de variáveis para o experimento do TCC.
- Desacoplamento arquitetural: o agente MCP interage exclusivamente com a interface, permitindo plugar um banco vetorial no futuro sem alterar o servidor.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-005-estrategia-rag-regras-rod.md`
- Interface abstrata: `tcc-server/src/services/knowledge/IRodKnowledgeService.ts`
- Implementação estruturada: `tcc-server/src/services/knowledge/RodEstruturadoService.ts`
- Contratos Zod da Tool: `tcc-server/src/types/rod.ts`

---

## D-006 — Uso de Mocks vs. Dados Reais do SUAP

**Status:** ✅ Adotada (Golden Personas como Linha de Base do Benchmark)

**Contexto:**
A PoC de integração SUAP demonstrou que os dados reais são acessíveis. No entanto, para o experimento científico são necessárias reprodutibilidade, conformidade com a LGPD e controle das variáveis.

**Decisão:**
O experimento opera exclusivamente com **mocks estruturados** baseados nos esquemas reais da API SUAP, utilizando 3 Golden Personas rigorosamente especificadas para estressar os artigos do ROD.

**Justificativa:**
- Reprodutibilidade: mesmos dados em todas as execuções.
- LGPD: nenhum dado pessoal real envolvido.
- Controle: cada persona representa um cenário de teste específico (elegível, violação Art. 24 §2º, vedação Art. 39 I 'c').

**Evidências:**
- Documento detalhado com tabela completa das 3 personas: `docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md`
- Mocks estruturados (JSON): `tcc-server/src/data/alunosMock.json`
- Provedor Mock: `tcc-server/src/services/aluno/MockAlunoDataProvider.ts`

---

## D-007 — Estratégia de Disponibilização, Visualização Interativa (MCP Apps) e Download de Documentos Oficiais (PDF vs. JSON)

**Status:** ✅ Adotada

**Contexto:**
Como compatibilizar a visualização de minutas no chat do Claude Desktop (MCP Apps / SEP-1865) com a geração documental imutável da CRE (PDF oficial via motor WYSIWYG `html-to-image` + `jspdf` em Folha Única A4 conforme D-020 e D-021) e a persistência de estado para auditoria da pesquisa (JSON)? Além disso, como garantir downloads resilientes sem bloqueio pelo sandbox do iframe Electron?

**Decisão:**
1. Tratar JSON e PDF como complementares: o JSON armazena a verdade computacional e alimenta a View React; o PDF é o artefato final com fé pública gerado via captura direta do DOM da Folha A4 (`html-to-image` + `jspdf`) com paridade visual absoluta e sincronizado com o backend via rota `POST /output/sync-pdf`.
2. Adotar a **Persistência Dupla**: salvar tanto o binário `.pdf` quanto o snapshot `.json` do requerimento na pasta `tcc-server/output/` com carimbo de timestamp unívoco e cópia `latest`, mantendo governança via `.gitignore` e script `npm run clean:output`.
3. Adotar implementação incremental em 3 passos controlados:
   - **Passo 1:** Minuta estruturada & View React interativa (Folha A4 + Sidebar ROD + MRTR com `useSendFollowUp`) — [Concluído];
   - **Passo 2:** Motor WYSIWYG (`html-to-image` + `jspdf`) com sincronização automática com backend (`POST /output/sync-pdf`) e dupla persistência em disco (`output/`) — [Adotado];
   - **Passo 3:** Disponibilização híbrida com download via Blob na View + servidor HTTP local com rota `/output/:filename` + botões na toolbar + hiperlinks no chat — [Adotado].

**Evidências:**
- Documento detalhado: `docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md`
- Formato Documental Folha Única A4: `docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md`
- Biblioteca Homologada: `docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md`
- Sincronização e Visualizador: `tcc-server/views/painel-auditoria/view.tsx` e rota `POST /output/sync-pdf` em `tcc-server/index.ts`

---

## D-008 — Seletor Experimental MCP/RAG/Híbrido

**Status:** ❌ Substituída por [D-030](D-030-isolamento-experimental-fatorial-e-runner-benchmark.md) (Delineamento Fatorial 2×2 e Runner Headless)

**Contexto:**
Para executar o experimento comparativo (RAG vs. MCP vs. Híbrido), inicialmente cogitou-se criar um "seletor" de modo em tempo de execução no chat. Contudo, levantaram-se seis dúvidas críticas sobre contaminação de variáveis independentes, paridade de prompts e papel da UI do MCP App.

**Resolução e Superação:**
Todas as seis questões em aberto foram formalmente equacionadas e superadas pelo desenho do **Delineamento Fatorial $2 \times 2$ (Fator N: Normas e Prazos; Fator D: Dados Discentes)** e pelo **Runner Headless (`runner-tcd.ts`)** deliberados na [**D-030**](D-030-isolamento-experimental-fatorial-e-runner-benchmark.md):
- Elimina a necessidade de seletores em tempo de execução no chat;
- As quatro condições ($C_1, C_2, C_3, C_4$) recebem rigorosamente o mesmo prompt base das fixtures;
- O isolamento é verificado por logs brutos de auditoria sem contaminação entre condições;
- A avaliação humana é feita com saídas cegas aleatorizadas.

---

## D-009 — Análise Comparativa de Frameworks MCP (mcp-use vs. Nativo) e Estratégia de Deploy

**Status:** ✅ Adotada

**Contexto:**
A implementação manual de MCP Apps com o SDK de baixo nível (`@modelcontextprotocol/sdk` e `@modelcontextprotocol/ext-apps`) exigiu um pipeline manual complexo (Vite singlefile, gestão de `dist/`, leitura de arquivos). Isso gerou complexidade acidental (Brooks, 1986).

**Decisão:**
Adotar abordagem combinada:
- A PoC canônica (`legacy/poc-mcp-server/`) permanece como linha de base de baixo nível;
- O novo servidor oficial (`tcc-server/`) adota o meta-framework `mcp-use v2` para simplificar a criação de Views React e possibilitar deploy na nuvem.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-009-analise-frameworks-mcp-e-deploy-nuvem.md`

---

## D-010 — Adoção do Scaffold Padrão create-mcp-use-app com Template mcp-apps

**Status:** ✅ Adotada

**Contexto:**
Definir como inicializar o novo servidor oficial `tcc-server`, assegurando reprodutibilidade metodológica e conformidade com o estado da arte das ferramentas.

**Decisão:**
Inicializar o projeto utilizando o scaffold canônico do framework: `npx -y create-mcp-use-app@latest tcc-server --template mcp-apps`.

**Justificativa:**
Garante padronização da árvore de diretórios, tipagens de ambiente (`mcp-env.d.ts`), scripts de ciclo de vida (`mcp-use dev`, `build`, `start`) e convenções de Views React (`views/`), alinhando o projeto com as melhores práticas de engenharia de software e simplificando a reprodução pela banca do TCC.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-010-adocao-scaffold-padrao-mcp-use.md`
- Código gerado: `tcc-server/`

---

## D-011 — Estratégia de Empacotamento Inline de Views MCP Apps para Sandboxes de Clientes Desktop

**Status:** ✅ Adotada

**Contexto:**
O cliente de referência Claude Desktop executa em contêineres de iframe em sandbox com restrições severas de Content Security Policy (CSP), bloqueando o carregamento dinâmico de scripts fragmentados do `localhost` entregues pelo modo de desenvolvimento (`mcp-use dev`).

**Decisão:**
Adotar a flag oficial `--inline` no processo de build do servidor (`mcp-use build --inline`) e disponibilizar o comando de conveniência `npm run serve`.

**Justificativa:**
Garante que o bundle completo de React, CSS e ícones seja injetado diretamente no recurso HTML (`ui://...`), tornando a interface 100% autocontida e eliminando requisições externas bloqueadas pelo CSP do Claude Desktop.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md`
- Configuração do projeto: `tcc-server/package.json`
- Validação empírica: Renderização bem-sucedida da View no Claude Desktop (Windows) via `show-app`.

---

## D-012 — Agregação de Contexto Acadêmico em Ferramenta Única vs. Ferramentas Granulares por Endpoint

**Status:** ✅ Adotada

**Contexto:**
A API SUAP fragmenta os dados acadêmicos em múltiplos endpoints atômicos (`/meus-dados-aluno/`, `/aluno-matriculado/`, `/disciplinas/{semestre}/`, `/requisitos-conclusao/`). Mapeá-los diretamente geraria sobrecarga severa de raciocínio (*tool chaining*), latência e custos de tokens para o LLM.

**Decisão:**
Adotar uma ferramenta consolidada de domínio: `obter-dados-discente`. Ela agrega os dados de perfil, a grade horária/diários do período atual e os indicadores históricos de elegibilidade do ROD em um único contrato tipado Zod.

**Justificativa:**
Garante execução atômica em 1 chamada pelo LLM, elimina riscos de alucinação na ordem de execução, reduz o consumo de tokens e provê o contexto completo necessário para preencher o requerimento oficial e acionar o painel de auditoria visual (MCP Apps).

**Evidências:**
- Documento detalhado: `docs/decisoes/D-012-agregacao-contexto-aluno-tool-unica.md`
- Contratos Zod: `tcc-server/src/types/aluno.ts`
- Mocks das Personas (JSON): `tcc-server/src/data/alunosMock.json`
- Implementação da Tool: `tcc-server/index.ts`

---

## D-013 — Estratégia para Tratamento de Dados Lacunares da API SUAP e Interação com Usuário

**Status:** ✅ Adotada

**Contexto:**
A auditoria comparativa entre o ROD, o Formulário Oficial da CRE e a API SUAP identificou 3 lacunas de dados no perfil do estudante: telefone celular, ocorrências disciplinares ativas e histórico de indeferimentos de proficiência no SIPAC.

**Decisão / Encaminhamento:**
1. **Telefone / Celular (`celular: null`):** Expurgar números fictícios estáticos dos mocks e da View; priorizar o `email_academico` institucional na Seção 1 e exibir `Telefone / Celular (Opcional): [Não consta na API SUAP]` (com suporte a preenchimento opcional na View interativa do MCP App).
2. **Situação Disciplinar (`status_disciplinar`):** Eliminar o valor `"REGULAR"` dos mocks da API SUAP (substituído por `"NAO_DISPONIVEL_NA_API_SUAP"`), instruindo o modelo a nunca afirmar que o SUAP comprovou regularidade disciplinar; delegar a conferência formal para a Seção 5 (Despacho da CRE) por meio de campo binário `Regularidade Disciplinar no SIPAC (Art. 141): (   ) SIM - Regular   (   ) NÃO - Impedido` e espaço pautado para `Observações / Motivo da Recusa ou Ressalvas da CRE:`.
3. **Semestre Letivo em $C_1/C_2$:** Exibir `[A CONFIRMAR NO SUAP]` quando os dados cadastrais estiverem ausentes.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md`
- Contrato Zod: `tcc-server/src/types/aluno.ts`

---

## D-014 — Abstração da Fonte de Dados Discente: Arquitetura Dual (Mock Determinístico para TCD e Integração Real SUAP JWTAuth Validada em Produção)

**Status:** ✅ Adotada (Arquitetura Dual Ativa: Mock Determinístico para TCD e Integração Real SUAP `JWTAuth` Validada em Produção)

**Contexto:**
No autoatendimento discente, o aluno já se encontra autenticado no ambiente institucional sem precisar informar matrícula manualmente em cada turno. Para conciliar reprodutibilidade experimental ($N=204$) com validação em produção no SUAP oficial do IFS sem expor credenciais ao LLM ou exigir pre-registro OAuth de aplicativo na DTI, foi necessário separar a interface de acesso aos dados da implementação concreta (Mock vs. HTTP/REST real).

**Decisão:**
1. Adotar o Repository Pattern (`IAlunoDataProvider`), operando em **Arquitetura Dual**: `MockAlunoDataProvider` para a bancada experimental TCD e demonstrações off-line/sandboxed (tendo **Carlos Eduardo da Silva**, `20241BSI0045`, como discente padrão), e `SuapHttpAlunoDataProvider` autenticado via `JWTAuth` (`/api/token/pair` + auto-refresh em `/api/token/refresh`) em `SuapAuthClient.ts` para o modo real (`npm run serve:suap` e `npm run test:suap-real`).
2. Manter `obter-dados-discente` com entrada vazia (`z.object({})`), injetando credenciais exclusivamente no backend via `.env` para impedir exposição de segredos na janela de contexto do LLM e dispensar fluxos OAuth2/DCR indisponíveis para usuários finais.
3. Validar integralmente o provedor real contra `https://suap.ifs.edu.br` (15/11/2026), comprovando o agregador determinístico (D-017), o mascaramento LGPD de CPF e o tratamento de lacunas da API (D-013) com geração de PDF oficial real em produção.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md`
- Cliente JWT SUAP: `tcc-server/src/services/suap/SuapAuthClient.ts`
- Base de Dados JSON dos Discentes Mock: `tcc-server/src/data/alunosMock.json`
- Contrato Zod sem parâmetros: `tcc-server/src/types/aluno.ts`
- Interface: `tcc-server/src/services/aluno/IAlunoDataProvider.ts`
- Mock Provider com Carlos padrão: `tcc-server/src/services/aluno/MockAlunoDataProvider.ts`
- Provider HTTP Real SUAP: `tcc-server/src/services/aluno/SuapHttpAlunoDataProvider.ts`
- Script de Validação em Produção: `tcc-server/scripts/testar-integracao-suap-real.ts`
- Registro da Tool: `tcc-server/index.ts`

---

## D-015 — Padronização de Envelopes de Resposta MCP e Separação de Canais (Content vs. StructuredContent)

**Status:** ✅ Adotada

**Contexto:**
Ferramentas MCP atendem a dois consumidores com necessidades distintas: o LLM (canal `content` conciso em linguagem natural) e as Views/MCP Apps (canal `structuredContent` validado por Zod). É necessário padronizar a separação de canais e o tratamento de falhas com `isError: true`.

**Decisão:**
Adotar o módulo centralizador `src/helpers/mcpResponse.ts` com as funções tipadas `mcpSuccess` e `mcpError` baseadas em união discriminada, garantindo total aderência às especificações do MCP e do `mcp-use`.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md`
- Helper: `tcc-server/src/helpers/mcpResponse.ts`
- Schemas Enriquecidos: `tcc-server/src/types/aluno.ts`
- Integração da Tool: `tcc-server/index.ts`

---

## D-016 — Dupla Camada Semântica e Desacoplamento da Base de Regras do ROD em JSON

**Status:** ✅ Adotada

**Contexto:**
Manter artigos do ROD hardcoded dentro de classes TypeScript prejudica a apresentação acadêmica e mistura lógica de aplicação com dados institucionais. Além disso, termos jurídicos arcaicos aumentam o risco de alucinação do LLM, enquanto a CRE exige citação literal de artigos para fundamentar seus pareceres.

**Decisão:**
1. Desacoplar todas as regras em um arquivo canônico independente (`src/data/rodRegras.json`), consumido pelo serviço `RodEstruturadoService`.
2. Estruturar cada regra com **Dupla Camada Semântica**:
   - `dispositivo_literal`: Citação verbatim da lei para fé pública do parecer da CRE;
   - `regra_operacional`: Explicação humana direta para evitar confusão do LLM;
   - `pagina_rod`: Rastreabilidade física de auditoria no documento oficial do IFS;
   - `condicao_logica`: Validações determinísticas estruturadas.
3. Validar a base através de um loop automatizado de auditoria contra o PDF oficial (PyMuPDF/`fitz`) cobrindo 19 regras atômicas.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md`
- Base de Dados JSON: `tcc-server/src/data/rodRegras.json`
- Contratos Zod com Dupla Camada: `tcc-server/src/types/rod.ts`
- Serviço Desacoplado: `tcc-server/src/services/knowledge/RodEstruturadoService.ts`
- Script de Auditoria: `scratch/auditar_rod_json.py`

---

## D-017 — Estratégia de Derivação e Cruzamento de Dados no Agregador Discente: Classificação Curricular sem RAG de PPC

**Status:** ✅ Adotada (Classificação Curricular no Agregador de Domínio)

**Contexto:**
A rota de diários/disciplinas do SUAP (`/api/ensino/disciplinas/{semestre}/`) não entrega o campo `"tipo": "OBRIGATORIA" | "OPTATIVA" | "TCC" | "ESTAGIO"`. No entanto, essa classificação é indispensável para auditar o Art. 39, I, 'c' do ROD (vedação de proficiência em TCC e Estágio). Era preciso decidir se essa informação seria buscada via RAG em PDFs de PPCs ou derivada via API.

**Decisão:**
1. Descartar a criação de um módulo RAG para a matriz curricular do PPC, evitando complexidade acidental, sobrecarga de tokens e riscos de falsos positivos na busca semântica.
2. Derivar a classificação curricular diretamente no agregador de domínio, combinando o endpoint `/api/ensino/disciplinas/{semestre}/` com `/api/ensino/requisitos-conclusao/` (onde o SUAP já separa as cargas horárias por categoria) e regras de nomenclatura canônica de TCC/Estágio.
3. Manter o mock `src/data/alunosMock.json` refletindo o resultado higienizado e enriquecido dessa agregação.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-017-estrategia-cruzamento-dados-agregador-sem-rag-ppc.md`
- Mapeamento de Endpoints: `docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md`
- Base de Dados JSON dos Discentes: `tcc-server/src/data/alunosMock.json`
- Contrato Zod de Disciplina: `tcc-server/src/types/aluno.ts`

---

## D-018 — Estratégia de Dados do Calendário Acadêmico via Base Mock Canônica e Ergonomia Cognitiva para o Agente IA

**Status:** ✅ Adotada (Base Canônica Offline do Calendário para o Experimento)

**Contexto:**
A validação de atos acadêmicos pelo assistente inteligente exige conformidade temporal estrita com o ROD (Resolução nº 35/2016/CS/IFS): requerimento de exame de proficiência em até 8 dias letivos do início das aulas (Art. 39, I, 'a') e trancamento dentro do limite do calendário (Art. 25, §1º). Inicialmente planejou-se web scraping de `calendario.ifs.edu.br` (L-002), mas o portal sofreu quedas frequentes durante os testes. Com a descoberta da rota nativa `/api/ensino/meu-calendario-academico/` no SUAP (L-001), consolidaram-se os marcos oficiais reais do IFS. Para o experimento científico perante a banca, definiu-se a execução 100% isolada e offline sobre Mock Canônico, sem clientes HTTP no servidor em runtime e com ergonomia cognitiva simplificada para o Agente IA.

**Decisão:**
1. Rejeitar o scraping de páginas web externas não garantidas, eliminando pontos únicos de falha de rede e instabilidades vivenciadas em testes.
2. Utilizar a rota nativa da API REST do SUAP como especificação empírica de domínio (catalogada em L-001/L-002), consolidando as datas oficiais de 2026.1 e 2026.2 na base canônica `tcc-server/src/data/calendarioLagarto.json`.
3. Executar o servidor MCP em modo 100% offline e isolado (RE-01 e RE-02), operando sobre `MockCalendarioDataProvider` sem requisições HTTP em tempo de execução no runtime do servidor.
4. Manter o diretório `tcc-server/src/data/` estritamente limpo e dedicado à simulação dos artefatos (`alunosMock.json`, `calendarioLagarto.json` e `rodRegras.json`), sem arquivos de dump cru de API.
5. Desenhar a ferramenta `consultar-calendario-academico` com alta ergonomia cognitiva: parâmetros 100% opcionais (chamada vazia `{}` infere automaticamente o período vigente `2026.1`), suporte a `semestre` ("2026.1") ou `ano`/`periodo_letivo`, e retorno estruturado contendo tanto a auditoria de tempestividade com fundamentação do ROD quanto o quadro sinóptico consolidado de prazos do semestre (`prazos_semestre`).
6. Mapear de forma determinística os prazos do ROD: prazo de trancamento para o Art. 25 e certificação de conhecimento para o Art. 39, I, 'a', expurgando `dias_letivos_total` por não ser exigido pelo regulamento nem retornado pela instituição (Princípio do "Dado Mágico Zero").

**Evidências:**
- Documento detalhado: `docs/decisoes/D-018-estrategia-dados-calendario-academico.md`
- Levantamento do Calendário IFS: `docs/levantamentos/L-002-analise-calendario-ifs.md`
- Catálogo do Endpoint SUAP: `docs/levantamentos/L-001-api-suap/endpoints/aulas-e-rotina/horarios-e-turmas/meu-calendario-academico.md`
- Base Canônica Normalizada: `tcc-server/src/data/calendarioLagarto.json`
- Contratos Zod e Schemas Ergonômicos: `tcc-server/src/types/calendario.ts`
- Provedor Mock Canônico e Factory: `tcc-server/src/services/calendario/`
- Testes Unitários de Ergonomia: `tcc-server/scratch/test_calendario.ts`
- Ferramenta MCP Oficial: `tcc-server/index.ts`

---

## D-019 — Estratégia de Resiliência e Fallback com Cache Local Persistente (Stale-While-Revalidate) para Fontes Externas (SUAP e Calendário)

**Status:** ⏳ Proposta / Planejamento Futuro

**Contexto:**
Sistemas governamentais institucionais (`suap.ifs.edu.br` e `calendario.ifs.edu.br`) estão sujeitos a quedas, janelas de manutenção noturnas, timeouts de rede e rate limiting. Depender de conexões de rede 100% síncronas e ativas em tempo real torna o assistente vulnerável a paralisações completas em momentos críticos de uso discente.

**Decisão:**
1. Adotar a arquitetura de resiliência *Stale-While-Revalidate* e *Graceful Degradation* com armazenamento de snapshots locais persistentes em disco (em pasta segura e fora do controle de versão).
2. Estabelecer políticas de validade (TTL) baseadas na volatilidade intrínseca de cada dado:
   - Calendário Acadêmico: TTL de 15 a 30 dias (altamente estável);
   - Matriz Curricular e Requisitos: TTL de 7 a 15 dias;
   - Prontuário Geral do Aluno: TTL de 24 horas;
   - Diários e Notas Parciais: TTL curto de 2 a 6 horas com aviso explícito de contingência.
3. Em caso de falha de conexão com os serviços governamentais, o servidor MCP aciona o Circuit Breaker e consome o snapshot local mais recente, sinalizando no envelope MCP que a resposta opera em modo de contingência offline.
4. Para a demonstração do TCC, as bases canônicas auditadas (`calendarioLagarto.json` e `alunosMock.json`) atuam conceitualmente como o primeiro snapshot local validado.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-019-estrategia-resiliencia-cache-fallback-servicos-externos.md`
- Levantamentos: `docs/levantamentos/L-001-api-suap/` e `docs/levantamentos/L-002-analise-calendario-ifs.md`
- Provedores com Fallback Planejado: `tcc-server/src/services/calendario/` e `tcc-server/src/services/aluno/`

---

## D-020 — Seleção, Governança e Racional da Stack de Dependências do Projeto (`mcp-use`, `react-zoom-pan-pinch`, `lucide-react`, `zod`, `html-to-image`, `jspdf`, `react 19`)

**Status:** ✅ Adotada

**Contexto:**
Em **Pesquisa Aplicada e Experimental**, a inclusão de dependências externas deve ter um racional justificado para evitar bloatware, vulnerabilidades e incompatibilidades. Em MCP Apps com empacotamento *inline* (D-011), o código de interface é injetado diretamente em iframe sandboxed dentro do Claude Desktop, exigindo controle rígido de tamanho do bundle, compatibilidade com React 19 e ergonomia na manipulação da Folha A4. A experimentação inicial com `@cantoo/pdf-lib` comprovou que manter dois motores de layout paralelos gerava duplicação de esforço e divergências visuais, motivando a migração para a estratégia de captura de DOM (Single Source of Truth).

**Decisão:**
1. Homologar a stack canônica do servidor e da View:
   - `mcp-use` (v2.5.2) + `react` / `react-dom` (^19.2.7): Framework oficial de servidores MCP com suporte nativo a Views React inline (D-009, D-010, D-011);
   - `zod` (^4.4.3): Validação de esquemas tipados (Standard Schema) para entradas, saídas estruturadas e envelopes MCP (D-015);
   - `lucide-react` (^0.562.0): Biblioteca padrão de ícones com tree-shaking rigoroso via ESM (~500 bytes por ícone no bundle final) e estética consistente com shadcn/ui;
   - `react-zoom-pan-pinch` (^4.2.0): Motor declarativo de pan e zoom com suporte oficial a React 19, componentes `TransformWrapper`/`TransformComponent` e integração perfeita com toolbar de controle e contenção de scroll (`CappedWheelWrapper`);
   - `html-to-image` (^1.11.13) + `jspdf` (^4.2.1): Pipeline oficial de exportação documental, capturando a Folha A4 renderizada pelo React em alta densidade (WYSIWYG 100%) e substituindo o motor cartesiano `@cantoo/pdf-lib`.
2. Descartar soluções nativas customizadas para pan/zoom devido à complexidade matemática contraproducente de pontos de pivô e aceleração inercial.
3. Descartar `react-icons` por problemas de tree-shaking e inchaço no bundle inline.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md`
- Configuração do Pacote: `tcc-server/package.json`
- View Interativa A4: `tcc-server/views/painel-auditoria/`

---

## D-021 — Definição do Formato Documental do Requerimento Acadêmico (Folha Única A4 vs. Modelo Histórico de 2 Páginas da CRE)

**Status:** ✅ Adotada

**Contexto:**
O formulário de atendimento físico tradicional da CRE (`REQUERIMENTO_CRE_OFICIAL.pdf`) possui 2 páginas, concebido para atendimento em balcão com caneta e tesoura (Frente com 24 caixas e canhoto SIPAC destacável; Verso com 18 linhas pautadas para redação manuscrita e carimbos de despacho). No modelo de Assistente Acadêmico Inteligente via MCP Apps, a exibição de 2 páginas no chat gera atrito de usabilidade (troca de abas) e induziu a duplicações textuais nas versões preliminares da PoC. Faz-se necessário deliberar se o formato ideal para o TCC deve ser uma Folha Única A4 consolidada e moderna, o espelho estrito de 2 páginas ou um modelo híbrido.

**Alternativas Avaliadas:**
1. *Emulação Fiel de 2 Páginas:* Reprodução idêntica do modelo histórico (Frente com opções e canhoto; Verso com Exposição de Motivos pautada preenchida pela IA);
2. *Formulário Digital Consolidado em Página Única (A4):* Todos os dados essenciais (identificação, pedido selecionado, fundamentação do ROD, regras auditadas e assinaturas) dispostos de forma harmônica em uma única folha A4 (794 × 1123 px);
3. *Abordagem Híbrida:* Visualização em Página Única no MCP App do chat para auditoria imediata, com exportação PDF que pode mapear para as 2 páginas físicas se exigido pelo protocolo do campus.

**Decisão Adotada:**
Adotou-se formalmente a **Alternativa 2 (Página Única Consolidada em Folha A4)**: O documento congrega identificação civil/acadêmica (SUAP), pedido e amparo normativo (ROD), exposição de motivos formal circunstanciada, painel de pré-auditoria das regras regimentais e campos de assinatura/despacho, eliminando artefatos anacrônicos de balcão e conferindo máxima ergonomia e clareza no chat do Claude Desktop.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md`
- Template Original da CRE: `docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf`
- Componentes da View: `tcc-server/views/painel-auditoria/components/`

---

## D-022 — Coordenação de Cenários Experimentais e Protagonismo Cognitivo da IA na Ferramenta `gerar-requerimento`

**Status:** ✅ Adotada (Integrada ao Runner de D-030 e às Fixtures Experimentais)

**Contexto:**
Na preparação do servidor MCP para a avaliação da Taxa de Conformidade do Documento (TCD), identificaram-se dois problemas interligados: (1) No protótipo inicial, `gerar-requerimento` recebia apenas 3 campos simples da IA e fazia todo o trabalho cognitivo em código TypeScript (`if/else`, busca oculta do aluno e do calendário e redação da minuta), retirando a IA da avaliação e vazando dados nas condições restritas; e (2) Os cenários de teste exigem sincronizar as 6 Personas (`P1` a `P6`), a data de referência do calendário e o modo `SUAP_REAL`.

**Alternativas Avaliadas:**
1. *Manter lógica e redação dentro do código TypeScript de `gerar-requerimento`:* Rejeitada por invalidar a medição da IA e vazar dados;
2. *Sobrescrever no TypeScript os erros da IA antes de salvar:* Rejeitada por mascarar alucinações e falhas críticas no experimento;
3. *`gerar-requerimento` como Formulário Oficial Estruturado Preenchido pela IA + Renderizador A4 + Auditoria em Background + `ScenarioManagerService` (Adotada):* A IA preenche explicitamente os 5 blocos estruturados ($D_1$–$D_5$ / $K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$). O código de `gerar-requerimento` não busca dados ocultos, renderiza fielmente o JSON da IA na Folha A4/PDF e aciona o `AuditoriaTcdService` em paralelo para gravar a Ficha Cega, o Log Bruto e o Relatório Consolidado de Auditoria contra o gabarito.

**Decisão Adotada:**
Adotou-se a **Alternativa 3**, garantindo protagonismo cognitivo integral do LLM, zero vazamento entre condições ($C_1$–$C_4$) e troca coordenada de cenários (via Runner automático ou comando de modo `DEV`/`DEMO` no Claude Desktop/Inspector).

**Evidências:**
- Documento detalhado: `docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md`
- Golden Personas (P1–P6): `docs/decisoes/D-006-definicao-golden-personas-mocks-discentes.md`
- Abstração Discente: `docs/decisoes/D-014-arquitetura-desacoplamento-mock-vs-api-real.md`
- Calendário e Tempestividade: `docs/decisoes/D-018-estrategia-dados-calendario-academico.md`
- Fixtures dos 17 casos: `docs/metodologia/casos/fixtures-tcd-v0.2.json`

---

## D-023 — Diretrizes de Design, Acessibilidade (WCAG 2.2 Nível AA), Ergonomia Interativa e Padronização Documental Universal (MCP Apps e Artefatos Físico-Digitais em PDF)

**Status:** ✅ Adotada

**Contexto:**
As interfaces geradas por servidores MCP via MCP Apps e os documentos oficiais emitidos pelo sistema (Folha Única A4 da CRE para protocolo discente e avaliação de peritos) operam em dispositivos e mídias heterogêneas (viewports móveis de 400px, telas de desktop e impressões físicas da secretaria escolar). Sendo este TCC voltado a uma instituição pública federal (IFS), a conformidade com a Lei Brasileira de Inclusão (Lei nº 13.146/2015), o padrão e-MAG v3.1, as diretrizes WCAG 2.2 Nível AA e o Design System Gov.br é mandatória. Exigia-se paridade estrita entre a interface interativa discente e o documento PDF oficial gerado pelo backend headless, garantindo contraste cromático (> 4.5:1), redundância sensorial (glifo + texto + cor) contra perdas em impressões monocromáticas, ergonomia de toque e calibração de zoom.

**Alternativas Avaliadas:**
1. *Abordagem Fragmentada (Acessibilidade Apenas na Web com PDFs Mínimos Despadronizados):* CSS acessível na tela, mas PDFs cruas e desestruturadas no backend via motor legado (rejeitada por quebra de paridade, ilegibilidade em impressões P&B e fragilidade perante a banca);
2. *Diretrizes Universais de Acessibilidade (WCAG 2.2 AA), Ergonomia Interativa e Paridade Documental Físico-Digital em Todo o Projeto (Adotada):* Implementação dos princípios POUR da WCAG 2.2 AA no MCP App, calibração industrial de zoom (15% por entalhe), replicação milimétrica da Folha Única A4 no backend headless (`requerimentoPdfGenerator.ts`), duplo canal sensorial nos laudos do ROD, despacho formal simétrico para a CRE e validação universal comprovada na geração dos 8 PDFs oficiais do Estudo Piloto.

**Decisão Adotada:**
Adotou-se formalmente a **Alternativa 2** como diretriz obrigatória para todo o projeto:
1. *Acessibilidade Digital no Front-end (MCP Apps):* Target Size mínimo de 44x44px em mobile (SC 2.5.8), anel de foco duplo de alto contraste (SC 2.4.11), `role="dialog"` e tecla `Escape` no modal (SC 2.1.2), Live Regions (`aria-live="polite"`) em toasts (SC 4.1.3), `scope="col"` em tabelas e classe `.sr-only`;
2. *Ergonomia de Zoom e Rolagem:* Calibração de 15% por entalhe no mouse (`CappedWheelWrapper.tsx`), pinch-to-zoom fluido no trackpad, bloqueio seletivo de *scroll-chaining* externo estritamente sobre o canvas A4 e enquadramento *fit-to-width* adaptativo;
3. *Ergonomia Documental e Paridade Físico-Digital no Backend (`requerimentoPdfGenerator.ts` e `pdfBuilderService.ts`):* Folha Única A4 com margens regulamentares (186mm úteis), faixas institucionais em Azul Marinho Gov.br (`#0c326f`, contraste 12.8:1), duplo canal sensorial em badges de auditoria (`✓ ATENDIDO`, `✕ VEDADO`, `⏳ PENDÊNCIA`) imunes à perda de cor em impressões P&B, caixas de despacho simétricas para a CRE com checkboxes `( ) DEFERIDO` e `( ) INDEFERIDO`, e tipografia sem serifa hierarquizada (6pt a 11.5pt);
4. *Validação Experimental Universal (`regerar-pdfs-piloto.ts`):* Todos os 8 PDFs oficiais cegados da CRE do Estudo Piloto da TCD (`DOC-P01.pdf` a `DOC-P08.pdf`) foram gerados em estrita observância a estas regras, assegurando avaliação pericial isenta de vieses de diagramação.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md`
- Gerador Headless Node.js de Alta Fidelidade: `tcc-server/src/services/pdf/requerimentoPdfGenerator.ts`
- Script de Validação e Regeração do Piloto N=8: `tcc-server/scripts/regerar-pdfs-piloto.ts`
- Desacoplamento e Resolução de Caminhos: `tcc-server/src/services/pdf/pdfBuilderService.ts`
- Componente Documental React A4: `tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx`
- Estilos e Design Tokens: `tcc-server/views/painel-auditoria/view.css`
- Wrapper de Rolagem/Zoom: `tcc-server/views/painel-auditoria/components/CappedWheelWrapper.tsx`
- Modal Acessível com Chips: `tcc-server/views/painel-auditoria/components/RejectModal.tsx`
- Barra Superior Acessível: `tcc-server/views/painel-auditoria/components/PreviewToolbar.tsx`
- Barra Lateral Semântica: `tcc-server/views/painel-auditoria/components/RodAuditSidebar.tsx`

---

## D-024 — Estruturação Semântica do ModelContext e Sincronização de Estado Human-in-the-Loop (MCP Apps)

**Status:** ✅ Adotada

**Contexto:**
Na extensão MCP Apps (`io.modelcontextprotocol/ui` / SEP-1865), a interface visual opera em um iframe isolado. Para que o Modelo de Linguagem de Grande Escala (LLM) mantenha consciência contínua do documento na tela sem alucinar, o `mcp-use` oferece o componente `<ModelContext>`. Implementações ingênuas sofrem de "cegueira semântica": injetam apenas textos mínimos estáticos ou despejam JSONs gigantescos que esgotam a janela de contexto de tokens e não refletem o status de conformidade do ROD nem as ações de ajuste do estudante no modal (HITL).

**Alternativas Avaliadas:**
1. *Contexto Mínimo Estático:* Transmite apenas identificação básica em 1 linha (~25 tokens), mantendo o modelo cego a impedimentos e revisões do discente;
2. *Espelhamento Integral de Payload JSON Bruto:* Injeta todo o output da tool na tela, desperdiçando massivamente tokens (PDF base64, metadados) e gerando saturação de atenção;
3. *Resumo Executivo Semântico de 4 Blocos Reativos (Adotada):* Modelagem de um resumo conciso recalculado dinamicamente via `useMemo` com: (1) Identificação do Pleito/Aluno/Folha Única A4, (2) Auditoria do ROD e amparo legal, (3) Estado do ciclo HITL com parecer de retificação do aluno, e (4) Diretriz comportamental para o LLM.

**Decisão Adotada:**
Adotou-se a **Alternativa 3** como padrão de telemetria semântica para o front-end do MCP App (`view.tsx`), garantindo mitigação de alucinações, sincronização cognitiva em tempo real e eficiência de tokens (~120 tokens).

**Evidências:**
- Documento detalhado: `docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md`
- Implementação na View: `tcc-server/views/painel-auditoria/view.tsx`
- Especificação MCP Apps: `docs/referencias-externas/SEP-1865-mcp-apps.md`
- Diretrizes de Views: `.agents/skills/mcp-apps-builder/references/views.md`

---

## D-025 — Estratégia de Refinamento Human-in-the-Loop (HITL), Taxonomia de Intenções e Canais de Retorno via useSendFollowUp

**Status:** ✅ Adotada

**Contexto:**
No fluxo de conferência discente do MCP App, o estudante não interage apenas com uma decisão binária de rejeição, mas manifesta três intenções distintas: retificar a minuta (alterar dados/disciplinas/justificativa), tirar dúvidas regulamentares sobre o ROD e prazos, ou solicitar explicação transparente sobre o laudo de conformidade e impedimentos. Sem uma taxonomia clara, os prompts enviados via `useSendFollowUp` resultam ambíguos para o LLM, que pode regenerar formulários desnecessariamente ou falhar em responder didaticamente.

**Alternativas Avaliadas:**
1. *Canal de Retorno Genérico e Não Estruturado:* Único botão "Pedir Ajuste" com texto cru (gera ambiguidade no modelo sobre se deve responder ou gerar novo PDF);
2. *Chat Integrado no Iframe da View:* Caixa de conversa paralela na View (viola a arquitetura MCP Apps, incha o bundle e sobrecarrega a tela);
3. *Taxonomia de 3 Intenções HITL com Despacho Estruturado via `useSendFollowUp` (Adotada):* Categorização formal em: (a) Retificar Minuta (`intent: "ajustar"`), (b) Tirar Dúvida Normativa (`intent: "duvida"`), e (c) Explicar Laudo de Conformidade (`intent: "explicar"`).

**Decisão Adotada:**
Adotou-se a **Alternativa 3**, implementando um Centro de Interação Human-in-the-Loop com abas acessíveis no modal (`RejectModal.tsx`), chips contextuais e geração de prompts prefixados e assertivos para o Claude Desktop, com fallback seguro para clipboard.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md`
- Componente Modal HITL: `tcc-server/views/painel-auditoria/components/RejectModal.tsx`
- Despachante HITL: `tcc-server/views/painel-auditoria/view.tsx`

---

## D-026 — Diretrizes de Estabilidade, Ciclo de Vida do Iframe, Isolamento CSP e Prevenção de Timeouts para MCP Apps

**Status:** ✅ Adotada

**Contexto:**
Interfaces interativas MCP Apps rodam dentro de iframes sandboxed no aplicativo hospedeiro (como o Claude Desktop). Desafios operacionais sutis podem comprometer a experiência discente: barras de rolagem duplicadas (*double scrollbar*), telas brancas por violação de CSP (*Content Security Policy*), loops infinitos de redimensionamento ao usar zoom na Folha A4, recarregamentos involuntários da tela e timeouts de transporte por inatividade durante a leitura discente.

**Alternativas Avaliadas:**
1. *Configuração Padrão sem Governança:* Usar `autoResize: true` e CDNs externas (gera loop de redimensionamento infinito com pan/zoom e telas brancas por bloqueio de CSP no Claude Desktop);
2. *Empacotamento Monolítico sem Interatividade:* Iframe estático desacoplado do host (elimina os benefícios de tela cheia, telemetria semântica e ciclo HITL do MCP Apps);
3. *Governança Abrangente de Estabilidade, CSP Zero-External e Redimensionamento Controlado (Adotada):* `autoResize: false` com controle deliberado via `sendSizeChanged({ height: 680 })`, bundle 100% inline sem conexões externas, separação estrita de estados efêmeros vs. dados de documento e execução determinística ultrarrápida (< 50ms) no backend prevenindo timeouts.

**Decisão Adotada:**
Adotou-se a **Alternativa 3** como padrão canônico de estabilidade técnica para todas as views MCP App do projeto.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-026-diretrizes-estabilidade-ciclo-vida-csp-mcp-apps.md`
- Configuração da View: `tcc-server/views/painel-auditoria/view.tsx` (`viewConfig`)
- Documentação externa MCP Apps: `external/mcp-use-docs/mcp-apps/content-security-policy.mdx`, `interactivity.mdx`

---

## D-027 — Protocolo Dialógico de Elicitação Proativa e Triagem Prévia Pré-Requerimento (Human-in-the-Loop)

**Status:** ✅ Adotada

**Contexto:**
Após a introdução da telemetria cognitiva via `<ModelContext>` (D-024) e da taxonomia de intenções (D-025), o Claude passou a atuar como um assistente de diálogo ativo em vez de apenas despejar a minuta de imediato. Surge a necessidade de preparar as diretrizes de triagem dialógica prévia para que o modelo conduza perguntas pertinentes (tempestividade, amparo do ROD, contexto fático para a justificativa) antes de acionar a ferramenta de renderização da Folha A4, sem fazer perguntas redundantes de dados que o SUAP já possui.

**Alternativas Avaliadas:**
1. *Comportamento Emergente Livre:* Deixar o LLM improvisar sem protocolo explícito (risco de oscilar entre geração apressada e perguntas burocráticas irrelevantes);
2. *Interrogatório Rígido (Form Wizard):* Questionário fixo de 5 a 6 perguntas sequenciais (experiência cansativa e burocrática);
3. *Protocolo Dialógico de Triagem Proativa em 4 Etapas (Adotada):* (1) Identificação da Demanda e Consulta Silenciosa no SUAP/ROD/Calendário; (2) Alerta Proativo de Tempestividade; (3) Elicitação Empática e Qualificação da Justificativa; (4) Confirmação Human-in-the-Loop antes de renderizar a Folha A4.

**Decisão Adotada:**
Adotou-se a **Alternativa 3** como padrão de orquestração conversacional do assistente.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-027-protocolo-dialogico-elicitacao-proativa-triagem-pre-requerimento.md`
- Sincronização Cognitiva: `docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md`
- Ciclo de Retorno HITL: `docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md`

---

## D-028 — Disponibilização de MCP Prompts Padronizados para Simulação de Cenários Experimentais e Demonstração Acadêmica

**Status:** ✅ Adotada

**Contexto:**
Para viabilizar demonstrações acadêmicas fluidas e reproduzíveis ao orientador (Prof. Diego Armando) e à banca de TCC, faz-se necessário padronizar a invocação do fluxo do Caso 1 (Carlos Eduardo - Trancamento de Matrícula). A ausência de templates pré-configurados forçaria o usuário a digitar comandos longos no chat, com risco de desvios textuais e inconsistências nos testes.

**Alternativas Avaliadas:**
1. *Instrução Textual Manual Via Chat:* Digitação manual ou cópia de texto a cada teste (propenso a erros e cansativo);
2. *Prompt Estático sem Parâmetros:* Mensagem fixa sem possibilidade de selecionar modalidade total/parcial ou informar justificativa;
3. *MCP Prompt Parametrizado com `completable()` (Adotada):* Registro de `demonstracao-trancamento` no servidor com sugestões de preenchimento (`completable`), persona oficial/sessão ativa e roteiro metodológico completo em 5 etapas (SUAP, Calendário com `data_referencia` simulada/atual/específica, ROD via RAG estruturado, Parecer e View A4 com HITL).

**Decisão Adotada:**
Adotou-se a **Alternativa 3**, implementando o prompt oficial `demonstracao-trancamento` em `tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts` e `index.ts`. **Adendo (`15/11/2026`):** adicionou-se o parâmetro opcional `data_referencia` (`default: "2026-09-05"`, aceitando `"hoje"`/`"atual"` ou `"YYYY-MM-DD"`), corrigiu-se a precedência de `modalidade: "total"` sobre `disciplina` e higienizou-se o Passo 3 (espelho da `D-039`) removendo citações antecipadas de artigos e enums hardcoded.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md`
- Implementação e template: `tcc-server/src/prompts/demonstracaoTrancamentoPrompt.ts`, `tcc-server/src/prompts/templates/demonstracao-trancamento.md`
- Registro no Servidor: `tcc-server/index.ts` (`registrarPrompts`)
- Monografia do TCC: `docs/tcc/capitulos/03-metodologia.tex`
- Documentação MCP: `external/mcp-use-docs/server/prompts.mdx`

---

## D-029 — Interpretação Normativa do ROD e Atualização por Resoluções Modificativas (CS/IFS 42/2019, 67/2021 e Art. 25, §1º)

**Status:** ✅ Adotada

**Contexto:**
A Resolução CS/IFS nº 35/2016 original sofreu alterações regimentais posteriores que afetam diretamente o oráculo experimental: a Res. 42/2019 ampliou de 5 para 10 anos o prazo de validade de disciplinas para equivalência (Art. 41); a Res. 67/2021 fixou a banca examinadora em dois professores (Art. 39, I, 'e') e revogou expressamente a alínea 's' (frequência regular em aula durante o processo de proficiência). Além disso, a literalidade do Art. 25, §1º estipula prazo de "até um ano" por concessão de trancamento, não podendo ser tratado automaticamente como teto cumulativo de dois semestres sem decisão institucional registrada.

**Alternativas Avaliadas:**
1. *Manutenção da Base Textual Original de 2016:* Risco inaceitável de erro normativo perante a banca;
2. *Atualização Formal da Base com Atos Modificativos e Interpretação Literal (Adotada):* Atualizar `rodRegras.json`, remover alínea revogada, atualizar prazos e parametrizar a duração no catálogo de casos sintéticos.

**Decisão Adotada:**
Adotou-se a **Alternativa 2**, alinhando a base normativa do servidor com as resoluções vigentes do Conselho Superior do IFS.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md`
- Base de Regras: `tcc-server/src/data/rodRegras.json`
- Resoluções do IFS: CS/IFS 35/2016, CS/IFS 42/2019 e CS/IFS 67/2021.

---

## D-030 — Arquitetura de Isolamento Experimental Fatorial 2×2 e Bancada Automatizada com `@google/genai` (Google AI Studio / Free Tier Oficial)

**Status:** ✅ Adotada

**Contexto:**
A avaliação científica da TCD exige a execução de 17 casos sintéticos em delineamento fatorial $2 \times 2$ ($C_1$: sem contexto; $C_2$: apenas normas/calendário; $C_3$: apenas dados discentes; $C_4$: integrado) com $k=3$ repetições (204 execuções principais + 8 do piloto), mantendo obrigatoriamente a IA no centro do raciocínio. Era necessário escolher entre 6 opções de execução (Gemini CLI, SDK `@google/genai` no Google AI Studio, Claude Desktop manual, Claude Code CLI, SDK Anthropic pago ou Manufact Inspector) e garantir isolamento estrito de ferramentas sem vazamento de dados.

**Alternativas Avaliadas:**
1. *Execução Manual no Claude Desktop:* Excelente para demonstração visual do MCP App A4 e teste com usuário real do SUAP, mas inviável para 212 execuções manuais e sem controle de `seed`/`temperature=0`;
2. *CLIs de Agente (`gemini-cli` / `claude-code`):* Injetam *system prompts* ocultos de engenharia de software;
3. *Arquitetura Dual: Runner Node.js com `@google/genai` (Google AI Studio no Free Tier oficial com modelo invariante `gemini-3.5-flash-lite`, cota de 500 RPD e custo R$ 0,00) + Claude Desktop/Inspector para Demonstração Visual (Adotada):* O script `runner-tcd.ts` conecta como cliente MCP ao `tcc-server`, controla `thinkingLevel: LOW`, `seed: 42` fixo e checkpoint incremental, enquanto o middleware do `tcc-server` (`mcp:tools/list` e `mcp:tools/call`) isola as ferramentas de $C_1$–$C_4$ e grava automaticamente as Fichas Cegas (`.md`), Logs Brutos (`.json`) e o Relatório Consolidado de Auditoria (`.md`).

**Decisão Adotada:**
Adotou-se a **Alternativa 3 (Arquitetura Dual)**, documentando a evolução desde a `D-008` e ratificando o princípio da gratuidade estrita no Free Tier oficial (conforme L-008.3 e D-034).

**Evidências:**
- Documento detalhado: `docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md`
- Evolução histórica: `docs/decisoes/D-008-seletor-experimental-mcp-rag-hibrido.md`
- Fixtures Sintéticas: `docs/metodologia/casos/fixtures-tcd-v0.2.json`
- Capítulo de Metodologia: `docs/tcc/capitulos/03-metodologia.tex` (Seção 3.4).

---

## D-031 — Formalização Operacional da Métrica TCD, Objeto de Avaliação (JSON/Minuta vs. PDF) e Protocolo de Auditoria contra o Gabarito

**Status:** ✅ Adotada

**Contexto:**
A fórmula da TCD adota média simples com pesos de 0,25 entre os 4 critérios ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$). Era necessário definir formalmente se o objeto avaliado na TCD é o PDF visual ou o JSON/Minuta estruturada gerada pela IA, estabelecer as salvaguardas contra compensação (TFC e TDP) e alinhar o procedimento de avaliação ao `protocolo-metodologico-experimental.md` (visto que não há banca de avaliadores externos para revisar manualmente 204 fichas).

**Alternativas Avaliadas:**
1. *Avaliar o PDF visual diretamente ou exigir banca externa para 204 fichas:* Quebraria o cegamento entre $C_1$ e $C_4$ e inviabilizaria a execução;
2. *Avaliar na TCD o Conteúdo Estruturado Gerado pela IA (JSON/Minuta em D1–D5) Cego quanto à Condição contra o Gabarito Oficial (`reference`), mantendo o PDF A4 como Materialização Visual Determinística (Adotada):* Mantém pesos iguais (0,25), reporta subcritérios, TFC e TDP separadamente, valida o isolamento e a consistência da rubrica no piloto de 8 saídas frente ao gabarito determinístico para autorizar o congelamento do protocolo, e confronta as 204 saídas da coleta principal contra o `reference` de `fixtures-tcd-v0.2.json` sob auditoria cega do pesquisador.

**Decisão Adotada:**
Adotou-se a **Alternativa 2**, consolidando a operacionalização da TCD em total alinhamento com o Protocolo Metodológico Experimental v0.7 e o Capítulo 3 da monografia.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md`
- Rubrica Operacional: `docs/metodologia/rubrica-operacional-tcd.md`
- Protocolo Experimental v0.7: `docs/metodologia/protocolo-metodologico-experimental.md`
- Catálogo de Casos: `docs/metodologia/catalogo-casos-sinteticos-tcd.md`

---

## D-032 — Seleção do Motor Fundacional de IA: SDK `@google/genai` (Google AI Studio) para Bancada Experimental vs. Claude Desktop para Demonstração e Estudo Piloto

**Status:** ✅ Adotada

**Contexto:**
A execução das 204 saídas experimentais da TCD exige rigor de decodificação (`thinkingLevel: LOW`, `seed = 42`, *system prompt* puro sem injeções de interface e controle de RPM), inviável de ser executada manualmente via Claude Desktop. Por outro lado, a demonstração da Folha Única A4 (MCP Apps) e o pré-teste qualitativo exigem suporte nativo a iframes interativos. Era necessário oficializar a parametrização do SDK `@google/genai` no Free Tier oficial do Google AI Studio (custo R$ 0,00) e sua articulação com o Claude Desktop e o Estudo Piloto Obrigatório (Seção 3.8.1 da metodologia).

**Alternativas Avaliadas:**
1. *Anthropic Claude Desktop Manual:* Excelente para visualização humana e View A4, mas inviável para 204 repetições em lote e com limitações de quota;
2. *Anthropic SDK Direto:* Elevado custo financeiro em dólar para baterias repetidas;
3. *Gemini CLI (`gemini -p`):* Injeta *system prompt* oculto de agente de terminal;
4. *Google GenAI SDK (`@google/genai` no Google AI Studio no Free Tier oficial) + Claude Desktop para View A4 e Piloto Qualitativo (Adotada):* Zero custo extra de API (R$ 0,00), controle laboratorial estrito (thinkingLevel LOW, semente 42, checkpoint incremental), com execução interativa no Claude Desktop para demonstração da Folha A4 e validação visual preliminar do piloto (`TRANC-01` e `PROF-03`).

**Decisão Adotada:**
Adotou-se a **Alternativa 4**, formalizando a parametrização do Runner experimental e a condução do Estudo Piloto de 8 saídas ($2 \times 4$) para verificação do isolamento de ferramentas e sanidade dos critérios da rubrica contra o gabarito determinístico.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-032-selecao-motor-ia-google-genai-vs-claude-desktop.md`
- Evolução para Família Gemini 3.x: `docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md`
- Script do Runner: `tcc-server/scripts/runner-tcd.ts`
- Metodologia do TCC: `docs/tcc/capitulos/03-metodologia.tex` (Seção 3.8.1)
- Protocolo Experimental v0.7: `docs/metodologia/protocolo-metodologico-experimental.md`

---

## D-033 — Evolução da Bancada Experimental para a Família Gemini 3.x (`@google/genai` v2.32.0), Unificação de Schemas via `z.toJSONSchema()` e Regras de Controle na `GenerateContent API`

**Status:** ✅ Adotada

**Contexto:**
O levantamento `L-008` das notas de lançamento da Gemini API comprovou que `gemini-2.5-flash` e `2.5-pro` foram marcados como **Deprecated** em 02/11/2026 (com redirecionamento automático forçado em 01/12/2026) e que a família Gemini 3.x (`gemini-3.8-flash`, `gemini-3.6-flash`, `gemini-3.5-flash-lite`) removeu `temperature`/`topP`/`topK` em favor de `thinkingConfig: { thinkingLevel }` + `seed: 42`, além de exigir validação de `thoughtSignature` (`role: "user"` + `id` em `functionResponse`) e controle de privacidade (`store: false`). Adicionalmente, manter cópias manuais dos schemas das tools no `runner-tcd.ts` gerava risco de divergência frente aos contratos Zod de `tcc-server/src/types/`.

**Alternativas Avaliadas:**
1. *Manter `gemini-2.5-flash` e schemas manuais no Runner:* Rejeitada por obsolescência do modelo e violação de Fonte Única de Verdade;
2. *Migrar para a Família Gemini 3.x (`gemini-3.8-flash`), parametrizar `thinkingLevel: LOW` + `seed: 42` + `store: false`, e unificar schemas via `z.toJSONSchema()` em `parametersJsonSchema` (Adotada):* Garante reprodutibilidade, privacidade (`RE-05`) e paridade 100% entre os contratos Zod do servidor MCP e as declarações de ferramentas do runner, complementada pelo middleware `mcp:tools/list` no `index.ts`.

**Decisão Adotada:**
Adotou-se a **Alternativa 2**, consolidando a parametrização da família Gemini 3.x e a unificação de schemas no [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts).

**Evidências:**
- Documento detalhado: `docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md`
- Levantamentos de Base: `docs/levantamentos/L-008-genai/` e `docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md`
- Script de Sondagem: `tcc-server/scripts/sondar-modelos.ts`

---

## D-034 — Governança de Cotas do Free Tier (RPM/RPD), Trade-offs de Seleção de Modelos (`Flash` vs. `Flash-Lite`) e Protocolo de Retomada Multi-Dia via Checkpoint Atômico

**Status:** ✅ Adotada

**Contexto:**
A auditoria empírica do painel oficial de Rate Limits do Google AI Studio (`https://aistudio.google.com/rate-limit`, documentada em `docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md`) comprovou que toda a linha Flash regular (`gemini-3.8-flash`, `gemini-3.6-flash`, `gemini-3-flash` e `gemini-2.5-flash`) possui teto estrito de **20 RPD / 5 RPM** no Free Tier, enquanto os modelos `gemini-3.5-flash-lite` e `gemini-3.1-flash-lite` possuem **500 RPD / 15 RPM** (e os modelos Pro/Argon têm `0 / 0 RPD`). Fazia-se necessário registrar os *trade-offs* de escolha entre os modelos e estabelecer um protocolo de retomada multi-dia no `runner-tcd.ts` para que, ao atingir o limite diário de RPD, a execução pare imediatamente sem desperdiçar chamadas e continue no dia seguinte a partir do mesmo ponto sem comprometer a validade científica.

**Alternativas Avaliadas:**
1. *Retry cego em erro 429 de RPD e mistura de modelos no mesmo checkpoint:* Rejeitada por gerar cascata de falhas inúteis após o esgotamento diário e risco de contaminação entre modelos;
2. *Protocolo de Checkpoint Atômico Multi-Dia com Daily Quota Fail-Fast (`DailyQuotaExhaustedError`), Isolamento por Modelo e Homologação Comparativa (`3.8-flash`, `3.6-flash` e `3.5-flash-lite`) (Adotada):* Distingue erro transitório de RPM/503 (que faz backoff) de exaustão diária de RPD (`GenerateRequestsPerDay`), interrompendo a bateria de forma limpa e retomando no ciclo seguinte com total invariância experimental (ensaios stateless, data congelada na fixture via `ScenarioManagerService`, `seed: 42` e `thinkingLevel: LOW`).

**Decisão Adotada:**
Adotou-se a **Alternativa 2**, implementando o controle de exaustão diária e retomada multi-dia isolada por modelo no [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts).

**Evidências:**
- Documento detalhado: `docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md`
- Mapeamento de Cotas e Limites do Projeto: `docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md` e `docs/levantamentos/L-008-genai/evidencias/dump-cotas-ai-studio-bruto.txt`
- Sondagem e Análise de Modelos: `docs/levantamentos/L-008-genai/01-sondagem-parametros-gemini3.md`
- Nota de Esclarecimento de Gratuidade B2C/Free Tier: `docs/levantamentos/L-008-genai/03-esclarecimento-plano-google-ai-pro.md`
- Script do Runner: `tcc-server/scripts/runner-tcd.ts`

---

## D-035 — Instrumentação do Painel Interativo de Avaliação Cega da TCD, Paridade Documental via PDF Integrado, Acessibilidade WCAG 2.2 AA (Sem Emojis) e Acoplamento ao Runner Experimental

**Status:** ✅ Adotada

**Contexto:**
A validação metodológica da Taxa de Conformidade do Documento (TCD) requer um Estudo Piloto ($N=8$) prévio à Coleta Principal ($N=204$) para calibração da taxa de concordância interavaliador (Barr et al., 2015). A avaliação cega manual por meio de planilhas desacopladas e leitores de PDF externos gerava atrito cognitivo, lentidão e risco de erro de digitação. Interfaces preliminares continham símbolos e emojis informais incompatíveis com documentos oficiais de uma autarquia pública federal, violando [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) (WCAG 2.2 AA / Gov.br), além de exibir expressões LaTeX cruas (`$K_{\text{id}}$`) não compiladas e operar de forma desconectada do `runner-tcd.ts`.

**Alternativas Avaliadas:**
1. *Inspeção Externa via Planilha Eletrônica Desacoplada:* Rejeitada por risco de erros de digitação, ausência de conferência imediata com o oráculo e lentidão no fluxo do pesquisador;
2. *Painel Web Interativo de Avaliação Cega, Paridade via PDF Integrado, Acessibilidade WCAG 2.2 AA (Sem Emojis) e Acoplamento ao Runner (Adotada):* Cria uma aplicação web local autônoma (`painel-avaliacao-piloto.html`) gerada programaticamente pelo backend, com visualizador embutido do próprio PDF oficial da CRE (`<iframe src="pdfs/DOC-PXX.pdf">`), alternador para Folha A4 HTML, conformidade estrita com D-023 (sem emojis, contraste Gov.br > 4.5:1, foco duplo, touch targets adequados), tipografia semântica nativa (`K<sub>id</sub>`), aba dedicada com Guia Metodológico Completo do Avaliador e acoplamento direto ao ciclo de execução do `runner-tcd.ts`.

**Decisão Adotada:**
Adotou-se a **Alternativa 2**, instrumentando o painel de avaliação e integrando-o ao runner experimental da bancada.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-035-painel-interativo-avaliacao-cega-tcd-paridade-pdf-guia-metodologico.md`
- Script Gerador do Painel: `tcc-server/scripts/gerar-painel-html-avaliacao.ts`
- Runner Experimental: `tcc-server/scripts/runner-tcd.ts`
- Diretrizes de Design e Acessibilidade: `docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md`
- Painel Compilado: `tcc-server/output/piloto/gemini-3.5-flash-lite/painel-avaliacao-piloto.html`






---

## D-036 — Unificação Epistêmica da Perspectiva Discente na Minuta de Requerimento (Petição do Requerente vs. Laudo de Auditoria Prévia da CRE)

**Status:** ✅ Adotada

**Contexto:**
Durante a análise dos artefatos do Estudo Piloto ($N=8$), detectou-se o fenômeno de *Role Confusion* (confusão de papel) no LLM: a IA redigia o campo `texto_minuta_formulado` (Seção 3 da folha A4) assumindo a voz de um servidor da CRE emitindo um parecer técnico ("MINUTA DE PARECER TÉCNICO - CRE", com Interessado, Matrícula, Curso, Relatório, Fundamentação e Parecer Opinativo). Isso gerava redundância massiva de dados já presentes nas Seções 1, 2, 4 e 5, incoerência administrativa (o discente assinava na Seção 5 um documento no qual ele próprio opinava pelo seu indeferimento) e inflação de texto para mais de 30 linhas, forçando cortes com reticências (`[...] continua no processo formal/SIPAC`) para não violar a regra de folha única A4 ([D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)).

**Alternativas Avaliadas:**
1. *Manter a Seção 3 como Parecer Técnico da CRE:* Rejeitada por descaracterizar o papel do assistente discente, duplicar informações e exigir cortes artificiais;
2. *Unificação Epistêmica da Perspectiva Discente (Petição do Aluno com Laudo de Auditoria Embarcado) (Adotada):* A Seção 3 é exclusivamente a **petição circunstanciada do discente requerente** (4 a 8 linhas, em tom formal de petição discente, sem repetir cabeçalhos nem conclusões da CRE). A Seção 4 concentra a auditoria algorítmica do assistente e a Seção 5 separa com clareza a assinatura do aluno (esquerda) do despacho da CRE (direita).

**Decisão Adotada:**
Adotou-se a **Alternativa 2**, ajustando o schema Zod (`texto_minuta_formulado`), o *System Prompt* invariante do runner e o gerador de PDF para eliminar redundâncias e evitar cortes de texto.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-036-unificacao-perspectiva-discente-minuta-requerimento.md`
- Contrato de Tipos: `tcc-server/src/types/requerimento.ts`
- Runner Experimental: `tcc-server/scripts/runner-tcd.ts`
- Gerador PDF Oficial: `tcc-server/src/services/pdf/requerimentoPdfGenerator.ts`

---

## D-037 — Dupla Canalização Semântica no `ToolResult` (`content[0].text` para Cognição do LLM vs. `structuredContent` para Views MCP Apps)

**Status:** ✅ Adotada  
**Data:** 15/11/2026

**Contexto:**
Durante o Teste 1 interativo no Claude Desktop (`demonstracao-trancamento`), verificou-se que o Host MCP entrega `structuredContent` para a View React (`painel-auditoria`), mas alimenta a janela de raciocínio do modelo exclusivamente com `content[0].text` (`resumoTexto`). Quando `obter-dados-discente` ou `consultar-regras-rod` retornavam resumos sintéticos, o LLM omitia disciplinas co-matriculadas ou sinalizava erroneamente pendência em `aluno.historico`.

**Decisão:**
Adotar a **Dupla Canalização Semântica Balanceada**: manter `structuredContent` fortemente tipado para as Views MCP Apps (D-015 / SEP-1865) e enriquecer sistematicamente `content[0].text` em `tcc-server/index.ts` com a listagem completa das disciplinas matriculadas (classificação D-017), `aluno.historico` completo e ambos os níveis da base normativa do ROD (`dispositivo_literal` + `regra_operacional`, D-016).

**Evidências:**
- Documento detalhado: `docs/decisoes/D-037-dupla-canalizacao-semantica-toolresult-content-vs-structuredcontent-mcp-apps.md`
- Registro das Tools e enriquecimento textual: `tcc-server/index.ts`
- Helpers de envelope MCP: `tcc-server/src/helpers/mcpResponse.ts`
- Relato empírico do Teste 1: `docs/experimento/01-teste-integracao-real-e-claude-desktop.md`

---

## D-038 — Governança dos Artefatos Experimentais e Diagnóstico Forense de Ancoragem de Schema vs. Efeito Protetor do ROD ($N=204$)

**Status:** ✅ Adotada  
**Data:** 15/11/2026

**Contexto:**
Após a Coleta Principal ($N=204$, `17 casos × 4 condições × 3 repetições` no `gemini-3.5-flash-lite`), observou-se $K_{\text{just}} = 52{,}94\%$ em $C_1$ Zero-Context ($\text{TCD Parcial} = 41{,}18\%$, $\text{TCD Final} = 35{,}29\%$, $\text{TDP} = 82{,}35\%$, $\text{TFC} = 23{,}53\%$), levantando dúvida sobre eventual contaminação de contexto. Paralelamente, tornou-se necessário definir o versionamento Git entre `tcc-server/output/` (ignorado em `.gitignore`) e o dossiê permanente da pesquisa.

**Decisão:**
1. Preservar integralmente o dataset coletado ($N=204$) sem re-execuções pós-hoc, reportando abertamente no Capítulo 5 os achados da auditoria forense: (a) **Schema Leakage** de `Art. 24/25` nos exemplos do contrato Zod de `gerar-requerimento` ($K_{\text{just}}=90\%$ em Trancamento vs. $0\%$ em Proficiência `Art. 39`); (b) menção ao `Art. 26` no prompt de `TRANC-09`; (c) efeito protetor causal do Fator $N_1$ entre $C_1 \to C_2$ reduzindo TFC de $23{,}53\% \to 0{,}00\%$ e elevando TDP de $82{,}35\% \to 100{,}00\%$; (d) sobrecarga sem trava normativa em $C_3$ ($\text{TFC}=47{,}06\%$); (e) omissões pontuais em $D_1$ (`TRANC-07_C3`, `TRANC-10_C4`); e (f) erros aritméticos/condicionais residuais do modelo compacto em `PROF-05_C4` e `PROF-07_C4`.
2. Manter `output/` no `.gitignore` para artefatos voláteis de execução e consolidar a curadoria oficial versionada dos 3 testes em `docs/experimento/artefatos/`.

**Evidências:**
- Documento detalhado: `docs/decisoes/D-038-governanca-artefatos-experimentais-e-diagnostico-ancoragem-schema-vs-efeito-protetor-rod.md`
- Auditoria forense completa: `docs/experimento/04-auditoria-forense-ancoragem-e-anomalias-204.md`
- Consolidação da Coleta Principal: `docs/experimento/03-coleta-principal-fatorial-204.md`
- Repositório curado: `docs/experimento/artefatos/`
- Regras Git: `.gitignore`

---

## D-039 — Governança de Versionamento Experimental (Tags/Branch Git), Desacoplamento de Contratos TCD vs. Produção e Higienização Epistêmica de `server.instructions`

**Status:** ✅ Adotada  
**Data:** 15/11/2026

**Contexto:**
Após a Coleta Principal ($N=204$, `8f40eb9` / `4929216`), evoluções realizadas no `tcc-server` para validação ao vivo no Claude Desktop com SUAP real (`fe66aee`) alteraram 6 descrições `.describe()` em `tcc-server/src/types/requerimento.ts` (compartilhado com `runner-tcd.ts`) e expandiram `server.instructions` em `tcc-server/index.ts` com resumos de artigos do ROD, gerando risco de quebra de paridade caso o runner experimental fosse re-executado no `HEAD` e redundância epistêmica frente à ferramenta `consultar-regras-rod` ([D-016](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-016-dupla-camada-semantica-e-base-json-regras-rod.md)). Adicionalmente, a auditoria cruzada nos relatórios experimentais encontrou divergências numéricas/causais frente aos logs brutos e a `metricas-consolidadas-204.json`.

**Alternativas Avaliadas:**
1. *Opção 1 Isolada:* Reverter apenas `.describe()` de `requerimento.ts` na `main`;
2. *Opção 2A (Sobrescrever $N=204$) / 2B (Ciclo 2 Experimental):* Refazer a bateria removendo todos os 4 focos de vazamento (*2A* rejeitada por apagar a evidência da `D-038` e exigir recalibração do Piloto; *2B* projetada como extensão futura pós-defesa);
3. *Opção 3 Isolada:* Criar apenas branch/tags congeladas deixando o `HEAD` da `main` divergente;
4. *Combinação Opção 1 + Opção 3 + Higienização de `server.instructions` + Saneamento Documental (Adotada).*

**Decisão:**
1. Restaurar os 6 `.describe()` de `requerimento.ts` ao texto exato de `8f40eb9`/`4929216`, garantindo paridade bit a bit do `GerarRequerimentoTcdInputSchema` no `HEAD` da `main` (preservando os limites `.max(350/250/700)` já existentes na coleta $N=204$);
2. Congelar formalmente os marcos experimentais no Git por meio das tags `v1.0-piloto-n8` (`7b21687`), `v1.0-coleta-n204-codigo` (`8f40eb9`), `v1.0-coleta-n204-dossie` (`4929216`) e da branch `experimento/tcd-n204` (`4929216`), mantendo a `main` livre para evoluções de produção e UX;
3. Higienizar `server.instructions` em `tcc-server/index.ts` para conter exclusivamente orquestração das 3 fontes, confronto fático rigoroso, lacuna SIPAC (`D-013`) e tetos de concisão da Folha A4 (`D-021`), concentrando lembretes interativos do Claude Desktop apenas em `index.ts` e formalizando `regrasAuditadas` como guardrail determinístico pós-LLM exclusivo da View/PDF;
4. Sanear integralmente os relatórios markdown (`04-auditoria-forense`, `02-estudo-piloto`, `relatorio-estudo-piloto-tcd`, `01-teste-integracao`) frente aos logs brutos e a `metricas-consolidadas-204.json`, sem alterar os `.tex` nem os artefatos congelados.
5. **Adendo (`15/11/2026`):** Estender a higiene epistêmica ao prompt `demonstracao-trancamento` (`D-028` + suporte a `data_referencia` e correção de precedência `total` vs. `disciplina`) e executar o saneamento organizacional e de privacidade LGPD pré-texto (manutenção de `.agents/`, `external/` e `legacy/`; exclusão de `skills-lock.json`, `main.pdf` solto na raiz e duplicata de `auditoria-fluxo-mcp-prototipo.md`; `scratch/` global no `.gitignore`; renomeação `L-008 - Genai/` $\rightarrow$ `L-008-genai/`; organização de `docs/testes/evidencias/`; indexação de `L-008`; e anonimização LGPD de dados reais e de terceiros em `L-001`, `legacy/`, `D-012`, `D-014` e `01-claude-desktop/`).

**Evidências:**
- Documento detalhado: [`docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-039-governanca-versionamento-experimental-desacoplamento-schemas-e-higiene-instructions-mcp.md)
- Contrato TCD preservado no `HEAD`: `tcc-server/src/types/requerimento.ts`
- Servidor MCP higienizado: `tcc-server/index.ts`
- Refs Git congeladas: `v1.0-piloto-n8`, `v1.0-coleta-n204-codigo`, `v1.0-coleta-n204-dossie`, `experimento/tcd-n204`
