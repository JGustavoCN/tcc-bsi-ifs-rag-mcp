# `/api/ensino/periodos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Sim — campos diferentes |

## Parâmetros
- `page` (query, integer, opcional)

## Resposta Real (Resumo)
Retorna lista paginada de semestres letivos do aluno. Cada item contém `id` (inteiro interno) e `semestre` (string formatada como "2026.1").

## Divergência com OpenAPI
A documentação oficial (`openapi.json`) descreve o schema `PeriodoSchema` com campos `data_inicio` e `data_fim`. Porém, a API **não retorna** esses campos. Em vez disso, retorna `id` e `semestre`.

| Campo | OpenAPI diz | API retorna |
|-------|-------------|-------------|
| `data_inicio` | ✅ presente | ❌ ausente |
| `data_fim` | ✅ presente | ❌ ausente |
| `id` | ❌ ausente | ✅ presente (inteiro) |
| `semestre` | ❌ ausente | ✅ presente (string) |

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    { "id": 259083, "semestre": "2026.1" },
    { "id": 248665, "semestre": "2025.2" },
    { "id": 93055, "semestre": "2025.1" },
    { "id": 22069, "semestre": "2024.2" },
    { "id": 22068, "semestre": "2024.1" },
    { "id": 22067, "semestre": "2023.2" },
    { "id": 22066, "semestre": "2023.1" }
  ],
  "count": 7,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos

> [!WARNING]
> **Atenção aos Períodos Antigos:** O SUAP só foi implementado na instituição em 2025. Portanto, os períodos anteriores (2023.1 a 2024.2) podem ou não ter informações acessíveis em outros endpoints, visto que o sistema anterior era o **SIGAA**. Dados desses semestres podem não ter sido migrados.

## Implicações para Integração
- **Tipagem:** `id: int`, `semestre: str`
- **Uso no MCP:** O campo `semestre` (ex: "2026.1") é usado como parâmetro de path em outros endpoints como `/api/ensino/diarios/{semestre}/`
- **Para RAG:** O `id` pode ser usado para correlacionar com outros dados internos do SUAP
