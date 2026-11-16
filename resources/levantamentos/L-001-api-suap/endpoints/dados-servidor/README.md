# 👔 Dados do Servidor

## Contexto
Endpoints do módulo de **Recursos Humanos (RH)** que retornam dados funcionais de servidores: perfil, vínculos, contracheques, frequências, férias e consultas gerais de servidores e setores da instituição.

## Critério de Inclusão
Um endpoint pertence a esta pasta se:
- Retorna dados **pessoais ou funcionais** de servidor (RH)
- Está relacionado a **contracheques, folha de pagamento ou remuneração**
- Contém informações de **frequência, férias ou afastamentos**
- Lista **servidores, setores ou unidades organizacionais**
- Emite **documentos funcionais** (carteira funcional)

## Critério de Exclusão
**NÃO** pertence a esta pasta se:
- Retorna dados do **aluno** mesmo que use módulo RH → [`vida-academica/`](../vida-academica/README.md)
- É sobre **processos administrativos** genéricos → [`servicos-institucionais/`](../servicos-institucionais/README.md)

---

## Subtemas

### [Perfil do Servidor](perfil-servidor/README.md)
Dados pessoais, vínculos, histórico funcional e carteira digital.

### [Folha e Remuneração](folha-e-remuneracao/README.md)
Contracheques e dados financeiros.

### [Frequência e Afastamentos](frequencia-e-afastamentos/README.md)
Frequências, férias e ocorrências de afastamento.

### [Consulta Institucional](consulta-institucional/README.md)
Listagem de servidores, setores e unidades organizacionais.

---

## Resumo dos Endpoints

| Subtema | Endpoint | Rota | Status | Divergência | Resumo |
|---------|----------|------|--------|-------------|--------|
| Perfil | [`eu`](perfil-servidor/eu.md) | `/api/rh/eu/` | ✅ | ✅ Não | Resumo de contatos |
| Perfil | [`meus-dados`](perfil-servidor/meus-dados.md) | `/api/rh/meus-dados/` | ✅ | ⚠️ Sim | Dados pessoais e vínculo ativo |
| Perfil | `servidor-resumido` | `/api/rh/servidor-resumido/` | ⏳ | — | — |
| Perfil | [`meus-vinculos`](perfil-servidor/meus-vinculos.md) | `/api/rh/meus-vinculos/` | ✅ | ✅ Não | Lista de vínculos paginada |
| Perfil | `carteira-funcional` | `/api/rh/emitir-carteira-funcional-digital/{mat}/` | ⏳ | — | — |
| Perfil | `historico-funcional` | `/api/rh/meu-historico-funcional/` | ⏳ | — | — |
| Folha | `meus-contracheques` | `/api/rh/meus-contracheques/` | ⏳ | — | — |
| Folha | `meu-contracheque` | `/api/rh/meu-contracheque/{ano}/{mes}/` | ⏳ | — | — |
| Folha | `contracheques` | `/api/rh/contracheques/` | ⏳ | — | — |
| Frequência | `minhas-frequencias` | `/api/rh/minhas-frequencias/` | ⏳ | — | — |
| Frequência | `minhas-ferias` | `/api/rh/minhas-ferias/` | ⏳ | — | — |
| Frequência | `ocorrencias-afastamentos` | `/api/rh/minhas-ocorrencias-afastamentos/` | ⏳ | — | — |
| Consulta | `servidores` | `/api/rh/servidores/` | ⏳ | — | — |
| Consulta | `servidores-detalhado` | `/api/rh/servidores/detalhado/` | ⏳ | — | — |
| Consulta | `servidores-integra` | `/api/rh/servidores/integra/` | ⏳ | — | — |
| Consulta | `servidores-funcao-ativa` | `/api/rh/servidores_funcao_ativa/` | ⏳ | — | — |
| Consulta | `setores` | `/api/rh/setores/` | ⏳ | — | — |
| Consulta | `unidades-organizacionais` | `/api/rh/unidades-organizacionais/` | ⏳ | — | — |

> Última atualização: 2026-05-23
