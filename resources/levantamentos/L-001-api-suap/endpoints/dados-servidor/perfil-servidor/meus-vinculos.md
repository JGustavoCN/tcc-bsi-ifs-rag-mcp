# `/api/rh/meus-vinculos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `rh` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Não |

## Parâmetros
- `page` (inteiro, opcional) — Número da página para paginação de resultados. Padrão: 1.

## Resposta Real (Resumo)
Retorna de forma paginada a lista de todos os vínculos institucionais associados ao usuário logado, incluindo o tipo do vínculo (aluno, servidor) e detalhamento do curso/cargo.

## Divergência com OpenAPI
Nenhuma divergência encontrada. O retorno real reflete perfeitamente o schema documentado na especificação oficial.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 7424,
      "identificador": "202300XXXX",
      "tipo": "aluno",
      "campus": "LAG",
      "estrangeiro": false,
      "detalhamento": {
        "modalidade": "Bacharelado",
        "nivel_ensino": "Graduação",
        "curso": "SISTEMAS DE INFORMAÇÃO"
      }
    },
    {
      "id": 31378,
      "identificador": "202030XXXX",
      "tipo": "aluno",
      "campus": "TB",
      "estrangeiro": false,
      "detalhamento": {
        "modalidade": "Técnico Concomitante",
        "nivel_ensino": "Médio",
        "curso": "TÉCNICO DE NÍVEL MÉDIO CONCOMITANTE EM COMERCIO"
      }
    }
  ],
  "count": 2,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos
> [!NOTE]
> Este endpoint é capaz de listar múltiplos vínculos do mesmo usuário (ex: aluno de dois cursos simultâneos, ou aluno e servidor ao mesmo tempo).

## Implicações para Integração
- **Tipagem:** A resposta segue o padrão de paginação Django REST (`count`, `next`, `previous`, `results`).
- **Dependência:** Ideal usar em conjunto com `/api/rh/meus-dados/` para obter a visão completa do usuário, pois `meus-dados` traz apenas o vínculo principal ativo, enquanto este endpoint lista **todos** os vínculos associados ao CPF da pessoa.
