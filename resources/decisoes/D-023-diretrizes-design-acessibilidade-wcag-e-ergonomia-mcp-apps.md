# D-023 — Diretrizes de Design, Acessibilidade (WCAG 2.2 Nível AA), Ergonomia Interativa e Padronização Documental Universal (MCP Apps e Artefatos Físico-Digitais em PDF)

**Status:** ✅ Adotada  
**Data:** Setembro de 2026 (Consolidada e Expandida para Todo o Projeto em Novembro de 2026)  
**Autores/Contexto:** Pesquisa do TCC (IFS Campus Lagarto) — Desenvolvimento do Front-end Interativo do MCP App (`painel-auditoria`), Geração Headless de Requerimentos da CRE em PDF (`requerimentoPdfGenerator.ts`), Arquitetura de Exportação e Desacoplamento (`pdfBuilderService.ts`), e Padronização dos Artefatos de Avaliação do Estudo Piloto (`regerar-pdfs-piloto.ts`).  
**Componentes Afetados:**
- **MCP App (Front-end Interativo):** [`tcc-server/views/painel-auditoria/view.css`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/view.css), [`tcc-server/views/painel-auditoria/view.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/view.tsx), [`tcc-server/views/painel-auditoria/components/PreviewToolbar.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/PreviewToolbar.tsx), [`tcc-server/views/painel-auditoria/components/RejectModal.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/RejectModal.tsx), [`tcc-server/views/painel-auditoria/components/RodAuditSidebar.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/RodAuditSidebar.tsx), [`tcc-server/views/painel-auditoria/components/CappedWheelWrapper.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/CappedWheelWrapper.tsx), [`tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx), [`tcc-server/views/painel-auditoria/hooks/usePDFExport.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/hooks/usePDFExport.ts).
- **Serviços de Geração Documental Headless (Back-end):** [`tcc-server/src/services/pdf/requerimentoPdfGenerator.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/pdf/requerimentoPdfGenerator.ts), [`tcc-server/src/services/pdf/pdfBuilderService.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/pdf/pdfBuilderService.ts).
- **Scripts e Baterias Experimentais:** [`tcc-server/scripts/regerar-pdfs-piloto.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/regerar-pdfs-piloto.ts), artefatos em `tcc-server/output/piloto/gemini-3.5-flash-lite/pdfs/*.pdf`.

---

## 1. Contexto do Problema e Motivação Científica

No escopo de um Trabalho de Conclusão de Curso (TCC) em Sistemas de Informação fundamentado na **Pesquisa Aplicada e Experimental** e voltado a uma autarquia pública federal — o **Instituto Federal de Sergipe (IFS - Campus Lagarto)** —, as interfaces e artefatos de saída do sistema não operam em um vácuo puramente visual ou comercial. O sistema produz duas categorias interdependentes de artefatos:

1. **A Interface Interativa Human-in-the-Loop (MCP Apps):** Renderizada em iframes sandboxed dentro de clientes de Model Context Protocol (como Claude Desktop, ChatGPT ou navegadores Web), sujeita a viewports heterogêneos (telas de 400px em painéis laterais até monitores 1080p e telas touch de smartphones);
2. **Os Documentos Oficiais em PDF (Folha Única A4 da CRE):** Documentos de valor administrativo e probatório formal, gerados pelo discente para protocolo no SIPAC e pela bancada experimental de pesquisa para avaliação cega de peritos e autoridades da Coordenadoria de Registro Escolar (CRE).

Historicamente, projetos acadêmicos e corporativos cometem o equívoco de dissociar a acessibilidade visual da tela web em relação à ergonomia do documento impresso/gerado. Isso provoca três problemas críticos de engenharia de software e validade científica:

