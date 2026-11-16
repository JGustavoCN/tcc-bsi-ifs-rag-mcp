# `/api/ensino/minhas-proximas-avaliacoes/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (avaliações) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma (Apenas resultado vazio) |

## Parâmetros
- `page` (inteiro, opcional, query) — Paginação para a lista de avaliações.

## Resposta Real (Resumo)
Retorna uma lista contendo as próximas provas, avaliações e entregas cadastradas pelos professores em todos os diários abertos do aluno. No teste atual, retornou uma lista vazia `[]` com status 200 (OK), pois não há avaliações agendadas para datas futuras (no momento da requisição).

## Divergência com OpenAPI
Nenhuma divergência estrutural. A resposta obedece perfeitamente ao padrão de lista paginada. O OpenAPI indica que os objetos desta lista possuirão propriedades incrivelmente úteis como `tipo` (ex: Prova, Seminário), `descricao`, `data`, `nota_maxima`, e o nome/rótulo do `diario` onde a prova irá acontecer.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [],
  "count": 0,
  "next": null,
  "previous": null
}
```
</details>

## Implicações para Integração
- **Tipagem:** Lista paginada. O Agente e o front-end devem estar preparados para lidar corretamente com a condição `results.length === 0` e interpretar de forma amigável: *"Você não tem avaliações agendadas."*.
- **Uso no MCP:** Este é um dos endpoints mais **Proativos** que podemos plugar no Assistente Virtual. Idealmente, o Assistente poderá rodar este endpoint "em background" assim que a sessão do aluno iniciar e, se a lista *não* estiver vazia, ele inicia a conversa emitindo um alerta: *"Atenção! Você tem uma prova de [Disciplina] valendo [nota_maxima] pontos agendada para amanhã!"*
