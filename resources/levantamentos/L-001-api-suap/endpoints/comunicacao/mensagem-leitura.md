# `/api/ensino/mensagens/registro-leitura/{mensagem_id}/`

| Campo | Valor |
|-------|-------|
| **Método** | `POST` |
| **Módulo API** | `ensino` (comunicação) |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Não |

## Parâmetros
- `mensagem_id` (inteiro, obrigatório, path) — O ID numérico da mensagem que se deseja marcar como lida.

## Resposta Real (Resumo)
Retorna apenas o valor booleano `true` informando que a operação foi bem sucedida e a mensagem foi marcada como "Lida".

## Divergência com OpenAPI
Nenhuma divergência. A documentação OpenAPI especifica que o retorno deve ser um tipo `boolean` e o valor retornado (`true`) bate perfeitamente com a especificação literal da API.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
true
```
</details>

## Notas e Avisos
> [!NOTE]
> Este endpoint utiliza o verbo HTTP `POST`, mas não exige nenhum *payload* (`body`). Apenas a passagem do `{mensagem_id}` no path já aciona a ação.
> A resposta `true` não vem encapsulada em um objeto JSON (ex: `{ "success": true }`), ela retorna diretamente o tipo primitivo (o que é considerado um JSON válido).

## Implicações para Integração
- **Tipagem:** Tipo primitivo booleano.
- **Uso no MCP:** Pode ser utilizado em conjunto com a leitura de e-mails. Quando o usuário disser "Leia as mensagens não-lidas", o Assistente Virtual poderá recitar a mensagem para o usuário e, opcionalmente, disparar esse `POST` para limpar a caixa de entrada (inbox zero).
