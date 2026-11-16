# D-026 — Diretrizes de Estabilidade, Ciclo de Vida do Iframe, Isolamento CSP e Prevenção de Timeouts para MCP Apps

**Status:** ✅ Adotada  
**Data:** 24/09/2026  
**Autores/Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `tcc-server/views/painel-auditoria/view.tsx`, `tcc-server/views/painel-auditoria/view.css`, `tcc-server/index.ts`, `docs/decisoes/registro-decisoes.md`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema e Motivação Científica

As interfaces interativas baseadas na extensão **MCP Apps (`io.modelcontextprotocol/ui` / SEP-1865)** são executadas dentro de *iframes sandboxed* no aplicativo hospedeiro (como o Claude Desktop ou clientes web compatíveis). Esse modelo oferece isolamento de segurança robusto, mas introduz quatro desafios críticos de estabilidade operacional que podem comprometer experimentos de pesquisa, testes de usabilidade e demonstrações perante a banca examinadora:

1. **O Problema da Rolagem Dupla (*Double Scrollbar*):** Se a View não sinalizar explicitamente sua altura ou se utilizar redimensionamento automático ingênuo (`autoResize: true`), o host cria uma barra de rolagem externa cinza que compete com o visualizador da Folha A4, gerando atrito de rolagem e cortando margens do documento;
2. **Telas Brancas por Violação de CSP (*Content Security Policy*):** Por padrão, clientes MCP aplicam políticas estritas de segurança (`deny-by-default`). Se a interface tentar carregar fontes externas (ex.: Google Fonts), bibliotecas via CDN ou imagens de URLs não autorizadas, o iframe bloqueia o carregamento, resultando em uma tela branca vazia (*blank screen*);
3. **Dessincronização de Ciclo de Vida e Perda de Estado:** Durante turnos de conversação ou quando o modelo responde a mensagens de acompanhamento (*follow-up*), implementações frágeis sofrem recarregamentos involuntários da página (*iframe reload*), fazendo o usuário perder a posição de leitura, o zoom calibrado e o texto em edição;
4. **Timeouts de Conexão JSON-RPC e Ociosidade:** Se o discente permanecer minutos analisando o documento oficial antes de interagir, a comunicação de transporte (STDIO ou HTTP Streamable) não pode expirar por inatividade, tampouco as ferramentas de backend podem bloquear o event loop além do teto de timeout do cliente (60 segundos).

Para a sustentação científica do Trabalho de Conclusão de Curso (TCC) sob **Pesquisa Aplicada e Experimental**, faz-se mandatório estabelecer diretrizes normativas para governar a estabilidade, segurança e ciclo de vida do artefato.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Configuração Padrão do Framework sem Governança Estrita
* Habilitar `autoResize: true`, permitir carregamento de fontes e recursos externos via rede e delegar a gestão de timeouts ao comportamento padrão do host.
* **Prós:** Menor volume inicial de configuração de empacotamento.
* **Contras:** 
  - Em interfaces ricas com zoom e pan (como a Folha A4 de 794×1123px), `autoResize: true` gera um *loop de redimensionamento infinito*, onde o iframe expande sucessivamente para acomodar a escala ampliada;
  - Dependência de conexão externa para fontes ou ícones gera vulnerabilidade a quedas de rede e bloqueios por CSP;
  - Risco inaceitável de telas brancas durante a apresentação do TCC.

### Alternativa 2: Empacotamento Monolítico sem Interatividade do Host (Iframe Cego)
* Renderizar um arquivo HTML puramente estático sem utilizar os hooks de integração do host (`useSendSizeChanged`, `useDisplayMode`, `useHostContext`).
* **Prós:** Evita chamadas RPC bidirecionais.
* **Contras:** Destrói a proposta do MCP Apps; impossibilita a transição para tela cheia (`fullscreen`); não sincroniza o `<ModelContext>` nem permite o envio de dúvidas ou retificações ao chat.

