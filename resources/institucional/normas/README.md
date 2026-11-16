# Normas e Regulamentos Institucionais (IFS)

> **Projeto:** Assistente Acadêmico Inteligente com MCP e SUAP  
> **Repositório:** `mcp-tcc`  
> **Finalidade:** Repositório oficial dos atos normativos do Conselho Superior do Instituto Federal de Sergipe (CS/IFS) que fundamentam as regras acadêmicas do protótipo e do Trabalho de Conclusão de Curso (TCC).  
> **Decisão Arquitetural Vinculada:** [D-029 — Atualização Normativa do ROD por Resoluções Modificativas](../../decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md)

---

## 1. Visão Geral do Acervo Normativo

Todas as regras operacionais codificadas no servidor MCP ([`tcc-server/src/data/rodRegras.json`](../../../tcc-server/src/data/rodRegras.json)) derivam do **Regulamento da Organização Didática (ROD)** aprovado em 2016 e de suas resoluções modificativas promulgadas pelo Conselho Superior do IFS.

Para assegurar **rastreabilidade jurídica estrita** e evitar premissas tácitas ("dado mágico zero"), os arquivos abaixo estão padronizados em um único nível e constituem as fontes primárias oficiais do projeto:

| Arquivo PDF | Norma Oficial | Data | Ementa Resumida | Dispositivos do ROD Afetados |
|---|---|:---:|---|---|
| [`ROD-Resolucao-35-2016-CS-IFS.pdf`](ROD-Resolucao-35-2016-CS-IFS.pdf) | **Resolução nº 35/2016/CS/IFS** | 24/10/2016 | Aprova a reformulação do Regulamento da Organização Didática (ROD). | **Texto Base** (Arts. 1º a 183) |
| [`Resolucao-43-2017-CS-IFS-altera-arts-75-77.pdf`](Resolucao-43-2017-CS-IFS-altera-arts-75-77.pdf) | **Resolução nº 43/2017/CS/IFS** | 26/09/2017 | Altera *ad referendum* o Art. 75 e inciso V do Art. 77 do ROD. | Arts. 75 (Prova Final) e 77, V (Conselho de Classe em Cursos Técnicos) |
| [`Resolucao-23-2019-CS-IFS-altera-art-39-item-d.pdf`](Resolucao-23-2019-CS-IFS-altera-art-39-item-d.pdf) | **Resolução nº 23/2019/CS/IFS** | 21/10/2019 | Altera o Art. 39, item 'd' do ROD. | Art. 39, I, alínea 'd' (Tramitação do pedido na CRE para Colegiado/Subcomissão) |
| [`Resolucao-42-2019-CS-IFS-altera-art-41-validade-estudos.pdf`](Resolucao-42-2019-CS-IFS-altera-art-41-validade-estudos.pdf) | **Resolução nº 42/2019/CS/IFS** | 23/12/2019 | Altera o Art. 41 do ROD (prazo de estudos anteriores). | Art. 41 (Amplia validade de estudos anteriores de 5 para **10 anos**) |
| [`Resolucao-67-2021-CS-IFS-altera-art-39-proficiencia.pdf`](Resolucao-67-2021-CS-IFS-altera-art-39-proficiencia.pdf) | **Resolução nº 67/2021/CS/IFS** | 29/10/2021 | Altera o Art. 39 do ROD e revoga dispositivo de frequência. | Art. 39, I, alínea 'e' (Banca de **dois professores**) e **REVOGAÇÃO** da alínea 's' |

---

## 2. Detalhamento e Impacto nas Regras do TCC

### 2.1. Regulamento da Organização Didática — ROD Base (Resolução nº 35/2016)
- **Arquivo:** [`ROD-Resolucao-35-2016-CS-IFS.pdf`](ROD-Resolucao-35-2016-CS-IFS.pdf)
- **Papel no Sistema:** Define a estrutura central de trancamento de matrícula (Arts. 24 a 28) e de aproveitamento de estudos/proficiência (Arts. 36 a 41).
- **Regras Mapeadas no JSON:** Fornece a redação literal e a parametrização para as regras `ROD-TRANC-01` a `ROD-TRANC-10` e a base de `ROD-PROF-01` a `ROD-PROF-09`.

