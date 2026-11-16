# D-020 — Seleção, Governança e Racional da Stack de Dependências do Projeto (`mcp-use`, `react-zoom-pan-pinch`, `lucide-react`, `zod`, `html-to-image`, `jspdf`, `react 19`)

**Status:** ✅ Adotada  
**Data:** 24/09/2026 (Atualizada com a transição de `@cantoo/pdf-lib` para `html-to-image` + `jspdf`)  
**Contexto Metodológico:** Fase 4 — Interface Interativa (MCP Apps / SEP-1865) e Governança de Dependências em Pesquisa Aplicada e Experimental  
**Componentes Afetados:** `tcc-server/package.json`, `views/painel-auditoria/`, `src/types/`, `index.ts`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema e Motivação Científica

No desenvolvimento de um Trabalho de Conclusão de Curso estruturado sob **Pesquisa Aplicada e Experimental**, a inclusão de dependências externas de software não pode ser fruto de decisões arbitrárias ou conveniência cega. Cada biblioteca introduzida afeta:
1. **O Tamanho e Performance do Bundle Inline:** Conforme definido na decisão [D-011](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md), as Views dos MCP Apps são compiladas em pacotes autônomos (`mcp-use build --inline`) injetados diretamente em iframes sandboxed dentro do Claude Desktop. Dependências pesadas ou mal otimizadas inflam desnecessariamente a carga de rede e a latência de renderização da UI;
2. **A Compatibilidade com o React 19:** O `tcc-server` adota React 19 (`^19.2.7`), o que exige que qualquer pacote de terceiros ofereça suporte integral às novas convenções do ecossistema moderno;
3. **A Experiência de Uso (UX) e Rigor Documental:** A visualização da minuta acadêmica oficial (Folha A4 a 96 DPI) exige fluidez milimétrica de zoom e arraste (pan), sem que o usuário perca o documento fora da tela ou sofra com rolagem involuntária da janela principal do chat;
4. **Reprodutibilidade perante a Banca Examinadora:** O projeto deve compilar limpa e deterministicamente (`exit code 0`), sem alertas de vulnerabilidades críticas ou quebras causadas por bibliotecas abandonadas.

Fazia-se necessário auditar e formalizar o racional de escolha das bibliotecas fundamentais do servidor e da interface.

---

## 2. Análise Técnica e Alternativas Avaliadas

### 2.1. Biblioteca de Pan & Zoom para a Folha A4

A visualização de uma folha A4 oficial (794px × 1123px) com controles de zoom integrados na barra superior exige sincronização entre roda do mouse, botões da toolbar (Zoom In, Zoom Out, Reset 75%) e arraste com o cursor.

| Alternativa Avaliada | Características Técnicas | Vantagens | Desvantagens / Riscos |
| :--- | :--- | :--- | :--- |
| **Alternativa 1: Implementação Nativa Customizada (Zero-Dep)** | Lógica manual em React com `transform: matrix/translate/scale` e listeners de `onMouseDown`, `onMouseMove` e `onWheel`. | • Zero dependências no `package.json`.<br>• Controle total do código. | • **Complexidade matemática extrema:** calcular o ponto de pivô vetorial do zoom (em direção à posição exata do cursor do mouse), clamping suave de bordas e inércia é comprovadamente contraproducente;<br>• Testes práticos anteriores demonstraram que a fluidez fica muito aquém de motores especializados. |
| **Alternativa 2: `@panzoom/panzoom` (timmywil)** | Biblioteca JavaScript pura (~3.5 KB gzip), sucessora do clássico jQuery Panzoom. | • Extremamente leve e madura.<br>• Baseada puramente em PointerEvents nativos do navegador. | • **API Imperativa:** Não é um componente nativo React. Exige `useRef` + `useEffect` manual para ligar os botões da toolbar, gerando código de cola desnecessário. |
| **Alternativa 3: `@zoompinch/react`** | Biblioteca moderna focada em gestos simultâneos de pinça e rotação para telas touch. | • Experiência impecável em smartphones e tablets (estilo Apple Maps/Google Photos). | • Foco em mobile/touch; menos ergonômica para desktops com mouse, wheel-capping e toolbars de botões fixos. |
| **Alternativa 4: `react-zoom-pan-pinch` (v4.2.0) [ESCOLHIDA]** | Componentes declarativos React (`TransformWrapper`, `TransformComponent`) com suporte a render-props e hook `useControls()`. | • **Componentes declarativos prontos:** integração nativa com o JSX do React;<br>• **Controles de Toolbar integrados:** expõe `zoomIn()`, `zoomOut()`, `resetTransform()`, `setTransform()`;<br>• **Pivô e limites perfeitos:** zoom centralizado no cursor e `limitToBounds: true`;<br>• **Compatibilidade com React 19:** versão 4.2.0 testada e mantida ativamente;<br>• **Validada no repositório:** perfeita integração comprovada com o wrapper de contenção de scroll `CappedWheelWrapper.tsx`. | • Requer configuração adequada de props para evitar travar a folha fora do campo de visão. |