1. **Dissonância Cognitiva e Perda de Paridade Físico-Digital:** Se a visualização em tela no Claude Desktop utiliza um design moderno, mas o PDF emitido no backend headless utiliza texto bruto desestruturado ou tipografia desalinhada, o estudante perde a confiança no artefato que está assinando, e a autoridade pública recebe um documento divergente do que foi aprovado na interface interativa.
2. **Inacessibilidade em Impressão Monocromática e Telas de Baixo Contraste:** Formulários administrativos frequentemente transmitem status crítico (como "DEFERIDO", "INDEFERIDO", "ATENDIDO" ou "VEDADO") valendo-se unicamente de cores (verde/vermelho). Quando o documento da CRE é impresso em preto-e-branco (fotocópia comum nas secretarias acadêmicas) ou visualizado por servidores públicos com discromatopsia (daltonismo), a informação torna-se ambígua ou incompreensível, violando o Critério de Sucesso 1.4.1 da WCAG 2.2.
3. **Compromisso Legal e Ético com a Acessibilidade Governamental:** Sendo o IFS uma autarquia federal, a observância à **Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015)**, ao **Modelo de Acessibilidade em Governo Eletrônico (e-MAG v3.1)** e aos padrões universais da **W3C WCAG 2.2 Nível AA** é mandatória. Qualquer negligência nesse aspecto compromete a integridade do artefato e a sustentação perante a banca examinadora.

Portanto, fez-se imperativo formular e consolidar uma decisão arquitetural que estabeleça que **TODO O PROJETO (tanto o MCP App interativo quanto a geração documental headless em PDF e os artefatos experimentais da pesquisa) segue as mesmas regras invioláveis de acessibilidade, contraste, hierarquia tipográfica, ergonomia física e digital**.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Abordagem Fragmentada (Acessibilidade Apenas na Web com PDFs Mínimos Despadronizados)
* Aplica-se regras básicas de CSS responsivo na tela do MCP App, enquanto a geração de PDFs no backend mantém tabelas cruas do motor legado `@cantoo/pdf-lib`, sem identidade visual do IFS, sem hierarquia Gov.br e sem badges acessíveis.
* **Prós:** Menor volume de código de alinhamento gráfico no backend Node.js.
* **Contras:** Quebra total do princípio de paridade documental; impossibilidade de usar os PDFs gerados no piloto para avaliação visual por peritos humanos; risco de ilegibilidade na impressão da CRE; vulnerabilidade metodológica frontal perante a banca do TCC.

### Alternativa 2: Diretrizes Universais de Acessibilidade (WCAG 2.2 AA), Ergonomia Interativa e Paridade Documental Físico-Digital em Todo o Projeto (Adotada)
* Unificação dos princípios de acessibilidade digital e design documental em todo o ciclo de vida do repositório:
  - **No MCP App:** Princípios universais POUR (Perceptível, Operável, Compreensível e Robusto) da WCAG 2.2 AA, touch targets de 44px, foco com anel duplo, live regions, semântica ARIA estrita, atalhos discentes (chips) e calibração industrial de zoom (15% por entalhe);
  - **No Gerador de PDF Headless (`requerimentoPdfGenerator.ts`) e Exportador WYSIWYG (`usePDFExport.ts` / `pdfBuilderService.ts`):** Replicação milimétrica da Folha Única A4 ([D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)), com paleta institucional Gov.br/IFS de alto contraste (> 4.5:1), princípio do duplo canal sensorial (texto + glifo + cor) nos laudos do ROD, caixas simétricas de despacho para a CRE e contenção estrita em 297mm (sem transbordamento);
  - **Na Bancada Experimental e Estudo Piloto (`regerar-pdfs-piloto.ts`):** Submissão de todos os 8 artefatos oficiais cegados da CRE (`DOC-P01.pdf` a `DOC-P08.pdf`) ao mesmo padrão visual e ergonômico para avaliação humana sem vieses.
