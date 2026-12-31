<div align="center">
  <img src="src/logo_ifs.png" height="110" alt="Instituto Federal de Sergipe — Campus Lagarto" />

  <h1>Influência da Recuperação de Informações Normativas e Acadêmicas na Conformidade Documental de Requerimentos Gerados por Inteligência Artificial</h1>

  <p>
    <strong>Trabalho de Conclusão de Curso (TCC)</strong> — Bacharelado em Sistemas de Informação<br />
    Instituto Federal de Educação, Ciência e Tecnologia de Sergipe (IFS) — <em>Campus</em> Lagarto
  </p>

  <p>
    <img src="https://img.shields.io/badge/IFS-Campus%20Lagarto-006B3F?style=flat-square" alt="IFS Campus Lagarto" />
    <img src="https://img.shields.io/badge/Curso-Sistemas%20de%20Informa%C3%A7%C3%A3o-0F172A?style=flat-square" alt="BSI" />
    <img src="https://img.shields.io/badge/LaTeX-ABNT%20%7C%20abnTeX2-2563EB?style=flat-square" alt="LaTeX ABNT" />
    <img src="https://img.shields.io/badge/Status-Entregue%20%C3%A0%20Banca%20(07%2F01%2F2027)-10B981?style=flat-square" alt="Entregue à Banca" />
  </p>
</div>

---

## 📋 Identificação Acadêmica

