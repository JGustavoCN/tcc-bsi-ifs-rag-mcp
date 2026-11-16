# Notas Metodológicas: Deploy na Nuvem (Vercel) e Uso de Mocks no Experimento do TCC

**Status:** Documento de planejamento metodológico  
**Data:** Agosto de 2026  
**Finalidade:** Registrar o impacto da hospedagem em nuvem e dos dados mockados no rigor científico do experimento.

---

## 1. O Papel do Deploy Remoto no Experimento Acadêmico

A disponibilização do servidor MCP em um ambiente remoto na nuvem (Vercel / Serverless) desempenha um papel estratégico para a validação empírica e a avaliação da banca do TCC:

### 1.1. Eliminação de Atrito na Demonstração e Avaliação
* **Sem Necessidade de Ambiente Local:** Membros da banca examinadora e outros pesquisadores não precisam instalar Node.js, compilar artefatos com Vite ou configurar subprocessos locais com STDIO no arquivo `claude_desktop_config.json`.
* **Acesso Universal:** A conexão pode ser realizada de forma instantânea em qualquer cliente compatível apontando para a URL pública do endpoint (`https://.../mcp`).

---

## 2. Por que Mocks Estruturados na Nuvem Garantem Rigor Científico?

O uso de dados mockados em um servidor remoto, em vez de conexão direta ao banco de dados institucional de produção (SUAP), é uma decisão metodológica deliberada com vantagens científicas comprovadas:

```mermaid
graph TD
    subgraph Vantagens_Mocks_Nuvem ["Vantagens do Uso de Mocks Estruturados em Servidor Remoto"]
        A["1. Conformidade com a LGPD"] --> A1["Zero tráfego de dados pessoais de alunos em servidores terceiros"]
        B["2. Reprodutibilidade Estrita"] --> B1["Mesmas entradas produzem exatamente as mesmas saídas em qualquer execução"]
        C["3. Isolamento de Variáveis"] --> C1["Quedas de rede do IFS ou instabilidade de APIs não afetam o teste"]
        D["4. Controle de Cenários Críticos"] --> D1["Personas desenhadas para testar vedações específicas do ROD"]
    end
```

### 2.1. Mitigação de Variáveis Confundidoras
* Se o experimento dependesse de chamadas ativas à API do SUAP ou a um banco de dados dinâmico, variações de latência de rede, manutenções no servidor institucional ou alterações no histórico dos alunos poderiam corromper as métricas de tempo de resposta e conformidade.
* Os mocks estruturados baseados nas **3 Golden Personas** (`aluno_regular`, `violacao_art24`, `vedacao_art39`) oferecem um ambiente estritamente controlado e determinístico.

### 2.2. Segurança e Conformidade Jurídica (LGPD)
* Ao hospedar o servidor na Vercel para testes remotos com LLMs comerciais (Claude Desktop / ChatGPT), a presença exclusiva de dados sintéticos assegura conformidade total com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), sem necessidade de anonimização complexa em tempo de execução.

---

## 3. Protocolo de Execução Experimental com o Endpoint Remoto

1. **Configuração da Variável Independente:**
   - O servidor remoto expõe os endpoints das ferramentas necessárias para cada nível do experimento (RAG isolado, MCP isolado e Híbrido com HITL via interface visual).
2. **Coleta de Métricas:**
   - A cada invocação remota, os logs de auditoria registram o payload de entrada, a decisão de validação do ROD e o tempo de resposta do servidor.
3. **Avaliação da Taxa de Conformidade do Documento (TCD):**
   - O documento gerado pela IA (e conferido/ajustado pelo discente na View) é comparado contra o gabarito normativo de cada Golden Persona.
