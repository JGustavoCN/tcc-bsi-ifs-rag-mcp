# D-021: Definição do Formato Documental do Requerimento Acadêmico (Folha Única A4 vs. Modelo Histórico de 2 Páginas)

**Status:** ✅ Adotada  
**Data:** 23/09/2026  
**Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `tcc-server/src/types/requerimento.ts`, `tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx`, `tcc-server/views/painel-auditoria/components/A4VersoDocument.tsx`, `tcc-server/index.ts`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema

O Trabalho de Conclusão de Curso investiga a aplicação do **Model Context Protocol (MCP)** e **MCP Apps** para apoiar discentes do IFS (Campus Lagarto) na elaboração de requerimentos acadêmicos (Trancamento e Proficiência) em estrita conformidade com o ROD (Resolução nº 35/2016/CS/IFS).

Historicamente, a Coordenadoria de Registro Escolar (CRE) utiliza um formulário impresso de **2 páginas** ([`REQUERIMENTO_CRE_OFICIAL.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf)), concebido para o atendimento físico presencial em balcão:
1. **Página 1 (Frente):** Cabeçalho ministerial, identificação civil e acadêmica, grade de 24 caixas de seleção, campo reduzido de especificação ("duas linhas"), assinaturas e canhoto destacável de protocolo SIPAC (cortado com tesoura pelo servidor da CRE).
2. **Página 2 (Verso):** Cabeçalho de data/carimbo, 18 linhas pautadas horizontais para preenchimento manual à caneta pelo estudante ("Exposição de Motivos"), 3 quadros de despacho interno da CRE e recibo de entrega.

### O Dilema Metodológico e Arquitetural:
No contexto de um **Assistente Acadêmico Inteligente**:
* O discente não preenche papéis à mão nem recorta canhotos com tesoura;
* O assistente recupera dados nativos do SUAP, audita o ROD e gera o texto formal fundamentado;
* A exibição de 2 páginas no chat do Claude Desktop introduz sobrecarga cognitiva (necessidade de alternar abas Frente/Verso) e gerou, nas versões preliminares, a duplicação desnecessária de textos entre a Frente e o Verso;
* Por outro lado, manter aderência estrita ao formulário de papel da CRE pode ser uma exigência institucional caso o discente ainda precise imprimir o PDF físico para protocolar no balcão presencial da CRE.

Faz-se necessário formalizar as alternativas de formato do documento gerado e da visualização visual no MCP App para deliberação com a orientação.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Emulação Fiel do Formulário Histórico Impresso da CRE (2 Páginas — Frente e Verso)
Nesta opção, o assistente preenche digitalmente o layout exato do formulário físico da CRE:
* **Frente:** Identificação do discente, marcação com `( X )` na caixa do pedido, petição resumida no campo "Especificação/Justificativa" e canhoto SIPAC;
* **Verso:** O texto completo e circunstanciado gerado pela IA preenche as linhas pautadas da "Exposição de Motivos", e os quadros de despacho da CRE ficam em branco para carimbo físico.
* **Prós:**
  - 100% de fidelidade ao documento impresso tradicional da CRE;
  - Se a CRE exigir o documento de papel original no balcão, ele já sai idêntico ao modelo que os servidores conhecem.
* **Contras:**
  - Experiência do usuário (UX) fragmentada na janela de chat do cliente MCP (obrigação de alternar abas Frente/Verso);
  - Presença de elementos anacrônicos para um sistema digital (canhoto de tesoura, linhas pautadas para manuscrito).

---

### Alternativa 2: Formulário Acadêmico Digital Consolidado em Página Única (1 Página A4)
Nesta opção, o formulário é reprojetado para o paradigma digital contemporâneo:
* Todas as informações essenciais cabem em **uma única folha A4 (794 × 1123 px)**:
  1. Cabeçalho Oficial do IFS e Campus Lagarto;
  2. Identificação Acadêmica do Discente (SUAP);
  3. Natureza da Solicitação (Trancamento de Curso / Trancamento de Disciplina / Proficiência);
  4. Exposição de Motivos e Fundamentação Normativa do ROD (texto formal gerado e justificado);
  5. Quadro de Conformidade Normativa (auditoria das regras checadas pelo assistente);
  6. Campos de Assinatura do Requerente e Despacho Administrativo da CRE/Coordenação.
* **Prós:**
  - **Experiência de Usuário (UX) Superior:** Visão holística e imediata do requerimento no Claude Desktop, sem necessidade de rolagem excessiva ou troca de abas;
  - **Eliminação Definitiva da Redundância:** Não existe risco de repetir textos entre frente e verso;
  - Documento mais moderno, objetivo e pronto para assinatura digital (Gov.br) ou upload no SIPAC;
  - Redução do bundle visual e facilidade de estilização responsiva.
* **Contras:**
  - Diferença visual em relação ao papel antigo da CRE (pode requerer validação com a coordenação de curso sobre a aceitação institucional).

---

### Alternativa 3: Abordagem Híbrida / Modelo Visual Unificado com Exportação Adaptada
* A visualização no MCP App dentro do chat adota o formato consolidado de **Página Única** para auditoria visual imediata pelo estudante;
* Para o download em PDF ([`pdfBuilderService.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/pdf/pdfBuilderService.ts)), o sistema pode injetar os dados sobre o template canônico de 2 páginas da CRE (`REQUERIMENTO_CRE_OFICIAL.pdf`) caso a impressão frente/verso seja exigida pelo campus.
* **Prós:**
  - Combina a melhor usabilidade no chat com a máxima segurança de conformidade física;
  - Atende tanto à banca acadêmica quanto à rotina do protocolo físico.
