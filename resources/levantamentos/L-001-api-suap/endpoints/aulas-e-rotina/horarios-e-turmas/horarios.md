# `/api/ifs/ensino/horarios`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ifs` (Módulo Customizado do Instituto) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros
Não exige parâmetros. O endpoint determina automaticamente o semestre letivo atual com base no aluno autenticado no Token JWT.

## Resposta Real (Resumo)
Retorna a **Grade Horária Semanal** do aluno em formato de blocos. A resposta é um `Array` raiz que contém sempre **exatamente 6 posições** (arrays internos). Estas 6 posições representam estaticamente os dias letivos da semana, de Segunda-feira (índice `0`) a Sábado (índice `5`).

Dentro do array de cada dia, são listados objetos representando as aulas daquele dia, com os seguintes dados:
- O nome da `disciplina`
- Um array de `horarios`, onde cada item representa um bloco de aula (geralmente de 50 min), informando a hora de `inicio`, `fim` e o `local` (ex: sala ou laboratório).
- Um array de `professores` responsáveis, incluindo o nome e um link direto para a foto do professor no SUAP (`url_foto`).

Dias sem aula (como o Sábado no exemplo) retornam simplesmente um array vazio `[]` na posição correspondente.

## Divergência com OpenAPI
Nenhuma. A especificação no `openapi.json` indicava o retorno como sendo um Array de Arrays de objetos (contendo `disciplina`, `horarios` e `professores`), e o retorno foi perfeitamente aderente.

## Resposta Completa (Exemplo Resumido de Segunda e Terça)
<details>
<summary>Expandir JSON</summary>

```json
[
  [
    {
      "disciplina": "EMPREENDEDORISMO",
      "horarios": [
        {
          "inicio": "19:00",
          "fim": "19:50",
          "local": "SALA 05 - BLOCO II (LAG)"
        },
        {
          "inicio": "19:50",
          "fim": "20:40",
          "local": "SALA 05 - BLOCO II (LAG)"
        }
      ],
      "professores": [
        {
          "nome": "Docente Responsável Exemplo D",
          "url_foto": "https://suap.ifs.edu.br/static/comum/img/default.jpg"
        }
      ]
    }
  ],
  [
    {
      "disciplina": "SEGURANÇA E AUDITORIA EM SISTEMAS DE INFORMAÇÃO",
      "horarios": [
        {
          "inicio": "13:50",
          "fim": "14:40",
          "local": "LAB DE INFORMÁTICA 05 - COINF (LAG)"
        }
      ],
      "professores": [
        {
          "nome": "Docente Responsável Exemplo E",
          "url_foto": "https://suap.ifs.edu.br/static/comum/img/default.jpg"
        }
      ]
    }
  ],
  [],
  [],
  [],
  []
]
```
</details>

## Implicações para Integração
- **Lógica Estática de Dias:** O client-side não precisa adivinhar de qual dia é cada bloco de aula. Sabe-se por contrato que a posição `0` é Segunda, a `1` é Terça e assim por diante. Basta iterar num mapa `[0: 'Segunda', 1: 'Terça', ...]`.
- **Informação Geográfica:** A presença constante da string `local` é fantástica para notificar o aluno em aplicativos móveis sobre para qual prédio/sala ele precisa se dirigir.
- **Uso no MCP:** Indispensável para o dia-a-dia. O Assistente de IA pode facilmente cruzar o `datetime` atual, pegar o índice do dia da semana, e responder precisamente a perguntas como: *"Onde vai ser minha aula de hoje às 19h?"* ou *"Quem é o professor da aula de agora?"*.
