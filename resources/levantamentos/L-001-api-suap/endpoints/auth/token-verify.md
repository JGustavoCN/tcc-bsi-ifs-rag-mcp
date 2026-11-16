# `/api/token/verify`

| Campo | Valor |
|-------|-------|
| **Método** | `POST` |
| **Módulo API** | `token` (Core) |
| **Auth** | Rota Pública (Não requer JWT no Header de autorização) |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros (Body JSON)
Requer um Payload JSON simples contendo apenas a chave:
- `token` (string, obrigatório) — Um Token JWT (podendo ser o de `access` ou de `refresh`) para que o servidor comprove a validade.

## Resposta Real (Resumo)
Trata-se de um endpoint de verificação binária. Se o token enviado for estruturalmente válido, for da mesma origem e **ainda não tiver expirado**, a API retorna um Status Code `200 OK` e o payload é propositalmente um objeto JSON vazio `{}`.

Caso o token seja forjado ou tenha passado do prazo de validade, a API devolverá um erro `401 Unauthorized` informando a invalidez.

## Divergência com OpenAPI
Nenhuma divergência. O schema original indicava o retorno `{}` para requisições com sucesso.

## Resposta Completa
<details>
<summary>Expandir JSON</summary>

```json
{}
```
</details>

## Implicações para Integração
- **Splash Screen / Warmup:** A principal utilidade dessa rota em um App Frontend é a verificação silenciosa na inicialização. Quando o usuário abre o App, o código pega o token no storage e manda para essa rota. Se der sucesso `{}`, o usuário entra direto. Se der falha, ele encaminha para o fluxo de renovação (`/refresh`).
- **É obrigatório usar?** Não estritamente. Na maioria das arquiteturas client-side e no próprio modelo de um Agente MCP, é mais eficiente seguir a política do "Pede perdão em vez de pedir permissão". Ou seja: o client tenta bater na rota de negócios diretamente usando o token que ele tem. Se o SUAP retornar 401, o interceptor entra em cena e resolve a expiração usando a chave de Refresh. Isso poupa o atraso de sempre ter que validar o token de antemão em rotas duplas.
