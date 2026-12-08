---
name: plano-reducao-sintese-tcc
description: >-
  Use esta skill obrigatoriamente sempre que elaborar ou revisar planos de
  redução, enxugamento, condensação ou síntese de qualquer capítulo de TCC em
  LaTeX. Aplica um protocolo rigoroso em duas passagens (Criação + Auditoria
  Crítica com verificação determinística) para eliminar redundâncias macro e
  micro sem perda de contexto, rigor científico, coesão entre parágrafos ou
  qualidade textual, antes de qualquer edição em src/.
---

# Plano de Redução e Síntese de TCC (Fluxo Genérico em 2 Passagens)

## Objetivo

Elaborar planos de redução e síntese aplicáveis a **qualquer capítulo do TCC** (Introdução, Fundamentação Teórica, Metodologia, Desenvolvimento, Resultados e Discussão ou Considerações Finais) que eliminem redundâncias reais nos níveis macro e micro, preservando 100% da cadeia lógica, da reprodutibilidade científica, das citações, dos labels e da fluidez textual, **sem editar nenhum arquivo em `src/` antes da aprovação explícita do autor**.

---

## 1. Fontes Obrigatórias de Consulta (Antes de Planejar Qualquer Capítulo)

1. **Arquivos atuais do repositório (sempre reler do disco):**
   - O arquivo `.tex` completo do **capítulo-alvo**;
   - O fechamento do **capítulo anterior** e a abertura do **capítulo posterior** (quando existirem), garantindo transição orgânica entre capítulos;
   - O arquivo `src/referencias.bib` e uma busca global por `\ref{...}` apontando para todos os `\label{...}` definidos no capítulo-alvo;
   - As regras e dossiês ativos do projeto (`AGENTS.md` e eventuais roteiros em `docs/melhorias/`, quando existentes no repositório) para mapear invariantes científicos, estatísticos, bibliográficos e etapas congeladas.
2. **Skills Complementares do Projeto:**
   - `.agents/skills/academic_writing_style/SKILL.md` (zero travessões `---`/`--`/`—`, ordem direta *Sujeito + Verbo + Complemento*, períodos curtos, vocabulário técnico limpo);
   - `.agents/skills/autonomy_rules/SKILL.md` e `.agents/skills/change_review/SKILL.md` (aprovação prévia obrigatória antes de editar `src/`).
3. **Guia Metodológico de Controle de Extensão:**
   - `resources/guias/guia-controle-extensao-sintese-lakatos-severino.md` (Orçamento Proporcional por Capítulo, Pilares 1 a 6, Trava de Segurança Científica e Matriz de Decisão).
4. **PDFs Originais de Referência Metodológica (consulta sob demanda para decisões limítrofes):**
   - `resources/references/metodologia-e-engenharia/severino2017-metodologia-trabalho-cientifico-24ed.pdf` (**Relação `1:1`**: `Pág. Livro = Pág. PDF`) — especialmente p. 158–159 (plano de pesquisa vs. exposição), p. 180–185 (construção lógica, introdução, desenvolvimento, conclusão, corte pós-rascunho e unidade lógica do parágrafo) e p. 267 (caráter monográfico);
   - `resources/references/metodologia-e-engenharia/lakatos2003-fundamentos-metodologia-cientifica.pdf` (**Relação deslocada**: `Pág. Livro = Pág. PDF + 1`, logo `Pág. PDF = Pág. Livro - 1`) — especialmente Livro p. 22–25 (Sistema Solar e Teste do Telegrama), p. 68–70 (exclusão de repetições, excesso de exemplos e digressões), p. 170 (tabelas autossuficientes), p. 231–234 (seleção imparcial e trava de reprodutibilidade de Salvador) e p. 250–251, 255, 260, 262 (equilíbrio das partes, esquema único e concisão sem compactação excessiva).

---

## 2. Diretrizes Estruturais por Papel de Capítulo e Invariantes Gerais

### 2.1 Regras Transversais (Válidas para Todos os Capítulos)
- **Segurança de controle de versão:** nunca editar arquivos em `src/` durante a fase de plano; trabalhar apenas na branch dedicada de revisão/redução acordada com o autor.
- **Meta de páginas como referência proporcional, não guilhotina:** se um corte comprometer a inteligibilidade, a coesão ou a reprodutibilidade científica, **não cortar**.
- **Política de Apêndices e Fronteiras do Projeto:** respeitar a diretriz vigente do orientador/projeto (ex.: manter zero Apêndices quando tabelas de requisitos, regras e rastreabilidade forem constitutivas do corpo; manter fronteira estrita entre *método/critérios gerais* na Metodologia e *aplicação concreta/artefato* no Desenvolvimento, sem redefinir conceitos já estabelecidos).
- **Trava de Segurança Científica (Lakatos & Marconi, 2003, p. 231, 234, 255):** jamais suprimir problema, hipóteses, variáveis, parâmetros de replicação, fórmulas, testes estatísticos, resultados negativos/anomalias, explicações forenses ou limitações.