| Campo | Informação |
| :--- | :--- |
| **Autor** | José Gustavo Correia Nascimento |
| **Orientador** | Prof. Me. Diego Armando de Oliveira Meneses (IFS) |
| **Banca Examinadora** | Prof. Dr. Juno Vitorino Saraiva (IFS) · Prof. Me. José Solenir Lima Figuerêdo (IFS) |
| **Defesa Prevista** | 07 de janeiro de 2027, às 20h — Online ([Google Meet](https://meet.google.com/fyp-iidv-xpr)) |
| **Delineamento** | Pesquisa Aplicada, Documental e Experimental (fatorial $2 \times 2$, $N = 204$ ensaios) |

---

## 🎯 Sobre a Pesquisa

A submissão de requerimentos acadêmicos em instituições federais de ensino frequentemente transfere ao estudante a interpretação de regulamentos complexos, provocando erros de instrução processual e retrabalho na Coordenadoria de Registro Escolar (CRE).

Esta monografia investiga experimentalmente o efeito da disponibilização de **contexto normativo-temporal ($N$)** e de **dados acadêmicos discentes ($D$)** sobre a conformidade documental de minutas geradas por Modelos de Linguagem de Grande Escala (LLMs). Para isso, desenvolveu-se um protótipo funcional baseado em **Geração Aumentada por Recuperação (RAG) estruturada** em Dupla Camada Semântica e mediada pelo **Model Context Protocol (MCP)**, com integração validada na interface real do **SUAP** e emissão de minutas em **Folha Única A4** sob supervisão humana ativa (*Human-in-the-Loop*, HITL).

### Principais Resultados Empíricos ($N = 204$, $n = 17$ casos independentes)

| Condição Experimental | Contextos Ativos | $\text{TCD}_{\text{final}}$ Média | Taxa de Falha Crítica ($\text{TFC}$) | Observação Principal |
| :--- | :--- | :---: | :---: | :--- |
| **$C_1$ (Linha de Base)** | $N_0, D_0$ | `35,29%` | `23,53%` | Omissão cadastral e fundamentação ausente/parcial |
| **$C_2$ (Normativo)** | $N_1, D_0$ | `57,35%` | **`0,00%`** | Abstenção segura perfeita ($\text{TDP} = 100{,}00\%$) |
| **$C_3$ (Discente)** | $N_0, D_1$ | `43,14%` | **`47,06%`** | Pico de falsos confiantes (dados sem regras) |
| **$C_4$ (Integrada MCP)** | $N_1, D_1$ | **`86,76%`** | `11,76%` | **`+51,47` p.p.** vs. $C_1$; **`97,50%`** em Trancamento vs. `71,43%` em Proficiência |

- **Inferência estatística não paramétrica ($n = 17$):** teste de Friedman significativo ($\chi^2_F = 23{,}10$; $p = 3{,}85 \times 10^{-5} < 0{,}001$) e vantagem de $C_4$ confirmada nos contrastes pareados de Wilcoxon com correção de Holm-Bonferroni ($C_4 - C_1$: $p_{\text{Holm}} = 0{,}0004$; $C_4 - C_3$: $p_{\text{Holm}} = 0{,}0024$; $C_4 - C_2$: $p_{\text{Holm}} = 0{,}0251$).
- **Confiabilidade:** calibração cega no estudo piloto com `100,0%` de concordância ($N = 8$) e estabilidade intra-célula de `98,53%` ($67/68$ células unânimes) na coleta principal com `gemini-3.5-flash-lite`.
- **Achados arquiteturais:** evidenciou-se o fenômeno de *schema leakage* (ancoragem em exemplos ilustrativos de contratos MCP) e a necessidade de pré-condições aritméticas determinísticas no servidor associadas à revisão humana.

---

## 🔗 Ecossistema de Repositórios do Projeto

| Repositório | Papel |
| :--- | :--- |
| **[tcc-bsi-ifs-rag-mcp](https://github.com/JGustavoCN/tcc-bsi-ifs-rag-mcp)** *(este repositório)* | Código-fonte LaTeX (ABNT) da monografia, dossiês de auditoria, instrumentos metodológicos e slides de defesa. |
| **[mcp-ifs](https://github.com/JGustavoCN/mcp-ifs)** | Protótipo funcional do servidor MCP, painel React em Folha Única A4 (MCP Apps / WCAG 2.2 AA), adaptador SUAP real e bancada experimental (`v1.0-coleta-n204-dossie`). |
| **[template-tcc-ifs-latex](https://github.com/JGustavoCN/template-tcc-ifs-latex)** | Subproduto de autoria própria: template LaTeX ABNT/IFS com linter automático (`make check`), preview PNG, diff visual e CI/CD. |
| **[mcp-gdocs-latex](https://github.com/JGustavoCN/mcp-gdocs-latex)** | Subproduto de autoria própria: servidor MCP para sincronização bidirecional entre LaTeX local e Google Docs durante a orientação. |

---

## 📂 Estrutura do Repositório

```text
.
├── src/
│   ├── main.tex                 # Documento mestre ABNT (abnTeX2)
│   ├── metadados.tex            # Dados oficiais (autor, título, orientador, banca e data)
│   ├── pre-textuais/            # Módulos v3.0.0: dedicatória, agradecimentos, epígrafe, resumo e siglas
│   ├── pre-textuais.tex         # Legado mantido intacto como referência
│   ├── referencias.bib          # Base bibliográfica única (ABNT NBR 6023 / Biber)
│   ├── capitulos/               # Capítulos 01 a 06 da monografia (71 páginas textuais)
│   ├── anexos/                  # Anexos institucionais
│   └── figuras/                 # Diagramas Mermaid (.mmd/.pdf), gráficos e capturas
├── slides/
│   ├── apresentacao.tex         # Slides Beamer 16:9 da defesa (sem e com notas)
│   ├── tema-ifs.sty             # Tema visual institucional do IFS + painel \ifsnota*
│   └── resources/               # Ativos versionáveis exclusivos dos slides (ex.: demo.mp4)
├── resources/
│   ├── experimento/             # Dossiês dos Testes 1, 2 e 3 + logs congelados (N=204)
│   ├── metodologia/             # Protocolo experimental, rubrica TCD e casos sintéticos
│   ├── levantamentos/           # Especificação de requisitos v3.0 e estudos L-001 a L-009
│   ├── decisoes/                # 39 ADRs (D-001 a D-039) e registro consolidado
│   ├── arquitetura/             # Especificações e auditorias arquiteturais
│   ├── correlatos/              # Fichas de leitura e matrizes comparativas
│   ├── institucional/           # ROD (Res. 35/2016 + modificativas) e ativos do IFS
│   └── guias/                   # Guias metodológicos e preparação para defesa
├── docs/
│   ├── banca/                   # Perfis da banca examinadora e mapa de arguição
│   └── melhorias/               # Dossiês auditáveis dos Setores 1 a 4
├── scripts/                     # Ferramentas Node.js (check, doctor, preview, diff, portal)
├── Makefile / make.bat          # Automação multiplataforma (Linux/macOS e Windows)
└── CHECKLIST_DEFESA.md          # Checklist institucional pré e pós-defesa (IFS IN 06/2024)
```

---

## 🛠️ Compilação e Auditoria Local

**Pré-requisitos:** MiKTeX ou TeX Live (com `abntex2`, `biblatex-abnt`, `biber`, `beamer`), Perl e Node.js v18+.

| Ação | Windows (PowerShell) | Linux / macOS |
| :--- | :--- | :--- |
| **Verificar ambiente** | `.\make.bat doctor` | `make doctor` |
| **Compilar monografia (`src/build/main.pdf`)** | `.\make.bat build` | `make build` |
| **Compilar diagramas Mermaid (`.mmd` → `.pdf`)** | `.\make.bat figures` | `make figures` |
| **Auditoria completa (ABNT, margens e flutuadores)** | `.\make.bat check --floats` | `make check ARGS="--floats"` |
| **Auditoria online de referências (DOIs e retratações)** | `.\make.bat check-refs --strict` | `make check-refs ARGS="--strict"` |
| **Inspeção visual em PNG** | `.\make.bat preview 1-5` | `make preview PAGES=1-5` |
| **Relatório visual de diferenças (`diff.html`)** | `.\make.bat diff --html` | `make diff ARGS="--html"` |
| **Compilar slides sem notas (`slides/build/apresentacao/apresentacao.pdf`)** | `.\make.bat slides` | `make slides` |
| **Compilar slides com notas (`secondscreen` 32:9 ou `intercalado` 16:9)** | `.\make.bat slides-notas [intercalado]` | `make slides-notas [NOTES_MODE=intercalado]` |
| **Auditoria estrita dos slides (normal + notas)** | `.\make.bat slides-check --all --strict` | `make slides-check ARGS="--all --strict"` |
| **Pipeline completo dos slides + roteiro (`slides/build/roteiro-fala.md`)** | `.\make.bat slides-all --strict` | `make slides-all ARGS="--strict"` |
| **Ecossistema da banca (`banca.json` e dossiês)** | `.\make.bat banca init` | `make banca ARGS="init"` |
| **Portal Web 2.0 (`public/`)** | `.\make.bat portal` | `make portal` |
| **Simular atualização do template (3 Zonas)** | `.\make.bat update --dry-run` | `make update ARGS="--dry-run"` |
| **Pipeline completo (`figures` → `build` → `clean`)** | `.\make.bat all` | `make all` |

---

## 🏷️ Marcos Versionados (Tags Git)

- `marco/tcc1-entrega` — Versão entregue do TCC I (agosto/2026).
- `marco/inicio-tcc2` — Início do desenvolvimento do TCC II (outubro/2026).
- `backup/pre-reducao-tcc` — Snapshot completo pré-redução e síntese (`96` páginas textuais / `33.726` palavras).
- `backup/pos-reducao-tcc` — Snapshot pós-redução linear dos Capítulos 1–6 (`71` páginas textuais / `23.803` palavras, `0` erros e `0` avisos no `make check`).
- `marco/tcc2-entrega-banca` — Versão oficial da monografia entregue à banca examinadora (defesa em `07/01/2027`).
