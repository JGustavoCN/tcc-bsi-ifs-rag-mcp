# `/api/ifs/ensino/pe-de-meia/elegibilidade`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ifs` (Módulo Customizado do Instituto) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | 🔴 Retorna Erro 500 no Backend |

## Parâmetros
Não requer parâmetros na URL ou query. O endpoint puxa a matrícula do aluno logado via JWT.

## Resposta Real
**Endpoint Quebrado (Erro no Servidor).** 
Ao invés de retornar o JSON prometido pela documentação, o teste resultou em um status `500 Internal Server Error`. O corpo da resposta foi renderizado como uma página HTML genérica de erro do framework Django (`"Erro no Sistema: Um e-mail reportando o erro foi enviado para a equipe de desenvolvimento do SUAP."`).

## Divergência com OpenAPI
O contrato OpenAPI original prometia um objeto com o status da elegibilidade:
```json
{
  "status_elegibilidade_disponivel": true,
  "situacao_elegibilidade": "string",
  "detalhamento_elegibilidade": "string",
  "data_avaliacao": "2026-05-23T21:45:35.138Z"
}
```
Infelizmente, a rota está quebrando no processamento interno. Isso pode ser um bug temporário na API de produção ou pode acontecer quando o aluno não tem dados sócio-econômicos preenchidos que o algoritmo do Pé-de-Meia espera encontrar.

## Implicações para Integração
- **Tratamento de Exceções Crítico:** Se este endpoint for integrado em um aplicativo (Front-end) ou Agente MCP, é imperativo envolver a chamada em um bloco `try/catch`. Caso contrário, o aplicativo tentará fazer o "parse" de uma string HTML como se fosse JSON e sofrerá um `Crash`.
- **Aviso ao Usuário:** Como a rota está instável, o Agente de IA deve prever esse cenário 500 e devolver uma mensagem suave: *"Infelizmente, o serviço do Pé-de-Meia no SUAP está fora do ar ou com instabilidade no momento. Tente novamente mais tarde."*