---

### 2.2. Biblioteca de Ícones Vetoriais da Interface

A barra de ferramentas superior (`PreviewToolbar`) e o painel lateral de conformidade (`RodAuditSidebar`) utilizam ícones funcionais para sinalizar status, zoom, tela cheia, alternância de páginas e pareceres da CRE.

| Alternativa Avaliada | Características Técnicas | Vantagens | Desvantagens / Riscos |
| :--- | :--- | :--- | :--- |
| **Alternativa 1: `lucide-react` [ESCOLHIDA]** | Biblioteca de ícones padrão do ecossistema moderno (adotada oficialmente pelo **shadcn/ui**). | • **Tree-shaking perfeito via ESM:** o bundler inclui *apenas* os SVGs importados nominalmente (~500 bytes por ícone), resultando em impacto residual no bundle final;<br>• Consistência visual com traço de 2px, elegante e moderna;<br>• Nomes padronizados e semânticos (`ZoomIn`, `ZoomOut`, `RotateCcw`, `FileText`, `ShieldCheck`). | • Não possui variações multicores/duotone nativas em lote (embora não necessárias para nossa UI). |
| **Alternativa 2: `@phosphor-icons/react`** | Família com mais de 9.000 ícones em 6 variações de peso visual. | • Ampla variedade estilística (regular, bold, duotone, thin, light, fill). | • Pacote e complexidade desproporcionais para uma barra utilitária de ~8 ícones. |
| **Alternativa 3: `@heroicons/react`** | Ícones desenhados pela equipe do Tailwind Labs. | • Muito bem desenhados para design systems Tailwind. | • Catálogo reduzido (~290 ícones), carecendo de símbolos técnicos de manipulação de zoom e documentos acadêmicos. |
| **Alternativa 4: `react-icons` (Legada)** | Pacote agregador que agrupa dezenas de famílias de ícones. | • Variedade infinita de ícones de todas as fontes. | • **Contraindicada:** problemas conhecidos de tree-shaking que podem inflar o bundle inline e lentidão no build do Vite. |
| **Alternativa 5: SVGs Inline Manuais (`Icons.tsx`)** | Declaração manual de cada path SVG diretamente em código TSX próprio. | • Zero pacotes no `package.json`. | • Manutenção manual e redundante de código SVG que já é resolvido pelo tree-shaking do Lucide. |

---

### 2.3. Racional das Demais Dependências do Núcleo

Para registro consolidado da governança do repositório, as seguintes dependências centrais completam a stack:

1. **`mcp-use` (v2.5.2):**
   - Framework oficial para o desenvolvimento de servidores MCP e MCP Apps em TypeScript com empacotamento inline de Views React ([D-009](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-009-analise-frameworks-mcp-e-deploy-nuvem.md), [D-010](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-010-adocao-scaffold-padrao-mcp-use.md));
   - Fornece os hooks oficiais de cliente: `useToolContext`, `useCallTool`, `useSendFollowUp`, `useDisplayMode`, `useOpenExternal`, `useSendSizeChanged` e `ModelContext`.
