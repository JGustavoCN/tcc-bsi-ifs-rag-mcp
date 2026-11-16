# 📅 Aulas e Rotina

## Contexto
Endpoints que retornam informações sobre o **dia a dia acadêmico do estudante**: grade horária, diários de classe, materiais didáticos, conteúdo de aulas, avaliações, trabalhos e participantes das turmas.

## Critério de Inclusão
Um endpoint pertence a esta pasta se:
- Retorna **horários de aula**, diários ou grade semanal
- Lista **materiais didáticos**, conteúdo ou tópicos de aulas
- Contém informações sobre **avaliações futuras ou trabalhos** solicitados
- Retorna dados de **turmas, professores ou alunos** de um diário específico
- Está relacionado a **turmas virtuais** (EAD ou presencial)

## Critério de Exclusão
**NÃO** pertence a esta pasta se:
- Retorna **notas finais, histórico ou IRA** → [`vida-academica/`](../vida-academica/README.md)
- É sobre **mensagens** → [`comunicacao/`](../comunicacao/README.md)
- É sobre **matrícula ou situação acadêmica** → [`vida-academica/`](../vida-academica/README.md)

---

## Subtemas

### [Horários e Turmas](horarios-e-turmas/README.md)
Períodos letivos, diários do semestre, horários e turmas virtuais.

### [Conteúdos e Materiais](conteudos-e-materiais/README.md)
Aulas ministradas, materiais didáticos, tópicos e PDFs.

### [Avaliações e Trabalhos](avaliacoes-e-trabalhos/README.md)
Próximas avaliações, trabalhos solicitados e entregas.

### [Participantes](participantes/README.md)
Alunos e professores vinculados a diários específicos.

---

## Resumo dos Endpoints

| Subtema | Endpoint | Rota | Status | Divergência | Resumo |
|---------|----------|------|--------|-------------|--------|
| Horários | [`periodos`](horarios-e-turmas/periodos.md) | `/api/ensino/periodos/` | ✅ | ⚠️ Sim | Semestres com `id`/`semestre` (doc diz `data_inicio`/`data_fim`) |
| Horários | [`meu-calendario-academico`](horarios-e-turmas/meu-calendario-academico.md) | `/api/ensino/meu-calendario-academico/{ano}/{periodo_letivo}/` | ✅ | ⚠️ Parcial | Marcos pedagógicos e prazos do ROD (trancamento, certificação, etapas, prova final) |
| Horários | [`diarios-semestre`](horarios-e-turmas/diarios-semestre.md) | `/api/ensino/diarios/{semestre}/` | ✅ | Parcial | Estrutura OK, mas `situacao` e `laboratorio` podem ser `null` |
| Horários | [`ifs-diarios-semestre`](horarios-e-turmas/ifs-diarios-semestre.md) | `/api/ifs/ensino/diarios/{semestre}` | ✅ | ✅ Não | Diários do aluno com detalhes de professores, sala e links do Classroom |
| Horários | [`horarios`](horarios-e-turmas/horarios.md) | `/api/ifs/ensino/horarios` | ✅ | ✅ Não | Retorna a grade horária semanal de aulas com locais e professores |
| Horários | [`meus-diarios`](horarios-e-turmas/meus-diarios.md) | `/api/ensino/meus-diarios/` | ✅ | ⚠️ 404 (Aluno) | Diários do professor (Vedado para aluno) |
| Horários | [`meus-diarios-periodo`](horarios-e-turmas/meus-diarios-periodo.md) | `/api/ensino/meus-diarios/{ano}/{periodo}/` | ✅ | ⚠️ 404 (Aluno) | Diários do professor no período (Vedado para aluno) |
| Horários | [`meus-diarios-ead`](horarios-e-turmas/meus-diarios-ead.md) | `/api/ensino/meus-diarios-ead/` | ✅ | 🔴 401 | Retorna Unauthorized (Acesso negado) |
| Horários | `meus-diarios-ead-pk` | `/api/ensino/meus-diarios-ead/{pk}/` | ⏳ | — | — |
| Horários | [`turmas-virtuais`](horarios-e-turmas/turmas-virtuais.md) | `/api/ensino/minhas-turmas-virtuais/{ano_letivo}/{periodo_letivo}/` | ✅ | ✅ Não | Resumo dos diários e formatação de horários semanais |
| Horários | [`turma-virtual`](horarios-e-turmas/turma-virtual.md) | `/api/ensino/minha-turma-virtual/{pk}/` | ✅ | ⚠️ Parcial | Agregado completo (colegas, aulas, professores, materiais) do diário |
| Horários | `portal-professores` | `/api/ensino/portal-professores/` | ⏳ | — | — |
| Conteúdos | [`aulas`](conteudos-e-materiais/aulas.md) | `/api/ensino/diarios/{id_diario}/aulas/` | ✅ | ✅ Não | Lista aulas ministradas no diário |
| Conteúdos | [`materiais-diario`](conteudos-e-materiais/materiais-diario.md) | `/api/ensino/diarios/{id_diario}/materiais/` | ✅ | ✅ Não | Lista materiais de um diário |
| Conteúdos | [`material-detalhe`](conteudos-e-materiais/material-detalhe.md) | `/api/ensino/materiais/{id_material}/` | ✅ | ⚠️ Parcial | Detalhe de um único material |
| Conteúdos | [`material-pdf`](conteudos-e-materiais/material-pdf.md) | `/api/ensino/materiais/{id_diario}/{id_material}/pdf/` | ✅ | ⚠️ 404 | Tentativa de pegar PDF (Não recomendado) |
| Conteúdos | [`topicos`](conteudos-e-materiais/topicos.md) | `/api/ensino/diarios/{id_diario}/topicos/` | ✅ | ✅ Não | Tópicos de discussão do diário |
| Avaliações | [`proximas-avaliacoes`](avaliacoes-e-trabalhos/proximas-avaliacoes.md) | `/api/ensino/minhas-proximas-avaliacoes/` | ✅ | ✅ Não | Lista das próximas avaliações do aluno |
| Avaliações | [`trabalhos-diario`](avaliacoes-e-trabalhos/trabalhos-diario.md) | `/api/ensino/diarios/{id_diario}/trabalhos/` | ✅ | ✅ Não | Trabalhos/tarefas do diário |
| Avaliações | [`trabalho-detalhe`](avaliacoes-e-trabalhos/trabalho-detalhe.md) | `/api/ensino/trabalhos/{id_trabalho}/` | ✅ | ✅ Não | Detalhe de um único trabalho |
| Participantes | [`diario-alunos`](participantes/diario-alunos.md) | `/api/ensino/diarios/{id_diario}/alunos/` | ✅ | ✅ Não | Lista alunos de um diário |
| Participantes | [`diario-professores`](participantes/diario-professores.md) | `/api/ensino/diarios/{id_diario}/professores/` | ✅ | ✅ Não | Lista professores de um diário |

> Última atualização: 2026-05-23
