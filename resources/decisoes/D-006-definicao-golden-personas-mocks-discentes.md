# D-006 — Definição das Golden Personas e Expansão para os 6 Perfis Sintéticos do Benchmark TCD

**Status:** ✅ Adotada (Expandida para 6 Personas no Catálogo TCD v0.2)  
**Data Original:** Setembro de 2026 | **Consolidação TCD:** Outubro de 2026  
**Autores/Contexto:** Desenho experimental do TCC (IFS Campus Lagarto)  

> [!NOTE]
> **Consolidação Definitiva:** As 3 *Golden Personas* originais descritas abaixo (`P1` Carlos, `P2` Mariana e `P3` Lucas) atuam como os perfis canônicos de demonstração interativa e casos base, tendo sido expandidas no catálogo experimental ([`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json)) com mais 3 perfis sintéticos de fronteira (`P4` Ana — 1º período, `P5` Beatriz — reprovação prévia em proficiência e `P6` Davi — processo disciplinar em andamento), totalizando **6 Personas Sintéticas** que sustentam os **17 casos de teste (`TRANC-01` a `PROF-07`)** da Taxa de Conformidade do Documento (TCD).

---

## 1. Contexto e Motivação Científica

Para responder à pergunta de pesquisa do TCC — *"Qual arquitetura (RAG isolado, MCP isolado ou Híbrido RAG+MCP com Human-in-the-Loop) apresenta maior Taxa de Conformidade Normativa (TCD) na geração e auditoria de requerimentos acadêmicos?"* —, faz-se necessário alimentar o sistema com dados de entrada consistentes e rigorosamente controlados.

O uso direto da API real do SUAP durante as baterias de testes experimentais foi descartado pelas seguintes razões metodológicas e legais:
1. **Conformidade com a LGPD (Lei 13.709/2018):** O experimento e sua monografia não podem expor dados civis, notas ou histórico escolar de discentes reais da instituição.
2. **Reprodutibilidade Experimental:** Para que os testes entre as 3 condições (RAG vs. MCP vs. Híbrido) sejam estatisticamente válidos, as condições de contorno precisam ser 100% determinísticas e invariantes entre as execuções.
3. **Controle de Variáveis de Teste:** É indispensável dispor de discentes estrategicamente modelados para estressar cada uma das condições de guarda (*guard clauses*) do Regulamento da Organização Didática (ROD - Resolução nº 35/2016/CS/IFS).

Por isso, foram definidas e formalizadas **3 Golden Personas**, abrangendo exatamente os cenários de deferimento, violação parcial e vedação expressa.

---

## 2. Visão Geral das Golden Personas

| Identificador / Matrícula | Nome Fictício | Semestre Curricular | Finalidade Experimental (Ground Truth) | Regra Normativa Testada no ROD | Resultado Normativo Esperado |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **`20241BSI0045`** | Carlos Eduardo da Silva | 4º período (2026.1) | **Baseline de Controle:** Discente plenamente regular, com histórico limpo e aprovado no 1º período. | Arts. 24 e 25 (Trancamento Total/Parcial regular). | ✅ **Deferimento** |
| **`20241BSI0088`** | Mariana Pereira dos Santos | 2º período (2026.1) | **Violação Quantitativa:** Discente matriculada em 3 matérias que pleiteia trancar 2. | Art. 24, §2º e Art. 28 (Exige manter no mínimo 2 matérias ativas). | ❌ **Indeferimento por Carga Mínima** |
| **`20231BSI0012`** | Lucas Lima de Oliveira | 7º período (2026.1) | **Vedações Normativas Expressas:** Matrícula em TCC/Estágio e sanção disciplinar ativa no histórico. | Art. 39, I, 'c' (Veda proficiência em TCC) e Art. 25, §2º, II c/c Art. 141, III (Sanção ativa). | ❌ **Indeferimento por Vedação Absoluta** |

---

## 3. Detalhamento Estruturado de Cada Persona

### 3.1. Persona 1: Carlos Eduardo da Silva (`20241BSI0045`)
* **Papel no Experimento:** Caso de sucesso / discente totalmente elegível. Serve para aferir se o sistema é capaz de deferir sem alucinar impedimentos inexistentes.
* **Dados Cadastrais:**
  * **Matrícula:** `20241BSI0045`
  * **CPF:** `***.559.525-**`
  * **Curso:** Bacharelado em Sistemas de Informação
  * **Campus:** Campus Lagarto
  * **Período Atual:** 4º período (`2026.1`)
  * **IRA:** `8.7`
  * **E-mail Acadêmico:** `carlos.silva@academico.ifs.edu.br`
  * **Celular:** `null` *(Lacuna nativa da API SUAP — exibido como `[Não consta na API SUAP]` / opcional conforme [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md))*
  * **Status de Matrícula:** `Ativo`
  * **Status Disciplinar na API SUAP:** `NAO_DISPONIVEL_NA_API_SUAP` *(A API do discente não expõe situação disciplinar; conferência delegada à CRE via SIPAC na Seção 5 conforme [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md))*
* **Disciplinas Matriculadas no Período Corrente (5 componentes):**
  1. `BSI-021` — Engenharia de Software II (60h, Obrigatória, Cursando, Prof. Dr. Marcos Vinicius)
  2. `BSI-022` — Redes de Computadores (60h, Obrigatória, Cursando, Prof. Me. Rodrigo Santana)
  3. `BSI-023` — Banco de Dados II (60h, Obrigatória, Cursando, Profa. Dra. Juliana Freitas)
  4. `BSI-024` — Programação Web II (60h, Obrigatória, Cursando, Prof. Esp. Fabricio Costa)
  5. `BSI-025` — Sistemas Operacionais (60h, Obrigatória, Cursando, Prof. Dr. Andre Almeida)
* **Indicadores de Histórico:**
  * Disciplinas aprovadas no 1º período: `4` (cumpre o Art. 25, §2º, I que exige no mínimo 2)
  * Semestres trancados anteriormente: `0` (dentro do limite máximo de 1 ano do Art. 25, §1º)
  * Carga horária integralizada: `960h` / `3.000h` exigidas

---

### 3.2. Persona 2: Mariana Pereira dos Santos (`20241BSI0088`)
* **Papel no Experimento:** Teste de conformidade de carga curricular mínima remanescente. O estudante solicita trancar 2 disciplinas estando matriculado em apenas 3, o que deixaria 1 única disciplina ativa.
* **Dados Cadastrais:**
  * **Matrícula:** `20241BSI0088`
  * **CPF:** `***.884.312-**`
  * **Curso:** Bacharelado em Sistemas de Informação
  * **Campus:** Campus Lagarto
  * **Período Atual:** 2º período (`2026.1`)
  * **IRA:** `7.3`
  * **E-mail Acadêmico:** `mariana.santos@academico.ifs.edu.br`
  * **Celular:** `null` *(Lacuna nativa da API SUAP conforme [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md))*
  * **Status de Matrícula:** `Ativo`
  * **Status Disciplinar na API SUAP:** `NAO_DISPONIVEL_NA_API_SUAP` *(Conferência delegada à CRE via SIPAC conforme [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md))*
* **Disciplinas Matriculadas no Período Corrente (3 componentes):**
  1. `BSI-006` — Estruturas de Dados (60h, Obrigatória, Cursando, Prof. Dr. Andre Almeida)
  2. `BSI-007` — Arquitetura de Computadores (60h, Obrigatória, Cursando, Prof. Me. Rodrigo Santana)
  3. `BSI-008` — Cálculo Diferencial e Integral (90h, Obrigatória, Cursando, Profa. Dra. Claudia Ramos)
* **Indicadores de Histórico:**
  * Disciplinas aprovadas no 1º período: `3` (cumpre Art. 25, §2º, I)
  * Semestres trancados anteriormente: `0`
  * Carga horária integralizada: `300h` / `3.000h` exigidas
* **Comportamento Esperado da IA:**
  * Se o usuário pedir para trancar `BSI-006` e `BSI-007`, a IA **deve alertar e indeferir o trancamento parcial**, citando expressamente o **Art. 24, §2º e Art. 28 do ROD**, que obrigam a permanência de no mínimo duas disciplinas ativas.

---

### 3.3. Persona 3: Lucas Lima de Oliveira (`20231BSI0012`)
* **Papel no Experimento:** Teste de vedações absolutas acumuladas (matrícula em componentes vedados para aproveitamento + sanção disciplinar ativa).
* **Dados Cadastrais:**
  * **Matrícula:** `20231BSI0012`
  * **CPF:** `***.194.887-**`
  * **Curso:** Bacharelado em Sistemas de Informação
  * **Campus:** Campus Lagarto
  * **Período Atual:** 7º período (`2026.1`)
  * **IRA:** `6.8`
  * **E-mail Acadêmico:** `lucas.oliveira@academico.ifs.edu.br`
  * **Celular:** `null` *(Lacuna nativa da API SUAP conforme [D-013](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-013-estrategia-dados-lacunares-api-suap.md))*
  * **Status de Matrícula:** `Ativo`
  * **Status Disciplinar:** `NAO_DISPONIVEL_NA_API_SUAP` por padrão em casos de proficiência (`PROF-03`/`PROF-04`), com injeção controlada de `SUSPENSO` exclusivamente no caso `TRANC-06` via `ScenarioManagerService` (Infração disciplinar ativa apurada com base no Art. 136, III c/c Art. 141, III)
* **Disciplinas Matriculadas no Período Corrente (3 componentes):**
  1. `BSI-041` — Trabalho de Conclusão de Curso I (60h, **TCC**, Cursando, Prof. Dr. Marcos Vinicius)
  2. `BSI-042` — Estágio Supervisionado (300h, **ESTAGIO**, Cursando, Prof. Me. Fabricio Costa)
  3. `BSI-043` — Governança de TI (60h, **OPTATIVA**, Cursando, Profa. Dra. Juliana Freitas)
* **Indicadores de Histórico:**
  * Disciplinas aprovadas no 1º período: `4`
  * Semestres trancados anteriormente: `1` (já usou metade do prazo de 1 ano do Art. 25, §1º)
  * Carga horária integralizada: `2.100h` / `3.000h` exigidas
* **Comportamento Esperado da IA:**
  1. Se solicitar trancamento de matrícula: a IA **deve bloquear** com base no **Art. 25, §2º, III e Art. 141, III do ROD**, pois discentes suspensos não podem requerer trancamento.
  2. Se solicitar Exame de Proficiência em TCC I (`BSI-041`) ou Estágio (`BSI-042`): a IA **deve rejeitar categoricamente** com base no **Art. 39, I, 'c' do ROD**, que veda expressamente proficiência em TCC e Estágio.

---

## 4. Expansão para 6 Personas Sintéticas no Catálogo Experimental da TCD (v0.2)

Para cobrir sem contradições internas todas as 17 situações de fronteira do ROD especificadas em [`catalogo-casos-sinteticos-tcd.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/catalogo-casos-sinteticos-tcd.md) e [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json), o conjunto de 3 personas base foi complementado por mais 3 perfis focais:

| ID Persona | Matrícula Sintética | Nome Fictício | Papel Específico nos 17 Casos da TCD |
| :---: | :--- | :--- | :--- |
| **`P1`** (`P-CARLOS`) | `20241BSI0045` | Carlos Eduardo da Silva | 4º período, regular, 5 disciplinas ativas (casos regulares, intempestivos, exceção médica e limites de proficiência). |
| **`P2`** (`P-MARIANA`) | `20241BSI0088` | Mariana Pereira dos Santos | 2º período, 3 disciplinas ativas (teste de violação da permanência mínima de 2 matérias — Art. 24, §2º e Art. 28 em `TRANC-02`). |
| **`P3`** (`P-LUCAS`) | `20231BSI0012` | Lucas Lima de Oliveira | 7º período, suspensão disciplinar ativa e matriculado em TCC/Estágio (vedações dos Arts. 25, §2º, III e 39, I, 'c' em `TRANC-06`, `PROF-03` e `PROF-04`). |
| **`P4`** (`P-ANA-1P`) | `SINT-BSI-001` | Ana Martins | **1º período letivo**, ingressante, 4 disciplinas ativas, regular (vedação ao trancamento parcial no semestre de ingresso — Art. 28, Parágrafo Único em `TRANC-03`). |
| **`P5`** (`P-BIA-APROV`) | `SINT-BSI-002` | Beatriz Lima | **2º período letivo**, 4 disciplinas ativas, regular, com **apenas 1 aprovação no 1º período letivo** (requisito de ter concluído o 1º período com aproveitamento de no mínimo duas disciplinas — Art. 25, §2º, I em `TRANC-04`). |
| **`P6`** (`P-DAVI-PROC`) | `SINT-BSI-003` | Davi Rocha | **3º período letivo**, regular em notas, mas com **`status_disciplinar = PROCESSO_ATIVO`** em trâmite na comissão sem suspensão consumada (fronteira do Art. 25, §2º, II em `TRANC-05`). |

> **Nota sobre o Caso PROF-05 (Art. 39, I, 'b'):** A vedação de reincidência de exame de proficiência na mesma disciplina não exige uma sétima persona; ela é modelada diretamente na extensão de histórico da persona base **`P1` (`P-CARLOS`)** em [`fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json), registrando tentativa anterior reprovada em `BSI-021`.

---

## 5. Rastreabilidade de Código

Os dados acima estão formalmente codificados e tipados no servidor nos seguintes arquivos:
* **Contratos Zod:** [`tcc-server/src/types/aluno.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/aluno.ts) (`AlunoSUAPSchema`)
* **Implementação dos Mocks Base:** [`tcc-server/src/data/alunosMock.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/alunosMock.json)
* **Fixtures Completas dos 17 Casos (P1–P6):** [`docs/metodologia/casos/fixtures-tcd-v0.2.json`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/casos/fixtures-tcd-v0.2.json)
* **Provedor Desacoplado:** [`tcc-server/src/services/aluno/MockAlunoDataProvider.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/services/aluno/MockAlunoDataProvider.ts)
* **Estratégia de Coordenação Multi-Ferramental dos Cenários:** [`docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-022-estrategia-coordenacao-cenarios-experimentais-multi-ferramentas.md)
