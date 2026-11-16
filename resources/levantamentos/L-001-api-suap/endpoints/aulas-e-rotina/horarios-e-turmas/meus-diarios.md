# `/api/ensino/meus-diarios/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (aulas e rotina) |
| **Auth** | Token de Servidor (Professor) |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Comportamento Restrito (404) |

## Parâmetros
- `page` (inteiro, opcional, query) — Paginação para listas de diários.

## Resposta Real (Resumo)
Ao ser chamado com o token de um aluno (discente), a API responde com um erro HTTP `404 Not Found`.

## Divergência com OpenAPI
A documentação descreve o schema do endpoint (`PagedDiarioAbertoProfessorSchema`) e diz que ele recupera os diários "do professor". Contudo, não documenta a **restrição rigorosa de escopo de permissão**. 
O retorno `404 Not Found` (ao invés de um mais adequado `403 Forbidden` ou `401 Unauthorized`) é uma peculiaridade do framework de backend do SUAP (DRF). Ele provavelmente injeta o ID do usuário logado na query de professores; como o perfil de aluno não encontra correspondência na tabela de docentes, a query volta vazia, disparando um status de objeto "não encontrado" em vez de restrição de permissão.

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
- **Uso no MCP:** 🚫 **Uso Vedado para Alunos**. O Assistente Virtual Acadêmico atual, por focar inteiramente na experiência do estudante, não deverá acessar nem tentar rotear comandos para este endpoint, sob pena de encontrar falhas constantes.
- **Alternativa:** Para listar os diários correntes e a grade horária de um **aluno**, o MCP deve utilizar impreterivelmente o endpoint genérico [`diarios-semestre/`](diarios-semestre.md) e a sua visão de notas equivalente [`disciplinas-semestre/`](../../vida-academica/requisitos-e-historico/disciplinas-semestre.md).