### 2.2 Foco Específico Conforme a Natureza do Capítulo-Alvo

| Natureza do Capítulo | O que Enxugar Prioritariamente | O que Proteger Integralmente |
| :--- | :--- | :--- |
| **Introdução** | Antecipação minuciosa de procedimentos/resultados, reexplicação do protótipo na justificativa e repetição literal de tabelas de escopo em listas. | Pergunta de pesquisa, hipótese, variáveis, objetivo geral, objetivos específicos e delimitação canônica do escopo. |
| **Fundamentação / Referencial** | Retrospectos amplos ("falar de tudo"), resenha duplicada dos mesmos correlatos em duas seções, conectivos repetidos e parágrafos-ponte espelhados. | Definições conceituais usadas nos capítulos seguintes, articulação teórica com o problema e quadro/análise crítica de trabalhos relacionados. |
| **Metodologia** | Resultados antecipados (ex.: escores do piloto), detalhes de implementação de software/código que pertencem ao Desenvolvimento e catálogos já exibidos adiante. | Caracterização, método e critérios adotados, desenho experimental, hipóteses formais, variáveis/controles, corpus, métricas/equações, protocolo de análise e ética/validade *a priori*. |
| **Desenvolvimento / Solução** | Redefinições metodológicas já feitas na Metodologia, citações artificiais de manuais gerais para justificar organização de seções e repetição prosa ↔ tabelas/listagens. | Tabelas de requisitos, regras de negócio, arquitetura, decisões/trade-offs centrais, contratos/implementação, validação técnica e rastreabilidade. |
| **Resultados e Discussão** | Narração célula a célula de tabelas/gráficos autossuficientes, parágrafos monolíticos (> 250 palavras) e listas finais de recomendações duplicadas na Conclusão. | Todas as tabelas/figuras de resultados, testes estatísticos e $p$-valores, contrastes, anomalias/auditoria de falhas, confronto com a literatura e limitações empíricas. |
| **Conclusão / Considerações Finais** | Reabertura de discussões longas, repetição de minúcias operacionais ao responder aos objetivos e subitens excessivamente técnicos em trabalhos futuros. | Resposta direta e quantitativa ao problema/hipóteses, prestação de contas dos objetivos específicos, contribuições, recomendações práticas e trabalhos futuros concisos. |

---

## 3. Fluxo Obrigatório em 2 Passagens (Executar Antes de Entregar o Plano)

### PASSAGEM 1 — Diagnóstico e Rascunho do Plano

1. **Mapa de Rastreabilidade e Invariantes do Capítulo:**
   - Listar todos os `\label{}` do capítulo (destacando os referenciados externamente via `\ref{}`), todas as chaves `\cite{}` e todos os invariantes científicos/ABNT aplicáveis ao capítulo.
   - Registrar métricas atuais do capítulo: páginas no PDF, palavras na última página (*cauda órfã*), total de palavras e distribuição por seção.
2. **Análise Macro (Tópicos e Subtópicos):**
   - Avaliar a função epistemológica de cada seção/subseção e sua conversa com os demais capítulos.
   - Aplicar **Endereço Canônico Único** (Pilar 4) e **Autossuficiência Visual** (Pilar 5) para classificar cada tópico em: *Manter intacto*, *Manter e sintetizar*, *Fundir* ou *Remover subtópico redundante*.
   - Fundamentar cada decisão macro no Guia e em Severino (2017) / Lakatos & Marconi (2003).
3. **Análise Micro (Trecho por Trecho):**
   - Aplicar o **Sistema Solar** (uma ideia-mestra por parágrafo) e o **Teste do Telegrama** (Lakatos & Marconi, 2003, p. 24–25), cortando repetições próximas, exemplos redundantes e metadiscurso vazio.
   - Redigir cada proposta (**Depois**) obedecendo ao **Limite Anti-Compactação**:
     - Proibido comprimir um parágrafo empilhando 3+ orações subordinadas ou múltiplos gerúndios (`-ndo`) em uma única frase longa (Lakatos & Marconi, 2003, p. 251 e p. 262);
     - Manter frases preferencialmente até **35–40 palavras**, em ordem direta (*Sujeito + Verbo + Complemento*); se passar disso, dividir em dois períodos claros;
     - Nunca usar travessões (`---`, `--` ou `—`).

