# D-035 — Instrumentação do Painel Interativo de Avaliação Cega da TCD, Paridade Documental via PDF Integrado, Acessibilidade WCAG 2.2 AA (Sem Emojis) e Acoplamento ao Runner Experimental

**Status:** ✅ Adotada  
**Data:** 11 de Novembro de 2026 | **Homologação:** 15 de Novembro de 2026 (Calibração 100% em `avaliacao-humana-piloto.json`)  
**Autores/Contexto:** Pesquisa do TCC II em Sistemas de Informação (IFS Campus Lagarto) — Bancada Experimental Headless do Assistente Acadêmico Baseado em Model Context Protocol (MCP) e MCP Apps.  
**Componentes Afetados:**
- **Scripts da Bancada Experimental:** [`tcc-server/scripts/gerar-painel-html-avaliacao.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/gerar-painel-html-avaliacao.ts), [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), [`tcc-server/scripts/regerar-pdfs-piloto.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/regerar-pdfs-piloto.ts).
- **Artefatos Gerados do Estudo Piloto:** [`tcc-server/output/piloto/gemini-3.5-flash-lite/painel-avaliacao-piloto.html`](file:///c:/Projetos/react/mcp-tcc/tcc-server/output/piloto/gemini-3.5-flash-lite/painel-avaliacao-piloto.html), arquivos PDF em `tcc-server/output/piloto/gemini-3.5-flash-lite/pdfs/*.pdf`.
- **Governança e Metodologia:** [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md), [D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md), [D-031](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md), [D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md), [D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md), [Protocolo Experimental v0.9](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md) e [Rubrica Operacional v0.5](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md) (aplicados na versão \`v0.8\`/\`v0.4\` durante o piloto).

---

## 1. Contexto do Problema e Motivação Científica

No âmbito do Trabalho de Conclusão de Curso (TCC) em Sistemas de Informação, a validação da **Taxa de Conformidade do Documento (TCD)** fundamenta-se na teoria dos oráculos de teste (*The Oracle Problem in Software Testing*, Barr et al., 2015) e na execução de um **Estudo Piloto Obrigatório ($N=8$)** (Lakatos e Marconi, 2003; Seção 3.8.1 da monografia).

Conforme homologado na decisão metodológica **Q1-A** ([`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md)) e no [Protocolo Experimental v0.9](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md), o sistema de avaliação opera em **dois estágios interdependentes**:
1. **Estágio 1 (Piloto, $N=8$):** Inspeção cega humana realizada pelo discente pesquisador sobre as 8 minutas oficiais em PDF geradas pelo modelo invariante (`gemini-3.5-flash-lite`), atribuindo notas aos critérios da Rubrica v0.4 sem conhecimento prévio da condição experimental ($C_1$ a $C_4$);
2. **Estágio 2 (Coleta Principal, $N=204$):** Avaliação determinística automatizada executada por um oráculo algorítmico, cuja autoridade e validade científica perante a banca examinadora dependem da calibração prévia da taxa de concordância interavaliador obtida no Estágio 1.

Entretanto, a operacionalização manual dessa inspeção cega apresentava três desafios críticos de engenharia e ergonomia:
1. **Risco de Viés e Falhas na Coleta Manual:** Abrir arquivos PDF individuais em leitores externos e registrar notas em planilhas manuais (Excel/CSV) introduz atrito cognitivo, lentidão e risco de erro de transcrição, além de quebrar o fluxo imersivo do avaliador;
2. **Incompatibilidade Estética e Violação de Acessibilidade:** Interfaces preliminares continham símbolos e emojis informais incompatíveis com documentos oficiais de uma autarquia pública federal, violando os preceitos de [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) (WCAG 2.2 AA / Gov.br), além de renderizar notações matemáticas cruas não interpretadas (como `$K_{\text{id}}$`);
3. **Ausência de Paridade e Desconexão do Runner:** Se a ferramenta de avaliação não estiver integrada diretamente ao pipeline de execução do [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), qualquer nova rodada experimental exige passos manuais de compilação, comprometendo a reprodutibilidade do experimento.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Inspeção Externa via Planilha Eletrônica Desacoplada
- O avaliador abre os PDFs individualmente no visualizador padrão do sistema operacional e digita as notas manualmente em um arquivo Excel/CSV separado.
- **Prós:** Nenhuma implementação adicional de front-end web.
- **Contras:** Processo suscetível a erros de digitação; impossibilidade de conferência instantânea contra o oráculo algorítmico; ausência de paridade documental direta; esforço manual repetitivo para sincronização com o banco de dados experimental.

