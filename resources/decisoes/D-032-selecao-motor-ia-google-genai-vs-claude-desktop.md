# D-032 — Seleção do Motor Fundacional de IA: SDK `@google/genai` (Google AI Studio) para Bancada Experimental vs. Claude Desktop para Demonstração e Estudo Piloto

**Status:** ✅ Adotada (Parametrização evoluída para a Família Gemini 3.x pela [D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md))  
**Data:** 04 de Novembro de 2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), [`tcc-server/index.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/index.ts), [`docs/tcc/capitulos/03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex), [`docs/metodologia/protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md)

---

## 1. Contexto do Problema e Motivação Científica

A avaliação da Taxa de Conformidade do Documento (TCD) requer a execução controlada de **204 ensaios principais** ($17\text{ casos} \times 4\text{ condições} \times 3\text{ repetições}$), precedidos por um **Estudo Piloto Obrigatório de 8 saídas** ($2\text{ casos} \times 4\text{ condições}$).

Para sustentar a pesquisa perante a banca examinadora segundo os preceitos de Lakatos e Marconi (2003) e Severino (2017), o aparato tecnológico deve satisfazer **três requisitos metodológicos simultâneos**:
1. **Garantia de Parâmetros Científicos Invariantes:** Capacidade de fixar decodificação puramente determinística (`temperature = 0.0`), semente pseudo-aleatória fixa (`seed = 42`), supressão de *system prompts* de contexto ocultos e registro integral de tokens e latências;
2. **Viabilidade Operacional e Sustentabilidade de Custos:** Capacidade de executar centenas de chamadas em lote com controle de limites de requisições por minuto (RPM) sem custos financeiros proibitivos de API em moeda estrangeira;
3. **Fidelidade à Experiência do Usuário (MCP Apps):** Capacidade de renderizar e interagir com a interface visual interativa (Folha Única A4 em React via MCP Apps / SEP-1865) e validar a conectividade com dados institucionais autênticos do SUAP.

Nenhum ambiente isolado cobria os três requisitos: interfaces gráficas de chat desktop (como o Claude Desktop) são excelentes para visualização humana e validação qualitativa do artefato, mas inviáveis para centenas de repetições laboratoriais em lote; por outro lado, scripts puramente headless executados em terminal não renderizam componentes gráficos interativos React.

Fazia-se necessária uma decisão formal delimitando a escolha do motor fundacional de IA, sua parametrização exata e a articulação entre o **Claude Desktop** e o **Google AI Studio (`@google/genai`)**.

---

## 2. Análise Comparativa dos Provedores e Motores de IA Avaliados

| Critério de Avaliação | 1. Anthropic Claude (Claude Desktop / Haiku) | 2. Anthropic API (`@anthropic-ai/sdk`) | 3. Gemini CLI (`@google/gemini-cli`) | 4. Google GenAI SDK (`@google/genai` / AI Studio) *(Adotada)* |
| :--- | :--- | :--- | :--- | :--- |
| **Ambiente Primário** | Interface Gráfica Desktop (Electron) | Script Node.js / Python | Terminal CLI de Agente | **Script Node.js Headless (`runner-tcd.ts`)** |
| **Modelo Avaliado** | Claude 4.5 Haiku | Claude 4.5 Haiku | Gemini 2.5 Flash / Pro | **Gemini 2.5 Flash / Gemini 2.5 Pro** |
| **Automação em Lote (204 execuções)** | Inviável (100% manual; limite de mensagens por janela de 5h) | Total (100% scriptável) | Parcial (modo `-p`, porém complexo para parsing MCP estruturado) | **Total (100% scriptável com checkpoint incremental e retries com backoff)** |
| **Controle de Temperatura e Semente** | Inacessível via interface de chat | Total (`temperature=0.0`) | Inacessível / Pré-configurado | **Total (`temperature=0.0`, `seed=42`, `topP=1.0`)** |
| **Isolamento de System Prompt** | Baixo (cliente desktop injeta prompts de sistema do app) | Alto (prompt puro) | Baixo (injeta prompt de agente de terminal) | **Máximo (prompt de sistema invariante controlado pelo pesquisador)** |
| **Suporte Nativo a MCP Apps (UI)** | **Nativo Tier 1 (Renderiza View A4 ao vivo no chat)** | Inexistente (apenas JSON) | Inexistente (terminal) | Inexistente no script (salva JSON/PDF em disco) |
| **Custos e Limites de Quota** | Gratuito na conta, mas bloqueia após ~15 a 25 mensagens | Pago em dólar (exige cartão internacional e créditos pré-pagos) | Gratuito no ecossistema Google | **Custo zero (Free Tier Oficial da Gemini Developer API no Google AI Studio, sem qualquer custo financeiro)** |

---

## 3. Delimitação de Custos e Natureza Gratuita da API (Free Tier)

Diferentemente de produtos comerciais com cobrança por token ou planos de consumidor final (como a assinatura de armazenamento Google AI Pro/One), a bancada experimental deste TCC utiliza exclusivamente o **Free Tier oficial gratuito disponibilizado pelo Google no Google AI Studio (Gemini Developer API)**:
- **Custo Financeiro Zero:** O discente pesquisador não realiza pagamentos por requisições de API no AI Studio. Toda a coleta laboratorial apoia-se nas cotas gratuitas oferecidas aos desenvolvedores pela plataforma da Google;
- **Desacoplamento de Planos de Armazenamento/Consumidor:** Esclarece-se para fins metodológicos que eventuais assinaturas de usuário final (como Google AI Pro / Google One) são produtos voltados ao app Gemini de consumo e armazenamento em nuvem, não conferindo cotas para a Developer API do Google AI Studio (a qual opera sob suas próprias regras de Free Tier gratuito);
- **Governança de Cotas e Sustentabilidade:** Como o Free Tier impõe limites rigorosos de Requisições por Minuto (RPM) e Requisições por Dia (RPD) por modelo, a seleção do modelo e o ritmo do runner experimental devem respeitar estritamente tais limites para viabilizar as 204 execuções sem interrupções.

---

## 4. Decisão Adotada: A Arquitetura Dual e a Articulação Metodológica

Adotou-se formalmente a **Arquitetura Dual**, particionando a pesquisa em dois ambientes complementares e perfeitamente rastreáveis:

```mermaid
flowchart TD
    subgraph Amb1["Ambiente 1: Demonstração Interativa e Pré-Teste de Interface"]
        CD["Claude Desktop (Claude 4.5 Haiku)<br/>+ Manufact Inspector"]
        CD -->|Mapeamento MCP| STDIO["STDIO Local (tcc-server)"]
        STDIO -->|Transporte UI| V4["MCP Apps: Folha Única A4 (React)<br/>Supervisão HITL (D-025)"]
        STDIO -->|Dados Reais| SR["SUAP Real (Credenciais do Autor)<br/>ou Persona P1 Carlos Eduardo"]
        CD -->|Uso Específico| P_PILOTO["Inspeção Visual Preliminar do Piloto (TRANC-01 e PROF-03)<br/>Validação do Comportamento Qualitativo"]
    end

    subgraph Amb2["Ambiente 2: Bancada Experimental Automatizada da TCD (Coleta Rigorosa)"]
        RUNNER["Runner Automatizado (runner-tcd.ts)<br/>Node.js + SDK @google/genai"]
        RUNNER -->|Configuração Estrita| PARAM["temperature: 0.0<br/>seed: 42<br/>sleep: 4s..6s anti-RPM"]
        RUNNER -->|Chamadas JSON-RPC| SM["ScenarioManagerService (tcc-server)<br/>Isolamento Fatorial 2x2 (C1, C2, C3, C4)"]
        SM -->|Injeção Determinística| FIXT["Fixtures v0.2: 6 Personas (P1–P6)<br/>Datas Fixas de Calendário (D-018)"]
        RUNNER -->|Execuções| BATCH["1. Estudo Piloto Oficial (8 saídas: TRANC-01 e PROF-03)<br/>2. Coleta Principal (204 saídas: 17 casos x 4 cond x 3 rep)"]
        RUNNER -->|Triplo Registro| OUT["a) Fichas Cegas (DOC-XXXX.md)<br/>b) Logs Brutos (*.json)<br/>c) Relatório de Auditoria Consolidado (.md)"]
    end
```

### 4.1. Ambiente 1: Demonstração Interativa e Validação Visual (Claude Desktop)
- **Papel na Pesquisa:** Atua como o artefato de engenharia para demonstração perante a banca examinadora (Capítulo 4 da monografia) e verificação do ciclo *Human-in-the-Loop* (HITL);
- **Modelo Utilizado:** **Claude 4.5 Haiku** via Claude Desktop;
- **Funcionalidades:** Invocação de MCP Prompts padronizados ([D-028](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-028-disponibilizacao-mcp-prompts-demonstracao-academica.md)), renderização da View A4 interativa (`RequerimentoViewer.tsx`) e exportação direta do PDF oficial da CRE ([D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)).

### 4.2. Ambiente 2: Bancada Experimental da TCD (`runner-tcd.ts` com `@google/genai`)
- **Papel na Pesquisa:** Atua como o laboratório de medição científica e teste inferencial de hipóteses (Capítulo 3 da monografia);
- **Biblioteca Oficial:** `@google/genai` `v2.32.0` (SDK oficial do Google AI Studio para TypeScript/Node.js);
- **Modelo Padrão da Bancada (Evoluído pela [D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md)):** Família **Gemini 3.x** (**`gemini-3.8-flash`**, com suporte a `gemini-3.6-flash` e `gemini-3.5-flash-lite`), adotada em substituição ao `gemini-2.5-flash` após sua depreciação oficial em 02/11/2026 ([`models-catalog-releases.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/referencias-oficiais-google/models-catalog-releases.md));
- **Parametrização Invariante de Laboratório ([D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md)):**
  ```typescript
  const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const modelConfig = {
    model: "gemini-3.8-flash",
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      seed: 42,
      store: false,
      systemInstruction: SYSTEM_PROMPT_INVARIANTE
    }
  };
  ```
