# L-002 — Relatório Técnico: Análise e Evolução da Integração com o Calendário Acadêmico do IFS

> **Tipo:** Levantamento de Infraestrutura e Dados Institucionais  
> **Data Inicial:** 12 de Agosto de 2026 (Estudo de Viabilidade de Web Scraping)  
> **Atualização Crítica:** 05 de Outubro de 2026 (Validação Empírica da Rota Nativa SUAP e Comparativo Estrutural)  
> **Foco Específico:** IFS Campus Lagarto — Graduação / Ensino Superior  
> **Status de Viabilidade Atual:** **Máxima (Transição de Scraping Experimental para API REST Oficial)**

---

## 1. Contexto Histórico: A Ausência de API e o Recurso ao Web Scraping

No início do desenvolvimento do assistente acadêmico para o TCC (agosto de 2026), o levantamento da API oficial do SUAP ([L-001](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/)) catalogou apenas semestres letivos em `/api/ensino/periodos/`, sem qualquer rota para fornecer as balizas temporais do calendário (início de aulas, prazos regimentais de trancamento, etapas bimestrais e períodos de exames finais).

Para cumprir a análise de tempestividade exigida pelo **Regulamento da Organização Didática (ROD - Resolução nº 35/2016/CS/IFS)** — como o prazo de 8 dias letivos para exame de proficiência (Art. 39, I, 'a') e a data limite para trancamento de matrícula (Art. 25, §1º) —, foi necessário recorrer a uma solução de contorno (*workaround* / "gambiarra técnica"): **projetar um extrator via web scraping contra o portal público `https://calendario.ifs.edu.br/`**.

---

## 2. A Experiência Prática com o Scraper e os Problemas de Instabilidade

Durante as fases de concepção e testes exploratórios da ferramenta de automação do calendário, a abordagem baseada em scraping enfrentou sérios obstáculos práticos e arquiteturais:

1. **Instabilidade Severa do Portal Web (`calendario.ifs.edu.br`):**
   * O servidor que hospeda o portal público do calendário **ficou fora do ar (*downtime*) diversas vezes** durante os períodos de teste e planejamento do projeto.
   * Em cenários reais de atendimento discente ou durante a sustentação perante a banca examinadora do TCC, uma queda desse serviço causaria falhas catastróficas (*timeouts*, páginas de erro 502/504), quebrando a confiabilidade do assistente inteligente.
2. **Fragilidade de Acoplamento ao DOM e IDs Efêmeros:**
   * O portal depende de identificadores internos dinâmicos por campus e ano (ex.: ID `400` em 2025; ID `419` em 2026).
   * Conforme mapeado inicialmente na Seção 4, qualquer mudança estrutural no HTML ou no algoritmo de publicação da Reitoria tornaria o extrator obsoleto, exigindo manutenção corretiva constante.
3. **Alto Custo de Manutenção:**
   * Manter *headless browsers* (Playwright/Puppeteer) ou parsers de DOM (`cheerio`/`BeautifulSoup`) eleva a complexidade da infraestrutura, o consumo de memória RAM do container e a latência da requisição no Claude Desktop.

---

## 3. A Virada Arquitetural: O IFS Disponibiliza API REST Nativa

Em outubro de 2026, com a atualização das rotas da API do SUAP (especificação OpenAPI 3.1 catalogada em [L-001](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-001-api-suap/endpoints/aulas-e-rotina/horarios-e-turmas/meu-calendario-academico.md)), foi identificada e validada em produção a rota oficial:

$$\text{GET } \texttt{/api/ensino/meu-calendario-academico/\{ano\}/\{periodo\_letivo\}/}$$

### 🏛️ O Reconhecimento do Avanço Institucional do IFS
A publicação desta rota pela equipe de Tecnologia da Informação do IFS representa um **salto qualitativo institucional extraordinário**. 
* **Fim das Soluções de Contorno:** Os estudantes e pesquisadores não precisam mais recorrer a raspagens de tela (*scrapers*) frágeis e suscetíveis a quedas.
* **Democratização da Inovação:** Disponibilizar dados institucionais estruturados e autenticados via API REST moderna (JSON + Bearer Token) incentiva o desenvolvimento de soluções acadêmicas legítimas, reduz a carga nos servidores web públicos e garante confiabilidade aos discentes.

