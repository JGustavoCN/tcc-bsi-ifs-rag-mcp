# L-008.3 — Nota Técnica de Esclarecimento Metodológico: Segregação entre Assinatura B2C (Google AI Pro) e a Developer API no Free Tier

**Data:** 10 de Novembro de 2026  
**Status:** ✅ Homologado no Marco 2 (Decisões Homologadas no [`decisoes-do-plan.md`](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md))  
**Contexto de Governança:** Ratificação da gratuidade estrita (Custo Financeiro R$ 0,00) e conformidade com o Free Tier oficial do Google AI Studio.

---

## 1. Objetivo Deste Esclarecimento

Durante a fase de planejamento preliminar do experimento computacional do TCC, levantou-se a hipótese de utilizar eventuais planos de assinatura de inteligência artificial oferecidos pela Google para o público estudantil (especificamente a oferta promocional do plano **Google AI Pro** com desconto para estudantes).

Esta Nota Técnica registra formally a análise técnica e contratual realizada sobre essa oferta, documentando as razões pelas quais:
1. **O plano Google AI Pro não se aplica nem afeta a Developer API do Google AI Studio**;
2. **A pesquisa do TCC não utiliza nenhum plano pago**, adotando de forma estrita e consciente o **Free Tier oficial do Google AI Studio**;
3. Qualquer menção histórica residual a "planos pagos" ou "Google AI Pro Estudante" em rascunhos anteriores do projeto foi formalmente expurgada.

---

## 2. Segregação Estrutural: Produto B2C vs. Developer API (B2D)

A Google opera ecossistemas contratuais e técnicos completamente distintos para usuários finais de aplicativos e para desenvolvedores de software/pesquisadores via API:

```mermaid
flowchart TD
    subgraph B2C["Ecossistema B2C (Usuário Final / Consumidor)"]
        A["Google AI Pro (Google One)"] --> B["Armazenamento 5 TB (Drive, Gmail, Fotos)"]
        A --> C["YouTube Premium Lite (Individual)"]
        A --> D["App Web Gemini / NotebookLM"]
        A --> E["Interface Web do Google AI Studio (Prototipação no Navegador)"]
    end

    subgraph B2D["Ecossistema B2D / Pesquisa (Developer API)"]
        F["Requisições HTTP Automatizadas (SDK @google/genai)"] --> G["Google AI Studio Developer API"]
        G --> H["Free Tier Oficial (Gratuito / R$ 0,00)"]
        H --> H1["gemini-3.5-flash-lite: 500 RPD / 15 RPM"]
        H --> H2["gemini-3.6-flash: 20 RPD / 15 RPM"]
        G -.-> I["Google Cloud Platform (GCP Billing - Tier 1 Pago)"]
        I -.-> I1["Pay-as-you-go pós-pago via Cartão de Crédito Internacional"]
    end

    B2C -. "NÃO concede cota de API nem altera limites de SDK" .-> B2D

    style H fill:#d4edda,stroke:#28a745,stroke-width:2px;
    style A fill:#fff3cd,stroke:#ffc107,stroke-width:2px;
    style I stroke-dasharray: 5 5;
```

### 2.1. O que é o plano Google AI Pro?
O plano Google AI Pro (anteriormente vinculado ao pacote de armazenamento Google One) é um serviço voltado ao **consumidor final (B2C)**. Ele fornece armazenamento em nuvem (5 TB), benefícios de consumo de mídia (YouTube Premium Lite) e limites ampliados para interação manual em interfaces gráficas web (Gemini Web, Gemini Notebook, e navegação no painel do Google AI Studio).

### 2.2. Por que ele não se aplica à Developer API?
As chamadas de função executadas pelo runner de testes do TCC ([`tcc-server/scripts/runner-tcd.ts`](file:///c:/Projetos/react/mcp-tcc/tcc-server/scripts/runner-tcd.ts)) não são feitas através de interface web de usuário final. Elas utilizam a **Google GenAI Developer API** via SDK `@google/genai` (Node.js/TypeScript).

No âmbito da Developer API:
* As cotas de requisições por minuto (RPM) e requisições por dia (RPD) são reguladas estritamente pelo projeto de nuvem associado (no caso, `gen-lang-client-0440361682`);
* A assinatura de planos de usuário final (Google One / AI Pro) **não eleva as cotas da API** e não remove as restrições diárias de chamadas programáticas;
* O único caminho comercial para elevar cotas seria a ativação de faturamento no Google Cloud Platform (GCP Pay-as-you-go - Tier 1), o que exigiria cartão de crédito internacional e pagamento por milhão de tokens.

---

## 3. Decisão do Projeto: Gratuidade Estrita (Free Tier / Custo R$ 0,00)

O Trabalho de Conclusão de Curso assumiu como premissa metodológica e prática a **reprodutibilidade e a viabilidade econômica estrita**:

1. **Custo Financeiro Zero:** O projeto opera com **R$ 0,00** de gastos em nuvem ou modelos generativos, demonstrando que instituições públicas de ensino podem desenvolver e implantar assistentes acadêmicos MCP baseados em LLMs sem custos proibitivos de infraestrutura.
2. **Seleção de Modelo Adequada ao Teto Operacional:** Em vez de recorrer a planos pagos ou faturamento no GCP para contornar o limite de 20 RPD do `gemini-3.6-flash`, a pesquisa selecionou o modelo **`gemini-3.5-flash-lite`**, que oferece **500 RPD no Free Tier oficial**.
3. **Engenharia de Confiabilidade (Fail-Fast):** A governança de execução foi desenhada para respeitar as cotas gratuitas por meio de:
   - Intervalo mínimo de 4.000 ms entre requisições para blindar contra o limite de 15 RPM;
   - Mecanismo de persistência atômica e checkpoint multi-dia ([D-034](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md));
   - Parada suave programada antes de atingir o teto diário do Free Tier.

---

## 4. Rastreabilidade com as Decisões Arquiteturais e o Levantamento

* **[`02-cotas-e-governanca-free-tier.md`](file:///c:/Projetos/react/mcp-tcc/docs/levantamentos/L-008-genai/02-cotas-e-governanca-free-tier.md):** Apresenta o mapeamento de cotas oficiais do projeto no Free Tier.
* **[`D-030`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-030-isolamento-experimental-fatorial-e-runner-benchmark.md):** Desenho experimental fatorial $2 \times 2$.
* **[`D-034`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-034-governanca-cotas-checkpoint-multi-dia-e-tradeoff-modelos-free-tier.md):** Governança de cotas do Free Tier e arquitetura do checkpoint.
* **[`decisoes-do-plan.md` (Pauta 3 e Pauta 4)](file:///c:/Projetos/react/mcp-tcc/docs/metodologia/decisoes-do-plan.md):** Homologação da escolha do modelo Free Tier e expurgo definitivo de menções a planos pagos.

