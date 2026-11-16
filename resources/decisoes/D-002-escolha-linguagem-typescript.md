# D-002 — Escolha da Linguagem de Implementação: TypeScript (Node.js) vs. Python vs. Go

**Status:** ✅ Adotada  
**Data Original:** Agosto de 2026 | **Atualização/Consolidação:** Outubro de 2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** `legacy/antigo-mcp-suap/`, `legacy/poc-mcp-server/`, `tcc-server/`

---

## 1. Contexto do Problema

Após a decisão de adotar a especificação de interfaces ricas MCP Apps (SEP-1865) e a geração fidedigna de formulários em PDF, tornou-se imperativo definir uma linguagem e um ecossistema tecnológico capaz de suportar quatro requisitos fundamentais e concorrentes:
1. Renderização de interfaces interativas no cliente hospedeiro (HTML/CSS/React);
2. Manipulação e compilação de documentos oficiais em PDF (formulário da CRE);
3. Validação estrita de contratos de dados e esquemas de ferramentas (*Standard Schema* / Zod / Pydantic);
4. Baixa latência e facilidade de integração em ambiente de desktop local.

---

## 2. Alternativas Avaliadas

| Critério Técnico | Alternativa A: Go | Alternativa B: Python | Alternativa C: TypeScript (Node.js) *(Adotada)* |
| :--- | :--- | :--- | :--- |
| **Latência Média por Chamada** | ~0,85 ms | ~26,45 ms | ~10,66 ms |
| **Throughput Estimado** | > 1.600 RPS | ~290 RPS | ~550 RPS |
| **Suporte Oficial a MCP Apps (UI)** | Experimental / Inexistente | Indireto / Ponte web externa | **Nativo Tier 1 (`@modelcontextprotocol/ext-apps`)** |
| **Manipulação de PDF (Formulário CRE)** | Limitada | Boa (`reportlab` / `pypdf`) | **Excelente (`pdf-lib` / `@cantoo/pdf-lib` / `jspdf`)** |
| **Validação Estrita de Esquemas** | Struct Tags | Pydantic | **Zod (padrão oficial Standard Schema do MCP)** |
| **Unificação da Stack Frontend/Backend** | Duas linguagens (Go + JS) | Duas linguagens (Py + JS) | **Ecossistema Único (TypeScript de ponta a ponta)** |

---

## 3. Decisão Adotada

Adotou-se **TypeScript (Node.js)** como a linguagem oficial de implementação do servidor MCP (`tcc-server`):
1. **Ecossistema Unificado:** Elimina a necessidade de manter uma ponte entre backend Python e frontend React, permitindo compartilhar interfaces, tipos Zod e componentes no mesmo projeto;
2. **Suporte Nativo a MCP Apps:** O SDK oficial do Model Context Protocol e o framework `mcp-use v2` oferecem suporte de primeira classe (Tier 1) para empacotamento de Views React inline;
3. **Robustez na Geração Documental:** Bibliotecas puramente JavaScript como `pdf-lib` e `jspdf` permitem manipular e renderizar formulários sem dependência de binários compilados em C/C++ ou interpretadores externos.

---

## 4. Impacto Metodológico no TCC

- **Redução da Complexidade Acidental:** Menor número de dependências de ambiente para instalação pelo avaliador ou pela banca examinadora (basta `npm install` e `npm run build`);
- **Rigor na Tipagem:** O uso de TypeScript combinado com Zod garante rastreabilidade estrita dos contratos de dados entre a API SUAP, as regras do ROD e as ferramentas MCP.

---

## 5. Evidências e Referências

- Benchmark e Comparativo Técnico: [`docs/levantamentos/L-004-estado-da-arte-mcp.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-004-estado-da-arte-mcp.md);
- PoC Python arquivada: `legacy/antigo-mcp-suap/`;
- Servidor baseline em TS: `legacy/poc-mcp-server/`;
- Servidor definitivo do TCC: `tcc-server/`.

