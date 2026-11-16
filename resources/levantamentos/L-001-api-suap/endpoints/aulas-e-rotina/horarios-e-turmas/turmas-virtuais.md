# `/api/ensino/minhas-turmas-virtuais/{ano_letivo}/{periodo_letivo}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (aulas e rotina) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros
- `ano_letivo` (inteiro, obrigatório, path) — Ano calendário (ex: `2026`).
- `periodo_letivo` (inteiro, obrigatório, path) — Semestre do ano letivo (ex: `1` ou `2`).
- `page` (inteiro, opcional, query) — Paginação para turmas virtuais.

## Resposta Real (Resumo)
Retorna uma lista resumida contendo as disciplinas (diários) nas quais o aluno está ou esteve matriculado em um período letivo específico. A listagem foca especificamente em dados de cronograma: o `id` do diário (útil para consultas em outros endpoints), a sigla da grade, o nome do componente curricular (`descricao`), a sala/local e, notavelmente, a formatação alfanumérica SUAP dos horários de aula (ex: `"2N1234"`).

## Divergência com OpenAPI
Nenhuma divergência estrutural. A resposta obedece perfeitamente ao schema especificado (`TurmaVirtualSchema`). Um detalhe útil: o OpenAPI indicava o `id` como `string` e isso é fiel à realidade (retorna `"7949"`), embora o campo seja um identificador que você usará como numérico (`pk`) para mergulhar nos detalhes da turma. O campo `observacao` retorna o status não-padrão da matrícula (como `"Cancelado"`) ou `null` caso regular.

## Resposta Completa (Exemplo Parcial)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": "7949",
      "sigla": "GRAD.4031",
      "descricao": "PROGRAMAÇÃO PARA DISPOSITIVOS MÓVEIS",
      "observacao": null,
      "locais_de_aula": [
        "LAB DE INFORMÁTICA 01 - COINF (LAG)"
      ],
      "horarios_de_aula": "3N1234"
    },
    {
      "id": "7948",
      "sigla": "GRAD.4033",
      "descricao": "PROJETO INTEGRADOR II",
      "observacao": null,
      "locais_de_aula": [
        "LAB DE INFORMÁTICA 06 - COINF (LAG)"
      ],
      "horarios_de_aula": "6V2345"
    },
    {
      "id": "7955",
      "sigla": "GRAD.4038",
      "descricao": "EMPREENDEDORISMO",
      "observacao": "Cancelado",
      "locais_de_aula": [
        "SALA 05 - BLOCO II (LAG)"
      ],
      "horarios_de_aula": "2N1234"
    }
  ],
  "count": 9,
  "next": null,
  "previous": null
}
```
</details>

## Implicações para Integração
- **Tipagem:** Retorna array de objetos com `id` (string), `horarios_de_aula` (string codificada).
- **Uso no MCP:** Uma das opções fundamentais para o MCP construir a **"Grade Horária Semanal"** do aluno no frontend/chatbot. Ao cruzar este endpoint, que fornece explicitamente as formatações `horarios_de_aula` numéricas (como `3N1234`, que significa Terça-feira, Noite, Aulas de 1 a 4), o Assistente Virtual pode rodar um parser simples e dizer de forma natural: *"Toda terça à noite você tem 4 aulas de Programação Móvel no LAB 01"*. Além disso, os IDs listados aqui servem como a chave mestra (`pk`) para o agente chamar o *mega-endpoint* de detalhamento e conteúdos [`minha-turma-virtual/`](turma-virtual.md).
