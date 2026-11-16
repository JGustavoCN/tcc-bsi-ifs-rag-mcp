# Documentação Técnica, Metodológica e Acervo do TCC (`resources/`)

Este diretório centraliza a documentação científica, os registros de decisões arquiteturais, o dossiê experimental, os instrumentos metodológicos e o acervo bibliográfico que fundamentam a monografia oficial em [`src/`](../src/) ([`main.tex`](../src/main.tex)).

- **Repositório da implementação prática:** [`c:/Projetos/react/mcp-tcc/`](file:///c:/Projetos/react/mcp-tcc/) (`tcc-server/`, commit `082f5dc`, tags congeladas `v1.0-piloto-n8`, `v1.0-coleta-n204-codigo` e `v1.0-coleta-n204-dossie`).
- **Delineamento metodológico oficial:** **Pesquisa Aplicada, Documental e Experimental** (`wiegers2013`, `lakatos2003` e `severino2017`) — sem *DSR*, sem *MoSCoW*, sem *ISO/IEC 25010* e sem *"Observação Participante"*.

---

## 🗺️ Ponto de Partida Recomendado para Edição do LaTeX

1. [**`mapa-desenvolvimento.md`**](./mapa-desenvolvimento.md) — Linha do tempo completa de tudo o que foi investigado, decidido, implementado e validado.
2. [**`levantamentos/matriz-rastreabilidade-e-adrs.md`**](./levantamentos/matriz-rastreabilidade-e-adrs.md) (**Seção 4**) — Roteiro exato de atualização para os Capítulos 3, 4, 6 e `referencias.bib`.
3. [**`metodologia/decisoes-do-plan.md`**](./metodologia/decisoes-do-plan.md) (**Seção 10.3**) — Alinhamentos metodológicos entre piloto, protocolo `v0.9`, rubrica `v0.5` e redação dos Capítulos 1, 3, 4 e 5.
4. [**`experimento/README.md`**](./experimento/README.md) — Síntese executiva dos Testes 1, 2 e 3 (`N=204`) e da Auditoria Forense.

---

## 📂 Estrutura de Diretórios de `resources/`

| Diretório | Finalidade e Conteúdo Vigente |
| :--- | :--- |
| **[`arquitetura/`](./arquitetura/)** | Especificações de engenharia (`spec-poc-tcc.md`, `comparativo-arquitetural.md`) e auditoria do protótipo (`auditoria-fluxo-mcp-prototipo.md`). |
| **[`correlatos/`](./correlatos/)** | Fichas de leitura crítica, extrações literais e matrizes comparativas utilizadas no Capítulo 2 (`02-referencial.tex`). |
| **[`decisoes/`](./decisoes/)** | Catálogo das **39 Decisões Arquiteturais (`D-001` a `D-039`)** e índice em [`registro-decisoes.md`](./decisoes/registro-decisoes.md). |
| **[`experimento/`](./experimento/)** | Relatórios completos do Teste 1 (SUAP real/Claude Desktop), Teste 2 (Piloto `N=8` e calibração 100%), Teste 3 (`N=204` fatorial), Auditoria Forense (`04-...md`) e subpasta `artefatos/`. |
| **[`guias/`](./guias/)** | Guias práticos de redação científica, diagnóstico de PDF/flutuadores (`guia-melhorias-template-e-diagnostico-pdf.md`) e histórico de sincronização Google Docs. |
| **[`institucional/`](./institucional/)** | Ativos oficiais do IFS: ROD (`Resolução nº 35/2016`) e resoluções modificativas (`normas/`), formulário CRE (`formularios/REQUERIMENTO_CRE_OFICIAL.pdf`) e identidade visual (`identidade-visual/`). |
| **[`levantamentos/`](./levantamentos/)** | Suíte de Requisitos `v3.0` (`levantamento-de-requisitos.md`, `catalogo-regras-negocio.md`, `matriz-rastreabilidade-e-adrs.md`) e levantamentos `L-001` a `L-009` (entrevista anonimizada sob LGPD em `L-009`). |
| **[`metodologia/`](./metodologia/)** | Instrumentos experimentais finais: `protocolo-metodologico-experimental.md` (`v0.9`), `rubrica-operacional-tcd.md` (`v0.5`), `catalogo-casos-sinteticos-tcd.md` (`v0.3`), `casos/fixtures-tcd-v0.2.json`, relatório do piloto (`evidencias/`) e `decisoes-do-plan.md`. |
| **[`references/`](./references/)** | Acervo em PDF padronizado como `<chave_bibtex>-<titulo-curto>.pdf` em 5 subpastas temáticas, indexado em [`references/README.md`](./references/README.md). |
