# `/api/extensao/projetos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `extensao` |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma (Payload idêntico ao de pesquisa) |

## Parâmetros
- `page` (inteiro, opcional, query) — Paginação da lista de projetos de extensão.

## Resposta Real (Resumo)
Retorna uma lista paginada e bastante rica em detalhes de **projetos de extensão institucionais** do IFS (tanto os projetos em execução quanto os já concluídos). A estrutura do JSON devolvido é essencialmente um espelho do endpoint de *projetos de pesquisa*: retorna o título principal, um extenso resumo da proposta (frequentemente contendo estilos, marcações, e parágrafos em HTML puro vindos do editor do SUAP), período de vigência (`dt_inicio` e `dt_final`), status atual (`situacao`), campus de lotação e dados públicos de contato da coordenação (nome e e-mail).

## Divergência com OpenAPI
Nenhuma divergência estrutural em relação à documentação oficial. A resposta é fiel ao contrato esperado. Reitera-se a ressalva já apontada no endpoint de pesquisa: o campo `resumo` possui formatação HTML.

## Resposta Completa (Exemplo Resumido de 1 Projeto)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "content_type": "projetos.projeto",
      "id": 86,
      "titulo": "SST na Produção Artesanal de Fogos: Assessoria Técnica e Acompanhamento Orientativo em Estância/SE",
      "resumo": "<p style=\"text-align:justify;\">O projeto de extensão...</p>",
      "dt_inicio": "2025-10-24",
      "dt_final": "2026-01-30",
      "situacao": "Concluído",
      "edital": 0,
      "campus_sigla": "EST",
      "campus_nome": "CAMPUS ESTANCIA",
      "campus_nome_formatado": "Estancia",
      "nome_coordenador": "Coordenador Extensão Exemplo",
      "email_coordenador": "coord.extensao@ifs.edu.br"
    }
  ],
  "count": 134,
  "next": "https://suap.ifs.edu.br/api/extensao/projetos/?page=2",
  "previous": null
}
```
</details>

## Implicações para Integração
- **Tipagem:** Tal como ocorre nos projetos de pesquisa, o campo `resumo` possui grande quantidade de texto formatado como HTML nativo. Aplicações visuais client-side precisarão tratar esse HTML (sanitizar para texto limpo ou fazer bypass via `dangerouslySetInnerHTML` em frameworks como React).
- **Uso no MCP:** Oportunidade excelente para responder consultas acadêmicas. O Assistente Virtual pode ser questionado: *"Como o IFS contribui com a comunidade através de extensão?"* ou *"Quais são os projetos de extensão ativos no Campus Estância?"* e devolver resultados ricos com as informações de contato do coordenador. Idealmente, para evitar consumo excessivo de tokens e truncamentos, o agente deve ignorar o campo `resumo` ao exibir uma listagem de vários projetos.