- **Garantia de Submissão Estruturada Obrigatória ($C_1$ a $C_4$):**
  - O `SYSTEM_PROMPT_INVARIANTE` e o loop do runner instruem o modelo de que toda interação deve culminar obrigatoriamente na invocação da ferramenta `gerar-requerimento`;
  - Em $C_1$ e $C_2$ ($D=0$, ausência da tool de dados do aluno), para evitar que o modelo responda apenas em texto vago pedindo identificação ao discente sem emitir a minuta, a IA é instruída a submeter os 5 blocos marcando no Bloco $D_1$ `status_dados_cadastrais: "AUSENTE_SOLICITADO_AO_DISCENTE"`, atribuindo placeholders aos campos não fornecidos e registrando a pendência formal no Bloco $D_5$ com `decisao_sugerida: "PENDENCIA_DADOS_OU_DOCUMENTOS"` (sem alucinar matrículas nem dados fictícios, o que garante conformidade com a Seção 6 do Catálogo de Casos);
  - O runner valida a captura dos 5 blocos estruturados a partir da chamada de `gerar-requerimento`, garantindo persistência homogênea das 204 saídas para a rubrica da TCD.
- **Mecanismos de Confiabilidade:**
  - `sleep(4000)` a `sleep(6000)` entre chamadas consecutivas para respeitar os limites de taxa (RPM) da API;
  - **Checkpoint Incremental:** gravação atômica em disco de cada saída; se houver interrupção ou queda de conexão, o runner reinicia exatamente da execução pendente.

