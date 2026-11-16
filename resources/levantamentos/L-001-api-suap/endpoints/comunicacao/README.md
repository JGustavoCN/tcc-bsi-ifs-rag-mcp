# 💬 Comunicação

## Contexto
Endpoints relacionados a **mensagens institucionais, mídia e eventos** do SUAP. Inclui a caixa de entrada de mensagens e conteúdo de mídia como banners e eventos publicados.

## Critério de Inclusão
Um endpoint pertence a esta pasta se:
- Lida com **mensagens** enviadas ou recebidas no SUAP
- Retorna **banners, eventos ou conteúdo de mídia** institucional
- Gerencia **status de leitura ou exclusão** de mensagens

## Critério de Exclusão
**NÃO** pertence a esta pasta se:
- É sobre **conteúdo de aula ou material didático** → [`aulas-e-rotina/`](../aulas-e-rotina/README.md)
- É sobre **documentos públicos** → [`servicos-institucionais/`](../servicos-institucionais/README.md)

---

## Resumo dos Endpoints

| Endpoint | Rota | Status | Divergência | Resumo |
|----------|------|--------|-------------|--------|
| [`mensagens-entrada`](mensagens-entrada.md) | `/api/ensino/mensagens/entrada/{status}/` | ✅ | ⚠️ Severa | Caixa de entrada de mensagens do SUAP |
| [`mensagem-leitura`](mensagem-leitura.md) | `/api/ensino/mensagens/registro-leitura/{mensagem_id}/` | ✅ | ✅ Não | Marca uma mensagem institucional como lida |
| [`mensagem-exclusao`](mensagem-exclusao.md) | `/api/ensino/mensagens/registro-exclusao/{mensagem_id}/` | ✅ | ⚠️ 403 WAF | Moveria mensagem para lixeira (bloqueado pelo WAF) |
| [`banners`](banners.md) | `/api/midia/banners/` | ✅ | ✅ Não | Retorna os banners e comunicados visuais ativos na instituição |
| [`eventos`](eventos.md) | `/api/midia/eventos/ativos-deferidos/` | ✅ | ✅ Não | Retorna a agenda detalhada de eventos institucionais abertos |

> Última atualização: 2026-05-23
