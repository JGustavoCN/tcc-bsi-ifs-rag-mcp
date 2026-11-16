# `/api/ensino/diarios/{id_diario}/topicos/`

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
Retorna uma lista paginada dos tópicos de discussão do diário (também chamados de Fórum do Diário). Cada tópico inclui título, descrição, data de postagem, usuário que o criou, e uma lista de respostas/comentários de outros usuários. Informa também através de uma flag booleana se a postagem pertence ao próprio usuário logado (`proprio`).

## Divergência com OpenAPI
Nenhuma divergência. O retorno testado segue o contrato estabelecido na documentação do swagger de forma rigorosa (`PagedTopicoSchema`).

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 792,
      "titulo": "Link do grupo da disciplina SEGURANÇA E AUDITORIA EM SI",
      "descricao": "Acesse este link: https://chat.whatsapp.com/CN4VvJlPOIb3c6kKSQfDlZ?mode=gi_t",
      "data": "09/03/2026 23:37:01",
      "etapa": "1",
      "usuario": "Jean Santos (2505768)",
      "proprio": false,
      "respostas": []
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
> A propriedade `usuario` retorna o nome do autor da postagem já formatado com a matrícula entre parênteses (ex: `Jean Santos (2505768)`).
> A propriedade `proprio` permite que o frontend saiba instantaneamente se aquele comentário/tópico foi feito pelo usuário atual (útil para habilitar/desabilitar botões de edição ou exclusão caso o SUAP as disponibilize depois).

## Implicações para Integração
- **Tipagem:** Retorno padrão paginado do Django REST Framework contendo chaves encadeadas (lista de respostas dentro do objeto tópico).
- **Uso no MCP:** O Assistente Virtual pode varrer os tópicos da disciplina para procurar links úteis postados pelo professor (ex: links de grupos de WhatsApp, avisos, links de turmas virtuais secundárias).
- **Para RAG:** Excelente fonte de dados para responder perguntas informais como "Alguém mandou o link do grupo da disciplina X?"
