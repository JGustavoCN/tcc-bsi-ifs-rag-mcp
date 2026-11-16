# `/api/ensino/meus-diarios-ead/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | 🔴 401 Unauthorized |

## Resposta Real
**Acesso Negado.** Apesar do OpenAPI documentar livremente este endpoint listando *"todos os diários de um aluno ou professor EAD"*, testes com um aluno de Graduação resultaram invariavelmente em `401 Unauthorized`.

Pode haver múltiplas razões para isso no DRF:
1. O aluno não está vinculado estritamente ao regime `EAD` institucional (sendo um aluno presencial com disciplinas híbridas).
2. A rota pode ter sido depreciada ou bloqueada para escopos públicos.

## Implicações para Integração
- Evitar o uso em rotinas amplas.
- Para obter salas virtuais e links EAD, use **sempre** a rota substituta da Pró-Reitoria: `/api/ifs/ensino/diarios/{semestre}` que tem funcionado perfeitamente (Status 200) e retorna a propriedade `ambiente_virtual`.
