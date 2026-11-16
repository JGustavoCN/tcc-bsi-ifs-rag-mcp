# L-006 — Levantamento Estrutural do Formulário Oficial da CRE/IFS

**Status:** ✅ Concluído  
**Data:** Agosto–Setembro de 2026  
**Documento Original Analisado:** [`docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf)

---

## 1. Propósito do Levantamento

Analisar a anatomia, os campos obrigatórios e as rotinas de preenchimento do formulário oficial impresso da **Coordenadoria de Registro Escolar (CRE)** do IFS Campus Lagarto, determinando: (i) quais dados provêm nativamente da API do SUAP ([`L-001`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/mapeamento-endpoints-estudante.md)); (ii) quais constituem lacunas da API estudantil ([`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md)); e (iii) como consolidar o documento em formato digital auditável ([`D-021`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md)).

---

## 2. Anatomia do Formulário Original (`REQUERIMENTO_CRE_OFICIAL.pdf` — 2 Páginas)

1. **Página 1 (Frente):**
   - Cabeçalho ministerial institucional (MEC / SETEC / IFS);
   - Identificação civil e acadêmica do requerente (nome, matrícula, curso, CPF, telefone, e-mail);
   - Grade com **24 caixas de seleção** para modalidades de requerimento acadêmico;
   - Campo resumido de especificação ("duas linhas");
   - Assinaturas e **canhoto destacável** para protocolo físico SIPAC.
2. **Página 2 (Verso):**
   - Cabeçalho de data e carimbo;
   - **18 linhas pautadas** horizontais para preenchimento manuscrito da *Exposição de Motivos*;
   - **3 quadros de despacho interno** da CRE/Coordenação e recibo de entrega.

---

## 3. Mapeamento SUAP vs. Lacunas e Evolução para Folha Única A4

| Bloco do Formulário CRE | Origem no Protótipo MCP | Observação Normativa e Arquitetural |
| :--- | :--- | :--- |
| **Identificação Discente** | Nativa via `obter-dados-discente` (`L-001`, `D-012`) | Matrícula, nome completo, curso, campus, e-mail institucional e CPF mascarado; **`celular`** permanece lacunar (`null` $\to$ `[Não consta na API SUAP]`, preenchimento opcional, `D-013`). |
| **Modalidade e Amparo Legal** | Selecionado e fundamentado via ROD (`D-016`, `D-029`) | Enquadramento em *Trancamento Total/Parcial* (Arts. 24–28) ou *Exame de Proficiência* (Arts. 39–41), evitando erros de marcação observados na entrevista [`L-009`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-009-entrevista-coordenacao-bsi-cre.md). |
| **Exposição de Motivos** | Redigida em 1ª pessoa do discente (`D-036`) | Substitui as 18 linhas pautadas por texto circunstanciado e revisado em fluxo HITL (`RF-08`). |
| **Auditoria e Despacho CRE** | Painel de critérios ROD + despacho físico/SIPAC (`D-013`, `D-021`) | Inclui confirmação binária da CRE no SIPAC (`Regularidade Disciplinar no SIPAC (Art. 141): SIM / NÃO`), deliberação (`DEFERIDO / INDEFERIDO`) e 2 linhas pautadas para observações/motivo da recusa. |

A evolução completa da PoC consolidou as 2 páginas históricas na **Folha Única A4 Digital** (`D-021`), eliminando o picote de canhoto e a duplicação Frente/Verso, com exportação WYSIWYG sincronizada em [`A4PaperDocument.tsx`](file:///c:/Projetos/react/mcp-tcc/tcc-server/views/painel-auditoria/components/A4PaperDocument.tsx) e [`requerimentoPdfGenerator.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/pdf/requerimentoPdfGenerator.ts).

---

## 4. Artefatos Associados e Rastreabilidade

- **Arquivo institucional original:** [`REQUERIMENTO_CRE_OFICIAL.pdf`](file:///c:/Projetos/react/mcp-tcc/docs/institucional/formularios/REQUERIMENTO_CRE_OFICIAL.pdf)
- **Modelagem estrutural e PoC:** [`docs/arquitetura/spec-poc-tcc.md`](file:///c:/Projetos/react/mcp-tcc/docs/arquitetura/spec-poc-tcc.md#L80-L111) (Seção 3) e [`legacy/antigo-mcp-suap/archive/debug_pdf.py`](file:///c:/Projetos/react/mcp-tcc/legacy/antigo-mcp-suap/archive/debug_pdf.py)
- **Requisitos e ADRs vinculados:** [`RF-04`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md#L115), [`RF-05`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md#L116), [`RF-07`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md#L118), [`RNF-02`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/levantamento-de-requisitos.md#L168), [`D-007`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-007-estrategia-disponibilizacao-e-download-pdf.md), [`D-013`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md), [`D-021`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-021-definicao-formato-documental-pdf-1-vs-2-paginas.md) e [`D-036`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-036-unificacao-perspectiva-discente-minuta-requerimento.md).
