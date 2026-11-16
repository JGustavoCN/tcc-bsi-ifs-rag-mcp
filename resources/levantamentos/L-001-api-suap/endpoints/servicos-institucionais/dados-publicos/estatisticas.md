# `/api/institucional/estatisticas/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `institucional` |
| **Auth** | Endpoint Público (Não requer autenticação/Token) |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros
Não exige parâmetros.

## Resposta Real (Resumo)
Retorna um JSON extremamente enxuto contendo os grandes números globais do Instituto Federal de Sergipe (SUAP). Trata-se de um snapshot em tempo real do "Dashboard" da instituição. A API consolida e retorna:
- Quantidade de **alunos ativos** (matriculados regulares)
- Quantidade de **servidores ativos**
- Número atual de **projetos de extensão** em execução
- Número atual de **projetos de pesquisa** em execução

## Divergência com OpenAPI
Nenhuma divergência foi identificada. O schema previsto (com 4 variáveis do tipo inteiro contidas dentro de `results`) foi entregue de forma fidedigna. Vale notar apenas o padrão curioso onde, apesar de não ser uma listagem iterativa, o Django REST Framework embalou o objeto `results` com as chaves de paginação vazias (`next`, `previous`).

## Resposta Completa
<details>
<summary>Expandir JSON</summary>

```json
{
  "next": null,
  "previous": null,
  "results": {
    "alunos_ativos": 9622,
    "servidores_ativos": 1426,
    "projetos_extensao_em_execucao": 118,
    "projetos_pesquisa_em_execucao": 191
  }
}
```
</details>

## Implicações para Integração
- **Tipagem:** Retorno estático e veloz. Diferente de outros endpoints onde o `results` é um array `[]`, aqui o `results` é um único objeto dicionário `{}` contendo as chaves. O App Front-end deve atentar-se ao mapeamento direto (ex: `response.data.results.alunos_ativos`).
- **Uso no MCP:** Excelente endpoint "quebra-gelo" ou informativo de curiosidade. O Assistente Virtual pode utilizá-lo quando instigado sobre o tamanho da instituição: *"Nossa comunidade é enorme! Hoje somos 9.622 alunos e 1.426 servidores ativos no IFS, conduzindo mais de 300 projetos simultâneos!"*.