---

## 4. O Mecanismo Original do Scraper (Mapeamento Histórico)

Para registro metodológico e fins de reprodutibilidade científica na pesquisa aplicada e experimental, mantém-se abaixo o levantamento da engenharia reversa do portal `calendario.ifs.edu.br` realizada em agosto de 2026.

### 4.1. Descoberta Dinâmica de ID no Portal
A página de impressão com os dados dos eventos era acessada via:
`https://calendario.ifs.edu.br/print/{id_calendario}` (ex.: `419` para Graduação Lagarto 2026).

O algoritmo inspecionava o DOM da página inicial buscando a tag `<a>` cujo atributo `title` continha "Graduação" dentro do modal do Campus Lagarto.

### 4.2. Estrutura do JSON Oculto no DOM
Na página `/print/{id}`, cada evento diário residia em um input HTML oculto:
```html
<input type="hidden" class="evento-para-edicao-hidden-json" value='...'>
```
Estrutura extraída:
```json
{
  "id_evento_calendario": 32016,
  "id_calendario_academico": 419,
  "inicio": "2026-01-06T03:00:00.000Z",
  "fim": "2026-01-09T03:00:00.000Z",
  "cor": "#d8af39",
  "ehdialetivo": false,
  "ehsabadoletivo": false,
  "tipo": "Férias/Recesso",
  "descricao": "1º período 2026 - 4 dias"
}
```

---

## 5. Matriz Comparativa Profunda: Web Scraping vs. API REST Nativa SUAP

Ao confrontar o scraping de `calendario.ifs.edu.br` com a chamada real a `/api/ensino/meu-calendario-academico/2026/1/` (executada em 01/10/2026 com o discente de BSI `202300XXXX`), obteve-se o seguinte quadro comparativo:

```
Payload Real SUAP (/api/ensino/meu-calendario-academico/2026/1/):
{
  "id": 108,
  "descricao": "Lagarto - 2026.1 - Subsequente e Graduação",
  "tipo": "Semestral",
  "data_inicio": "09/03/2026",
  "data_fim": "21/07/2026",
  "data_fechamento_periodo": "25/07/2026",
  "qtd_etapas": 2,
  "data_inicio_etapa_1": "09/03/2026",
  "data_fim_etapa_1": "08/05/2026",
  "data_inicio_etapa_2": "09/05/2026",
  "data_fim_etapa_2": "21/07/2026",
  "data_inicio_trancamento": "09/03/2026",
  "data_fim_trancamento": "08/04/2026",
  "data_inicio_certificacao": "09/03/2026",
  "data_fim_certificacao": "19/03/2026",
  "data_inicio_prova_final": "22/07/2026",
  "data_fim_prova_final": "24/07/2026"
}
```