### 2.2. Tramitação de Requerimento de Aproveitamento (Resolução nº 23/2019)
- **Arquivo:** [`Resolucao-23-2019-CS-IFS-altera-art-39-item-d.pdf`](Resolucao-23-2019-CS-IFS-altera-art-39-item-d.pdf)
- **Dispositivo Alterado:** Art. 39, I, item 'd'.
- **Redação Vigente:** Estabelece que o requerimento deve ser protocolado na CRE com justificativa e documentos comprobatórios, sendo remetido à Coordenação de Curso e, subsequentemente, ao Colegiado do Curso (para cursos superiores de graduação como BSI) ou a uma subcomissão permanente (cursos subsequentes).
- **Impacto no TCC:** Fundamenta o fluxo documental das minutas geradas pela ferramenta `gerar-requerimento`, que direciona os pedidos de proficiência ao Colegiado de Sistemas de Informação.

### 2.3. Ampliação do Prazo de Estudos Anteriores (Resolução nº 42/2019)
- **Arquivo:** [`Resolucao-42-2019-CS-IFS-altera-art-41-validade-estudos.pdf`](Resolucao-42-2019-CS-IFS-altera-art-41-validade-estudos.pdf)
- **Dispositivo Alterado:** Art. 41.
- **Redação Vigente:** Estipula que os estudos cursados anteriormente têm validade de **até 10 (dez) anos** a contar da data de conclusão do componente curricular pleiteado (o texto de 2016 estipulava 5 anos).
- **Impacto no TCC ([D-029](../../decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md)):** A regra `ROD-PROF-09` no arquivo `rodRegras.json` deve operar com o parâmetro `validade_maxima_estudos_anos: 10`, tornando deferível o caso sintético `PROF-03` (estudos de 6 anos atrás).

### 2.4. Composição da Banca e Revogação da Frequência (Resolução nº 67/2021)
- **Arquivo:** [`Resolucao-67-2021-CS-IFS-altera-art-39-proficiencia.pdf`](Resolucao-67-2021-CS-IFS-altera-art-39-proficiencia.pdf)
- **Dispositivos Alterados:**
  - Art. 39, I, item 'e': A banca examinadora para avaliação extraordinária de conhecimentos deve ser composta por **dois professores**, presidida pelo titular da disciplina (a redação de 2016 era genérica).
  - Art. 2º da Resolução: **Revoga formalmente a alínea 's' do inciso I do Art. 39** (que exigia frequência obrigatória de 75% na disciplina pleiteada até o momento do exame).
- **Impacto no TCC ([D-029](../../decisoes/D-029-atualizacao-normativa-rod-resolucoes-modificativas.md)):**
  - Atualização da regra `ROD-PROF-05` (`ROD_ART_39_BANCA_EXAMINADORA`);
  - Desativação da regra `ROD-PROF-07` (`ROD_ART_39_FREQUENCIA_DISCIPLINA_PLEITEADA`), marcada como revogada para que o assistente acadêmico não indefira indevidamente solicitações de discentes ausentes às aulas da matéria pleiteada.

### 2.5. Prova Final e Conselho de Classe (Resolução nº 43/2017)
- **Arquivo:** [`Resolucao-43-2017-CS-IFS-altera-arts-75-77.pdf`](Resolucao-43-2017-CS-IFS-altera-arts-75-77.pdf)
- **Dispositivos Alterados:** Arts. 75 e 77, V.
- **Contexto:** Regula critérios de prova final e deliberação de conselho de classe especificamente para cursos técnicos na forma integrada.
- **Impacto no TCC:** Não afeta os módulos de trancamento e proficiência do curso de Bacharelado em Sistemas de Informação (BSI), sendo mantida neste acervo para fins de integridade documental do ROD.
