# 📊 Base de Conhecimento — Endpoints SUAP

> **74 endpoints mapeados** | **45 testados** | **29 pendentes**
> Última atualização: 2026-05-23

---

## Regras de Organização

Esta base organiza endpoints da API do SUAP por **tema funcional** (o que o endpoint faz do ponto de vista do usuário), não pelo módulo técnico da API. Isso significa que endpoints de `/api/rh/` e `/api/ensino/` podem coexistir no mesmo tema se ambos retornarem dados com o mesmo propósito funcional.

### Hierarquia

```
docs/endpoints/
├── tema/                    ← Agrupamento funcional amplo
│   ├── README.md            ← Critérios de inclusão + resumo dos endpoints
│   ├── subtema/             ← Afunilamento conceitual (quando necessário)
│   │   ├── README.md        ← Resumo dos endpoints deste subtema
│   │   └── endpoint.md      ← 1 arquivo = 1 endpoint testado
```

### Regras para o Agente

1. **Ao receber um novo teste de endpoint**, consultar a skill `endpoint-catalog`
2. **Ler os critérios de inclusão** de cada tema antes de classificar
3. **Se não encaixar em nenhum tema** → `_nao-classificados/`
4. **Sempre atualizar** a tabela de resumo do README do tema/subtema e este índice
5. **Nunca criar endpoint.md sem teste real** — endpoints pendentes ficam apenas na tabela

---

## Visão Geral por Tema

### 🎓 [Vida Acadêmica](vida-academica/README.md) — 8/9 testados
Matrícula, perfil do aluno, notas, histórico, frequência e requisitos de conclusão.

| Subtema | Endpoint | Rota | Status |
|---------|----------|------|--------|
| Perfil | `meus-dados-aluno` | `/api/ensino/meus-dados-aluno/` | ✅ |
| Perfil | `aluno-matriculado` | `/api/ensino/aluno-matriculado/` | ✅ |
| Perfil | `aluno-resumido` | `/api/ensino/aluno-resumido/` | ⏳ |
| Boletim | `meu-boletim` | `/api/ensino/meu-boletim/{ano_letivo}/{periodo_letivo}/` | ✅ |
| Boletim | `notas-faltas` | `/api/ifs/ensino/notas-faltas` | ✅ |
| Boletim | `disciplinas-etapas` | `/api/ensino/disciplinas/{disciplina}/etapas/` | ✅ |
| Histórico | `requisitos-conclusao` | `/api/ensino/requisitos-conclusao/` | ✅ |
| Histórico | `disciplinas-semestre` | `/api/ensino/disciplinas/{semestre}/` | ✅ |
| Histórico | `meus-periodos-letivos` | `/api/ensino/meus-periodos-letivos/` | ✅ |

---

### 📅 [Aulas e Rotina](aulas-e-rotina/README.md) — 20/22 testados
Horários, diários, turmas, materiais, aulas, avaliações e trabalhos.

