# 🏛️ Serviços Institucionais

## Contexto
Endpoints que fornecem **serviços de TI, processos administrativos, balcão digital e dados públicos** da instituição. Inclui tanto serviços internos (processos, terceirizados) quanto serviços externos (balcão digital integrado ao Gov.br).

## Critério de Inclusão
Um endpoint pertence a esta pasta se:
- Está relacionado ao **balcão digital** ou serviços do portal Gov.br
- Gerencia **processos administrativos** (físicos ou digitais)
- Retorna **atualizações do sistema** SUAP
- Lista **documentos públicos ou estatísticas** institucionais
- Gerencia **terceirizados ou visitantes** (portaria)

## Critério de Exclusão
**NÃO** pertence a esta pasta se:
- É sobre **dados acadêmicos** → [`vida-academica/`](../vida-academica/README.md)
- É sobre **RH/folha de pagamento** → [`dados-servidor/`](../dados-servidor/README.md)
- É sobre **autenticação (tokens JWT)** → [`auth/`](../auth/README.md)

---

## Subtemas

### [Balcão Digital](balcao-digital/README.md)
Serviços integrados ao Gov.br: solicitações, acompanhamento e avaliação.

### [Processos e Administração](processos-e-administracao/README.md)
Processos físicos, terceirizados e controle de portaria.

### [Dados Públicos](dados-publicos/README.md)
Documentos públicos e estatísticas institucionais.

---

## Resumo dos Endpoints

| Subtema | Endpoint | Rota | Status | Divergência | Resumo |
|---------|----------|------|--------|-------------|--------|
| TI | `atualizacoes-suap` | `/api/ti/atualizacoes-suap/` | ⏳ | — | — |
| Balcão | `balcao-digital` | `/api/ti/balcao-digital/` | ⏳ | — | — |
| Balcão | `balcao-autocompletar` | `/api/ti/balcao-digital/autocompletar/` | ⏳ | — | — |
| Balcão | [`balcao-cpf`](balcao-digital/balcao-cpf.md) | `/api/ti/balcao-digital/cpf/{cpf}/` | ✅ | 🔴 401 | Retorna Unauthorized constante para alunos |
| Balcão | [`balcao-acompanhamentos`](balcao-digital/balcao-acompanhamentos.md) | `/api/ti/balcao-digital/cpf/{cpf}/acompanhamentos/` | ✅ | 🔴 401 | Retorna Unauthorized constante para alunos |
| Balcão | `balcao-avaliacao` | `/api/ti/balcao-digital/cpf/{cpf}/avaliacao_disponibilidade/` | ⏳ | — | — |
| Balcão | `balcao-servico` | `/api/ti/balcao-digital/{id_servico}/` | ⏳ | — | — |
| Balcão | `balcao-solicitacao` | `/api/ti/balcao-digital/{id_servico}/cpf/{cpf}/receber_solicitacao/` | ⏳ | — | — |
| Processos | `meu-processo` | `/api/administracao/meu-processo-fisico/{pk}/` | ⏳ | — | — |
| Processos | [`meus-processos-fisicos`](processos-e-administracao/meus-processos-fisicos.md) | `/api/administracao/meus-processos-fisicos/` | ✅ | ✅ Não | Lista paginada dos processos/protocolos do usuário |
| Processos | `terceirizados` | `/api/administracao/terceirizados/` | ⏳ | — | — |
| Processos | `validar-visitante` | `/api/administracao/validar-visitante-portaria/{chave}/` | ⏳ | — | — |
| Público | `documentos-publicos` | `/api/institucional/consulta_publica/documentos/` | ⏳ | — | — |
| Público | [`estatisticas`](dados-publicos/estatisticas.md) | `/api/institucional/estatisticas/` | ✅ | ✅ Não | Dashboard de alunos, servidores e projetos ativos |

> Última atualização: 2026-05-23
