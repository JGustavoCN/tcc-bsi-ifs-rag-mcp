# `/api/token/pair`

| Campo | Valor |
|-------|-------|
| **Método** | `POST` |
| **Módulo API** | `token` (Core) |
| **Auth** | Rota Pública (Não requer token prévio) |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros (Body JSON)
Exige um corpo de requisição do tipo `application/json` contendo as credenciais do usuário:
- `username` (string, obrigatório) — A matrícula do estudante ou o SIAPE do servidor.
- `password` (string, obrigatório) — A senha de acesso padrão do SUAP.

## Resposta Real (Resumo)
Retorna o par essencial de tokens JWT (JSON Web Tokens) que desbloqueia as rotas privadas do SUAP. A resposta é um objeto JSON enxuto de apenas 3 campos principais:
- `username`: Uma confirmação da matrícula/login autenticado.
- `access`: O token principal de autenticação. É enviado no header `Authorization: Bearer <access_token>`. Costuma ter vida útil curta (minutos ou horas).
- `refresh`: O token de atualização. Quando o `access` expira, este token de vida longa é enviado para a rota `/api/token/refresh` para gerar um `access` novo, sem a necessidade de re-digitar a senha.

## Divergência com OpenAPI
Nenhuma. O comportamento e o payload estão estritamente dentro da norma prevista pelo padrão JWT do Django Rest Framework (provavelmente via library *SimpleJWT*).

## Resposta Completa (Exemplo Mascarado)
<details>
<summary>Expandir JSON</summary>

```json
{
  "username": "202300XXXX",
  "refresh": "<REFRESH_JWT_OMITIDO>",
  "access": "<ACCESS_JWT_OMITIDO>"
}
```
</details>

## Implicações para Integração
- **Ponto de Partida Obrigatório:** Essa é a "Porta de Entrada" da API. Qualquer aplicativo, automação ou agente do MCP precisa consumir essa rota primeiro para extrair a String de Acesso.
- **Segurança (MCP):** Senhas não devem ser "hardcodadas". O front-end ou a interface do Agente Virtual deve solicitar a matrícula e senha do usuário interativamente, ou então receber um Token vivo (já injetado na thread do LLM via prompt oculto/contexto de MCP).
- **Status Codes:** Falhas de senha devolverão códigos de erro (geralmente `401 Unauthorized` com mensagem `No active account found with the given credentials`).
