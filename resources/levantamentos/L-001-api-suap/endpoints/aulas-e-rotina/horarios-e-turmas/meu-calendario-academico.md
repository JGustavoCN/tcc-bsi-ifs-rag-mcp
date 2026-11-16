# `/api/ensino/meu-calendario-academico/{ano}/{periodo_letivo}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token JWT do aluno (`Bearer <access_token>`) |
| **Status Teste** | ✅ Testado em 2026-10-01 (Ambiente de Produção IFS) |
| **Divergência Doc** | ⚠️ Parcial — Formatação de datas em padrão brasileiro (`DD/MM/YYYY`) |

---

## 📌 Parâmetros

| Parâmetro | Tipo | Localização | Obrigatório | Descrição | Exemplo |
|-----------|------|-------------|:-----------:|-----------|---------|
| `ano` | `integer` | Path | Sim | Ano letivo de referência | `2026` |
| `periodo_letivo` | `integer` | Path | Sim | Semestre letivo no ano (1 ou 2) | `1` |

---

## 📋 Resposta Real (Resumo)

Retorna o calendário acadêmico oficial personalizado para o estudante autenticado, considerando o seu campus de vínculo (`Campus Lagarto`) e o seu nível de ensino (`Graduação / Subsequente`).

O payload sintetiza os **marcos temporais e prazos regulatórios críticos do período letivo**, tais como:
- Datas de início, término e fechamento administrativo do semestre.
- Quantidade e intervalo de vigência das etapas bimestrais/avaliativas (`etapa_1`, `etapa_2`).
- Prazo inicial e limite final para **Trancamento de Matrícula** (`data_inicio_trancamento`, `data_fim_trancamento`).
- Prazo inicial e limite final para **Aproveitamento de Estudos / Exame de Proficiência** (`data_inicio_certificacao`, `data_fim_certificacao`).
- Período de aplicação de **Provas Finais** (`data_inicio_prova_final`, `data_fim_prova_final`).

---

## ⚖️ Divergência com a Documentação OpenAPI (Swagger)

A estrutura de campos do retorno adere 100% ao schema prometido no OpenAPI 3.1 (`MeuCalendarioAcademicoSchema`). A única particularidade técnica repousa na formatação dos campos de data: o Swagger descreve genericamente como `string` (frequentemente esperado como ISO `YYYY-MM-DD`), porém a API retorna strings formatadas no padrão brasileiro **`DD/MM/YYYY`**.

| Campo | OpenAPI diz | API retorna | Observação |
|-------|-------------|-------------|------------|
| Campos de data (`data_inicio`, `data_fim_trancamento`, etc.) | `string` genérica | `string` formatada `DD/MM/YYYY` | Requer parser simples para ISO antes de persistir ou validar no TypeScript |
| `data_inicio_etapa_3`, `etapa_4` | `string` | `null` | Valores nulos regulares para calendários semestrais que possuem apenas 2 etapas |
| `data_inicio_espaco_pedagogico` | `string` | `null` | Não preenchido no calendário de Graduação testado |

---

## 📦 Resposta Completa (Exemplo Real Testado)

> **Dados reais obtidos em 01/10/2026** com o token do discente de Sistemas de Informação (Campus Lagarto):

<details open>
<summary>Expandir JSON Real</summary>

```json
{
  "id": 108,
  "descricao": "Lagarto - 2026.1 - Subsequente e Graduação",
  "tipo": "Semestral",
  "data_inicio": "09/03/2026",
  "data_fim": "21/07/2026",
  "data_fechamento_periodo": "25/07/2026",
  "eh_calendario_referencia": false,
  "qtd_etapas": 2,
  "data_inicio_etapa_1": "09/03/2026",
  "data_fim_etapa_1": "08/05/2026",
  "data_inicio_etapa_2": "09/05/2026",
  "data_fim_etapa_2": "21/07/2026",
  "data_inicio_etapa_3": null,
  "data_fim_etapa_3": null,
  "data_inicio_etapa_4": null,
  "data_fim_etapa_4": null,
  "data_inicio_trancamento": "09/03/2026",
  "data_fim_trancamento": "08/04/2026",
  "data_inicio_certificacao": "09/03/2026",
  "data_fim_certificacao": "19/03/2026",
  "data_inicio_prova_final": "22/07/2026",
  "data_fim_prova_final": "24/07/2026",
  "data_inicio_espaco_pedagogico": null,
  "data_fim_espaco_pedagogico": null
}
```
</details>

---

## 🎓 Alinhamento Normativo com o ROD (Resolução nº 35/2016/CS/IFS)

A grande vantagem deste endpoint é que ele expõe diretamente os balizadores exigidos pelos artigos regulatórios estudados no TCC:

1. **Trancamento de Matrícula (Art. 25, §1º do ROD):**
   * *Regra:* *"O trancamento de matrícula deverá ser solicitado no prazo fixado no Calendário Acadêmico..."*
   * *Campo da API:* `data_fim_trancamento` (`08/04/2026`). Permite checar de forma determinística e matemática se o pedido é tempestivo.
2. **Aproveitamento de Estudos / Exame de Proficiência (Art. 39, I, 'a' do ROD):**
   * *Regra:* Fixa o prazo de até 8 (oito) dias letivos contados do início das aulas para protocolar o pedido de certificação/aproveitamento.
   * *Campo da API:* `data_fim_certificacao` (`19/03/2026`). O SUAP já calcula e disponibiliza a data de encerramento do período de certificação de conhecimentos.
3. **Exames Finais (Arts. 84 e 85 do ROD):**
   * *Campo da API:* `data_inicio_prova_final` (`22/07/2026`) a `data_fim_prova_final` (`24/07/2026`).

---

## 💡 Implicações Metodológicas para o TCC e MCP

- **Substituição de Web Scraping Frágil:** Anteriormente, o levantamento [L-002](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-002-analise-calendario-ifs.md) previa a criação de rotinas de scraping no portal `calendario.ifs.edu.br`. Este endpoint nativo torna desnecessária a complexidade de crawlers HTML e resolve o risco de indisponibilidade de rede.
- **Normalização de Dados:** O servidor MCP deve converter as datas `DD/MM/YYYY` em `YYYY-MM-DD` (ISO) para manter consistência com o Zod schema em [`src/types/calendario.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/types/calendario.ts).
- **Limitação Remanescente vs. Portal Web:** O endpoint **não** lista os feriados municipais individuais ou sábados letivos com suas descrições ponto a ponto (que constavam no DOM do portal `calendario.ifs.edu.br`). Ele foca estritamente nos **marcos pedagógicos e regulatórios do período**.
