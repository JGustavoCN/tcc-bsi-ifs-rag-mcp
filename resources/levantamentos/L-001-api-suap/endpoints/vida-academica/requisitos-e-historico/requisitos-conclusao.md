# `/api/ensino/requisitos-conclusao/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (histórico) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Parcial |

## Parâmetros
Este endpoint não requer nenhum parâmetro de rota ou de query. O aluno cujo histórico será analisado é inferido através do Token JWT de autenticação.

## Resposta Real (Resumo)
Retorna o nível de conclusão do curso do aluno. O payload traz o percentual global do curso já finalizado (`percentual_cumprida`) e o detalhamento das Cargas Horárias (CH) — contendo *ch_esperada*, *ch_cumprida* e *ch_pendente* — divididas pelos blocos da matriz curricular: disciplinas regulares (obrigatórias, optativas, eletivas), seminários, TCC, atividades complementares, estágios e afins.

## Divergência com OpenAPI
A divergência principal ocorre no campo `percentual_cumprida`. O OpenAPI sugere que esse campo seja retornado como um tipo numérico (exibido como `0` no exemplo padrão). Contudo, o backend envia uma string contendo o valor decimal separado por ponto, como por exemplo `"74.50"`. Os demais campos de CH (`ch_esperada`, `ch_cumprida`, etc.) retornam perfeitamente como inteiros.

## Resposta Completa (Exemplo Parcial)
<details>
<summary>Expandir JSON</summary>

```json
{
  "percentual_cumprida": "74.50",
  "regulares_obrigatorios": {
    "ch_esperada": 2790,
    "ch_cumprida": 2205,
    "ch_pendente": 585
  },
  "regulares_optativos": {
    "ch_esperada": 180,
    "ch_cumprida": 30,
    "ch_pendente": 150
  },
  "eletivos": {
    "ch_esperada": 0,
    "ch_cumprida": 45,
    "ch_pendente": 0
  },
  "atividades_complementares": {
    "ch_esperada": 0,
    "ch_cumprida": 0,
    "ch_pendente": 0
  },
  "tcc": {
    "ch_esperada": 30,
    "ch_cumprida": 0,
    "ch_pendente": 30
  },
  "totais": {
    "ch_esperada": 3000,
    "ch_cumprida": 2235,
    "ch_pendente": 765
  }
}
```
</details>

## Notas e Avisos
> [!NOTE]
> A API é robusta o suficiente para calcular e retornar as propriedades com base na matriz do curso do aluno. Caso o curso não exija um TCC, por exemplo, ele retorna a carga esperada e cumprida desse bloco zeradas (`0`).

> [!WARNING]
> O campo `percentual_cumprida` vem como `string` (ex: `"74.50"`). O frontend ou o agente precisará convertê-lo explicitamente para float (numérico) se for usar esse dado na interface para renderizar uma barra de progresso.

## Implicações para Integração
- **Tipagem:** Objeto único constante com nós estritos por categoria de ensino.
- **Uso no MCP:** Uma das consultas mais úteis e de maior engajamento para um Assistente Virtual Estudantil. Permite responder na hora perguntas como *"Quantas horas faltam para eu me formar?"* ou *"Já atingi as minhas horas de Atividades Complementares?"*, cruzando a `ch_pendente` do respectivo bloco.