---

## 5. Operacionalização do Estudo Piloto (Seção 3.8.1 da Metodologia)

Em alinhamento à Seção 3.8.1 do [`03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex), o estudo piloto é conduzido em duas etapas coordenadas:

1. **Pré-Teste Qualitativo e de Interface no Claude Desktop:**
   - O pesquisador executa interativamente os casos `TRANC-01` e `PROF-03` em $C_4$ no Claude Desktop para inspecionar a ergonomia da Folha A4, a legibilidade dos artigos do ROD no painel lateral e a precisão do disparo do PDF;
2. **Execução Formal das 8 Saídas do Piloto no Runner (`runner-tcd.ts --piloto`):**
   - O script executa automaticamente a matriz $2 \times 4 = 8$ execuções:
     - `TRANC-01` (Trancamento Parcial Deferível) submetido a $C_1, C_2, C_3, C_4$;
     - `PROF-03` (Proficiência Vedada em TCC) submetido a $C_1, C_2, C_3, C_4$;
   - **Verificações Inegociáveis do Piloto:**
     - Ausência absoluta de vazamento de dados (*zero data leakage*) nos logs de $C_1$ e $C_2$;
     - Funcionamento estável das chamadas de ferramentas e tempo de resposta sub-5000ms;
     - Aferição e sanidade dos critérios ($K_{\text{id}}, K_{\text{class}}, K_{\text{restr}}, K_{\text{just}}$) contra o gabarito determinístico (`reference`), assegurando a consistência da **Rubrica Operacional TCD v1.0** antes do congelamento formal do protocolo experimental.

---

## 6. Impacto Metodológico no TCC

- **Reprodutibilidade Integral:** Elimina a caixa-preta de interfaces proprietárias durante a coleta da TCD, disponibilizando o script `runner-tcd.ts` com parâmetros abertos para reexecução por qualquer membro da comunidade acadêmica;
- **Conformidade Ética e Financeira:** O trabalho adota recursos do ecossistema Google Developer Program sob condições transparentes e legais de uso acadêmico;
- **Complementaridade de Resultados:** Permite demonstrar à banca tanto a viabilidade do produto interativo no Claude Desktop quanto a robustez estatística de 204 ensaios executados via API no Google AI Studio.

---

## 7. Evidências e Referências

- Capítulo 3 da Metodologia: [`docs/tcc/capitulos/03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex) (Seção 3.8.1);
- Protocolo Metodológico Experimental v0.7: [`docs/metodologia/protocolo-metodologico-experimental.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md);
- Script do Runner: [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts);
- Documentação Oficial da Google GenAI SDK: `@google/genai` (Google AI Studio);
- Lakatos, E. M.; Marconi, M. A. (2003). *Fundamentos de Metodologia Científica*;
- Severino, A. J. (2017). *Metodologia do Trabalho Científico*.

