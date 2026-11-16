# 🎓 Vida Acadêmica

## Contexto
Endpoints que retornam informações sobre o **percurso acadêmico do estudante**: matrícula, perfil, histórico, notas, frequência e requisitos de conclusão do curso.

## Critério de Inclusão
Um endpoint pertence a esta pasta se:
- Retorna dados **pessoais ou acadêmicos** do aluno logado
- Está relacionado ao **progresso curricular** (notas, carga horária, IRA)
- Contém informações de **matrícula, situação acadêmica ou histórico**
- Retorna **requisitos de conclusão** ou integralização curricular

## Critério de Exclusão
**NÃO** pertence a esta pasta se:
- É sobre **rotina diária** (horários, aulas, materiais) → [`aulas-e-rotina/`](../aulas-e-rotina/README.md)
- É sobre **comunicação** (mensagens) → [`comunicacao/`](../comunicacao/README.md)
- Retorna dados de **servidor/funcionário** → [`dados-servidor/`](../dados-servidor/README.md)
- É sobre **avaliações e trabalhos** futuros → [`aulas-e-rotina/`](../aulas-e-rotina/README.md)

---

## Subtemas

### [Perfil e Matrícula](perfil-e-matricula/README.md)
Dados cadastrais e de matrícula do aluno.

### [Boletim e Notas](boletim-e-notas/README.md)
Notas, faltas, frequência e etapas avaliativas.

### [Requisitos e Histórico](requisitos-e-historico/README.md)
Progresso curricular, disciplinas cursadas e requisitos de conclusão.

---

## Resumo dos Endpoints

| Subtema | Endpoint | Rota | Status | Divergência | Resumo |
|---------|----------|------|--------|-------------|--------|
| Perfil | [`meus-dados-aluno`](perfil-e-matricula/meus-dados-aluno.md) | `/api/ensino/meus-dados-aluno/` | ✅ | ⚠️ Parcial | Perfil e curso atual do aluno |
| Perfil | [`aluno-matriculado`](perfil-e-matricula/aluno-matriculado.md) | `/api/ensino/aluno-matriculado/` | ✅ | ✅ Não | Consulta do perfil através da matrícula na query |
| Perfil | `aluno-resumido` | `/api/ensino/aluno-resumido/` | ⏳ | — | — |
| Boletim | [`meu-boletim`](boletim-e-notas/meu-boletim.md) | `/api/ensino/meu-boletim/{ano_letivo}/{periodo_letivo}/` | ✅ | 🔴 Erro 500 | Boletim completo do aluno (Atualmente Quebrado) |
| Boletim | [`notas-faltas`](boletim-e-notas/notas-faltas.md) | `/api/ifs/ensino/notas-faltas` | ✅ | ✅ Não | Retorna notas e faltas em todos os semestres de uma vez só |
| Boletim | [`disciplinas-etapas`](boletim-e-notas/disciplinas-etapas.md) | `/api/ensino/disciplinas/{disciplina}/etapas/` | ✅ | ⚠️ Parcial | Avaliações por etapa na disciplina |
| Histórico | [`requisitos-conclusao`](requisitos-e-historico/requisitos-conclusao.md) | `/api/ensino/requisitos-conclusao/` | ✅ | ⚠️ Parcial | Carga horária cumprida e pendente do curso |
| Histórico | [`disciplinas-semestre`](requisitos-e-historico/disciplinas-semestre.md) | `/api/ensino/disciplinas/{semestre}/` | ✅ | ⚠️ Parcial | Diários matriculados no semestre com notas parciais |
| Histórico | [`meus-periodos-letivos`](requisitos-e-historico/meus-periodos-letivos.md) | `/api/ensino/meus-periodos-letivos/` | ✅ | ✅ Não | Lista os semestres letivos cursados pelo aluno |

> Última atualização: 2026-05-23