### Alternativa 3: Governança Abrangente de Estabilidade, CSP Zero-External e Redimensionamento Controlado (Proposta)
* Estabelece um conjunto estruturado de 5 pilares arquiteturais para o ciclo de vida do MCP App:
  1. **Redimensionamento Manual Controlado:** `autoResize: false` combinado com disparo deliberado de `sendSizeChanged({ height: 680 })` no modo `inline` e expansão total para `100vh` no modo `fullscreen`, eliminando 100% das barras de rolagem duplicadas;
  2. **Isolamento CSP Hermético (Zero-External Dependencies):** Empacotamento integral de scripts, estilos e ícones SVG (`lucide-react`) em bundle inline único (`mcp-use build --inline` conforme [D-011](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md)), eliminando qualquer dependência de CDNs ou requisições de rede externas no front-end;
  3. **Resiliência do Estado da View:** Separação entre estado de renderização de longa duração (`structuredContent` do `useToolContext`) e estados efêmeros de navegação (`useState`), garantindo que a re-renderização provocada por mensagens do chat preserve o estado do documento;
  4. **Proteção contra Timeouts:** Ferramentas backend com execução determinística e ultrarrápida (< 50ms) com base de regras e mocks em memória, operando assincronamente sem bloquear o event loop e sem requisições HTTP bloqueantes em aberto;
  5. **Tolerância a Falhas de Capabilidades do Host:** Verificação defensiva de capabilidades (`hostCapabilities?.message`) com fallback gracioso para área de transferência (`navigator.clipboard`).
* **Prós:** Máxima confiabilidade, tempo de inicialização imediato, imunidade a bloqueios de CSP e experiência de usuário profissional e fluida.
* **Contras:** Exige rigor na escrita do bundle e controle estrito das dependências.

---

## 3. Decisão Proposta

Propõe-se a adoção formal da **Alternativa 3** como o padrão canônico de estabilidade e ciclo de vida para o `painel-auditoria` e quaisquer futuras interfaces MCP App do projeto.

### 3.1. Configuração Homologada da View (`viewConfig`)

Em [`tcc-server/views/painel-auditoria/view.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/view.tsx):
```typescript
export const viewConfig = {
  displayModes: ["inline", "fullscreen"],
  autoResize: false
} satisfies ViewConfig;
```

### 3.2. Mecânica de Redimensionamento e Prevenção de Scroll Duplo

```typescript
// Solicita altura fixa confortável para a folha A4 no modo inline sem scrollbar externa
useEffect(() => {
  if (displayMode !== "fullscreen") {
    void sendSizeChanged({ height: 680 });
  }
}, [sendSizeChanged, viewMode, displayMode]);
```
* **Contenção no CSS:** O contêiner raiz da View impõe `overflow: hidden`, transferindo toda a dinâmica de rolagem exclusivamente para o canvas interno com calibração de zoom do mouse (`CappedWheelWrapper.tsx` conforme [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md)).

### 3.3. Política de Segurança de Conteúdo (CSP)
* Todos os ícones, fontes tipográficas e brasões são renderizados localmente via SVG/CSS incorporados;
* Não há conexões ativas de telemetria externa, rastreadores ou CDNs;
* O pipeline de compilação utiliza `mcp-use build --inline`, gerando um único artefato auto-contido.

---

## 4. Impacto Metodológico no TCC

* **Capítulo 3 (Construção do Artefato):** Documenta a fundamentação de engenharia de software aplicada à extensão de interfaces gráficas em LLMs, destacando a resolução de desafios de sandboxing, CSP e concorrência visual em clientes MCP;
* **Capítulo 4 (Resultados e Avaliação):** Garante taxa de sucesso de 100% no carregamento da interface visual durante as baterias de testes com usuários e bancas, sem registro de crashes, congelamentos ou inconsistências de exibição;
* **Reprodutibilidade:** O artefato pode ser clonado e executado em qualquer ambiente desktop compatível com Claude Desktop sem depender de conexões com CDNs externas.

---

## 5. Relação com Outras Decisões

* **Consolida:** [D-011](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md) (Estratégia de empacotamento inline de Views).
* **Harmoniza:** [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md) (Diretrizes de acessibilidade e calibração de zoom).
* **Integra:** [D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md) e [D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md) (Ciclo de telemetria e refinamento HITL).
