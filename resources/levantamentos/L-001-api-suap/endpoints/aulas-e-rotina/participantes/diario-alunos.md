# `/api/ensino/diarios/{id_diario}/alunos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Não |

## Parâmetros
- `id_diario` (inteiro, obrigatório, path) — Identificador único do diário de classe. O ID pode ser obtido através de chamadas aos endpoints de diários (ex: `/api/ensino/diarios/{semestre}/`).
- `page` (inteiro, opcional, query) — Número da página para resultados paginados. Padrão: 1.

## Resposta Real (Resumo)
Retorna uma lista paginada dos alunos matriculados no diário especificado. Cada aluno contém identificador interno, nome completo, matrícula acadêmica e e-mail de contato.

## Divergência com OpenAPI
Nenhuma divergência encontrada. A resposta real está perfeitamente alinhada com o schema documentado (`PagedAlunoDiarioSchema`).

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 4382,
      "nome": "DISCENTE EXEMPLO A",
      "matricula": "202200XXXX",
      "email": "discente.a@academico.ifs.edu.br"
    },
    {
      "id": 5652,
      "nome": "DISCENTE EXEMPLO B",
      "matricula": "202301XXXX",
      "email": "discente.b@academico.ifs.edu.br"
    }
  ],
  "count": 17,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos
> [!NOTE]
> Este endpoint é muito útil para descobrir os colegas de classe de uma determinada disciplina.

## Implicações para Integração
- **Tipagem:** Retorno padrão paginado do Django REST Framework.
- **Uso no MCP:** Permite que o Assistente Virtual consulte se um determinado aluno está na mesma turma que o usuário logado, ou listar os colegas.
- **Para RAG:** Facilita a criação de contexto social para o aluno, sabendo quem divide a mesma disciplina com ele.
