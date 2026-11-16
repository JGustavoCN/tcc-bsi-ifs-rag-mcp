# `/api/ensino/disciplinas/{disciplina}/etapas/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Parcial |

## Parâmetros
- `disciplina` (inteiro, obrigatório, path) — É o ID do diário da disciplina. **Dica:** É o valor numérico que você resgata no campo `id` da listagem do endpoint `/api/ensino/disciplinas/{semestre}/`.
- `page` (inteiro, opcional, query) — Número da página para resultados paginados. Padrão: 1.

## Resposta Real (Resumo)
Retorna o plano de avaliações completo e as notas parciais alcançadas pelo aluno, agrupado pelas etapas da disciplina (ex: Etapa 1, Etapa 2, Recuperação, Prova Final).
Para cada etapa (`numero_etapa`), o endpoint lista um array de `avaliacoes`, com nome da prova/trabalho (`tipo`), sigla (`sigla`), regra matemática adotada (`forma_calculo`), data prevista (`data`) e a nota do aluno (`nota`).

## Divergência com OpenAPI
A única divergência repousa no detalhe do campo `nota`. O Swagger define `nota` como string, o que está correto, no entanto as notas retornam com formatação de vírgula (ex: `"10,0"`) ou então como nulas (`null`). O campo `data` também pode retornar vazio (`""`) quando não preenchido pelo professor.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "numero_etapa": 1,
      "avaliacoes": [
        {
          "tipo": "Recuperação",
          "sigla": "REC",
          "forma_calculo": "Maior Nota",
          "data": "21/07/2026",
          "nota": null
        },
        {
          "tipo": "Prova",
          "sigla": "A1",
          "forma_calculo": "Maior Nota",
          "data": "05/05/2026",
          "nota": "10,0"
        }
      ]
    }
  ],
  "count": 3,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos
> [!WARNING]
> Assim como em outros endpoints do boletim, qualquer processamento aritmético no Assistente Virtual exigirá que o campo `nota` seja convertido (trocar vírgula por ponto).
> Algumas datas vêm em branco (`""`).

> [!NOTE]
> A semântica do parâmetro `{disciplina}` neste endpoint pode ser confusa: embora se chame `disciplina`, **é o ID do diário**.

## Implicações para Integração
- **Tipagem:** Retorno paginado do DRF, objetos encadeados.
- **Uso no MCP:** O Agente Virtual pode ser questionado sobre "Quanto eu tirei no seminário da etapa 2 de Programação?" O agente buscará o ID da disciplina no semestre e então consultará este endpoint para obter as sub-avaliações.
