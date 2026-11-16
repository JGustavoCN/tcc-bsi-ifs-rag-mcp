# `/api/ensino/meu-boletim/{ano_letivo}/{periodo_letivo}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (boletim) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | 🔴 Quebrado (Error 500) |

## Parâmetros
- `ano_letivo` (inteiro, obrigatório, path) — Ano calendário (ex: `2026`).
- `periodo_letivo` (inteiro, obrigatório, path) — Semestre no ano letivo (ex: `1` ou `2`).
- `page` (inteiro, opcional, query) — Páginação padrão.

## Resposta Real (Resumo)
O endpoint está **completamente quebrado no lado do servidor**.
Quando informado um período letivo inexistente ou futuro (ex: `2026` e `7`), ele simplesmente não encontra dados e devolve uma lista vazia `[]` com status 200.
Entretanto, ao se informar um período letivo real e válido para o aluno (ex: `2026` e `1`), o servidor da API do SUAP causa uma exceção não tratada no backend (Django) e retorna uma página HTML completa de erro `500 Internal Server Error` (Tela de "Erro no Sistema").

## Divergência com OpenAPI
A documentação afirma que o endpoint deveria retornar um JSON paginado contendo detalhes valiosos como `carga_horaria`, `percentual_carga_horaria_frequentada`, `media_disciplina`, e detalhamento de `nota_etapa_1`, `nota_etapa_2`, etc. Devido ao erro de infraestrutura do SUAP, esse contrato não está sendo cumprido para chamadas com dados reais.

## Resposta Completa (Exemplo de Falha)
<details>
<summary>Expandir HTML (Erro 500)</summary>

```html
<!DOCTYPE HTML><html lang="pt-br" ><head><title> - SUAP: Sistema Unificado de Administração Pública</title>
...
<div class="title-container"><h2>Erro no Sistema</h2></div><p class="alert alert-warning">Um e-mail reportando o erro foi enviado para a equipe de desenvolvimento do SUAP. Desculpe-nos pelo transtorno.</p>
...
```
</details>

## Análise do Erro
> [!CAUTION]
> **Você não está fazendo nada errado.** Erros da família `5xx` (neste caso `500`) indicam exclusivamente falhas de código ou banco de dados no backend do servidor. Como o erro ocorre justamente quando os parâmetros estão **corretos** e preenchidos (ano 2026, período 1), significa que o SUAP quebra na hora de montar a serialização do seu boletim.

## Implicações para Integração
- **Uso no MCP:** 🚫 **INUTILIZÁVEL no momento**. O Assistente Virtual não poderá depender deste endpoint para consultar o boletim consolidado enquanto a equipe de TI do instituto não subir uma correção.
- **Plano B Estratégico:** Para consultar o boletim de notas, o MCP deverá continuar a depender do endpoint [`disciplinas-semestre/`](../requisitos-e-historico/disciplinas-semestre.md), que também traz as médias parciais daquele semestre, em conjunto com [`disciplinas-etapas/`](disciplinas-etapas.md). Felizmente, os outros endpoints suprem a falta deste perfeitamente.
