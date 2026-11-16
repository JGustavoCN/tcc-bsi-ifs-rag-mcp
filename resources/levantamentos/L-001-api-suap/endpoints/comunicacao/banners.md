# `/api/midia/banners/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `midia` (comunicação) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma (Apenas resultado vazio) |

## Parâmetros
- `page` (inteiro, opcional, query) — Paginação para a lista de banners.

## Resposta Real (Resumo)
Retorna uma lista paginada contendo os banners institucionais ativos publicados pelo portal do SUAP/IFS, usualmente utilizados no carrossel de notícias ou avisos globais da intranet. No teste atual, a API retornou uma lista vazia `[]` com status HTTP 200 (OK), indicando que não há campanhas ou banners ativos no sistema neste momento.

## Divergência com OpenAPI
Nenhuma divergência de estrutura. O endpoint obedeceu perfeitamente à promessa paginada. O OpenAPI define o objeto contido no array através do `BannerSchema`, informando que cada banner terá `titulo`, URL da `imagem`, `tipo`, um `link` externo de redirecionamento, e as datas de vigência da campanha (`data_inicio` e `data_termino`).

## Resposta Completa (Exemplo Vazio)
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
- **Tipagem:** Lista de objetos multimídia. Baseado no comportamento histórico do framework Django, é muito provável que o campo `imagem` retorne um path relativo (ex: `/media/midia/banners/foto.jpg`), forçando o front-end ou o MCP a concatenar o domínio base (`https://suap.ifs.edu.br`) antes de renderizar a imagem para o usuário.
- **Uso no MCP:** Trata-se de uma ferramenta informativa global. O Assistente Virtual pode ser programado com um prompt *"Mostre os avisos gerais da instituição"* e puxar esses banners para compor um mural de notícias formatado em Markdown com links e thumbnails interativos no chat.