| Subtema | Endpoint | Rota | Status |
|---------|----------|------|--------|
| Horários | `periodos` | `/api/ensino/periodos/` | ✅ |
| Horários | [`meu-calendario-academico`](aulas-e-rotina/horarios-e-turmas/meu-calendario-academico.md) | `/api/ensino/meu-calendario-academico/{ano}/{periodo_letivo}/` | ✅ |
| Horários | `diarios-semestre` | `/api/ensino/diarios/{semestre}/` | ✅ |
| Horários | `ifs-diarios-semestre` | `/api/ifs/ensino/diarios/{semestre}` | ✅ |
| Horários | `horarios` | `/api/ifs/ensino/horarios` | ✅ |
| Horários | `meus-diarios` | `/api/ensino/meus-diarios/` | ✅ |
| Horários | `meus-diarios-periodo` | `/api/ensino/meus-diarios/{ano}/{periodo}/` | ✅ |
| Horários | `meus-diarios-ead` | `/api/ensino/meus-diarios-ead/` | ✅ |
| Horários | `meus-diarios-ead-pk` | `/api/ensino/meus-diarios-ead/{pk}/` | ⏳ |
| Horários | `turmas-virtuais` | `/api/ensino/minhas-turmas-virtuais/{ano_letivo}/{periodo_letivo}/` | ✅ |
| Horários | `turma-virtual` | `/api/ensino/minha-turma-virtual/{pk}/` | ✅ |
| Horários | `portal-professores` | `/api/ensino/portal-professores/` | ⏳ |
| Conteúdos | `aulas` | `/api/ensino/diarios/{id_diario}/aulas/` | ✅ |
| Conteúdos | `materiais-diario` | `/api/ensino/diarios/{id_diario}/materiais/` | ✅ |
| Conteúdos | `material-detalhe` | `/api/ensino/materiais/{id_material}/` | ✅ |
| Conteúdos | `material-pdf` | `/api/ensino/materiais/{id_diario}/{id_material}/pdf/` | ✅ |
| Conteúdos | `topicos` | `/api/ensino/diarios/{id_diario}/topicos/` | ✅ |
| Avaliações | `proximas-avaliacoes` | `/api/ensino/minhas-proximas-avaliacoes/` | ✅ |
| Avaliações | `trabalhos-diario` | `/api/ensino/diarios/{id_diario}/trabalhos/` | ✅ |
| Avaliações | `trabalho-detalhe` | `/api/ensino/trabalhos/{id_trabalho}/` | ✅ |
| Participantes | `diario-alunos` | `/api/ensino/diarios/{id_diario}/alunos/` | ✅ |
| Participantes | `diario-professores` | `/api/ensino/diarios/{id_diario}/professores/` | ✅ |

---

### 💬 [Comunicação](comunicacao/README.md) — 5/5 testados
Mensagens institucionais, banners e eventos.

| Endpoint | Rota | Status |
|----------|------|--------|
| `mensagens-entrada` | `/api/ensino/mensagens/entrada/{status}/` | ✅ |
| `mensagem-leitura` | `/api/ensino/mensagens/registro-leitura/{mensagem_id}/` | ✅ |
| `mensagem-exclusao` | `/api/ensino/mensagens/registro-exclusao/{mensagem_id}/` | ✅ |
| `banners` | `/api/midia/banners/` | ✅ |
| `eventos` | `/api/midia/eventos/ativos-deferidos/` | ✅ |

---

### 🤝 [Programas e Extensão](programas-e-extensao/README.md) — 3/3 testados
Programas sociais, projetos de pesquisa e extensão.

| Subtema | Endpoint | Rota | Status |
|----------|----------|------|--------|
| Programas | `pe-de-meia` | `/api/ifs/ensino/pe-de-meia/elegibilidade` | ✅ |
| Projetos | `projetos-extensao` | `/api/extensao/projetos/` | ✅ |
| Projetos | `projetos-pesquisa` | `/api/pesquisa/projetos/` | ✅ |

---

### 👔 [Dados do Servidor](dados-servidor/README.md) — 3/18 testados
RH, perfil funcional, contracheques, frequências e vínculos.

