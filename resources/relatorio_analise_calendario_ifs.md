# Relatório Técnico: Análise e Viabilidade de Integração com o Calendário Acadêmico do IFS

**Data da Análise:** 12 de Agosto de 2026  
**Alvo da Análise:** Portal do Calendário Acadêmico do IFS ([https://calendario.ifs.edu.br/](https://calendario.ifs.edu.br/))  
**Foco Específico:** Campus Lagarto — Graduação / Ensino Superior  
**Status de Viabilidade:** **Altíssima (Automação Robustecida contra Obsolescência)**

---

## 1. Visão Geral e Contexto

O Instituto Federal de Sergipe (IFS) disponibiliza seus calendários acadêmicos por meio de um portal web próprio (`calendario.ifs.edu.br`). Atualmente, os alunos, professores e coordenações utilizam a plataforma apenas para consulta visual ou para geração de impressões/PDFs.

Este relatório detalha a arquitetura de uma **ferramenta de integração/automação** focada nas necessidades do **Campus Lagarto (Graduação)**. O objetivo principal é extrair, estruturar e sincronizar o calendário acadêmico de forma autônoma, **sem depender do número estático do ID (ex: 419)** para evitar que a solução fique obsoleta ao virar o ano letivo ou ao publicar um novo calendário.

---

## 2. Estratégia de Descoberta Dinâmica de ID (Prevenção contra Obsolescência)

### 2.1. O Problema do Hardcode do ID
A página de impressão com os dados completos dos eventos é acessada via URL parametrizada:
`https://calendario.ifs.edu.br/print/{id_calendario}`

* **2025 (Lagarto - Graduação):** ID `400` (`/print/400`)
* **2026 (Lagarto - Graduação):** ID `419` (`/print/419`)

Fixar o número `419` no código da ferramenta tornaria o software obsoleto a cada novo ano ou atualização de semestre efetuada pela Reitoria do IFS.

### 2.2. O Algoritmo de Descoberta Dinâmica
Para garantir operação contínua e automatizada para o **Campus Lagarto - Graduação**, a ferramenta integrará um **Módulo de Resolução Dinâmica de Calendário**:

```
[ Acessar https://calendario.ifs.edu.br/ ]
                  │
                  ▼
[ Selecionar Ano Vigente ou <select id="select-ano"> ]
                  │
                  ▼
[ Filtrar Campus: "Lagarto" (<input id="encontre-seu-campus">) ]
                  │
                  ▼
[ Inspecionar Links <a> do Modal "CAMPUS LAGARTO" ]
                  │
                  ▼
[ Buscar <a> onde title/texto contém "Graduação" ] ──▶ Extrai href="/print/{NOVO_ID}"
                  │
                  ▼
[ Direcionar Extrator para https://calendario.ifs.edu.br/print/{NOVO_ID} ]
```

### 2.3. Mapeamento dos Elementos do DOM na Página Inicial
1. **Filtro de Campus:** O input `<input id="encontre-seu-campus">` permite filtrar para a opção `"CAMPUS LAGARTO"`.
2. **Modal de Cursos de Lagarto:** Ao acionar o menu de Lagarto, o portal injeta no DOM os botões do modal contendo os caminhos relativos de impressão:
   ```html
   <!-- Exemplo extraído para o Campus Lagarto Graduação -->
   <a class="btn btn-secondary btn-lg btn-block fonte" 
      href="/print/419" 
      role="button" 
      title="Subsequente e Graduação 2026">
      Subsequente e Graduação 2026
   </a>
   ```
3. **Resolução de ID via Expressão Regular:** A ferramenta executa um correspondente Regex (ex: `/print/(\d+)`) sobre o atributo `href` da tag cuja propriedade `title` corresponde a "Graduação". O resultado retornado (ex: `419`) substitui dinamicamente qualquer parâmetro de URL.

---

## 3. Descoberta Técnica Crucial: Estrutura Interna de Dados

Uma vez descoberto o ID dinâmico, o extrator consome diretamente a página `/print/{id}`.

### 3.1. Seletor de Extração no DOM
Cada evento do calendário (feriado, recesso, início/fim de unidade, sábado letivo ou evento acadêmico) está associado a um elemento HTML oculto:
```html
<input type="hidden" class="evento-para-edicao-hidden-json" value='...'>
```

### 3.2. Estrutura do JSON Nativo
O atributo `value` traz os dados completos sem necessidade de scraping de tabelas visuais:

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

## 4. Arquitetura da Ferramenta para o Campus Lagarto

```
  ┌─────────────────────────────────────────────────────────┐
  │ 1. Módulo de Descoberta Dinâmica de ID                  │
  │    Navega em calendario.ifs.edu.br ──▶ Obtém ID Lagarto │
  └──────────────────────────┬──────────────────────────────┘
                             │
                             ▼
  ┌─────────────────────────────────────────────────────────┐
  │ 2. Extrator de Dados (Scraper HTTP Público)             │
  │    Acessa /print/{ID} ──▶ Extrai .evento-para-edicao... │
  └──────────────────────────┬──────────────────────────────┘
                             │
                             ▼
  ┌─────────────────────────────────────────────────────────┐
  │ 3. Motor de Normalização & Exportação                   │
  │    ├──▶ Gerador .ics (Google Calendar / Outlook)        │
  │    ├──▶ Tabela CSV/Excel (Para Coordenação/Alunos)       │
  │    └──▶ Endpoint JSON / Bot de Notificação              │
  └─────────────────────────────────────────────────────────┘
```

---

## 5. Vantagens da Abordagem Proposta

1. **Imunidade à Obsolescência por ID:** O sistema sempre descobre o calendário do ano ativo sem intervenção humana.
2. **Alta Confiabilidade:** Os dados são extraídos do JSON bruto originado no backend do IFS.
3. **Leveza e Desempenho:** A descoberta do ID e o scraping do JSON duram poucos segundos e consomem mínimos recursos de rede.

---

## 6. Conclusão e Próximos Passos

Com a inclusão do mecanismo de resolução dinâmica de ID via portal principal, a ferramenta para o **Campus Lagarto - Graduação** torna-se 100% autônoma e resistente a mudanças anuais de calendário.

### Recomendações de Implementação:
1. Implementar o resolvedor dinâmico em Python (usando `httpx` + `BeautifulSoup` ou `playwright`).
2. Criar rotina agendada (ex: semanal) para verificar se o ID do calendário de Lagarto sofreu alterações ou se um novo ano/semestre foi publicado.
3. Disponibilizar o arquivo `.ics` público atualizado para integração nos dispositivos dos discentes de Graduação.
