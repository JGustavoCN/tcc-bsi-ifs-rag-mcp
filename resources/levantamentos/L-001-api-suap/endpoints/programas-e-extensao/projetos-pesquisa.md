# `/api/pesquisa/projetos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `pesquisa` |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma (Payload extenso) |

## Parâmetros
- `page` (inteiro, opcional, query) — Paginação da lista de projetos de pesquisa.

## Resposta Real (Resumo)
Retorna uma lista paginada e bastante detalhada de **projetos de pesquisa institucionais** do IFS, incluindo tanto projetos *em execução* quanto os *concluídos*. Cada registro da lista traz dados completos da pesquisa: título, um resumo aprofundado (que chega formatado em HTML nativo com tags `p`, `table`, etc.), datas de início e fim (`dt_inicio`, `dt_final`), o campus onde a pesquisa é sediada (`campus_sigla`, `campus_nome`) e informações cruciais sobre liderança (nome e e-mail do coordenador do projeto).

## Divergência com OpenAPI
Nenhuma divergência foi identificada. O schema previsto era simples e assim foi mantido. O ponto de maior observação é o peso e a formatação textual (HTML) do campo `resumo`.

## Resposta Completa (Exemplo Resumido de 1 Projeto)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "content_type": "pesquisa.projeto",
      "id": 445,
      "titulo": "CIDADES MAIS VERDES: BEM-ESTAR URBANO E ARBORIZAÇÃO EM ITABAIANA -SE",
      "resumo": "<p data-end=\"553\" data-start=\"156\">O projeto tem como objetivo principal avaliar as condições ambientais...</p>",
      "dt_inicio": "2026-04-13",
      "dt_final": "2026-11-30",
      "situacao": "Em execução",
      "edital": 0,
      "campus_sigla": "ITA",
      "campus_nome": "CAMPUS ITABAIANA",
      "campus_nome_formatado": "Itabaiana",
      "nome_coordenador": "Coordenador Pesquisa Exemplo",
      "email_coordenador": "coord.pesquisa@ifs.edu.br"
    }
  ],
  "count": 218,
  "next": "https://suap.ifs.edu.br/api/pesquisa/projetos/?page=2",
  "previous": null
}
```
</details>

## Implicações para Integração
- **Tipagem:** O campo `resumo` possui grande quantidade de texto formatado como HTML puro. Se isso for consumido no frontend (mobile ou React), será necessário utilizar ferramentas nativas ou bibliotecas para sanitizar e renderizar o HTML (ex: `dangerouslySetInnerHTML`).
- **Uso no MCP:** Brilhante ferramenta de descoberta. O Assistente Virtual pode receber uma pergunta do aluno (*"Existem projetos de pesquisa sobre Sustentabilidade no meu campus?"*) e atuar puxando essa lista, filtrando e omitindo o HTML no retorno inicial para economizar tokens, entregando apenas: Título, Status e o e-mail do Coordenador para contato.
