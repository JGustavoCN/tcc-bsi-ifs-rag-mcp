# `/api/ensino/aluno-matriculado/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (perfil) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros
- `matricula` (string, obrigatório, query) — Matrícula do aluno a ser consultado (ex: `202300XXXX`).

## Resposta Real (Resumo)
Retorna os dados cadastrais básicos (identificação e matrícula) do aluno especificado na querystring. O objeto devolve o nome completo, número de matrícula, nome do curso (com código), campus, período atual, data de nascimento e o CPF (com formatação de máscara). A API prevê o retorno da foto de perfil encodada em base64 junto com o mimetype da imagem, mas no teste atual ambos vieram como strings vazias `""`.

## Divergência com OpenAPI
Nenhuma divergência de tipagem identificada. A resposta obedece ao schema estritamente. O fato de `foto_base64` e `mime_type` retornarem como strings vazias (`""`) em vez de nulos (`null`) comprova a aderência rigorosa ao tipo numérico string do Swagger.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "nome": "Discente Exemplo TCC",
  "matricula": "202300XXXX",
  "curso": "039 - SISTEMAS DE INFORMAÇÃO",
  "campus": "CAMPUS LAGARTO",
  "periodo_atual": "7",
  "nascimento": "XX/XX/XXXX",
  "cpf": "***.***.***-**",
  "foto_base64": "",
  "mime_type": ""
}
```
</details>

## Implicações para Integração
- **Tipagem:** Retorno de objeto único de identificação. Os campos de data e CPF já vêm pre-formatados (contêm pontuações de máscara). O `periodo_atual` vem como tipo explícito string (ex: `"7"`).
- **Uso no MCP:** Diferente de seu equivalente `meus-dados-aluno` (que consome o Token implícito do usuário autenticado e resolve o ID por baixo dos panos), este endpoint **exige explicitamente a matrícula como parâmetro na query**. Isso significa que para usá-lo, o Assistente precisará primeiramente saber a matrícula do usuário. Portanto, a utilidade dele é secundária no Assistente, uma vez que `meus-dados-aluno` entrega dados similares de maneira autônoma (zero-config).
