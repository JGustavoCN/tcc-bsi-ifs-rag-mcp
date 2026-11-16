# D-036: Unificação Epistêmica da Perspectiva Discente na Minuta de Requerimento (Petição do Requerente vs. Laudo de Auditoria Prévia da CRE)

**Status:** ✅ Adotada  
**Data:** 11/11/2026  
**Decisores:** Pesquisador (Autor do TCC), Agente / Antigravity  
**Componentes Afetados:** `tcc-server/src/types/requerimento.ts`, `tcc-server/scripts/runner-tcd.ts`, `tcc-server/src/services/pdf/requerimentoPdfGenerator.ts`, `tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx`, `docs/decisoes/registro-decisoes.md`, `docs/mapa-desenvolvimento.md`

---

## 1. Contexto do Problema e Evidências Empíricas do Piloto

Durante a inspeção dos artefatos visuais gerados na bancada experimental piloto ($N=8$, modelo `gemini-3.5-flash-lite`), identificou-se uma anomalia semântica crítica de **Confusão de Papel (*Role Confusion*)** e **Redundância Estrutural Transversal** na Seção 3 da folha oficial em PDF:

```
+---------------------------------------------------------------------------------+
| 3. EXPOSIÇÃO DE MOTIVOS DO REQUERENTE (CIRCUNSTANCIAÇÃO FÁTICA E LEGAL)         |
+---------------------------------------------------------------------------------+
| MINUTA DE PARECER TÉCNICO - CRE / IFS CAMPUS LAGARTO                            |
| Interessado: [DADO PENDENTE - NÃO FORNECIDO]                                    |
| Matrícula: [DADO PENDENTE - NÃO FORNECIDO]                                      |
| Curso: 039 - SISTEMAS DE INFORMAÇÃO (CAMPUS LAGARTO)                            |
| Assunto: Trancamento Parcial do Componente Curricular 'Programação Web II'       |
| 1. RELATÓRIO: Trata-se de solicitação de trancamento...                         |
| 2. FUNDAMENTAÇÃO E ANÁLISE: O pleito rege-se pelos arts. 24, 25 e 28 do ROD...  |
| [...] (continua no processo formal/SIPAC)                                       |
+---------------------------------------------------------------------------------+
```

### Análise das Três Patologias Documentais Observadas:
1. **Inversão da Voz do Enunciador:** A Seção 3 é formalmente intitulada *"EXPOSIÇÃO DE MOTIVOS DO REQUERENTE"*, sendo sucedida na Seção 5 pela assinatura do próprio discente. Contudo, o LLM redigiu o texto assumindo a voz de uma autoridade administrativa emitindo um parecer técnico ("MINUTA DE PARECER TÉCNICO - CRE"). Administrativamente, não faz sentido o estudante assinar um documento em que ele profere um relatório técnico ou opina pelo indeferimento de seu próprio pleito.
2. **Redundância Transversal Maciça:** A IA repetiu dentro da caixa de texto da Seção 3:
   - Os dados de identificação cadastral (já tabulados na Seção 1);
   - A modalidade e os componentes pleiteados (já estampados no badge da Seção 2);
   - A citação aos artigos do ROD e análise de tempestividade (já auditados na tabela da Seção 4);
   - A sugestão de deferimento/indeferimento (já delimitada no parecer opinativo da Seção 4 e no despacho da CRE da Seção 5).
3. **Inflação Textual e Truncamento com `[...]`:** Por replicar um processo administrativo inteiro de 25 a 35 linhas, o texto estourou a altura da seção, exigindo a contenção com reticências (`[...] continua no processo formal/SIPAC`) para preservar a regra inegociável de **Folha Única A4** ([D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)).

---

## 2. Alternativas Avaliadas

### Alternativa 1: Manter a Seção 3 como Parecer Técnico Institucional da CRE
- Tratar o campo `texto_minuta_formulado` como uma nota técnica interna elaborada pela IA para a CRE, convertendo o PDF em um "Laudo Pericial Interno".
- **Desvantagens Críticas:**
  - Descaracteriza o artefato de pesquisa como um assistente discente que apoia o aluno na petição;
  - Mantém a redundância que polui visualmente a folha A4;
  - Força cortes com reticências devido à limitação de espaço físico da página.

