# `/api/administracao/meus-processos-fisicos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `administracao` |
| **Auth** | Token do aluno ou servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Nenhuma |

## Parâmetros (Query Opcionais)
- `page` (inteiro) — Controlador de paginação. Padrão: 1.
- `assunto`, `status`, `uo`, `data_cadastro` (strings) — Filtros opcionais para pesquisar processos específicos.

## Resposta Real (Resumo)
Retorna uma paginação com a lista dos **Processos Físicos e Eletrônicos** abertos pelo usuário (ou em que ele é parte interessada) no sistema de Protocolo/Administração do SUAP. 

No nosso teste, como o aluno logado não possuía nenhum processo protocolado no momento, a API retornou o status HTTP `200 OK` com o array `results` devidamente vazio.

## Divergência com OpenAPI
Nenhuma divergência. O retorno respeitou fielmente a estrutura padrão de listas paginadas (`count`, `next`, `previous`, `results`).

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

### Estrutura do Schema (Quando há resultados)
Se houvesse resultados, cada objeto dentro de `results` teria os campos:
- `id`
- `numero_processo`
- `interessado`
- `assunto`
- `data_cadastro`
- `campus`
- `situacao`
- `tramites` (array com o histórico de movimentações)

## Implicações para Integração
- **Acompanhamento de Demandas:** Rota essencial para alunos e servidores. Alunos costumam abrir processos para Auxílios Estudantis, Quebra de Pré-Requisitos e Revisão de Notas.
- **Uso no MCP:** O Agente de IA pode consumir esta rota caso o aluno pergunte: *"Como está o andamento do meu processo de auxílio transporte?"*. O Agente lerá a lista, encontrará o processo pelo `assunto` e relatará a propriedade `situacao` e o último item do array de `tramites`.
