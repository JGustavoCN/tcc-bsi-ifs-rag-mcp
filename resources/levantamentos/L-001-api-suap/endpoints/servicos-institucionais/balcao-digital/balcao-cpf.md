# `/api/ti/balcao-digital/cpf/{cpf}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ti` |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | 🔴 401 Unauthorized Constante |

## Resposta Real
**Bloqueado para Aluno (ou desativado).** Ao rodar os testes fornecendo um Token de Acesso JWT perfeitamente válido na requisição e o CPF correto na URL, a API ainda assim recusa o acesso devolvendo status `401 Unauthorized` (`{"detail": "Unauthorized"}`).

## Possíveis Causas
1. O módulo de Balcão Digital gerido pela TI possui políticas de permissões granulares (`permissions_classes`) que não englobam o grupo padrão "Alunos" do SUAP.
2. Como os serviços estão no subdiretório do `gov.br`, talvez eles dependam estritamente do Single-Sign-On (SSO) do Governo Federal e recusem a verificação de token interno JWT do SUAP Acadêmico.

## Implicações para Integração
- **Descartar (Por hora):** Não é viável utilizar o Agente MCP para interagir com o Balcão Digital via API em nome do aluno usando o Token SUAP, pois a porta está barrada na camada de autorização.
