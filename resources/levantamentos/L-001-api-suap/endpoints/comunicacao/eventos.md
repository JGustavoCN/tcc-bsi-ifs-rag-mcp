# `/api/midia/eventos/ativos-deferidos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `midia` (comunicação) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma (Payload imenso e fiel) |

## Parâmetros
- `page` (inteiro, opcional, query) — Paginação da lista de eventos.

## Resposta Real (Resumo)
Retorna uma lista paginada com todos os **eventos institucionais ativos e deferidos** no SUAP. A resposta de cada evento é um mega-payload de alto detalhamento, que engloba: dados cadastrais (nome, apresentação/texto descritivo, campus sede, local físico), campos temporais (`data_inicio`, `horario_formatado`, status como `Em breve` ou `Finalizado`), certificação (`carga_horaria_em_segundos`), além das janelas de período de inscrição e o quadro completo de programação de minicursos.

## Divergência com OpenAPI
A documentação previa a estrutura com o `EventoSchema` e a prática demonstrou que ela é devidamente respeitada. Notavelmente, os objetos internos `periodos_inscricoes` e `programacao` (que mostram cada palestra e atividade do evento com horários e quantidade de vagas disponíveis) vieram maravilhosamente detalhados.

## Resposta Completa (Exemplo Resumido de 1 Evento)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "content_type": "eventos.evento",
      "id": 698,
      "nome": "Jornada da Informática 2026",
      "apresentacao": "A Jornada da Informática é um espaço de encontro...",
      "carga_horaria_em_segundos": 57600,
      "imagem": null,
      "local": "IFS Lagarto",
      "periodo_formatado": "11/06/2026 das 09:00 às 22:00",
      "data_inicio": "2026-06-11",
      "hora_inicio": "09:00:00",
      "campus": "LAG",
      "link_suap": "https://suap.ifs.edu.br/eventos/inscricao/1/698/",
      "estah_em_periodo_inscricao": true,
      "situacao": "Em breve",
      "periodos_inscricoes": [
        {
          "tipo_participacao": "Participante",
          "periodo_formatado": "20/05/2026 às 14:36 até 25/05/2026 às 22:00"
        }
      ],
      "programacao": [
        {
          "data": "2026-06-11",
          "atividades": [
            {
              "id": 932,
              "tipo": "Oficina",
              "descricao": "Workshop de Python",
              "limite_inscricoes": 30,
              "vagas_disponiveis": 13
            }
          ]
        }
      ]
    }
  ],
  "count": 12,
  "next": null,
  "previous": null
}
```
</details>

## Implicações para Integração
- **Tipagem:** Lista paginada gigantesca. É importante não "afogar" o limite de contexto (tokens) do LLM enviando toda a programação de 15 eventos de uma só vez. A lógica de RAG ideal do Assistente Virtual para esse endpoint seria: mapear apenas os campos essenciais (`id`, `nome`, `campus`, `link_suap` e `situacao`) e descartar os textões de `apresentacao` quando for listar opções, expandindo os detalhes somente se o aluno perguntar especificamente sobre aquele evento.
- **Uso no MCP:** Oportunidade absurda de engajamento. O Assistente Virtual pode cruzar o `campus` daquele aluno (ex: `"LAG"`) com o campo `campus` do evento e fazer uma recomendação ativa: *"Vi que as inscrições para a Jornada da Informática no seu campus estão abertas, já tem até oficina com poucas vagas disponíveis! Dá uma olhada no link..."*.