### Alternativa 2: Painel Web Interativo de Avaliação Cega, Paridade via PDF Integrado, Acessibilidade WCAG 2.2 AA (Sem Emojis) e Acoplamento ao Runner (Adotada)
- Criação de uma aplicação web local autônoma (`painel-avaliacao-piloto.html`) gerada programaticamente pelo backend, caracterizada por:
  1. **Visualizador Integrado do Próprio PDF Oficial:** Iframe embutido renderizando o arquivo vetorial PDF real emitido pelo gerador da CRE, complementado por alternador para a Folha A4 HTML estruturada;
  2. **Conformidade Estrita com [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md):** Eliminação integral de emojis informais, adoção da paleta oficial Gov.br/IFS (alto contraste > 4.5:1), foco visível por teclado com anel duplo, botões acessíveis e semântica ARIA;
  3. **Notação Matemática Nativa e Acessível:** Substituição de expressões LaTeX não renderizadas por marcação semântica HTML (`K<sub>id</sub>`, `K<sub>class</sub>`, `K<sub>just</sub>`, `K<sub>restr</sub>`, `D<sub>1</sub>` a `D<sub>5</sub>`);
  4. **Aba Dedicada com Guia Metodológico do Avaliador:** Seção didática completa esclarecendo cada critério da Rubrica v0.4, as salvaguardas (TDP e TFC), o comportamento esperado em $C_1/C_2$ (sem acesso ao SUAP) e a calibração com o oráculo;
  5. **Acoplamento Direto ao Runner:** A função `gerarPainelHtmlAvaliacao` é acionada automaticamente ao término de cada bateria executada por [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts), persistindo dados no `localStorage`, permitindo exportação auditada em JSON e gerando a tabela de confronto interavaliador.
- **Prós:** Ergonomia de alto padrão; reprodutibilidade rigorosa; paridade físico-digital 100% fiel; comprovação auditável perante a banca examinadora do IFS.
- **Contras:** Exige manutenção contínua do gerador HTML alinhado aos schemas do oráculo.

---

## 3. Decisão Proposta / Adotada

Fica homologada a **Alternativa 2**. A avaliação cega do Estudo Piloto e a inspeção dos artefatos da TCD adotam formalmente a aplicação web autônoma e os componentes detalhados a seguir:

```mermaid
graph TD
    subgraph "Bancada Experimental Headless"
        A[runner-tcd.ts] -->|Executa Bateria Experimental| B[Grava Logs Brutos e PDFs Oficiais]
        A -->|Ao término da execução| C[gerarPainelHtmlAvaliacao]
    end

    subgraph "Painel de Avaliação Cega (D-023 / D-035)"
        C --> D[painel-avaliacao-piloto.html]
        D --> D1[Aba 1: Avaliação Cega com Iframe PDF Integrado]
        D --> D2[Aba 2: Guia Metodológico Completo do Avaliador]
        D --> D3[Aba 3: Confronto & Calibração com Oráculo Algorítmico]
    end

    subgraph "Persistência e Auditoria"
        D1 --> E[localStorage do Navegador]
        D1 --> F[Exportação JSON: avaliacao-humana-piloto.json]
        D3 --> G[Taxa de Concordância Kappa / Percentual Simples]
    end
```