2. **`zod` (v4.4.3):**
   - Biblioteca de validação de schemas adotada pelo padrão MCP e Standard Schema;
   - Garante contratos tipados em tempo de compilação e de execução para entradas de tools, saídas estruturadas (`structuredContent`) e envelopes MCP ([D-015](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-015-padronizacao-envelopes-resposta-mcp.md)).
3. **`html-to-image` (^1.11.13) + `jspdf` (^4.2.1) [Substituição do `@cantoo/pdf-lib`]:**
   - **Histórico Empírico:** Inicialmente, avaliou-se o uso do `@cantoo/pdf-lib` para compilação vetorial cartesiana no backend. Entretanto, a experimentação prática comprovou que manter dois motores de layout desacoplados (HTML/CSS no React vs. desenho manual de coordenadas `x, y` em PDF Points) gera duplicação contínua de código, fricção de manutenção e discrepâncias inevitáveis entre o preview e o PDF final;
   - **Novo Paradigma — Matriz Soberana Única (Single Source of Truth):** Adotou-se o pipeline `html-to-image` + `jspdf` (testado e comprovado no projeto pedagógico de referência `legacy/partiuif-mcp`):
     - `html-to-image` captura diretamente o elemento DOM da Folha A4 (`.mcp-a4-page`) em alta densidade (`pixelRatio: 2`, equivalente a 300 DPI);
     - `jspdf` empacota a imagem em dimensões físicas A4 milimétricas (`210mm × 297mm`, compressão JPEG ativa) e gera o binário oficial com **100% de fidelidade visual (WYSIWYG)**;
     - Elimina restrições de fontes, caracteres e sobreposições, tornando o componente [`A4PaperDocument.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx) a única matriz soberana do documento.

---

## 3. Decisão Adotada

1. **Homologar a Stack Canônica do Servidor e da View:**
   ```json
   "dependencies": {
     "html-to-image": "^1.11.13",
     "jspdf": "^4.2.1",
     "lucide-react": "^0.562.0",
     "mcp-use": "2.5.2",
     "react": "^19.2.7",
     "react-dom": "^19.2.7",
     "react-zoom-pan-pinch": "^4.2.0",
     "zod": "^4.4.3"
   }
   ```
2. **Adotar `lucide-react`** como fornecedor exclusivo de iconografia vetorial, aproveitando o tree-shaking do Vite para carregar apenas os ícones utilizados;
3. **Adotar `react-zoom-pan-pinch`** para o controle declarativo de pan e zoom da Folha A4, mantendo a contenção do scroll do Claude Desktop através do componente já homologado `CappedWheelWrapper.tsx`;
4. **Adotar o pipeline `html-to-image` + `jspdf`** como motor oficial de exportação documental, substituindo a compilação vetorial imperativa do `pdf-lib`.

---

## 4. Impacto Metodológico no TCC

* **Racionalidade Científica:** Elimina o risco de questionamento na banca sobre "por que essa biblioteca foi usada?", demonstrando que opções nativas, legadas e concorrentes foram avaliadas;
* **Controle Estrito de Bundle:** Garante que a interface MCP App mantenha-se leve, rápida e estável dentro dos limites de memória do iframe sandboxed;
* **Reprodutibilidade:** Garante que qualquer outro pesquisador que clonar o repositório consiga compilar a aplicação com `npm install && npm run build` sem inconsistências de versão ou incompatibilidade com React 19.

---

## 5. Evidências e Referências

- Mapeamento de Empacotamento Inline: [`docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-011-empacotamento-inline-views-mcp-apps.md)
- Implementação Prévia de Referência: [`legacy/partiuif-mcp/views/exam-preview/`](file:///c:/Projetos/react/mcp-tcc/legacy/partiuif-mcp/views/exam-preview/)
- Documentação `react-zoom-pan-pinch`: [npmjs.com/package/react-zoom-pan-pinch](https://www.npmjs.com/package/react-zoom-pan-pinch)
- Documentação `lucide-react`: [lucide.dev](https://lucide.dev/)
- Especificações MCP: SEP-1865 (MCP Apps), SEP-2322 (MRTR).
