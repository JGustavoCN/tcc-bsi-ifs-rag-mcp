# `/api/ensino/meus-dados-aluno/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (perfil) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Parcial |

## Parâmetros
Este endpoint não requer nenhum parâmetro de URL ou query. Ele obtém o perfil acadêmico diretamente através do Token JWT do usuário autenticado.

## Resposta Real (Resumo)
Retorna os dados cadastrais acadêmicos consolidados do estudante. Isso inclui o ano/semestre de ingresso (`ingresso`), emails institucional e escolar, CPF, informações detalhadas do curso em andamento (`curso`, `matriz`), período atual (`periodo_referencia`), o total de períodos (`qtd_periodos`) e seu **IRA** (Índice de Rendimento Acadêmico).

## Divergência com OpenAPI
A estrutura do retorno é perfeitamente idêntica à especificação. A divergência parcial se deve exclusivamente ao fato de que propriedades numéricas como o `ira` são retornadas como strings formatadas no padrão brasileiro com vírgula (ex: `"8,7"`), o que quebra certas lógicas se houver tentativa de cast automático para float.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "ingresso": "2023/1",
  "email_academico": "discente.exemplo@academico.ifs.edu.br",
  "email_escolar": "-",
  "cpf": "***.***.***-**",
  "periodo_referencia": 7,
  "ira": "8,7",
  "curso": "039 - SISTEMAS DE INFORMAÇÃO (CAMPUS LAGARTO)",
  "matriz": "6822626 - SISTEMAS DE INFORMAÇÃO - CAMPUS LAGARTO - Presencial - TN - Código Curriculo: 662018 - 8 períodos - 2018",
  "qtd_periodos": 8,
  "situacao": "Migrado do Sigaa para o SUAP",
  "data_migracao": "01/04/2025 02:18:28",
  "impressao_digital": false,
  "emitiu_diploma": false,
  "educasenso": null
}
```
</details>

## Notas e Avisos
> [!WARNING]
> O `ira` vem como string com vírgula (`"8,7"`).
> O `cpf` e outras métricas vêm com suas respectivas máscaras de pontuação. Isso ajuda na exibição rápida em UI, mas exige um strip se o CPF for usado como foreign key para integrar com outros sistemas do instituto.

> [!NOTE]
> Os campos `curso` e `matriz` não retornam IDs numéricos relacionais, mas strings textuais extremamente longas, carregadas de descrição, modalidade e ano.

## Implicações para Integração
- **Tipagem:** Retorno de objeto único plano (`MeusDadosAlunoSchema`).
- **Uso no MCP:** Excelente endpoint para que o Assistente Virtual tome conhecimento do contexto profundo do aluno. Ele poderá cruzar a informação do `periodo_referencia` com o número máximo de `qtd_periodos` para calcular e dizer: *"Vejo que você está no seu penúltimo período, falta pouco para concluir Sistemas de Informação!"*
