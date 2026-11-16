# D-007 — Estratégia de Disponibilização, Visualização Interativa (MCP Apps) e Download de Documentos Oficiais (PDF vs. JSON)

**Status:** ✅ Adotada  
**Data:** 24/09/2026 (Atualizada com homologação formal do motor WYSIWYG `html-to-image` + `jspdf` e Folha Única A4)  
**Contexto Metodológico:** Fase 4 — Interface Interativa (MCP Apps / SEP-1865) e Geração Documental com Supervisão Humana (MRTR / SEP-2322)  
**Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `views/painel-auditoria/`, `src/types/requerimento.ts`, `index.ts`, `output/`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema e Motivação Científica

No Trabalho de Conclusão de Curso (**Pesquisa Aplicada e Experimental**), a automação de processos acadêmicos pelo assistente inteligente atinge seu ponto culminante quando a solicitação do discente (ex.: Trancamento de Matrícula ou Exame de Proficiência) é convertida em um ato formal passível de auditoria e protocolização institucional.

Surgem duas questões centrais de arquitetura e experiência de uso:
1. **Natureza do Artefato Salvo (JSON vs. PDF):** Devemos salvar o requerimento como um objeto de dados estruturado (JSON) ou compilar diretamente um arquivo binário documental (PDF)?
2. **Disponibilização e Download no Claude Desktop (MCP Apps):** Como o usuário interage, confere e realiza o download do documento gerado a partir de um iframe sandboxed do cliente MCP sem esbarrar em bloqueios de segurança do Electron?

---

## 2. Análise Técnica: JSON vs. PDF (Dicotomia Falsa)