### 3.1. Diretrizes de Design, Acessibilidade e Paridade Documental
1. **Expurgo de Emojis:** Todos os símbolos e emojis informais são estritamente vedados na interface do painel, sendo substituídos por rótulos textuais explícitos (`[ Exportar JSON ]`, `[ Confrontar com Oráculo ]`), caixas de marcação (`[X]`, `[ ]`) ou glifos formais de conformidade (`✓`, `✕`);
2. **Visualização do PDF Oficial da CRE:** A coluna de inspeção documental incorpora nativamente um elemento `<iframe src="pdfs/DOC-PXX.pdf">` que carrega o PDF idêntico ao emitido pelo gerador da CRE, dotado de zoom vetorial e rolagem natural do motor Chromium/Edge;
3. **Modo Alternativo de Folha A4 HTML:** O avaliador pode alternar entre a renderização nativa do PDF e a estrutura HTML tabular correspondente aos blocos $D_1$ a $D_5$, em perfeita paridade com [`A4PaperDocument.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx);
4. **Notação Matemática Semântica:** A tipografia de critérios acadêmicos utiliza elementos nativos `K<sub>id</sub>`, `K<sub>class</sub>`, `K<sub>just</sub>`, `K<sub>restr</sub>`, estilizados via CSS para manter o alinhamento de entrelinha e garantir leitura adequada por leitores de tela;
5. **Aba Exclusiva com Guia Metodológico do Avaliador:** O painel disponibiliza uma aba estruturada com o referencial teórico da Rubrica v0.4, instruções de como julgar documentos gerados sob ausência de contexto cadastral ($C_1$ e $C_2$) e regras de salvaguarda (TDP e TFC).

---

### 3.2. O Fluxo de Ponta a Ponta: Da Execução Headless à Calibração Cega perante a Banca

Para assegurar a imparcialidade experimental e eliminar o viés de confirmação (*confirmation bias*) e a ancoragem cognitiva (*anchoring effect*) — nos quais o pesquisador tende a avaliar de forma mais leniente uma condição quando sabe previamente que ela possuía todas as ferramentas habilitadas —, a instrumentação do Estudo Piloto estrutura-se em **cinco etapas encadeadas**:

```mermaid
flowchart TD
    subgraph "Etapa 1: Execução Laboratorial Headless"
        A["runner-tcd.ts --piloto"] -->|Google GenAI SDK| B["8 Ensaios em gemini-3.5-flash-lite<br/>(TRANC-01 e PROF-03 em C1..C4)"]
        B --> C["Gravação dos Logs Brutos JSON<br/>(tcc-server/output/piloto/.../logs-brutos/)"]
    end

    subgraph "Etapa 2: Cegamento Metodológico e Geração Documental"
        B --> D["Chave de Cegamento: mapa-cegamento.json<br/>(Mapeia TRANC-01_C1 a DOC-P01, etc.)"]
        C --> E["requerimentoPdfGenerator.ts<br/>(Emite DOC-P01.pdf a DOC-P08.pdf)"]
    end

    subgraph "Etapa 3: Compilação do Painel Web Autônomo"
        C --> F["gerarPainelHtmlAvaliacao.ts"]
        D --> F
        F --> G["painel-avaliacao-piloto.html<br/>(Aplicação Web Local sem Dependências Externas)"]
    end

    subgraph "Etapa 4: Avaliação Cega Humana pelo Pesquisador"
        G --> H["Discente Pesquisador<br/>Abre o Navegador e Inspeciona DOC-P01 a DOC-P08"]
        H --> I["Julgamento dos Critérios K_id, K_class, K_just, K_restr<br/>SEM SABER de antemão qual condição gerou a minuta"]
        I --> J["Persistência no localStorage e Exportação:<br/>avaliacao-humana-piloto.json"]
    end

    subgraph "Etapa 5: Descegamento, Confronto com o Oráculo e Calibração"
        J --> K["Aba 3: Confronto com o Oráculo"]
        K --> L["O sistema desmascara o caso e a condição real,<br/>confrontando com o oráculo determinístico da Rubrica v0.4"]
        L --> M["Apuração da Concordância Interavaliador (100% nos Critérios K)<br/>Redação Acadêmica Homologada para a Monografia"]
    end
```

#### Detalhamento Operacional das Cinco Etapas:

1. **Etapa 1 — Execução Laboratorial Headless e Logs Brutos:**  
   O [`runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts) processa os casos canônicos `TRANC-01` e `PROF-03` nas 4 configurações fatoriais ($C_1$ a $C_4$). Cada ensaio é registrado individualmente em formato JSON estruturado na pasta `output/piloto/gemini-3.5-flash-lite/logs-brutos/`, contendo todos os 28 metadados oficiais da Google GenAI, as ferramentas acionadas com seus argumentos e retornos, e a minuta formulada nos 5 blocos ($D_1$ a $D_5$).