| Subtema | Endpoint | Rota | Status |
|---------|----------|------|--------|
| Perfil | `eu` | `/api/rh/eu/` | ✅ |
| Perfil | `meus-dados` | `/api/rh/meus-dados/` | ✅ |
| Perfil | `servidor-resumido` | `/api/rh/servidor-resumido/` | ⏳ |
| Perfil | `meus-vinculos` | `/api/rh/meus-vinculos/` | ✅ |
| Perfil | `carteira-funcional` | `/api/rh/emitir-carteira-funcional-digital/{mat}/` | ⏳ |
| Perfil | `historico-funcional` | `/api/rh/meu-historico-funcional/` | ⏳ |
| Folha | `meus-contracheques` | `/api/rh/meus-contracheques/` | ⏳ |
| Folha | `meu-contracheque` | `/api/rh/meu-contracheque/{ano}/{mes}/` | ⏳ |
| Folha | `contracheques` | `/api/rh/contracheques/` | ⏳ |
| Frequência | `minhas-frequencias` | `/api/rh/minhas-frequencias/` | ⏳ |
| Frequência | `minhas-ferias` | `/api/rh/minhas-ferias/` | ⏳ |
| Frequência | `ocorrencias-afastamentos` | `/api/rh/minhas-ocorrencias-afastamentos/` | ⏳ |
| Consulta | `servidores` | `/api/rh/servidores/` | ⏳ |
| Consulta | `servidores-detalhado` | `/api/rh/servidores/detalhado/` | ⏳ |
| Consulta | `servidores-integra` | `/api/rh/servidores/integra/` | ⏳ |
| Consulta | `servidores-funcao-ativa` | `/api/rh/servidores_funcao_ativa/` | ⏳ |
| Consulta | `setores` | `/api/rh/setores/` | ⏳ |
| Consulta | `unidades-organizacionais` | `/api/rh/unidades-organizacionais/` | ⏳ |

---

### 🏛️ [Serviços Institucionais](servicos-institucionais/README.md) — 4/15 testados
TI, balcão digital, processos administrativos e documentos públicos.

| Subtema | Endpoint | Rota | Status |
|---------|----------|------|--------|
| TI | `atualizacoes-suap` | `/api/ti/atualizacoes-suap/` | ⏳ |
| Balcão | `balcao-digital` | `/api/ti/balcao-digital/` | ⏳ |
| Balcão | `balcao-autocompletar` | `/api/ti/balcao-digital/autocompletar/` | ⏳ |
| Balcão | `balcao-cpf` | `/api/ti/balcao-digital/cpf/{cpf}/` | ✅ |
| Balcão | `balcao-acompanhamentos` | `/api/ti/balcao-digital/cpf/{cpf}/acompanhamentos/` | ✅ |
| Balcão | `balcao-avaliacao` | `/api/ti/balcao-digital/cpf/{cpf}/avaliacao_disponibilidade/` | ⏳ |
| Balcão | `balcao-servico` | `/api/ti/balcao-digital/{id_servico}/` | ⏳ |
| Balcão | `balcao-solicitacao` | `/api/ti/balcao-digital/{id_servico}/cpf/{cpf}/receber_solicitacao/` | ⏳ |
| Processos | `meu-processo` | `/api/administracao/meu-processo-fisico/{pk}/` | ⏳ |
| Processos | `meus-processos` | `/api/administracao/meus-processos-fisicos/` | ✅ |
| Processos | `terceirizados` | `/api/administracao/terceirizados/` | ⏳ |
| Processos | `validar-visitante` | `/api/administracao/validar-visitante-portaria/{chave}/` | ⏳ |
| Público | `documentos-publicos` | `/api/institucional/consulta_publica/documentos/` | ⏳ |
| Público | `estatisticas` | `/api/institucional/estatisticas/` | ✅ |

---

### 🔑 [Autenticação](auth/README.md) — 3/3 testados
Tokens JWT de acesso, refresh e verificação.

| Endpoint | Rota | Status |
|----------|------|--------|
| `token-pair` | `/api/token/pair` | ✅ |
| `token-refresh` | `/api/token/refresh` | ✅ |
| `token-verify` | `/api/token/verify` | ✅ |

---

### 📦 [Não Classificados](_nao-classificados/README.md) — 0/1 pendentes
Endpoints que ainda não se encaixam em nenhum tema.

| Endpoint | Rota | Status | Motivo |
|----------|------|--------|--------|
| `acesso-responsaveis` | `/api/ensino/autenticacao/acesso-responsaveis/` | ⏳ | Pode ser auth ou comunicação |