A auditoria dos projetos em [`legacy/`](file:///c:/Projetos/react/mcp-tcc/legacy/) e das exigências da Coordenadoria de Registro Escolar (CRE/IFS) revela que **JSON e PDF desempenham papéis ortogonais e complementares**:

| Dimensão | Requerimento em JSON | Requerimento em PDF Oficial |
| :--- | :--- | :--- |
| **Papel Conceitual** | **Modelo de Domínio / Estado Computacional** | **Artefato Documental com Fé Pública** |
| **Consumidores** | LLM (análise), MCP App (renderização), Logs MRTR (pesquisa). | Servidor da CRE, Protocolo SIPAC, Assinador Gov.br. |
| **Mutabilidade** | Dinâmico (pode receber pareceres, correções e feedbacks). | Imutável (carimbo tipográfico vetorial estático). |
| **Metodologia TCC** | Garante controle de variáveis, rastreabilidade e métricas experimentais. | Comprova aplicabilidade prática em ambiente burocrático real. |

**Conclusão de Domínio:** O sistema adota a **Persistência Dupla**: mantém o **JSON como a fonte primária da verdade da sessão** e gera o **PDF oficial com fé pública via motor WYSIWYG (`html-to-image` + `jspdf`)** sincronizado com o backend via endpoint `POST /output/sync-pdf`, assegurando paridade visual absoluta com a Folha Única A4 ([D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md) e [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)).

---

## 3. Avaliação das Abordagens e Lições Empíricas

1. **`legacy/poc-mcp-server/` (Persistência Física em Disco):**
   - Salvava o PDF gerado em `output/requerimento_{matricula}.pdf`.
   - *Lição:* Salvar fisicamente no disco garante que, mesmo se o cliente falhar, o arquivo está seguro na máquina.
2. **`legacy/partiuif-mcp/` (Abertura Externa com `useOpenExternal`):**
   - Na toolbar da folha A4, utilizava o hook oficial `useOpenExternal({ url })` para abrir o documento no navegador do sistema operacional.
   - *Lição:* Contorna restrições de download em iframes de clientes desktop como Claude e ChatGPT.
3. **`legacy/mcp-use-server/` (Download Direto via `Blob`):**
   - Convertia o binário `base64` retornado no `structuredContent` em `Blob` via JavaScript no navegador.
   - *Lição:* Proporciona download instantâneo quando suportado pelo host.

---

## 4. Decisão Adotada: Arquitetura em 3 Passos Consolidados

```mermaid
graph TD
    P1["Passo 1: Minuta Estruturada & Matriz Soberana React A4<br/>• Componente A4PaperDocument.tsx (Single Source of Truth)<br/>• View React painel-auditoria (A4 + Sidebar ROD)<br/>• Ciclo HITL via useSendFollowUp()"]
    P2["Passo 2: Motor WYSIWYG (html-to-image + jsPDF) & Persistência Dupla<br/>• Captura em alta densidade do DOM (pixelRatio: 2 / 300 DPI)<br/>• Empacotamento A4 milimétrico via jsPDF no cliente<br/>• Sincronização automática com backend (POST /output/sync-pdf)<br/>• Gravação física em output/requerimento_XXX.pdf e .json"]
    P3["Passo 3: Disponibilização Híbrida e Resiliente<br/>• Download direto via Blob no MCP App<br/>• Rota HTTP com ?download=true para contornar sandbox de iframes<br/>• Notificação com link clicável no chat principal"]

    P1 --> P2 --> P3
```

### 4.1. Passo 1 (Visualização Interativa & Auditoria Normativa) — [✅ Concluído]
* Renderização da Folha Única A4 Consolidada como **Matriz Soberana Única** com zoom/pan e painel lateral de regras do ROD ([D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md));
* Ciclo Human-in-the-Loop com taxonomia de intenções ([D-025](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-025-estrategia-refinamento-hitl-taxonomia-intencoes-sendfollowup.md)) e telemetria semântica ([D-024](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-024-estruturacao-semantica-model-context-e-sincronizacao-hitl.md)).

### 4.2. Passo 2 (Motor WYSIWYG & Persistência Dupla com Sincronização) — [✅ Adotado]
* **Bibliotecas Homologadas:** `html-to-image` (`^1.11.13`) e `jspdf` (`^4.2.1`) ([D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md)), substituindo a compilação vetorial imperativa do `pdf-lib` que impunha duplicidade de motores;
* **Geração Fiel 100% WYSIWYG:**
  - O hook `usePDFExport` captura o nó DOM `.mcp-a4-page` em resolução dobrada (`pixelRatio: 2`, equivalente a 300 DPI) em formato JPEG comprimido a 85%;
  - O `jspdf` insere a página em formato A4 milimétrico (`210mm × 297mm`, `compress: true`);
  - O PDF gerado é uma derivação exata do próprio DOM visível, eliminando qualquer risco de discrepâncias de fontes, acentos ou sobreposição de seções;
* **Sincronização com o Backend e Gravação Física:**
  - Ao gerar o documento, a View dispara um `POST /output/sync-pdf` enviando o binário gerado para o servidor local;
  - O servidor persiste em `output/requerimento_${matricula}_latest.pdf` e `output/requerimento_${matricula}_${timestamp}.pdf` juntamente com o `.json` da auditoria para atender aos requisitos de rastreabilidade experimental;
* **Governança de Disco e Housekeeping:**
  - Pasta padrão: `tcc-server/output/` (ignorada no Git via `.gitignore`, com `.gitkeep`);
  - Limpeza controlada sob demanda através do script `npm run clean:output`.

### 4.3. Passo 3 (Disponibilização Híbrida em 4 Camadas de Resiliência Universal) — [✅ Adotado]

A análise empírica com o cliente real (`claude-ai (via mcp-remote 0.14.3)`) comprovou dois bloqueios de segurança inerentes ao Chromium:
1. **Ausência da diretiva `allow-downloads` no iframe sandboxed:** Chromium bloqueia silenciosamente downloads iniciados via JavaScript (`a.click()` em `blob:`) dentro de iframes sem essa permissão expressa;
2. **Ausência da capability `openLinks` no handshake do host:** O Claude Web/Desktop não anuncia `openLinks` em `hostCapabilities`, fazendo com que `useOpenExternal({ url })` lance exceção imediata antes de qualquer tráfego de rede.

Para contornar integralmente ambos os cenários e garantir funcionamento infalível em **qualquer host (Claude Desktop, Claude Web, ChatGPT, Cursor, Inspector)**, adotou-se uma arquitetura em 4 camadas concêntricas de resiliência:

* **Camada 1 (Servidor HTTP Local com Rota Dupla & Modos Inline/Attachment):**
  - O servidor MCP (`MCPServer`) expõe as rotas estáticas `server.all("/output/:filename")` e `/mcp/output/:filename` com headers `Content-Type: application/pdf`, `Access-Control-Allow-Origin: *`, `Access-Control-Allow-Private-Network: true` e suporte a preflight CORS (`OPTIONS`);
  - Suporte ao parâmetro de consulta `?download=true`, que alterna o header `Content-Disposition` dinamicamente entre `inline` (para visualização no leitor de PDF do navegador) e `attachment` (para forçar o download automático no diretório do sistema operacional).
* **Camada 2 (Links Nativos `<a>` na Toolbar do MCP App):**
  - Os botões "Abrir no Navegador" e "Baixar Requerimento" utilizam tags HTML nativas `<a href="..." target="_blank" rel="noopener noreferrer">`, preservando o token de ativação de gesto do usuário no Chromium;
  - Se o host anunciar `openLinks`, o clique aciona o hook do MCP Apps; caso contrário, a navegação nativa do link é disparada.
* **Camada 3 (Garantia por Área de Transferência & Ação "Copiar Link"):**
  - Todo clique em "Abrir" ou "Baixar" copia preventivamente a URL HTTP direta para a área de transferência (`navigator.clipboard.writeText`), notificando o discente com toast amigável;
  - Um botão dedicado "Copiar Link" foi adicionado à toolbar para dar controle total em cenários onde popups de novas abas estejam totalmente desabilitados.
* **Camada 4 (Hiperlinks Clicáveis no Fluxo do Chat - Fora do Sandbox):**
  - O envelope MCP retornado pela ferramenta em `content` (Markdown textual consumido pela LLM e renderizado na janela principal do Claude, fora do iframe) inclui links clicáveis destacados:
    - 📥 `[Clique aqui para Baixar o PDF Oficial](http://127.0.0.1:3000/output/requerimento_...pdf?download=true)`
    - 🌐 `[Clique aqui para Visualizar o PDF no Navegador](http://127.0.0.1:3000/output/requerimento_...pdf)`
  - O host abre esses links diretamente no navegador padrão do usuário com apenas um clique.

---

## 5. Impacto Metodológico no TCC

* **Rigor Científico & Reprodutibilidade:** Resolve a fricção documentada na literatura de MCP Apps quanto à disparidade de capacidades entre clientes de desktop locais e proxies web remotos (`mcp-remote`).
* **Robustez na Banca:** Elimina qualquer risco de falha de apresentação ("efeito demonstração"). Se o sandbox do Electron ou do navegador do avaliador bloquear popups ou blobs, o examinador tem os links clicáveis no chat e o arquivo físico gravado em disco com paridade absoluta.
* **Fidelidade Visual Absoluta (WYSIWYG):** A geração documental via captura direta do DOM renderizado pela View React (`html-to-image` + `jspdf`) elimina qualquer discrepância de formatação entre a tela de conferência e o arquivo PDF exportado, assegurando paridade pixel a pixel para a CRE e para a banca examinadora.

---

## 6. Referências e Evidências

- Biblioteca Homologada: [`docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md)
- Formato Documental Folha Única A4: [`docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)
- Sincronização e Visualizador: [`tcc-server/views/painel-auditoria/view.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/view.tsx) e rota `POST /output/sync-pdf` em `tcc-server/index.ts`
- Implementação da View: [`tcc-server/views/painel-auditoria/view.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/view.tsx)

