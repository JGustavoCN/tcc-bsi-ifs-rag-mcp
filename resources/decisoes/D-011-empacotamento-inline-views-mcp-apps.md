# D-011 — Estratégia de Empacotamento Inline de Views MCP Apps para Sandboxes de Clientes Desktop

**Status:** ✅ Adotada  
**Data:** Setembro de 2026  
**Autores/Contexto:** Decisão técnica e metodológica para o `tcc-server` (TCC IFS Campus Lagarto)  

---

## 1. Contexto e Motivação

Durante a integração do servidor oficial ([`tcc-server`](file:///c:/Projetos/react/mcp-tcc/tcc-server)) com o **Claude Desktop** (cliente de referência adotado em [D-003](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md)), observou-se uma divergência crítica no comportamento de renderização de interfaces visuais interativas (*MCP Apps* — especificação SEP-1865):

1. **No ambiente Web / MCP Inspector (`http://localhost:3000/mcp/inspector`):**  
   Ao executar o servidor em modo de desenvolvimento (`mcp-use dev`), as ferramentas eram acionadas e a View React (`views/my-view/view.tsx`) renderizava com total fluidez.
2. **No Claude Desktop (Windows):**  
   Ao conectar o cliente ao servidor através da ponte STDIO-HTTP (`mcp-remote`), as ferramentas eram descobertas e executadas com sucesso pelo modelo (`tools/call show-app /mcp 200`), e o HTML da View era requisitado (`resources/read ui://views/my-view.html /mcp 200`). **Contudo, a interface gráfica não aparecia na conversa**, mantendo-se como um bloco colapsado de texto no chat.

A investigação evidenciou que clientes desktop operam sob restrições de **Content Security Policy (CSP)** severas dentro de contêineres de iframe em sandbox, impedindo o carregamento de scripts dinâmicos fragmentados que tentam ser buscados do `localhost` em tempo de execução.

---

## 2. Alternativas Avaliadas

### Alternativa A: Manter o Modo de Desenvolvimento Dinâmico (`mcp-use dev`)
* **Mecanismo:** O Vite serve os componentes React compilados dinamicamente em múltiplos arquivos `.js` via HTTP sob demanda com *Hot Module Replacement (HMR)*.
* **Vantagens:** Atualizações instantâneas de CSS/layout durante a edição local no navegador.
* **Desvantagens:** O iframe sandboxed do Claude Desktop bloqueia a execução de scripts externos por violação de segurança/CSP, degradando a interface visual para um retorno de texto simples. Inviabiliza a demonstração interativa no cliente desktop.

### Alternativa B: Empacotamento Monolítico Inline com Bundler Externo (Abordagem da PoC)
* **Mecanismo:** Utilização de `vite-plugin-singlefile` configurado manualmente em pipeline separado de build para gerar um arquivo HTML monolítico, lido manualmente pelo servidor.
* **Vantagens:** Gera HTML com código embutido.
* **Desvantagens:** Reintroduz complexidade acidental (configurações manuais de Vite, caminhos estáticos de leitura em disco e múltiplos servidores de assets).

### Alternativa C: Empacotamento Inline Nativo do Meta-Framework (`mcp-use build --inline` + `mcp-use start`) *(Proposta Adotada)*
* **Mecanismo:** Utilização da flag nativa `--inline` provida pelo compilador do `mcp-use`. O pipeline processa a árvore de componentes React, estilos CSS e ícones, injetando todo o bundle diretamente dentro do recurso de protocolo (`ui://views/<nome>.html`).
* **Vantagens:**
  1. **Autocontenção Total:** O HTML entregue ao cliente já contém 100% dos scripts e estilos embutidos em tags `<script>` e `<style>`, sem nenhuma requisição externa de rede.
  2. **Compatibilidade Plena com Sandbox:** Elimina violações de CSP no Claude Desktop e em outros clientes restritivos.
  3. **Simplicidade de Governança:** Dispensa scripts complexos externos; a compilação é determinística e realizada em ~3 segundos pelo compilador oficial do framework.
* **Desvantagens:** Exige a execução do build antes de testar novas alterações visuais no Claude Desktop (ausência de HMR dinâmico no cliente desktop).

---

## 3. Decisão e Evidências Empíricas

Adotar a **Alternativa C**: Configurar o processo oficial de build e execução de produção do servidor [`tcc-server`](file:///c:/Projetos/react/mcp-tcc/tcc-server) com empacotamento em linha:

```json
"scripts": {
  "build": "mcp-use build --inline",
  "dev": "mcp-use dev",
  "start": "mcp-use start",
  "serve": "mcp-use build --inline && mcp-use start"
}
```

### Evidência Empírica de Validação:
Após a execução do build com a flag `--inline` e a inicialização via `mcp-use start`, a execução da ferramenta `show-app` no Claude Desktop renderizou **imediatamente e com fidelidade total** a aplicação MCP interativa no corpo da conversa (tema escuro, renderização de tipografia e botões com comunicação bidirecional ativos).

---

## 4. Consequências e Rastreabilidade

* **Para o Ciclo de Desenvolvimento:**
  - **Fase de Desenho de Telas:** O desenvolvedor pode utilizar `npm run dev` com o **MCP Inspector** no navegador para desfrutar de Hot Reload rápido.
  - **Fase de Validação e Testes com Claude:** O desenvolvedor executa `npm run serve`, garantindo que o Claude Desktop receba os recursos autocontidos.
* **Para a Monografia do TCC:**
  - O **Capítulo 3 (Metodologia e Arquitetura)** documentará a análise de Content Security Policy (CSP) em clientes desktop, demonstrando que interfaces em sandbox exigem artefatos *self-contained* para prevenir vulnerabilidades de injeção e bloqueios de origem cruzada.
* **Evidências no Repositório:**
  - Configuração no projeto: [`tcc-server/package.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/package.json)
  - Registro de Decisões: [`docs/decisoes/registro-decisoes.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/registro-decisoes.md)
