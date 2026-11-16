# `/api/ensino/mensagens/registro-exclusao/{mensagem_id}/`

| Campo | Valor |
|-------|-------|
| **Método** | `DELETE` (Segundo OpenAPI) |
| **Módulo API** | `ensino` (comunicação) |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Falha na execução (403 WAF) |

## Parâmetros
- `mensagem_id` (inteiro, obrigatório, path) — O ID numérico da mensagem que se deseja mover para a lixeira.

## Resposta Real (Resumo)
Durante o teste prático, o endpoint falhou ao retornar um HTML de erro `403 Forbidden` oriundo do Web Application Firewall (WAF) do IFS, em vez do booleano esperado na documentação. 

## Divergência com OpenAPI
A documentação `openapi.json` descreve o endpoint como aceitando o método HTTP `DELETE` e retornando `true` (booleano) em caso de sucesso.
Contudo, a infraestrutura de segurança do SUAP bloqueia requisições `DELETE` nesta rota. A resposta interceptada pelo WAF contém:
```html
<h1>Web Application Firewall</h1>
<p>This transfer is blocked by a Web Application Firewall.</p>
...
<td>Event Type</td><td>method restriction</td>
```

## Análise do Erro
> [!WARNING]
> O WAF (Web Application Firewall) está ativamente bloqueando o verbo `DELETE` nesta rota (`method restriction`).
> Ironicamente, o campo `operationId` interno do Swagger para essa rota é `api_endpoints_ensino_post_registro_exclusao` (com `post_` no nome). Existe a possibilidade de que este endpoint esteja acessível apenas via `POST` por trás dos panos ou que seja um erro puro de infraestrutura/configuração do firewall do instituto.

## Implicações para Integração
- **Uso no MCP:** 🚫 **NÃO RECOMENDADO**. Como o endpoint está quebrado por bloqueio de infraestrutura (`403 WAF`), o Assistente Virtual **não deve tentar excluir mensagens** via API para evitar possíveis banimentos temporários de IP ou bloqueios por acionar repetidamente gatilhos de segurança do firewall.
- **Alternativa:** O agente deve orientar o aluno a apenas marcar as mensagens como lidas (`/registro-leitura/` com método POST), já que essa funcionalidade está operando perfeitamente e limpa os avisos da tela principal.