* **Prós:** Coerência estética e funcional absoluta; conformidade legal com a legislação brasileira; legibilidade impecável tanto em displays Retina quanto em impressões laser preto-e-branco da secretaria escolar; robustez científica exemplar para o artefato experimental.
* **Contras:** Exige rigor contínuo de sincronização entre o componente React (`A4PaperDocument.tsx`) e o serviço programático Node.js (`requerimentoPdfGenerator.ts`).

---

## 3. Decisão Adotada e Diretrizes Unificadas do Projeto

Fica homologada a **Alternativa 2**. Todo o ecossistema do projeto `mcp-tcc` subordina-se estritamente às diretrizes a seguir:

```mermaid
graph TD
    subgraph "D-023: Princípios Universais de Design e Acessibilidade"
        A[Normas & Padrões Base:<br/>WCAG 2.2 AA • e-MAG 3.1 • Lei 13.146/2015 • Gov.br]
    end

    subgraph "Camada Interativa (MCP Apps)"
        B[A4PaperDocument.tsx & view.tsx]
        B --> B1[Target Size >= 44px em Mobile]
        B --> B2[Focus Ring Duplo de Alto Contraste]
        B --> B3[Semântica ARIA, Modais & Live Regions]
        B --> B4[CappedWheelWrapper: Zoom 15% & Fit-to-Width]
        B --> B5[Chips Rápidos Discentes no Modal HITL]
    end

    subgraph "Camada Documental Headless (PDFs Oficiais)"
        C[requerimentoPdfGenerator.ts & pdfBuilderService.ts]
        C --> C1[Paridade Físico-Digital com o React]
        C --> C2[Duplo Canal Sensorial: Glifo + Texto + Cor]
        C --> C3[Contraste Cromático Estrito > 4.5:1]
        C --> C4[Hierarquia Tipográfica Segoe/Helvetica 6pt-11.5pt]
        C --> C5[Despacho Simétrico e Checkboxes para a CRE]
    end

    subgraph "Camada Experimental (Validação Piloto)"
        D[regerar-pdfs-piloto.ts]
        D --> D1[8 PDFs Oficiais Cegados da CRE N=8]
        D --> D2[Avaliação Humana de Juízes sem Viés de Layout]
    end

    A --> B
    A --> C
    C --> D
```

---

### 3.1. Diretrizes de Acessibilidade Digital no Front-end (MCP Apps)

1. **Target Size Minimum (WCAG 2.2 Critério de Sucesso 2.5.8):**
   - Em viewports compactos e smartphones (`<= 640px`), todos os elementos interativos (botões de ação, alternadores de modo e zoom) possuem **altura mínima de 44 px** (atendendo à recomendação Apple HIG, Google Material e WCAG AAA para touch targets);
   - Em desktop, mantêm altura mínima de 36 px com espaçamento de segurança contra cliques acidentais.
2. **Focus Appearance e Navegação por Teclado (Critérios 2.4.11, 2.4.13 e 2.1.2):**
   - Todo elemento focável (`button`, `input`, `textarea`) possui indicador de foco visível de alto contraste com anel duplo: `outline: 2px solid #F27405` + `box-shadow` âmbar translúcido (relação de contraste superior a 3:1 contra o fundo);
   - Navegação sequencial completa via tecla `Tab` sem armadilhas de teclado (*keyboard traps*).
3. **Contenção e Acessibilidade de Modais (`RejectModal.tsx` - SC 2.1.2):**
   - Utilização de semântica nativa `role="dialog"`, `aria-modal="true"`, `aria-labelledby` e `aria-describedby`;
   - Fechamento imediato via tecla **`Escape`** ou clique no backdrop externo;
   - Foco inicial injetado automaticamente no campo de texto (`textarea`) via `useRef`/`autoFocus`.