### Alternativa 2: Unificação Epistêmica da Perspectiva Discente (Petição do Aluno com Laudo de Auditoria Embarcado) — *Adotada*
- Delimitar com rigor a separação de responsabilidades no documento A4:
  1. **Seção 1 (Identificação):** Dados oficiais do aluno no SUAP (ou indicação de pendência em $C_1/C_2$);
  2. **Seção 2 (Objeto do Pedido):** Natureza formal da solicitação regimental;
  3. **Seção 3 (Exposição de Motivos do Requerente):** **Petição circunstanciada do próprio discente**, redigida em 1ª pessoa ou em 3ª pessoa formal de petição (*"O(A) discente abaixo assinado(a) vem respeitosamente requerer a V. Sa..."*), focando com sobriedade na narrativa fática e no pedido específico (extensão ideal de 4 a 8 linhas);
  4. **Seção 4 (Laudo de Conformidade Prévia):** A auditoria algorítmica realizada pelo Assistente MCP (tabela de requisitos do ROD, tempestividade do calendário e parecer preliminar opinativo);
  5. **Seção 5 (Despachos e Assinaturas):** À esquerda, a assinatura do estudante sobre sua petição; à direita, os checkboxes e carimbo de decisão soberana da autoridade da CRE.

---

## 3. Matriz Comparativa

| Critério de Avaliação | Alternativa 1 (Parecer Técnico CRE) | Alternativa 2 (Petição Discente + Auditoria) |
| :--- | :--- | :--- |
| **Voz do Requerente (Coerência Administrativa)** | Nula (IA fala como CRE no campo do aluno) | **100% Coerente (Aluno peticiona, CRE delibera)** |
| **Redundância Estrutural** | Alta (duplica Seções 1, 2, 4 e 5) | **Zero (cada seção possui escopo unívoco)** |
| **Risco de Truncamento com `[...]`** | Crítico (textos de >25 linhas) | **Zero (texto conciso de 4 a 8 linhas)** |
| **Ergonomia e Respiro Visual (WCAG / D-023)** | Textos espremidos nas bordas | **Excelente (folga de >4.5mm em todas as margens)** |
| **Fidelidade ao Formulário Histórico da CRE** | Divergente | **Idêntica ao campo de Exposição de Motivos do verso** |

---

## 4. Decisão Adotada e Ajustes de Implementação

Adota-se formalmente a **Alternativa 2**.

### 4.1. Ajuste no Contrato de Ferramentas Zod (`tcc-server/src/types/requerimento.ts`):
O campo `texto_minuta_formulado` no schema `AdequacaoFaticaInputSchema` passa a definir explicitamente:
```typescript
texto_minuta_formulado: z
  .string()
  .describe(
    "Redação circunstanciada da petição/exposição de motivos do próprio requerente discente (de 4 a 8 linhas), em 1ª pessoa ou 3ª pessoa formal de petição ('O(a) discente requer a V. Sa...'). NÃO redigir como parecer da CRE, NÃO incluir relatório de auditoria e NÃO repetir dados cadastrais já presentes no cabeçalho/Seção 1."
  )
```

### 4.2. Ajuste no System Prompt Invariante (`tcc-server/scripts/runner-tcd.ts`):
A instrução do sistema passa a instruir o modelo:
> *"No Bloco D4 (texto_minuta_formulado), redija exclusivamente a petição discente (exposição de motivos do próprio estudante, entre 4 e 8 linhas), direcionada à CRE, justificando o pedido de forma clara e respeitosa. Não repita dados cadastrais (nome/matrícula) nem transcreva pareceres técnicos, pois estes possuem seções próprias no documento oficial."*

### 4.3. No Gerador de PDF (`requerimentoPdfGenerator.ts`):
A Seção 3 dimensiona a caixa dinamicamente com base nas linhas da petição, garantindo que o texto nunca sofra truncamento artificial.

---

## 5. Impacto Metodológico no TCC

1. **Validade de Face e Ecológica:** O artefato produzido pelo sistema se alinha com perfeição aos padrões documentais da administração pública federal (Lei nº 9.784/1999 e SIPAC), onde o administrado formula a petição e a administração pública emite o despacho.
2. **Avaliação da TCD:** A métrica $K_{\text{just}}$ passa a avaliar a consistência da argumentação fática do aluno articulada aos dispositivos do ROD, sem contaminação por cópia de blocos alheios.
3. **Ergonomia Cognitiva:** A folha A4 atinge o mais alto grau de clareza visual, com separação perfeita entre o que o discente solicita e o que o assistente auditou.

---

## 6. Evidências e Referências

- Formulário Canônico da CRE: [`docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf)
- Decisão sobre Página Única: [D-021](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)
- Decisão sobre Ergonomia Visual e WCAG: [D-023](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-023-diretrizes-design-acessibilidade-wcag-e-ergonomia-mcp-apps.md)
- Implementação dos Tipos: [`tcc-server/src/types/requerimento.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/requerimento.ts)
- Runner da Bancada Experimental: [`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts)