---

### PASSAGEM 2 — Auditoria Crítica e Determinística do Próprio Plano (Obrigatória)

Antes de apresentar o plano ao autor, audite **todos os blocos "Depois"** gerados na Passagem 1 executando os **6 testes obrigatórios** abaixo (apoiados por verificação rápida via script Python no terminal para não depender apenas de contagem mental). Se qualquer teste acusar falha, **corrija o texto "Depois" imediatamente antes de entregar o plano**:

1. **Teste Promessa vs. Entrega (Busca Literal):**
   - Verificar literalmente se cada redundância prometida para corte na justificativa (ex.: termo repetido, reexplicação de tabela, conectivo viciado) realmente desapareceu de todos os parágrafos/itens do texto **Depois**.
2. **Teste Anti-Compactação e Higiene Sintática (Verificação Programática):**
   - Auditar os textos **Depois** via script Python checando por sentença:
     - Comprimento por frase (**alerta se > 40 palavras**);
     - Acúmulo de gerúndios (**alerta se 2+ palavras terminadas em `-ndo` na mesma frase**);
     - Presença de travessões proibidos (`---`, `--`, `—`) ou expressões banidas pela skill `academic_writing_style`.
3. **Teste da Janela Literal de 3 Parágrafos (Coesão Local):**
   - Ler em sequência contínua e registrar no plano:
     `[Última frase literal do parágrafo ANTERIOR] → [Trecho PROPOSTO] → [Primeira frase literal do parágrafo POSTERIOR]`.
   - Confirmar:
     - **Referentes anafóricos:** todo *"Nesse contexto"*, *"Esse recorte"*, *"Esses dados"*, *"Essa abordagem"* aponta para um antecedente explícito que não foi cortado;
     - **Concordância, regência e paralelismo:** listas e períodos fundidos mantêm simetria gramatical;
     - **Variedade de abertura:** parágrafos vizinhos não iniciam com o mesmo conectivo ou fôrma sintática.
4. **Teste de Coerência Global (Conversa entre Capítulos):**
   - Confirmar que nenhum pré-requisito conceitual, `\label{}` referenciado externamente, primeira definição necessária no capítulo ou gancho com o capítulo seguinte foi removido.
5. **Teste de Escopo e Etapas Congeladas:**
   - Confirmar que itens explicitamente adiados pelo autor (ex.: padronização global de siglas, Resumo/Abstract, ajuste fino de floats) não foram alterados fora de hora.
6. **Teste da Trava Científica nos PDFs Originais:**
   - Em qualquer corte limítrofe, conferir a passagem correspondente em `severino2017` ou `lakatos2003` (respeitando `Pág. PDF = Pág. Livro - 1` em Lakatos) e, na dúvida entre economizar linhas ou preservar clareza/reprodutibilidade, **preservar a informação**.

---

## 4. Formato Padronizado de Entrega do Plano (Qualquer Capítulo)

Todo plano submetido à aprovação do autor deve conter exatamente estas **5 seções**:

1. **Resumo Executivo e Invariantes Protegidos do Capítulo:** métricas atuais vs. projetadas (páginas, cauda da última página, palavras), lista de `\label{}` externos, chaves `\cite{}` e invariantes protegidos.
2. **Nível 1 — Análise Macro (Fluxo de Tópicos e Subtópicos):** diagrama ou visão de fluxo + tabela `Seção/Subseção | Ação Macro | Respaldo (Guia / Severino / Lakatos) | Impacto no Resto do TCC`.
3. **Nível 2 — Análise Micro (Trecho por Trecho):** para cada mudança proposta:
   - *O que muda e respaldo metodológico;*
   - *Antes* (texto original exato + contagem de palavras);
   - *Depois* (texto revisado após a Passagem 2 + contagem de palavras);
   - *Costura de Fluxo (Janela Literal de 3 Parágrafos):* transcrição literal da **última frase anterior** e da **primeira frase posterior** (ou título/abertura seguinte) comprovando a coesão.
4. **Relatório de Auditoria da Passagem 2:** tabela objetiva com o resultado dos **6 testes** (incluindo o maior comprimento de frase em palavras e contagem de travessões/gerúndios verificados via script) e o registro transparente do que foi corrigido entre a Passagem 1 e a Passagem 2.
5. ** Quadro Quantitativo por Seção e Rito Pós-Aprovação:** tabela de palavras por seção (`Antes | Depois | Diferença`) e comandos de validação após o "ok" do autor (`.\make.bat build`, `.\make.bat check --no-build --json` e `.\make.bat diff --html`).
