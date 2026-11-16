# `/api/ensino/diarios/{id_diario}/materiais/`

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
Retorna uma lista paginada dos materiais didáticos vinculados a um determinado diário. Cada item fornece o ID do material, a data de cadastro, uma breve descrição textual e a URL para download direto do arquivo associado (ex: PDF).

## Divergência com OpenAPI
Nenhuma divergência encontrada. A estrutura retornada atende fielmente à definição de `PagedMaterialSchema` presente na documentação oficial.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 360,
      "data": "09/04/2025",
      "descricao": "Apresentação da Disciplona",
      "url": "/media/edu/material_aula/01_-Apresentacao_Disciplina-7c1747e3773c4118975e1ba1926e6722.pdf"
    },
    {
      "id": 361,
      "data": "09/04/2025",
      "descricao": "02 -Visão Geral, Instalação e Configuração",
      "url": "/media/edu/material_aula/02_-Vis%C3%A3o_Geral_Instala%C3%A7%C3%A3o_e_Configura%C3%A7%C3%A3o-d2e95a71c2304e779ec4b17e9497bceb.pdf"
    }
  ],
  "count": 2,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos
> [!NOTE]
> A URL devolvida pelo endpoint na propriedade `url` é um caminho relativo, o que exige a concatenação manual com o domínio base (ex: `https://suap.ifs.edu.br`) para viabilizar o download via MCP ou aplicação cliente.

## Implicações para Integração
- **Tipagem:** Retorno padrão paginado do Django REST Framework.
- **Uso no MCP:** O agente pode listar os materiais de um diário e usar a URL para baixar os PDFs associados para extração de texto em tempo real, fornecendo um mini-tutor particular que lê os próprios slides do professor.
- **Para RAG:** Extrema utilidade para mapeamento e vetorização do contexto disciplinar; uma skill MCP que combine listagem deste endpoint e download pode popular bases vetoriais de estudo.
