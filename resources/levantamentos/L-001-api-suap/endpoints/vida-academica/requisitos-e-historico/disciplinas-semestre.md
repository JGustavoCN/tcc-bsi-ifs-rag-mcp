# `/api/ensino/disciplinas/{semestre}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Parcial |

## Parâmetros
- `semestre` (string, obrigatório, path) — Semestre letivo no formato `AAAA.S` (ex: `2026.1`).
- `page` (inteiro, opcional, query) — Número da página para resultados paginados. Padrão: 1.

## Resposta Real (Resumo)
Retorna uma lista paginada com o boletim resumido de todas as disciplinas/diários em que o aluno está (ou esteve) matriculado no semestre informado.
Inclui o ID (equivalente ao `id_diario`), descrição (nome da disciplina), sigla, situação atual (ex: Cursando, Cancelado), estatísticas de carga horária e presenças/faltas, além de arrays detalhando as notas (`N1`, `N2`) e médias (`MD`, `MFD`, `NAF`).

## Divergência com OpenAPI
A documentação no `openapi.json` descreve os campos `notas` e `medias` genericamente como arrays vazios `[]` em seu exemplo.
Na prática, o retorno é um array de objetos onde cada objeto possui um `tipo` (string) e uma `nota` (que pode ser `null` caso não lançada, ou uma `string` numérica com **vírgula**, ex: `"10,0"` ou `"4,5"`).

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 143313,
      "descricao": "PROGRAMAÇÃO PARA DISPOSITIVOS MÓVEIS",
      "sigla": "GRAD.4031",
      "situacao": {
        "rotulo": "Cursando",
        "status": "info"
      },
      "ch_total_aula": 72,
      "ch_total_relogio": 60,
      "ch_cumprida_aula": 44,
      "qtd_faltas": 0,
      "qtd_avaliacoes": 2,
      "frequencia": 100,
      "notas": [
        {
          "tipo": "N1",
          "nota": "10,0"
        },
        {
          "tipo": "N2",
          "nota": null
        }
      ],
      "medias": [
        {
          "tipo": "MD",
          "nota": null
        },
        {
          "tipo": "MFD",
          "nota": null
        },
        {
          "tipo": "NAF",
          "nota": null
        }
      ]
    }
  ],
  "count": 9,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos
> [!WARNING]
> Cuidado com a propriedade `nota` nos arrays de `notas` e `medias`: ela não retorna um `float`. Ela retorna uma `string` no formato brasileiro (com vírgula) ou `null`. Qualquer tentativa de cálculo exigirá um parser (`replace(',', '.')`).

> [!NOTE]
> O campo `id` de cada objeto dentro deste endpoint corresponde exatamente ao **`id_diario`** que deve ser usado para consultar aulas, materiais e trabalhos daquela disciplina na aba de `Aulas e Rotina`.
> Este é o principal endpoint para se obter os `id_diario` de um aluno em um dado semestre letivo!

## Implicações para Integração
- **Tipagem:** Retorno paginado do DRF, objetos complexos em `notas` e `medias`.
- **Uso no MCP:** **Crucial**. É através deste endpoint que o agente descobrirá quais são os IDs dos diários ativos do aluno no semestre corrente, para então consultar materiais, trabalhos e turmas do dia.
