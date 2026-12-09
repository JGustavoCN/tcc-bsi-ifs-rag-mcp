# Banca Examinadora e Orientação — TCC BSI (IFS Campus Lagarto)

> **Projeto:** *Influência da Recuperação de Informações Normativas e Acadêmicas na Conformidade Documental de Requerimentos Gerados por Inteligência Artificial*  
> **Discente:** José Gustavo Correia Nascimento  
> **Curso:** Bacharelado em Sistemas de Informação — Instituto Federal de Educação, Ciência e Tecnologia de Sergipe (IFS), *Campus* Lagarto  
> **Organização deste diretório:** Um dossiê padronizado por docente, consolidando todas as informações coletadas de currículos públicos (Lattes/Escavador e Google Scholar), acrescido de um mapa estratégico de aderência temática para preparação da defesa.

---

## 1. Composição da Banca (Referência para `src/metadados.tex`)

| Papel na Banca | Nome Completo | Titulação Sugerida (ABNT/IFS) | Vínculo Institucional | Dossiê Individual |
| :--- | :--- | :--- | :--- | :--- |
| **Orientador (Presidente)** | Diego Armando de Oliveira Meneses | `Prof. Me. Diego Armando de Oliveira Meneses` *(Doutorando em Ciência da Informação — UFS)* | IFS — *Campus* Lagarto | [orientador-diego-armando-de-oliveira-meneses.md](file:///c:/Projetos/latex/project-tcc/docs/banca/orientador-diego-armando-de-oliveira-meneses.md) |
| **Membro Titular 1** | Juno Vitorino Saraiva | `Prof. Dr. Juno Vitorino Saraiva` | IFS — *Campus* Lagarto | [avaliador-01-juno-vitorino-saraiva.md](file:///c:/Projetos/latex/project-tcc/docs/banca/avaliador-01-juno-vitorino-saraiva.md) |
| **Membro Titular 2** | José Solenir Lima Figuerêdo | `Prof. Me. José Solenir Lima Figuerêdo` *(confirmar conclusão formal da dissertação UEFS 2025)* | IFS — *Campus* Lagarto | [avaliador-02-jose-solenir-lima-figueredo.md](file:///c:/Projetos/latex/project-tcc/docs/banca/avaliador-02-jose-solenir-lima-figueredo.md) |

> [!NOTE]
> **Ponto de conferência antes da emissão da Folha de Aprovação (`src/metadados.tex`):**
> - No registro do Escavador/Lattes coletado em `20/03/2025`, o Prof. José Solenir Lima Figuerêdo ainda constava como *"Mestrado em andamento (2023 - Atual)"* na UEFS; contudo, seu perfil do Google Scholar já registra em **2025** a dissertação *"Aprendizado auto-supervisionado para classificação e recuperação de imagens histopatológicas"* (UEFS) e o cargo atual de *"Professor at Federal Institute of Sergipe"*. Confirmar com o docente ou coordenação se a titulação oficial para a ata e folha de aprovação é `Prof. Me.`.

---

## 2. Mapa Estratégico de Aderência Temática e Preparação para a Defesa

A banca combina três olhares complementares altamente alinhados aos pilares do TCC:

| Docente | Pilares de Especialidade | Capítulos de Maior Interesse | Possíveis Focos de Arguição |
| :--- | :--- | :--- | :--- |
| **Prof. Me. Diego Armando de Oliveira Meneses** *(Orientador)* | Engenharia de Software Aplicada, Arquitetura de Software e Sistemas, Engenharia de Requisitos, Geração de Código com IA Generativa, Representação da Informação, Ontologias e Usabilidade do SUAP (orientou TCC de usabilidade do SUAP no IFS Lagarto em 2025). | **Cap. 3** (Requisitos/Wiegers), **Cap. 4** (Arquitetura MCP, ADRs, Padrões de Projeto, SUAP) e **Cap. 6** (Contribuições e transferibilidade ao IFS). | Consistência entre requisitos (`RF`/`RNF`/`RN`), rastreabilidade das 39 ADRs, governança da base normativa (representação do conhecimento/ROD) e viabilidade institucional de adoção no IFS. |
| **Prof. Dr. Juno Vitorino Saraiva** *(Avaliador 1)* | **Computação Inteligente**, **Introdução à IHC**, Otimização Convexa e Aprendizado por Reforço Profundo (DRL), Projeto e Análise de Algoritmos, POO e experimentação quantitativa rigorosa (IEEE/UFC). | **Cap. 3** (Delineamento fatorial $2 \times 2$, hipótese, rubrica), **Cap. 4** (Folha Única A4, WCAG 2.2 AA, fluxo HITL) e **Cap. 5** (Friedman, Wilcoxon-Holm, $n = 17$, latência/tokens, `F1–F6`). | Rigor inferencial (por que não-paramétrico, independência de $n = 17$ vs. $k = 3$ teste-reteste, interação $N \times D$ descritiva vs. aditiva), custo computacional/latência do modelo compacto (`thinkingLevel: LOW`) e validação de usabilidade/IHC com usuários reais (limitação assumida na Seção 5.7). |
| **Prof. Me. José Solenir Lima Figuerêdo** *(Avaliador 2)* | **Recuperação da Informação (IR)**, **Aprendizado de Máquina / Profundo**, **PLN**, **XAI (LIME)**, Visão Computacional, Detecção de *Bad Smells* (Engenharia de Software) e Educação em Computação (SBBD, JIDM, KDMiLe, SBCAS, ENIAC, CLEF). | **Cap. 2** (RAG, IR, trabalhos correlatos), **Cap. 3** (justificativa contra MAP/NDCG/RAGAS na Seção 3.6, construção da rubrica/oráculo), **Cap. 4** (Dupla Camada Semântica em JSON vs. RAG vetorial, qualidade de código/Zod) e **Cap. 5** (*Schema Leakage*, falhas `F1–F6`, explicabilidade do parecer). | Escolha de **RAG estruturado (JSON) vs. RAG vetorial/híbrido** (escalabilidade se o acervo institucional crescer), por que não usar métricas clássicas de *ranking* (MAP/NDCG) ou juízes LLM-as-a-Judge (RAGAS), generalização dos achados para outros modelos/LLMs, mitigação de *schema leakage* e privacidade/LGPD no fluxo SUAP. |

---

## 3. Links e Fontes Originais Coletadas

- **Diego Armando de Oliveira Meneses:** [Escavador/Lattes](https://www.escavador.com/sobre/5259652/diego-armando-de-oliveira-meneses) *(coleta registrada em 01/10/2025)*
- **Juno Vitorino Saraiva:** [Escavador/Lattes](https://www.escavador.com/sobre/3701473/juno-vitorino-saraiva) *(coleta registrada em 16/10/2026)*
- **José Solenir Lima Figuerêdo:** [Escavador/Lattes](https://www.escavador.com/sobre/7512372/jose-solenir-lima-figueredo) *(coleta registrada em 20/03/2025)* e [Google Scholar](https://scholar.google.com/citations?user=3IyLRdkAAAAJ&hl=en)
