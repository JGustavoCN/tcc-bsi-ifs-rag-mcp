# Boletim e Notas

Notas por etapa, faltas, frequência e detalhamento das avaliações do aluno.

## Endpoints

| Endpoint | Rota | Status | Resumo |
|----------|------|--------|--------|
| [`meu-boletim`](meu-boletim.md) | `/api/ensino/meu-boletim/{ano_letivo}/{periodo_letivo}/` | ✅ | Endpoint quebrado no SUAP (Erro 500 interno) |
| [`notas-faltas`](notas-faltas.md) | `/api/ifs/ensino/notas-faltas` | ✅ | Array completo com o histórico de notas e faltas de todos os semestres |
| [`disciplinas-etapas`](disciplinas-etapas.md) | `/api/ensino/disciplinas/{disciplina}/etapas/` | ✅ | Lista de todas as sub-avaliações (provas, trabalhos) agrupadas por etapa com suas respectivas notas |
