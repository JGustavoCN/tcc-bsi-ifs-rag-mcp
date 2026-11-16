# `/api/token/refresh`

| Campo | Valor |
|-------|-------|
| **Método** | `POST` |
| **Módulo API** | `token` (Core) |
| **Auth** | Rota Pública (Não requer header de Autorização) |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros (Body JSON)
Exige um corpo de requisição do tipo `application/json` contendo apenas uma chave:
- `refresh` (string, obrigatório) — O token longo JWT (Refresh Token) que foi entregue no momento do login (`/api/token/pair`).

## Resposta Real (Resumo)
Retorna um **novo Token de Acesso (`access`)**, novinho em folha, para substituir o token anterior que eventualmente expirou ou está prestes a expirar. O DRF do SUAP também possui o comportamento de devolver a própria string do `refresh` token original no payload, permitindo que o client atualize ambos se necessário.

## Divergência com OpenAPI
Nenhuma divergência estrutural. A documentação tipava um objeto com duas strings (`access` e `refresh`) e assim foi devolvido.

## Resposta Completa (Exemplo Mascarado)
<details>
<summary>Expandir JSON</summary>

```json
{
  "refresh": "<REFRESH_JWT_OMITIDO>",
  "access": "<ACCESS_JWT_OMITIDO>"
}
```
</details>

## Implicações para Integração
- **Manutenção de Sessão (Keep-Alive):** O token de `access` do SUAP tem um tempo de vida deliberadamente curto (minutos). O aplicativo (seja Mobile, Web ou o client do MCP) precisa ter um *Interceptor HTTP*. Ao receber um Erro HTTP 401 informando token expirado, o client paralisa a fila, bate secretamente neste endpoint `/token/refresh` enviando a chave longa armazenada no celular, pega o novo `access`, atualiza a variável global e reenvia a chamada original sem que o usuário perceba.
- **Deslogamento Real:** Quando o próprio token `refresh` finalmente caduca (o que pode levar alguns dias ou semanas), essa rota retornará falha. Neste exato momento, o app deve jogar o usuário para a Tela de Login e forçar uma nova requisição em `/api/token/pair`.