* **Contras:**
  - Manutenção de dois layouts (o componente React de página única e o gerador PDF sobreposto).

---

## 3. Matriz Comparativa das Alternativas

| Critério de Avaliação | Alternativa 1 (2 Páginas Históricas) | Alternativa 2 (Página Única Consolidada) | Alternativa 3 (Híbrida: Chat 1 Pág + PDF 2 Págs) |
| :--- | :--- | :--- | :--- |
| **Usabilidade no Chat MCP (UX)** | Baixa (exige alternar abas / scroll) | **Excelente (tudo visível de imediato)** | **Excelente na visualização** |
| **Eliminação de Redundância** | Média (exige dividir resumo e verso) | **Total (um único bloco de fundamentação)** | **Total no chat** |
| **Aderência ao Papel Tradicional** | **100% idêntico** | Parcial (mesmos dados, novo layout) | **100% no PDF baixado** |
| **Pronto para Assinatura Gov.br** | Complexo (2 páginas) | **Ideal (folha única)** | **Ideal no formato digital** |
| **Complexidade de Código** | Moderada | **Baixa e elegante** | Mais alta |

---

## 4. Decisão Adotada e Justificativa

Adotou-se formalmente a **Alternativa 2: Formulário Acadêmico Digital Consolidado em Página Única (Folha A4)**:
1. **Racional Científico e Prático:** No modelo de Assistente Acadêmico Inteligente, o discente e a banca examinadora necessitam de clareza, transparência e agilidade. A Folha Única A4 consolida todo o ciclo do requerimento:
   - Identificação discente (SUAP) com e-mail institucional oficial e indicação transparente de lacuna opcional de telefone (`[Não consta na API SUAP]` conforme [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md));
   - Solicitação regimental e amparo normativo (ROD);
   - Exposição de motivos fundamentada (texto formal gerado com apoio da IA);
   - Régua de Auditoria de Conformidade Acadêmica (critérios de aprovação no 1º período, carga horária remanescente, histórico e tempestividade);
   - Campo para assinatura do estudante (física ou via assinatura digital Gov.br) com termo declaratório de regularidade disciplinar e Quadro de Despacho Exclusivo da CRE contendo: (a) Confirmação binária `Regularidade Disciplinar no SIPAC (Art. 141): (   ) SIM - Regular   (   ) NÃO - Impedido`, (b) `Deliberação: (   ) DEFERIDO   (   ) INDEFERIDO` e (c) Espaço pautado para `Observações / Motivo da Recusa ou Ressalvas da CRE`.
2. **Eliminação de Redundâncias e Artefatos Analógicos:** Remove-se a duplicidade textual entre Frente e Verso e descartam-se elementos obsoletos de balcão (como picote de tesoura e linhas pautadas manuscritas).
3. **Ergonomia no MCP App:** O Claude Desktop renderiza a folha completa sem exigir a troca confusa de abas, garantindo fluidez total na experiência de uso.
4. **Tratamento da Justificativa:** A ferramenta recebe a exposição de razões fáticas relatada pelo discente e a integra formalmente aos dispositivos regimentais do ROD. Modelos adicionais de justificativa pré-configurada poderão ser avaliados futuramente sem afetar a arquitetura da folha única.
5. **Paridade Visual Estrita 1:1 e Matriz Soberana Única (WYSIWYG):** Para assegurar fidelidade absoluta e eliminar a duplicação de esforço entre a interface interativa ([`A4PaperDocument.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx)) e o PDF físico exportado:
   - **Matriz Soberana em React (Single Source of Truth):** O componente React passa a ser a única definição de layout, tipografia, bordas e cores do documento. Não há código paralelo em PDF desenhando linhas ou caixas na mão;
   - **Pipeline WYSIWYG (`html-to-image` + `jspdf`):** O documento físico em PDF é uma derivação em alta definição (`pixelRatio: 2`, equivalente a 300 DPI) capturada diretamente do nó DOM `.mcp-a4-page`, empacotada em proporções físicas A4 (210mm × 297mm);
   - **Eliminação Definitiva de Divergências:** Quaisquer melhorias na Folha A4 (como acentuação em português do Brasil, selos institucionais e espaçamentos) refletem instantaneamente no PDF baixado com 100% de paridade.

---

## 5. Referências e Evidências

- Componente Visual Soberano (MCP Apps): [`tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx)
- Pipeline de Exportação Homologado: `tcc-server/views/painel-auditoria/hooks/usePDFExport.ts` (baseado em `html-to-image` + `jspdf` conforme [D-020](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-020-selecao-e-governanca-stack-dependencias.md))
- Template Original da CRE: [`docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf)
- Monografia do TCC: [`docs/tcc/capitulos/01-introducao.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/01-introducao.tex) e [`docs/tcc/capitulos/03-metodologia.tex`](file:///c:/Projetos/react/mcp-tcc/docs/tcc/capitulos/03-metodologia.tex)
- Resolução nº 35/2016/CS/IFS (Regulamento da Organização Didática - ROD)
