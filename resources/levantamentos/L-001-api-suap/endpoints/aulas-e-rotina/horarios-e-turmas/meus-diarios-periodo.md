# `/api/ensino/meus-diarios/{ano_letivo}/{periodo_letivo}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (aulas e rotina) |
| **Auth** | Token de Servidor (Professor) |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Comportamento Restrito (404) |

## Parâmetros
- `ano_letivo` (inteiro, obrigatório, path) — Ano calendário (ex: `2026`).
- `periodo_letivo` (inteiro, obrigatório, path) — Semestre do ano letivo (ex: `1` ou `2`).
- `page` (inteiro, opcional, query) — Paginação para listas de diários.

## Resposta Real (Resumo)
Ao ser chamado com o token de um aluno (discente), a API responde com um erro HTTP `404 Not Found`.

## Divergência com OpenAPI
A documentação diz que este endpoint recupera os diários do professor filtrados por ano e período (retornando o payload `PagedDiarioProfessorSchema`). Assim como o endpoint raiz de diários de professores, este herda o comportamento silencioso de restrição de escopo de permissão. 
Como um aluno não tem registro correspondente na tabela de professores com o mesmo `user_id`, a view do Django REST devolve `404 Not Found` ao invés de um mais explícito `403 Forbidden`.

## Resposta Completa (Exemplo Discente)
<details>
<summary>Expandir JSON</summary>

```json
{
  "detail": "Not Found"
}
```
</details>

## Implicações para Integração
- **Uso no MCP:** 🚫 **Uso Vedado para Alunos**. Exatamente sob as mesmas premissas do equivalente não filtrado ([`meus-diarios`](meus-diarios.md)), a invocação deste endpoint deve ser inteiramente bloqueada na arquitetura focada no discente do Assistente Virtual.
- **Alternativa:** Para listar diários e disciplinas de um **aluno** utilizando o recorte de ano e período (semestre), continue utilizando o endpoint principal [`diarios-semestre/`](diarios-semestre.md) (passando o semestre no padrão ano+período, como `"20261"`).