| Dimensão de Comparação | Web Scraping (`calendario.ifs.edu.br`) | API Nativa SUAP (`/meu-calendario-academico/`) |
| :--- | :--- | :--- |
| **Estabilidade & Disponibilidade** | 🔴 **Baixa**: O site caiu diversas vezes durante os testes; dependente de HTML. | 🟢 **Alta**: Servidor central do SUAP em infraestrutura corporativa resiliente. |
| **Prazos do ROD (Trancamento)** | 🟡 **Indireta**: Exigia buscar texto livre descritivo dentro de arrays de eventos. | 🟢 **Nativa & Exata**: Campo explícito `data_fim_trancamento` (`08/04/2026`). |
| **Prazos do ROD (Proficiência)** | 🟡 **Indireta**: Exigia calcular matematicamente 8 dias letivos a partir do início. | 🟢 **Nativa & Exata**: Campo explícito `data_fim_certificacao` (`19/03/2026`). |
| **Etapas Bimestrais e Provas Finais** | 🟡 **Difusa**: Datas misturadas entre feriados e semanas letivas. | 🟢 **Estruturada**: `data_fim_etapa_1`, `data_fim_etapa_2`, `data_inicio_prova_final`. |
| **Contextualização Discente** | 🔴 **Genérica**: O scraper precisava "adivinhar" o nível Graduação por filtros de texto. | 🟢 **Personalizada**: A rota filtra automaticamente pelo campus e curso do discente logado. |
| **Feriados Civis e Recessos Diários** | 🟢 **Detalhado**: Lista feriado a feriado (ex.: Tiradentes, Emancipação de Lagarto). | 🔴 **Ausente**: A API não lista os feriados civis dia a dia do semestre. |
| **Sábados Letivos e Compensações** | 🟢 **Detalhado**: Indica cada sábado letivo com horários de compensação e cor. | 🔴 **Ausente**: A API não detalha sábados letivos individuais. |
| **Total de Dias Letivos Previstos** | 🟢 **Existente**: Somatório dos dias letivos previstos no período (ex.: 100 dias). | 🔴 **Ausente**: A API não devolve o total numérico de dias letivos. |

---

## 6. Crítica Construtiva e Recomendações de Evolução para o SUAP

A análise científica comprova que a nova rota da API do SUAP é **perfeita para conformidade pedagógica e aplicação do ROD** (atendendo com excelência aos casos de uso de Trancamento e Exame de Proficiência do TCC).

No entanto, para que o assistente discente alcance sua **plenitude informativa** e atenda a todas as necessidades rotineiras do estudante sem recorrer a soluções paralelas, a API do SUAP ainda apresenta lacunas de granularidade diária.

### 🎯 Propostas de Melhoria para a TI do IFS:
1. **Inclusão do Sub-bloco de Eventos Diários (`eventos_calendario`):**
   * Incorporar dentro do payload da API um array de eventos com datas, tipo (`"Feriado"`, `"Recesso"`, `"SabadoLetivo"`) e descrição textual.
   * *Justificativa:* Permitiria ao assistente responder prontamente a dúvidas como: *"Segunda-feira é feriado de quê?"* ou *"Neste sábado haverá reposição de qual aula?"*.
2. **Contador Oficial de Dias Letivos:**
   * Retornar o campo `dias_letivos_total` (ex.: `100`), permitindo auditoria matemática direta da carga horária semestral da instituição.
3. **Formatação Padronizada de Datas:**
   * Manter ou adicionar a representação em padrão ISO 8601 (`YYYY-MM-DD`), facilitando a interoperabilidade direta com frameworks modernos como Zod e TypeScript sem exigência de parsers locais para `DD/MM/YYYY`.

---

## 7. Conclusão Metodológica para o TCC

1. **Superação do Scraper para Regras de Negócio:**
   A decisão arquitetural [**D-018**](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-018-estrategia-dados-calendario-academico.md) (Estratégia de Calendário Acadêmico) é plenamente ratificada. A substituição do scraper instável pela API oficial elimina riscos operacionais graves e solidifica o rigor científico do experimento.
2. **Fidelidade Canônica nos Mocks:**
   A base simulada [`src/data/calendarioLagarto.json`](file:///c:/Projetos/react/mcp-tcc/tcc-server/src/data/calendarioLagarto.json) deve adotar com exatidão as datas reais reveladas pela API do SUAP (início em 09/03/2026, limite de trancamento em 08/04/2026 e certificação em 19/03/2026), garantindo paridade total entre o ambiente de testes offline e o ecossistema corporativo do IFS.
3. **Registro Científico da Evolução:**
   Este documento comprova o amadurecimento iterativo desta pesquisa aplicada e experimental: partiu-se de uma necessidade real sem suporte na API (imposição de web scraping), vivenciou-se a dor de instabilidade do sistema externo, acompanhou-se a evolução do ecossistema do IFS e realizou-se a transição para a rota oficial, formulando ainda recomendações técnicas de retorno para a gestão pública de TI.
