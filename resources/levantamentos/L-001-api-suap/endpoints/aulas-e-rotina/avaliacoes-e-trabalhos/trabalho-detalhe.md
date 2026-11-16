# `/api/ensino/trabalhos/{id_trabalho}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Não |

## Parâmetros
- `id_trabalho` (inteiro, obrigatório, path) — Identificador único do trabalho (pode ser obtido pela listagem de trabalhos de um diário).

## Resposta Real (Resumo)
Retorna os detalhes de um trabalho específico, sem paginação (é um único objeto). Informa título, data de solicitação e limite, etapa, status de expiração, descrição detalhada e a URL absoluta do arquivo em anexo.

## Divergência com OpenAPI
Nenhuma divergência. O retorno é exatamente o `TrabalhoSchema` documentado.
Ao contrário do que ocorreu com o endpoint de detalhe de material, **não houve anomalia de ID** neste teste: a chamada para `id_trabalho=4815` retornou de fato um objeto com `"id": 4815`.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "id": 4815,
  "titulo": "Atividade - 14/04",
  "data_solicitacao": "23/04/2026",
  "data_limite": "05/05/2026",
  "etapa": "1",
  "expirado": true,
  "descricao": "A atividade contará como presença referente ao dia 14/04.\r\nIrei realizar a implementação da mesma em sala no mesmo dia.\r\nSegue o código que deve ser alterado, juntamente com a lista de modificações.\r\nParte das implementações já consta no SUAP e foi trabalhada em sala. Preferencialmente, utilizem esse material como guia.",
  "url": "https://suap.ifs.edu.br/media/trabalhos/app_despesas-be9722e581254e47afc572106535a659.rar"
}
```
</details>

## Notas e Avisos
> [!NOTE]
> A URL em `"url"` já vem formatada como absoluta (`https://suap.ifs.edu.br/...`), simplificando a implementação de download.

## Implicações para Integração
- **Tipagem:** Objeto único (Trabalho).
- **Uso no MCP:** Ideal para recuperar rapidamente o enunciado de um trabalho que o aluno queira fazer naquele momento ("Me lembre o que tem que fazer no trabalho 4815 da disciplina X").
