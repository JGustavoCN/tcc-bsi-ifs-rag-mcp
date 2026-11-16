# `/api/ensino/diarios/{id_diario}/professores/`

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
Retorna uma lista paginada dos professores vinculados ao diário especificado. Cada professor contém identificador, nome completo, matrícula e e-mail de contato.

## Divergência com OpenAPI
Nenhuma divergência encontrada. A resposta da API bate perfeitamente com o schema oficial documentado.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 454,
      "nome": "Docente Responsável Exemplo A",
      "matricula": "158XXXX",
      "email": "docente.a@ifs.edu.br"
    }
  ],
  "count": 1,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos
> [!NOTE]
> Um diário de classe pode ter mais de um professor associado (ex: disciplinas com co-docência ou professores substitutos).

## Implicações para Integração
- **Tipagem:** Retorno padrão paginado do Django REST Framework.
- **Uso no MCP:** Essencial para ferramentas que necessitam identificar quem está ministrando a disciplina, especialmente útil para encaminhar dúvidas de alunos ao responsável correto.
- **Para RAG:** Pode ser combinado com os dados da disciplina para responder perguntas como "Quem é meu professor de X?".
