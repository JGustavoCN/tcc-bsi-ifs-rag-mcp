# `/api/ensino/meus-periodos-letivos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (histórico) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros
- `page` (inteiro, opcional, query) — Paginação em estilo Django REST (embora, na prática, um aluno dificilmente ultrapasse o tamanho de páginação nativa para períodos letivos).

## Resposta Real (Resumo)
Retorna uma lista contendo todos os períodos letivos (ano e semestre calendário) nos quais o aluno esteve ou está matriculado. A lista vem ordenada de maneira cronológica reversa, começando do período atual (mais recente) e descendo até o ano/semestre de ingresso.

## Divergência com OpenAPI
Nenhuma divergência identificada. O esquema `MeuPeriodoLetivoSchema` é seguido à risca, e entrega inteiros validados para o `ano_letivo` e o `periodo_letivo`, encapsulados por um response paginado padrão.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "ano_letivo": 2026,
      "periodo_letivo": 1
    },
    {
      "ano_letivo": 2025,
      "periodo_letivo": 2
    },
    {
      "ano_letivo": 2025,
      "periodo_letivo": 1
    },
    {
      "ano_letivo": 2024,
      "periodo_letivo": 2
    },
    {
      "ano_letivo": 2024,
      "periodo_letivo": 1
    },
    {
      "ano_letivo": 2023,
      "periodo_letivo": 2
    },
    {
      "ano_letivo": 2023,
      "periodo_letivo": 1
    }
  ],
  "count": 7,
  "next": null,
  "previous": null
}
```
</details>

## Implicações para Integração
- **Tipagem:** Retorna lista de objetos contendo chaves puramente numéricas.
- **Uso no MCP:** Endpoint extremamente valioso como **Ponto de Partida ("Discovery")**. Quando o aluno pedir um resumo do histórico completo, o Assistente Virtual deve bater aqui primeiro para mapear todas as strings de semestre (`"20231"`, `"20232"`, etc). Em seguida, pode rodar chamadas iterativas (assíncronas) no endpoint de [`disciplinas-semestre/`](disciplinas-semestre.md) iterando sobre a lista descoberta para extrair as notas de cada bloco histórico.
