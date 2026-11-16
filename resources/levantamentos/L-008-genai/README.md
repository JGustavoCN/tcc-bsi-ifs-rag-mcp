# L-008 — Levantamento Técnico de GenAI: Modelos Gemini 3, SDK `@google/genai` e Governança do Free Tier

**Status:** ✅ Homologado no Marco 2  
**Data:** 10 de Novembro de 2026  
**Localização:** `docs/levantamentos/L-008-genai/`  
**Escopo Metodológico:** Suporte empírico e documental para o runner de benchmark fatorial $2 \times 2$ ([D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)), parametrização da família Gemini 3 ([D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md)), governança de cotas no Free Tier ([D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)) e decisões homologadas no [`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md).

---

## 1. Visão Geral e Estrutura do Levantamento

Este diretório consolida todo o conhecimento empírico, tipagens estáticas e documentações oficiais da Google necessárias para a execução determinística e reprodutível dos ensaios computacionais do TCC, com **custo financeiro R$ 0,00** operando estritamente no Free Tier oficial.

O levantamento está organizado em três níveis estruturais:

```
docs/levantamentos/L-008-genai/
├── README.md                                  # (Este documento) Guia Mestre e Sumário Executivo
├── 01-sondagem-parametros-gemini3.md          # L-008.1: Síntese de tipos da SDK, parâmetros estocásticos e resultados empíricos
├── 02-cotas-e-governanca-free-tier.md         # L-008.2: Mapeamento de RPM/TPM/RPD no Free Tier e matemática da coleta principal
├── 03-esclarecimento-plano-google-ai-pro.md   # L-008.3: Segregação formal B2C vs. Developer API e ratificação do Free Tier
├── evidencias/                                # Arquivos primários brutos de teste e auditoria
│   ├── sondagem-api-2026-11-09.json           # Log JSON bruto do teste real dos modelos Gemini 3.8, 3.6 e 3.5-lite
│   └── dump-cotas-ai-studio-bruto.txt         # Captura textual bruta do painel de limites de cota da Google
└── referencias-oficiais-google/               # Manuais técnicos e snapshots da documentação Google
    ├── api-core-documentation.md              # Documentação oficial do core da API (5.072 linhas)
    ├── rate-limits-and-quotas.md              # Documentação oficial de cotas e limites (5.633 linhas)
    ├── models-catalog-releases.md             # Catálogo de modelos e notas de lançamento (2.314 linhas)
    └── google-genai-sdk-typedoc.html          # Documentação HTML completa da SDK @google/genai v2.32.0 (1 MB)
```

---

## 2. Sumário Executivo dos Documentos Centrais

### 📄 [`01-sondagem-parametros-gemini3.md`](01-sondagem-parametros-gemini3.md) — Parâmetros e Tipagens da Família Gemini 3
* **Descontinuação dos Modelos Legados:** Registra a depreciação do Gemini 2.5 e a adoção oficial da família Gemini 3 na SDK `@google/genai` v2.32.0.
* **Controle Estocástico:** Demonstra que `temperature: 0.0` gera erro `400 Bad Request` no Gemini 3, sendo compulsoriamente substituído por `thinkingConfig: { thinkingLevel: ThinkingLevel.LOW }` combinado com `seed: 42`.
* **Proteção de Privacidade:** Configuração explícita de `store: false` para assegurar que dados discentes não sejam retidos nos servidores da Google.
* **Compatibilidade OpenAPI / Zod:** Uso de `parametersJsonSchema` para integrar os schemas gerados via `z.toJSONSchema()` do `zod` diretamente na API.

### 📄 [`02-cotas-e-governanca-free-tier.md`](02-cotas-e-governanca-free-tier.md) — Cotas de API e Matemática da Coleta Principal
* **Limites do Free Tier:**
  - `gemini-3.5-flash-lite`: **500 Requisições por Dia (RPD)** e **15 Requisições por Minuto (RPM)**.
  - `gemini-3.6-flash`: **20 Requisições por Dia (RPD)** e **15 Requisições por Minuto (RPM)**.
* **Matemática dos 204 Ensaios:** Cada ensaio fatorial multi-turno realiza entre 2 e 3 requisições HTTP (`generateContent`), gerando uma demanda de **410 a 550 requisições HTTP**.
* **Viabilidade Operacional:** Comprovação de que o `gemini-3.5-flash-lite` viabiliza a coleta completa em 1 a 2 dias a custo zero, enquanto o `gemini-3.6-flash` exigiria 25 a 27 dias consecutivos devido ao teto de 20 RPD.

### 📄 [`03-esclarecimento-plano-google-ai-pro.md`](03-esclarecimento-plano-google-ai-pro.md) — Segregação Contratual e Gratuidade Estrita
* **Segregação B2C vs. Developer API:** Demonstração analítica de que a oferta de assinatura "Google AI Pro para Estudantes" (Google One / 5 TB) é um serviço de consumo final e não concede cotas nem altera limites da Developer API.
* **Compromisso de Custo Zero:** Confirmação formal de que o TCC opera exclusivamente no **Free Tier gratuito (R$ 0,00)** sem faturamento pago no Google Cloud (GCP Tier 1).

---

## 3. Matriz de Rastreabilidade Metodológica

| Decisão Arquitetural | Tema Relacionado | Documento em `L-008` Vinculado |
| :--- | :--- | :--- |
| **[D-030](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md)** | Desenho Fatorial $2 \times 2$ e Runner Automatizado | `01-sondagem-parametros-gemini3.md`, `02-cotas-e-governanca-free-tier.md` |
| **[D-033](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-033-parametrizacao-gemini-3-e-contrato-execucao-runner.md)** | Parametrização Gemini 3, Schemas e Privacidades | `01-sondagem-parametros-gemini3.md` |
| **[D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md)** | Governança de Cotas e Checkpoint Multi-dia | `02-cotas-e-governanca-free-tier.md`, `03-esclarecimento-plano-google-ai-pro.md` |
| **[decisoes-do-plan.md](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md)** | Homologação de Q1 a Q6 e Mapa de Execução | Todos os documentos de `L-008-genai/` |

