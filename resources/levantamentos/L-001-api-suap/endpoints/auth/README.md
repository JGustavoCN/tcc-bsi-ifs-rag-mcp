# 🔑 Autenticação

## Contexto
Endpoints de **autenticação JWT** da API do SUAP. Gerenciam a obtenção, renovação e verificação de tokens de acesso.

## Critério de Inclusão
Um endpoint pertence a esta pasta se:
- Gera, renova ou verifica **tokens de autenticação** (JWT)
- Está no path `/api/token/`

## Critério de Exclusão
**NÃO** pertence a esta pasta se:
- É sobre **acesso de responsáveis** (fluxo educacional) → verificar contexto
- É sobre **permissões ou papéis** funcionais → [`dados-servidor/`](../dados-servidor/README.md)

---

## Resumo dos Endpoints

| Endpoint | Rota | Status | Divergência | Resumo |
|----------|------|--------|-------------|--------|
| [`token-pair`](token-pair.md) | `/api/token/pair` | ✅ | ✅ Não | Recebe matrícula/senha e retorna os Tokens de Acesso e Refresh (JWT) |
| [`token-refresh`](token-refresh.md) | `/api/token/refresh` | ✅ | ✅ Não | Recebe o Refresh Token e gera um novo Token de Acesso |
| [`token-verify`](token-verify.md) | `/api/token/verify` | ✅ | ✅ Não | Valida se um token recebido ainda é válido (retorna {} se sucesso) |

> Última atualização: 2026-05-23
