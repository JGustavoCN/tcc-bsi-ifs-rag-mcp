# `/api/ensino/materiais/{id_diario}/{id_material}/pdf/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Falha na execução (404) |

## Parâmetros
- `id_diario` (inteiro, obrigatório, path) — Identificador do diário.
- `id_material` (inteiro, obrigatório, path) — Identificador do material.

## Resposta Real (Resumo)
Durante o teste prático, o endpoint retornou `404 Not Found`. Segundo a documentação oficial, era esperado que o endpoint retornasse sucesso (`200 OK`) com um body do tipo `string` (provavelmente uma string Base64 contendo os binários do PDF, ou uma string com a URL assinada).

## Divergência com OpenAPI
A documentação no `openapi.json` indica que o endpoint deveria funcionar retornando uma `string` (`application/json`).
Contudo, ao chamar passando os IDs reais recuperados pela listagem de materiais (`id_diario=1628` e `id_material=361`), a API respondeu:
```json
{
  "detail": "Not Found"
}
```

## Análise do Erro
> [!WARNING]
> Esse erro `404` pode ser consequência direta da **anomalia de mapeamento de IDs** que reportamos no endpoint detalhado de materiais (`/api/ensino/materiais/{id_material}/`). Lembre-se que o SUAP retornou o campo `id: 221` quando pesquisamos o `id_material: 360`. É muito provável que o banco de dados exija este "ID interno" para recuperar o PDF, causando erro caso seja passado o ID da listagem. 
> 
> Outra possibilidade é que este endpoint esteja desativado ou quebrado no código do SUAP, visto que os endpoints de detalhe e listagem já fornecem a `url` direta (`/media/edu/material_aula/...`) para o download do arquivo, tornando essa rota Base64 obsoleta.

## Implicações para Integração
- **Uso no MCP:** 🚫 **NÃO RECOMENDADO**. Por estar retornando 404 e haver uma anomalia na injeção de IDs, o Assistente Virtual deve **sempre** preferir baixar o PDF usando a propriedade `url` obtida nos endpoints de listagem (`/api/ensino/diarios/{id_diario}/materiais/`).
