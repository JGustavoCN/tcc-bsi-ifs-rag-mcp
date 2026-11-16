# `/api/ensino/materiais/{id_material}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Parcial |

## Parâmetros
- `id_material` (inteiro, obrigatório, path) — Identificador único do material didático.

## Resposta Real (Resumo)
Retorna os detalhes de um material específico, informando seu ID interno, data de cadastro, descrição e URL relativa para download. Diferente do endpoint de listagem, este não é paginado (retorna o objeto diretamente).

## Divergência com OpenAPI
A estrutura das chaves (`id`, `data`, `descricao`, `url`) está **idêntica** ao schema oficial (`MaterialSchema`).
Porém, observou-se uma **anomalia de comportamento (Regra de Negócio / Mock)** durante o teste real: a API foi chamada com o path param `360`, mas retornou o objeto com o campo `id: 221`. É possível que a base de dados de teste (SUAP real) possua algum mapeamento inconsistente ou que a recuperação envolva validação cruzada que altera o ID devolvido.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "id": 221,
  "data": "09/04/2025",
  "descricao": "Apresentação da Disciplona",
  "url": "/media/edu/material_aula/01_-Apresentacao_Disciplina-7c1747e3773c4118975e1ba1926e6722.pdf"
}
```
</details>

## Notas e Avisos
> [!WARNING]
> Assim como na listagem, a `url` retornada é **relativa**. É obrigatório concatenar com `https://suap.ifs.edu.br` antes de fazer o GET do arquivo.
> O `id` retornado no corpo da resposta pode diferir do `id_material` passado na URL. O sistema cliente deve lidar com essa possível inconsistência de forma segura.

## Implicações para Integração
- **Tipagem:** Objeto único (Material).
- **Uso no MCP:** O Agente pode utilizar este endpoint para buscar ativamente a URL de download de um material específico sem precisar baixar a lista paginada inteira do diário, desde que já tenha o `id_material`.