2. **Etapa 2 — O Mecanismo de Cegamento (*Blinding*) e Emissão de PDFs:**  
   Para evitar que o avaliador humano saiba previamente qual condição experimental produziu cada saída, o runner gera o arquivo confidencial [`mapa-cegamento.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/output/piloto/gemini-3.5-flash-lite/mapa-cegamento.json), que vincula cada identificador de execução (`TRANC-01_C1_rep1`, etc.) a um código neutro sequencial (`DOC-P01` a `DOC-P08`). Em seguida, o gerador documental emite os arquivos `DOC-P01.pdf` a `DOC-P08.pdf` no padrão visual da CRE, sem nenhuma marca indicativa de condição experimental ($C_1..C_4$).
3. **Etapa 3 — Compilação do Painel Web Autônomo:**  
   O módulo [`gerar-painel-html-avaliacao.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/gerar-painel-html-avaliacao.ts) consome os arquivos da pasta de logs e o mapa de cegamento, compilando a aplicação web [`painel-avaliacao-piloto.html`](file:///c:/Projetos/react/mcp-tcc/tcc-server/output/piloto/gemini-3.5-flash-lite/painel-avaliacao-piloto.html). Esta página embuti todos os dados necessários em um arquivo HTML único, operando de forma 100% autônoma e offline no navegador do pesquisador.
4. **Etapa 4 — Inspeção Cega Humana:**  
   O discente pesquisador interage com o painel navegando pelas abas `DOC-P01` a `DOC-P08`. Examinando o PDF oficial integrado no iframe (ou a folha A4 estruturada), o avaliador pontua binariamente ($0$ ou $1$) cada subcritério da Rubrica Operacional v0.4, sem ter acesso aos metadados de condição. Cada nota é salva instantaneamente no `localStorage` do navegador e pode ser exportada para o arquivo formal [`avaliacao-humana-piloto.json`](file:///c:/Projetos/react/mcp-tcc/docs/experimento/artefatos/02-piloto-n8/avaliacao-humana-piloto.json).
5. **Etapa 5 — Descegamento e Calibração com o Oráculo Algorítmico:**  
   Ao acessar a **Aba 3 ([ Confrontar com Oráculo ])**, o sistema realiza o descegamento dos documentos, revelando o caso e a condição real de cada minuta. Em seguida, confronta de forma pareada cada atribuição humana com a pontuação calculada pelo script avaliador determinístico. Caso a concordância supere o patamar mínimo regimental de 90% (tendo atingido **100,0% de concordância nos 32 subcritérios da TCD** no ensaio confirmatório), o instrumento é declarado formalmente calibrado, gerando o parágrafo de sustentação científica para a banca examinadora do IFS.

---

## 4. Impacto Metodológico no TCC

1. **Validade Científica do Instrumento de Medição:** A banca examinadora tem acesso a um artefato transparente e reprodutível que demonstra como a taxa de concordância interavaliador foi apurada de forma cega e auditável;
2. **Ergonomia do Pesquisador e Redução do Erro Amostral:** O discente pesquisador realiza a avaliação dos 8 casos em poucos minutos, visualizando diretamente o PDF final e submetendo notas sem risco de divergência de tipagem;
3. **Reprodutibilidade Experimental:** O gerador do painel HTML integra-se ao repositório via script versionado e acoplado ao runner, permitindo que qualquer examinador ou pesquisador futuro reproduza a bancada de avaliação com um único comando.

---

## 5. Evidências e Referências

- Script Gerador do Painel: [`tcc-server/scripts/gerar-painel-html-avaliacao.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/gerar-painel-html-avaliacao.ts)
- Runner Experimental Acoplado: [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts)
- Painel HTML Compilado: [`tcc-server/output/piloto/gemini-3.5-flash-lite/painel-avaliacao-piloto.html`](file:///c:/Projetos/react/mcp-tcc/tcc-server/output/piloto/gemini-3.5-flash-lite/painel-avaliacao-piloto.html)
- Diretrizes de Design e Acessibilidade: [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md)
- Protocolo Experimental v0.9 (aplicado na v0.8 no piloto): [Protocolo Experimental v0.9](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/protocolo-metodologico-experimental.md)
- Rubrica Operacional v0.5 (calibrada na v0.4 no piloto): [Rubrica Operacional v0.5](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md)

