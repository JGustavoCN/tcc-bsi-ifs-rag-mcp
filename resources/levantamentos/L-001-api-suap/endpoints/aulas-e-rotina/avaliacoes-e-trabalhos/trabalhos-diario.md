# `/api/ensino/diarios/{id_diario}/trabalhos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Não |

## Parâmetros
- `id_diario` (inteiro, obrigatório, path) — Identificador único do diário de classe.
- `page` (inteiro, opcional, query) — Número da página para resultados paginados. Padrão: 1.

## Resposta Real (Resumo)
Retorna uma lista paginada dos trabalhos solicitados pelo professor no diário. Cada item inclui o título da atividade, as datas de solicitação e limite de entrega, a qual etapa avaliativa ele pertence, um booleano de expiração (`expirado`), as instruções detalhadas (`descricao`) e a URL para o documento anexo associado à tarefa.

## Divergência com OpenAPI
Nenhuma divergência encontrada. A estrutura retornada é perfeitamente idêntica à definição de `PagedTrabalhoSchema` presente na documentação oficial.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 4815,
      "titulo": "Atividade - 14/04",
      "data_solicitacao": "23/04/2026",
      "data_limite": "05/05/2026",
      "etapa": "1",
      "expirado": true,
      "descricao": "A atividade contará como presença referente ao dia 14/04.\r\nIrei realizar a implementação da mesma em sala no mesmo dia.",
      "url": "https://suap.ifs.edu.br/media/trabalhos/app_despesas-be9722e581254e47afc572106535a659.rar"
    }
  ],
  "count": 4,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos
> [!NOTE]
> Diferente dos materiais didáticos (onde a `url` retornada é relativa), a propriedade `url` retornada pelo endpoint de trabalhos **já é absoluta** (`https://suap.ifs.edu.br/media/trabalhos/...`).
> A descrição pode conter quebras de linha (`\r\n`) que precisam ser formatadas pela interface de visualização.
> A propriedade `expirado` (booleano) já indica facilmente se o trabalho ainda está em prazo de entrega aberto sem precisar de parser de data.

## Implicações para Integração
- **Tipagem:** Retorno padrão paginado do Django REST Framework.
- **Uso no MCP:** O Agente Virtual pode buscar ativamente trabalhos abertos (`expirado: false`) em múltiplos diários e notificar o usuário com a lista consolidada das tarefas pendentes e suas respectivas descrições e anexos.
- **Para RAG:** Crucial para cruzar prazos letivos com a agenda de atividades do estudante.
