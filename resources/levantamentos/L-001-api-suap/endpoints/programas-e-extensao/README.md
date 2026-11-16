# 🤝 Programas e Extensão

## Contexto
Endpoints que retornam informações sobre **programas sociais, projetos de pesquisa e extensão** vinculados ao aluno ou à instituição.

## Critério de Inclusão
Um endpoint pertence a esta pasta se:
- Retorna informações sobre **programas sociais** (Pé-de-Meia, bolsas)
- Lista **projetos de extensão** ou participação do aluno
- Lista **projetos de pesquisa** ou vinculação do aluno
- Está relacionado a **editais ou programas institucionais** de incentivo

## Critério de Exclusão
**NÃO** pertence a esta pasta se:
- É sobre **dados acadêmicos** (notas, matrícula) → [`vida-academica/`](../vida-academica/README.md)
- É sobre **atividades complementares** para conclusão → [`vida-academica/`](../vida-academica/README.md)

---

## Resumo dos Endpoints

| Endpoint | Rota | Status | Divergência | Resumo |
|----------|------|--------|-------------|--------|
| [`pe-de-meia`](pe-de-meia.md) | `/api/ifs/ensino/pe-de-meia/elegibilidade` | ✅ | 🔴 Erro 500 | Retornou erro interno do sistema (Django Crash) |
| [`projetos-extensao`](projetos-extensao.md) | `/api/extensao/projetos/` | ✅ | ✅ Não | Retorna os projetos de extensão da instituição |
| [`projetos-pesquisa`](projetos-pesquisa.md) | `/api/pesquisa/projetos/` | ✅ | ✅ Não | Retorna os projetos de pesquisa da instituição |

> Última atualização: 2026-05-23
