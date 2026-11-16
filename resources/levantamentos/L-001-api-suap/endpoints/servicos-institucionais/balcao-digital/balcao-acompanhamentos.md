# `/api/ti/balcao-digital/cpf/{cpf}/acompanhamentos/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ti` |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | 🔴 401 Unauthorized Constante |

## Resposta Real
**Bloqueado.** Mantendo o mesmo comportamento da rota raiz do Balcão Digital, listar os acompanhamentos de chamados via API retorna um duro `401 Unauthorized` (`{"detail": "Unauthorized"}`), mesmo com as credenciais JWT do aluno comprovadamente validadas (testadas segundos antes em endpoints acadêmicos).

## Implicações para Integração
- A TI do IFS não expôs (ou removeu intencionalmente) a compatibilidade do Balcão Digital de Serviços com o fluxo clássico de autenticação JWT dos Alunos. Portanto, notificações automáticas de resposta de suporte via bot/agente não são possíveis neste vetor.
- Utilizar a rota `/api/administracao/meus-processos-fisicos/` como alternativa se a intenção for ler demandas de protocolo acadêmico.
