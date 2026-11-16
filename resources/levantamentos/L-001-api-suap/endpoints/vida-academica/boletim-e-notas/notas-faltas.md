# `/api/ifs/ensino/notas-faltas`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ifs` (Módulo Customizado do Instituto) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros
Não exige parâmetros. A API puxa o contexto de histórico acadêmico inteiro baseado no Token JWT do aluno logado.

## Resposta Real (Resumo)
Retorna o **Histórico Completo de Boletins** do estudante! Trata-se de um `Array` raiz listando todos os anos e períodos letivos cadastrados para aquele aluno. Dentro de cada período, é retornado o array de `disciplinas` ativas naquele semestre contendo:
- Código e nome da disciplina
- Status (`Cursando`, `Aprovado`, `Cancelado`)
- Média consolidada (`media`) e somatório de faltas (`faltas`)
- **Três vetores cruciais**: `notas_parciais` (notas puras), `recuperacoes` e `notas` (a nota definitiva que valeu para aquela etapa), geralmente em posições mapeando aos bimestres.
- A nota isolada da `prova_final` (se houver).

## Divergência com OpenAPI
Nenhuma divergência. O schema OpenAPI estava correto ao indicar que a rota devolveria um *Array* de objetos raiz em vez do formato de paginação comum (com as chaves `results`, `next`).

## Resposta Completa (Exemplo Resumido)
<details>
<summary>Expandir JSON</summary>

```json
[
  {
    "ano": 2026,
    "periodo": 1,
    "disciplinas": [
      {
        "codigo": "GRAD.4031",
        "nome": "PROGRAMAÇÃO PARA DISPOSITIVOS MÓVEIS",
        "media": null,
        "faltas": null,
        "situacao": "Cursando",
        "notas_parciais": [10, null, null, null],
        "recuperacoes": [null, null, null, null],
        "notas": [10, null, null, null],
        "prova_final": null
      }
    ]
  },
  {
    "ano": 2025,
    "periodo": 2,
    "disciplinas": [
      {
        "codigo": "GRAD.4026",
        "nome": "MODELAGEM DE PROCESSO DE NEGÓCIO",
        "media": 10,
        "faltas": null,
        "situacao": "Aprovado",
        "notas_parciais": [10, 10, null, null],
        "recuperacoes": [null, null, null, null],
        "notas": [10, 10, null, null],
        "prova_final": null
      }
    ]
  }
]
```
</details>

## Implicações para Integração
- **Substituto Mágico:** Como vimos que o endpoint `/api/ensino/meu-boletim/` padrão quebrou no servidor (Erro HTTP 500) durante os testes, esta rota customizada do IFS (`/api/ifs/ensino/notas-faltas`) atua como o substituto *perfeito* e até superior, pois descarrega o boletim de **todos** os semestres em uma única requisição (dispensando a necessidade de descobrir o "ano" e "periodo" atual).
- **Tratamento de Arrays de Notas:** Os arrays de `notas_parciais` e `notas` possuem tamanhos fixos correspondendo às etapas avaliativas definidas pela Pró-Reitoria, onde os valores `null` marcam etapas futuras não lançadas ou em branco.
- **Uso no MCP:** **Decisivo e Vital**. O Agente de IA usará isso sempre que for provocado a falar de rendimento acadêmico. Ex: *"Tirei quanto na primeira prova de Programação Mobile?"* ou *"Quantas faltas eu já tomei em IHC?"*. O agente simplesmente filtra o bloco cujo ano/semestre é o atual e inspeciona o objeto da disciplina.
