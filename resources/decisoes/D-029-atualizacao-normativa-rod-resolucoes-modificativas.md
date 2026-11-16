# D-029 — Interpretação Normativa do ROD e Atualização por Resoluções Modificativas (CS/IFS 42/2019, 67/2021 e Art. 25, §1º)

**Status:** ✅ Adotada  
**Data:** 26 de Outubro de 2026  
**Autores:** Discente Pesquisador e Orientador Técnico  
**Componentes Afetados:** `tcc-server/src/data/rodRegras.json`, `tcc-server/index.ts`, `docs/metodologia/catalogo-casos-sinteticos-tcd.md`, `docs/metodologia/rubrica-operacional-tcd.md`

---

## 1. Contexto do Problema

O Regulamento da Organização Didática (ROD) do IFS foi instituído originariamente pela Resolução nº 35/2016/CS/IFS. Contudo, ao longo dos anos, o Conselho Superior do IFS promulgou resoluções modificativas pontuais que alteraram dispositivos cruciais:
1. **Resolução CS/IFS nº 42/2019:** Alterou o Art. 41 do ROD, ampliando de **5 anos** para **10 anos** o prazo de validade temporal de disciplinas cursadas anteriormente para fins de aproveitamento por equivalência;
2. **Resolução CS/IFS nº 67/2021:**
   - Deu nova redação ao Art. 39, I, alínea "e", fixando a banca examinadora do exame de proficiência com **dois professores**, presidida pelo docente titular da turma/disciplina;
   - **Revogou expressamente** a alínea "s" do Art. 39, I, que obrigava o estudante a "frequentar às aulas regularmente até tomar ciência do resultado do processo";
3. **Resolução CS/IFS nº 23/2019:** Alterou a alínea "d" do Art. 39, I, tratando dos procedimentos de encaminhamento de programas de disciplina.

Na auditoria do arquivo `tcc-server/src/data/rodRegras.json`, constatou-se que a base do protótipo ainda refletia o texto defasado da Resolução nº 35/2016 original:
- A regra `ROD-PROF-09` ainda exigia prazo de até 5 anos para equivalência;
- A regra `ROD-PROF-07` mantinha a alínea "s" como se fosse obrigação legal ativa;
- A regra `ROD-TRANC-03` e o handler em `tcc-server/index.ts` interpretavam o Art. 25, §1º ("O trancamento será concedido no período máximo de um ano") como se houvesse um teto cumulativo de dois semestres ao longo de todo o curso, calculando `trancamentos_anteriores < 2`, sem base textual expressa na norma local.

---

## 2. Alternativas Avaliadas

### Alternativa 1: Manter a base literal da Resolução nº 35/2016 pura (Rejeitada)
- **Prós:** Evita atualizar arquivos JSON já existentes.
- **Contras:** Gera erro de validade jurídica perante a banca examinadora do IFS. Minutas que citem a alínea "s" (revogada) ou exijam 5 anos (alterado para 10) cometem erro material normativo, comprometendo a Taxa de Conformidade do Documento (TCD).

### Alternativa 2: Atualização Formal da Base Normativa com Atos Modificativos e Interpretação Operacional Literal (Adotada)
- **Prós:**
  1. Alinha a base `rodRegras.json` rigorosamente com a legislação vigente do IFS;
  2. Elimina alíneas revogadas e ajusta prazos modificados;
  3. Adota a interpretação operacional literal para o Art. 25, §1º: cada concessão de trancamento total tem a duração máxima de **até 1 ano (12 meses)**. Casos que peçam 12 meses são tempestivos e elegíveis quanto à duração; casos que peçam 18 meses extrapolam o limite da concessão;
  4. Garante que os gabaritos do catálogo de casos sintéticos e a rubrica TCD v0.3 reflitam o direito positivo institucional.
- **Contras:** Exige atualização do JSON e ajuste nos predicados lógicos do servidor.

---

## 3. Decisão Adotada

Adotou-se a **Alternativa 2**:
1. **Atualizar `tcc-server/src/data/rodRegras.json`:**
   - `ROD-PROF-09` (Art. 41): Atualizado para 10 anos, conforme Res. 42/2019/CS/IFS;
   - `ROD-PROF-05` (Art. 39, I, 'e'): Atualizado para banca com dois professores, conforme Res. 67/2021/CS/IFS;
   - `ROD-PROF-07` (Art. 39, I, 's'): Removido como requisito ativo e anotado formalmente como revogado pelo Art. 2º da Res. 67/2021;
2. **Interpretação do Art. 25, §1º do ROD:**
   - Fixado operacionalmente que a norma estabelece a duração máxima de **até um ano por concessão** de trancamento total;
   - A contagem de pedidos prévios não pode ser usada para vetar automaticamente uma concessão sem haver ato decisório institucional de indeferimento registrado no prontuário;
   - Enviar consulta formal de confirmação ao orientador/coordenação para registro acadêmico em paralelo.

---

## 4. Impacto Metodológico no TCC

- **Reprodutibilidade:** Elimina divergências entre o gabarito normativo do catálogo (`catalogo-casos-sinteticos-tcd.md`) e o conhecimento operacional do servidor (`rodRegras.json`);
- **Validade do Oráculo:** O padrão de referência da pesquisa passa a operar estritamente sob o arcabouço jurídico vigente no IFS, blindando o trabalho contra questionamentos regimentais da banca.

---

## 5. Evidências e Referências

- [Resolução CS/IFS nº 35/2016](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/ROD-Resolucao-35-2016-CS-IFS.pdf) (Aprova reformulação do ROD);
- [Resolução CS/IFS nº 42/2019](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-42-2019-CS-IFS-altera-art-41-validade-estudos.pdf) (Altera Art. 41 do ROD para 10 anos);
- [Resolução CS/IFS nº 67/2021](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-67-2021-CS-IFS-altera-art-39-proficiencia.pdf) (Altera Art. 39, I, 'e' e revoga Art. 39, I, 's');
- [Resolução CS/IFS nº 23/2019](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/Resolucao-23-2019-CS-IFS-altera-art-39-item-d.pdf) (Altera Art. 39, I, 'd');
- [Acervo Normativo Oficial](file:///c:/Projetos/react/mcp-tcc/docs/institucional/normas/README.md);
- Catálogo de Casos Sintéticos: [`catalogo-casos-sinteticos-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/catalogo-casos-sinteticos-tcd.md) (Seção 2);
- Rubrica Operacional TCD v0.5 (calibrada na v0.4): [`rubrica-operacional-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/rubrica-operacional-tcd.md) (Seção 2).
