# `/api/ifs/ensino/diarios/{semestre}`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ifs` (Módulo Customizado) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros
- `semestre` (string, path) — Identificador do semestre, geralmente no formato `AAAA.S` (exemplo: `2026.1`).
- `page` (inteiro, opcional, query) — Parâmetro de paginação padrão.

## Resposta Real (Resumo)
Retorna uma lista de todos os **Diários do Aluno** em um semestre letivo específico. Trata-se de uma visão aprimorada e customizada em relação à rota padrão do SUAP. Cada objeto retornado nesta paginação possui:
- O `id` do diário em si.
- Um nó `disciplina` detalhando código, nome, carga horária e estatísticas em tempo real (como o consolidado de notas e faltas).
- Array de `professores` responsáveis, com nome, matrícula e o e-mail institucional.
- O mapeamento de `horarios` daquela disciplina (string do dia da semana e o range de horários "HH:MM - HH:MM").
- O objeto `local` com o nome da sala de aula física (ou laboratório).
- **O grande diferencial:** o atributo `ambiente_virtual`, que fornece diretamente o link para a plataforma de EAD correspondente (ex: url do convite do Google Classroom).

## Divergência com OpenAPI
Nenhuma. O DRF renderiza o JSON exatamente da forma como o schema foi tipado. 

## Resposta Completa (Exemplo Resumido)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 7950,
      "disciplina": {
        "id": 19580,
        "descricao": "ORIENTAÇÃO DE ESTÁGIO",
        "sigla": "GRAD.4030",
        "situacao": null,
        "ch_total_aula": 0,
        "ch_total_relogio": 0,
        "ch_cumprida_aula": 0,
        "qtd_faltas": 0,
        "qtd_avaliacoes": 0,
        "frequencia": 0,
        "notas": [],
        "medias": []
      },
      "professores": [
        {
          "id": 736,
          "nome": "Docente Responsável Exemplo B",
          "matricula": "246XXXX",
          "email": "docente.b@ifs.edu.br"
        }
      ],
      "horarios": [
        {
          "dia": "Quarta",
          "horario": "13:50 - 14:40"
        },
        {
          "dia": "Quarta",
          "horario": "14:40 - 15:30"
        }
      ],
      "local": {
        "id": 205,
        "sala": "LAB DE INFORMÁTICA 01 - COINF (LAG)"
      },
      "laboratorio": null,
      "ambiente_virtual": "https://classroom.google.com/c/<CLASSROOM_ANONIMIZADO_1>"
    }
  ],
  "count": 9,
  "next": null,
  "previous": null
}
```
</details>

## Implicações para Integração
- **Construção de Dashboard:** Os dados fornecidos são sob medida para construir um Painel de "Disciplinas do Semestre" para o aplicativo mobile, englobando na mesma tela o nome do professor com e-mail, as horas de aula, sala física e botão de link para o Classroom. Tudo isso numa requisição só (sem precisar iterar por cada diário individual).
- **Uso no MCP:** O Assistente de Inteligência Artificial pode usar este endpoint se for acionado para resolver problemas de rotina de início/meio de semestre. Perguntas como *"Como eu entro na sala de Projeto Integrador?"* ou *"Qual o e-mail do meu professor de Orientação de Estágio?"* serão rapidamente respondidas lendo as propriedades `ambiente_virtual` e `email` dentro de `professores`.
