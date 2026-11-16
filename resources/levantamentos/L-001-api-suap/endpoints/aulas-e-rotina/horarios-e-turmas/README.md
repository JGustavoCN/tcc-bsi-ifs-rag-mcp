# Horários e Turmas

Períodos letivos, diários do semestre, grade horária, turmas presenciais e virtuais.

## Endpoints

| Endpoint | Rota | Status | Resumo |
|----------|------|--------|--------|
| [`periodos`](periodos.md) | `/api/ensino/periodos/` | ✅ | Semestres com `id`/`semestre` |
| [`meu-calendario-academico`](meu-calendario-academico.md) | `/api/ensino/meu-calendario-academico/{ano}/{periodo_letivo}/` | ✅ | Marcos pedagógicos e prazos do ROD (trancamento, certificação, etapas, prova final) |
| [`diarios-semestre`](diarios-semestre.md) | `/api/ensino/diarios/{semestre}/` | ✅ | Disciplinas, profs, salas, horários |
| [`ifs-diarios-semestre`](ifs-diarios-semestre.md) | `/api/ifs/ensino/diarios/{semestre}` | ✅ | Diários do aluno com detalhes de professores, sala e links do Classroom |
| [`horarios`](horarios.md) | `/api/ifs/ensino/horarios` | ✅ | Retorna a grade horária semanal com blocos, professores e salas |
| [`meus-diarios`](meus-diarios.md) | `/api/ensino/meus-diarios/` | ✅ | Exclusivo para professores (Retorna 404 para alunos) |
| [`meus-diarios-periodo`](meus-diarios-periodo.md) | `/api/ensino/meus-diarios/{ano}/{periodo}/` | ✅ | Exclusivo para professores (Retorna 404 para alunos) |
| [`meus-diarios-ead`](meus-diarios-ead.md) | `/api/ensino/meus-diarios-ead/` | ✅ | Retorna Unauthorized (Acesso negado) |
| `meus-diarios-ead-pk` | `/api/ensino/meus-diarios-ead/{pk}/` | ⏳ | — |
| [`turmas-virtuais`](turmas-virtuais.md) | `/api/ensino/minhas-turmas-virtuais/{ano_letivo}/{periodo_letivo}/` | ✅ | Lista as disciplinas e formatações de horários de um semestre |
| [`turma-virtual`](turma-virtual.md) | `/api/ensino/minha-turma-virtual/{pk}/` | ✅ | "Mega-endpoint" que agrupa colegas, professores, materiais e aulas |
| `portal-professores` | `/api/ensino/portal-professores/` | ⏳ | — |
