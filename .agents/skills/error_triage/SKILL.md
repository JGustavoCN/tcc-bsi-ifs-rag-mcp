---
name: Triagem de Erros
description: Diretrizes para diagnosticar e resolver erros de compilação em LaTeX, separando problemas de template (core) de problemas de conteúdo (usuário).
---

# Triagem de Erros (Template vs. Conteúdo)

## Objective

Diagnosticar a origem de qualquer erro de compilação do LaTeX e adotar a estratégia de correção correta antes de modificar o código, preservando a integridade da arquitetura ABNT.

## Workflow de Diagnóstico

1. **Triagem Automática Rápida:**
   - Execute `node scripts/check.js --json` (ou `make check`) para inspecionar erros sem consumir contexto excessivo com logs longos.
   - O comando retorna:
     - `compilationErrors`: Erros fatais com linhas exatas.
     - `layoutAudit`: Represamento de tabelas (`floatDrifts`), proporção de figuras (`figureAspectIssues`) e validação de `config.tex` (`preambleIssues`).
     - `layoutIssues`: Avisos de espaçamento gigante (`Underfull \vbox`) e vazamento de margem (`Overfull \hbox`).
     - `missingReferences` / `missingCitations`: Chaves quebradas.

2. **Diagnóstico e Represamento de Flutuadores (Tabelas e Figuras):**
   - *Sintoma:* `floatDrifts` no JSON ou tabelas acumuladas no final de capítulos.
   - *Ação:* Inserir `\FloatBarrier` ou `\clearpage` antes da seção subsequente e usar `[!htbp]`.
   - *Inspeção Visual Rápida:* Execute `node scripts/preview_page.js <pagina>` e utilize `view_file` para ver a página renderizada em PNG.
   - *Diretriz Completa:* Consulte `resources/guias/guia-melhorias-template-e-diagnostico-pdf.md`.

3. **Erro de Template (Core):**
   - *Sintoma:* Falhas em pacotes, conflitos de dependências ou problemas nas macros (ex: `abntex2`, `config.tex`).
   - *Ação:* Corrigir na raiz da arquitetura para melhorar o template globalmente, mediante permissão do usuário.

4. **Erro de Conteúdo (Usuário):**
   - *Sintoma:* Erros de sintaxe introduzidos nos capítulos (ex: `\cite` mal formatado, chaves não fechadas).
   - *Ação:* Corrigir pontualmente o arquivo `.tex` correspondente dentro de `src/capitulos/`, sem tocar no template base.
