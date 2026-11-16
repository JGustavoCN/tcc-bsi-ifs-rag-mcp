# `/api/ensino/diarios/{id_diario}/aulas/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Não |

## Parâmetros
- `id_diario` (inteiro, obrigatório, path) — Identificador único do diário de classe.
- `page` (inteiro, opcional, query) — Número da página para resultados paginados. Padrão: 1.

## Resposta Real (Resumo)
Retorna uma lista paginada das aulas (ministradas ou previstas) de um diário, detalhando o conteúdo programático, a data, a etapa avaliativa, a quantidade de aulas (carga horária do dia) e o número de faltas do aluno logado naquele dia específico.

## Divergência com OpenAPI
Nenhuma divergência encontrada. O retorno obedece integralmente ao schema documentado (`PagedAulaSchema`).

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 68128,
      "etapa": "2",
      "conteudo": "Prova Final",
      "data": "03/09/2025",
      "qtd_aulas": 4,
      "faltas": 0
    },
    {
      "id": 54660,
      "etapa": "2",
      "conteudo": "Automotização no SQL Server:\r\n- JOBS\r\n- Operator\r\n- Alerta",
      "data": "06/08/2025",
      "qtd_aulas": 4,
      "faltas": 0
    }
  ],
  "count": 20,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos
> [!NOTE]
> O campo `conteudo` pode conter quebras de linha (`\r\n`) nativas, dependendo de como o professor redigiu o plano de aula no sistema web do SUAP.
> O campo `faltas` traz a quantidade de faltas do aluno logado para aquele dia (lembrando que `qtd_aulas` é o máximo de faltas possíveis na data).

## Implicações para Integração
- **Tipagem:** Retorno padrão paginado do Django REST Framework.
- **Uso no MCP:** Permite ao agente responder questões como "O que foi dado na aula de ontem?" ou "Quantas faltas eu tive no dia X?".
- **Para RAG:** Excelente insumo para montar um relatório semestral do diário, alinhando cronograma planejado/executado vs participação do aluno.