4. **Semântica Estrutural e Atributos ARIA (SC 4.1.2):**
   - Barra superior mapeada com `role="toolbar"` e `aria-label`;
   - Grupos de botões mapeados com `role="group"` e `aria-pressed`;
   - Botões que utilizam apenas ícones contêm `aria-label` descritivo detalhando sua função e atalho;
   - Ícones SVG decorativos recebem `aria-hidden="true"`;
   - Cabeçalhos de tabela na Folha A4 possuem obrigatoriamente `scope="col"`.
5. **Live Regions para Status Dinâmico (SC 4.1.3):**
   - Notificações Toast recebem `role="status"`, `aria-live="polite"` e `aria-atomic="true"`, permitindo que leitores de tela anunciem mensagens de sucesso ou erro sem interromper a navegação.
6. **Classe Utilitária `.sr-only`:**
   - Padronizada em `view.css` para ocultar visualmente elementos que devem ser interpretados exclusivamente por tecnologias assistivas.

---

### 3.2. Calibração da Ergonomia de Interação e Navegação (`CappedWheelWrapper.tsx`)

1. **Mouse Convencional (Padrão Industrial Figma / PDF.js / Miro):**
   - Normalização de delta para **30** com step 0.005 (`30 × 0.005 = 0.15`), conferindo **15% de variação de zoom por clique da rodinha**;
   - Elimina o esforço excessivo e a sensação de lentidão no exame minucioso do documento.
2. **Touchpad & Gestos Táteis:**
   - Pinch-to-zoom proporcional com clamp de aceleração e rolagem suavizada com dois dedos.
3. **Bloqueio Seletivo de Rolagem Externa (*Scroll-Chaining Block*):**
   - A chamada `e.preventDefault()` é ativada **estritamente sobre o canvas da folha A4**, impedindo que a rodinha do mouse role acidentalmente a página de chat do Claude Desktop;
   - Áreas roláveis internas (painel lateral de regras do ROD, textarea do modal e dropdowns) preservam a rolagem nativa normal.
4. **Enquadramento Inicial Inteligente (*Fit-to-Width*):**
   - A escala inicial do visualizador é calculada dinamicamente: `defaultScale = (windowWidth - 20) / 794` em telas compactas, abrindo a folha perfeitamente ajustada e sem corte lateral.
5. **Aceleração do Ciclo Human-in-the-Loop (HITL):**
   - O modal de solicitação de ajuste disponibiliza chips clicáveis rápidos de justificativa:
     - 🩺 *Atestado de Saúde*
     - 💼 *Horário de Trabalho/Estágio*
     - 📚 *Corrigir Disciplina*
     - ⚖️ *Amparo Art. 25 do ROD*
   - Reduz o esforço de digitação em dispositivos móveis para um único toque antes do envio da revisão.

---

### 3.3. Ergonomia Documental, Contraste e Paridade no Backend (`requerimentoPdfGenerator.ts` e `pdfBuilderService.ts`)

A geração de arquivos PDF pelo backend Node.js através de [`requerimentoPdfGenerator.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/pdf/requerimentoPdfGenerator.ts) e o desacoplamento arquitetural provido por [`pdfBuilderService.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/pdf/pdfBuilderService.ts) obedecem às seguintes exigências de design e acessibilidade documental:

1. **Paridade Físico-Digital Milimétrica com o Front-end:**
   - O gerador em jsPDF reproduz exatamente as dimensões, margens e proporções de [`A4PaperDocument.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx): formato A4 retrato (210 × 297 mm), margem esquerda de 12 mm, margem direita de 198 mm e largura útil de 186 mm.
2. **Princípio do Duplo Canal Sensorial (Não Dependência Exclusiva de Cor - WCAG SC 1.4.1):**
   - Toda informação crítica na tabela do Laudo de Auditoria Regimental do ROD combina simultaneamente **três canais redundantes de sinalização**:
     - **Glifo Textual / Ícone:** Prefixos explícitos `✓`, `✕` ou `⏳`;
     - **Texto Descritivo em Caixa Alta:** `ATENDIDO`, `TEMPESTIVO`, `VEDADO`, `IMPEDIDO` ou `PENDÊNCIA`;
     - **Cor de Fundo e Texto de Alto Contraste:** 
       - Atendido/Favorável: Fundo `#dcfce7` (verde suave) com texto `#15803d` (verde escuro);
       - Vedado/Impedido: Fundo `#fee2e2` (vermelho suave) com texto `#b91c1c` (vermelho escuro);
       - Pendência/Em Análise: Fundo `#fef3c7` (âmbar suave) com texto `#b45309` (âmbar escuro).
   - **Garantia de Legibilidade em Impressão P&B:** Se o documento for impresso em preto-e-branco pela CRE ou fotocopiado, a autoridade escolar mantém 100% da clareza probatória através dos glifos e rótulos textuais sem perda de significado.
3. **Contraste Cromático Estrito (WCAG SC 1.4.3 e SC 1.4.11):**
   - As faixas de cabeçalho de seção utilizam Azul Marinho Institucional Gov.br (`#0c326f`) com texto branco em negrito (`#ffffff`), conferindo uma **relação de contraste superior a 12.8:1** (ultrapassando os 4.5:1 exigidos para nível AAA);
   - A caixa de identificador formal/SIPAC utiliza fundo `#f8fafc`, borda `#cbd5e1` e texto azul marinho `#0c326f`;
   - As linhas cadastrais discentes utilizam padrão zebrado `#f8fafc` / `#ffffff` com texto grafite `#0f172a` e `#1e293b` (relação de contraste > 11:1).
4. **Hierarquia Tipográfica e Densidade de Informação (Folha Única - D-021):**
   - Tipografia limpa, sem serifa (família Helvetica / Arial / Segoe UI);
   - Escalonamento tipográfico estrito para garantir que o laudo, identificação, minuta e assinaturas caibam confortavelmente em exatamente 1 folha física de 297 mm de altura:
     - Títulos institucionais do topo: 7.5 pt a 8.5 pt bold;
     - Títulos das faixas de bloco: 7.5 pt bold;
     - Rótulos e metadados de campos: 6 pt bold em cinza ardósia (`#64748b`);
     - Corpo de texto, minuta fática e pareceres: 7.5 pt regular com entrelinha proporcional;
     - Rodapé e notas secundárias: 6 pt regular.
5. **Ergonomia Operacional de Assinaturas e Despachos (Alinhada à [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md)):**
   - O Bloco 5 distribui simetricamente o espaço (largura útil dividida em 50% / 50% com resguardo de 4 mm e altura de 36 mm):
     - **Coluna da Esquerda (Requerente):** Declaração explícita de veracidade e inexistência de sanção disciplinar ativa (Arts. 25, §2º, II e 141), datação automática e linha formal de assinatura do aluno;
     - **Coluna da Direita (Autoridade Competente / CRE):** Confirmação binária explícita `Regularidade Disciplinar no SIPAC (Art. 141): (   ) SIM - Regular   (   ) NÃO - Impedido`, caixas de deliberação `(   ) DEFERIDO` e `(   ) INDEFERIDO`, espaço pautado dedicado para `Observações / Motivo da Recusa ou Ressalvas da CRE:` (2 linhas horizontais) e linha formal para carimbo e matrícula SIAPE do servidor.
6. **Desacoplamento Arquitetural (`pdfBuilderService.ts`):**
   - Formaliza a remoção do motor legado `@cantoo/pdf-lib` em favor da arquitetura de alta fidelidade visual (conforme [D-007](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md) e [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md)), permitindo que o PDF seja gerado localmente pelo navegador via canvas/DOM ou gerado de forma autônoma pelo backend via Node.js jsPDF, preservando idêntica assinatura estética.

---

### 3.4. Aplicação Universal no Projeto e Validação no Estudo Piloto (`regerar-pdfs-piloto.ts`)

A afirmação de que **todo o projeto segue essas regras de acessibilidade e design** é empiricamente comprovada pelo script de regeração do piloto experimental:

* O script [`tcc-server/scripts/regerar-pdfs-piloto.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/regerar-pdfs-piloto.ts) processa os 8 ensaios do Estudo Piloto da TCD (`gemini-3.5-flash-lite`, cobrindo as condições experimentais $C_1$ a $C_4$ sob cegamento metodológico) e gera os 8 documentos em PDF oficiais da CRE (`DOC-P01.pdf` a `DOC-P08.pdf`) salvos em `tcc-server/output/piloto/gemini-3.5-flash-lite/pdfs/`.
* Cada um dos 8 documentos do piloto adota com rigor absoluto:
  1. O logotipo oficial colorido em alta definição do IFS Campus Lagarto;
  2. As barras sólidas azuis (#0c326f) e bordas slate (#cbd5e1);
  3. O laudo de auditoria regimental do ROD com badges coloridos e glifos explícitos (`✓`, `✕`, `⏳`);
  4. O dimensionamento em página única estrita (Folha A4 297mm);
  5. A preservação do cegamento formal (`docId: codCego`) sem vazamento de metadados da execução.
* Com isso, os juízes humanos e autoridades da CRE avaliam documentos que cumprem integralmente as exigências de ergonomia, clareza tipográfica e contraste visual, eliminando o risco de rejeição por ilegibilidade ou defeito estético.

---

## 4. Impacto Metodológico no TCC

* **Sustentação na Monografia:** Esta decisão fundamenta a seção de Usabilidade, Acessibilidade e Engenharia de Software do **Capítulo 3 (Metodologia e Construção do Artefato)** e viabiliza a coleta de dados de avaliação heurística de interface e legibilidade documental no **Capítulo 4 (Resultados e Discussão)**.
* **Validade Científica e Institucional:** Posiciona o artefato do TCC como uma solução em conformidade estrita com o padrão digital governamental brasileiro (Gov.br / e-MAG / WCAG 2.2 AA), demonstrando maturidade muito superior à de protótipos acadêmicos convencionais.
* **Auditabilidade e Reprodutibilidade:** Garante que a avaliação cega dos peritos (Etapa 4 do cronograma de desenvolvimento) opere sobre artefatos padronizados, com total simetria entre o ambiente interativo discente e o documento físico oficial.

---

## 5. Referências Normativas e Técnicas

* W3C. **Web Content Accessibility Guidelines (WCAG) 2.2.** W3C Recommendation, 2023. Disponível em: <https://www.w3.org/TR/WCAG22/>.
* BRASIL. **Lei nº 13.146, de 6 de julho de 2015.** Institui a Lei Brasileira de Inclusão da Pessoa com Deficiência (Estatuto da Pessoa com Deficiência).
* BRASIL. **Modelo de Acessibilidade em Governo Eletrônico (e-MAG) v3.1.** Ministério do Planejamento, Orçamento e Gestão, 2014.
* GOVERNO DIGITAL. **Padrão Digital de Governo (Design System Gov.br).** Disponível em: <https://www.gov.br/ds/home>.
* INSTITUTO FEDERAL DE SERGIPE. **Regulamento da Organização Didática (ROD).** Resolução nº 35/2016/CS/IFS.
* ANTHROPIC. **Model Context Protocol Specification & MCP Apps (SEP-1865).** 2026.
* [D-007 — Estratégia de Disponibilização e Download de PDF](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md).
* [D-020 — Seleção e Governança da Stack de Dependências](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md).
* [D-021 — Definição do Formato Documental Oficial: Folha Única A4 Consolidada vs. Modelo Histórico](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md).
* [D-022 — Estratégia de Coordenação de Cenários Experimentais Multi-Ferramentas](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md).
* [D-031 — Formalização Operacional da TCD, Rubrica e Calibração](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-031-formalizacao-operacional-tcd-rubrica-e-calibracao.md).
