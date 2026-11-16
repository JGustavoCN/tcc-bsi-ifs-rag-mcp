# D-010 — Adoção do Scaffold Padrão create-mcp-use-app com Template mcp-apps

**Status:** ✅ Adotada  
**Data:** Setembro de 2026  
**Autores/Contexto:** Decisão técnica e metodológica para o `tcc-server` (TCC IFS Campus Lagarto)

---

## 1. Contexto e Motivação

Com a consolidação da decisão [D-009](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-009-analise-frameworks-mcp-e-deploy-nuvem.md) (adoção do meta-framework `mcp-use v2`), fez-se necessário definir como o novo servidor oficial ([`tcc-server`](file:///c:/Projetos/react/mcp-tcc/tcc-server)) seria estruturado e inicializado em sua fase zero.

Na engenharia de software e na pesquisa acadêmica aplicada, a forma de inicialização de um projeto impacta diretamente:
1. **Reprodutibilidade científica:** Capacidade de outros pesquisadores ou da banca examinadora replicarem o ambiente de desenvolvimento a partir de comandos canônicos e documentados;
2. **Conformidade com padrões vigentes:** Garantia de que a árvore de diretórios, os scripts de ciclo de vida (`dev`, `build`, `start`), as declarações de ambiente (`mcp-env.d.ts`) e o empacotamento de Views estejam rigorosamente alinhados com o estado da arte do framework na data de execução;
3. **Redução da Complexidade Acidental:** Evitar erros manuais em arquivos de configuração (`tsconfig.json`, `package.json`, configurações de bundler e TypeScript) que desviem o foco da complexidade essencial (conformidade normativa do ROD e auditoria Human-in-the-Loop).

---

## 2. Alternativas Avaliadas

### Alternativa A: Inicialização Manual DIY (Do It Yourself)
* **Descrição:** Criação manual dos arquivos `package.json`, `tsconfig.json`, instalação individual de pacotes via `npm install` e configuração manual das pastas `src/` e `views/`.
* **Vantagens:** Sensação de controle granular sobre cada linha dos arquivos de configuração.
* **Desvantagens:**
  - Alto risco de inconsistências de versão entre o compilador do framework e as tipagens TypeScript (`mcp-env.d.ts`);
  - Dificuldade de justificar perante a banca o motivo de não seguir o fluxo de inicialização canônico fornecido pelos mantenedores da tecnologia;
  - Desperdício de tempo em engenharia reversa das convenções internas do `mcp-use v2`.

### Alternativa B: Scaffold Oficial Canônico do SDK Anthropic (`@modelcontextprotocol/create-server`)
* **Descrição:** Utilização do scaffold padrão de baixo nível da Anthropic/Linux Foundation.
* **Vantagens:** Oficial para servidores básicos STDIO com `@modelcontextprotocol/sdk`.
* **Desvantagens:**
  - Não provê a infraestrutura de Views React para MCP Apps (SEP-1865), reintroduzindo a necessidade do pipeline manual com Vite Singlefile que motivou a decisão D-009.

### Alternativa C: Scaffold Padrão do Framework (`create-mcp-use-app --template mcp-apps`)
* **Descrição:** Inicialização através da ferramenta oficial de scaffolding mantida pela equipe do `mcp-use`:
  ```bash
  npx -y create-mcp-use-app@latest tcc-server --template mcp-apps
  ```
* **Vantagens:**
  - Gera a estrutura homologada pelo framework com suporte de primeira classe a MCP Apps;
  - Inclui suporte imediato aos comandos `mcp-use dev`, `mcp-use build` e `mcp-use start`;
  - Estabelece uma linha de base verificável, limpa e padronizada;
  - Configuração nativa de TypeScript, declarações de ambiente e tipagens estritas.
* **Desvantagens:**
  - Inclui exemplos iniciais (widget/ferramenta de demonstração) que devem ser inspecionados, compreendidos e adaptados para o domínio de requerimentos do IFS.

---

## 3. Decisão e Refinamento de Flags

Adotar a **Alternativa C**, executando o gerador oficial `create-mcp-use-app` com o template `mcp-apps` e um conjunto estrito de flags de governança:

```bash
npx -y create-mcp-use-app@latest tcc-server --template mcp-apps --npm --install --no-skills
```

### Justificativa para a parametrização das flags:

Ao executar o comando interativo padrão sem flags (`npx -y create-mcp-use-app@latest tcc-server --template mcp-apps`), observou-se empiricamente o seguinte comportamento:
1. **Poluição de diretórios por skills duplicadas:** O utilitário injetou subpastas redundantes `.agents/skills/`, `.claude/skills/` e `.cursor/skills/` dentro do subdiretório `tcc-server/`. Como o repositório raiz já centraliza a governança de agentes e skills em `.agents/skills/`, essa duplicação gera ruído estrutural e viola o princípio de responsabilidade única da árvore do projeto.
2. **Dependências pendentes:** O comando padrão apenas copia os templates e delega ao desenvolvedor a execução manual de `npm install`.
3. **Ambiguidade de gerenciador de pacotes:** Sem declaração explícita, o utilitário pode recorrer a gerenciadores de pacotes divergentes conforme o ambiente da máquina host (pnpm/bun).

Portanto, as flags adotadas cumprem funções essenciais:
* **`--npm`**: Garante determinismo ao padronizar o NPM como único gerenciador de dependências;
* **`--install`**: Automatiza a instalação inicial das dependências de forma integrada ao ciclo de vida do scaffold;
* **`--no-skills`**: Mantém a higiene do diretório `tcc-server/`, evitando a injeção redundante de pastas de agentes dentro do código-fonte do servidor.

---

## 4. Consequências e Rastreabilidade

* **Para o Roteiro de Implementação:** As Fases 1 a 6 partem de uma fundação limpa, contendo apenas o código-fonte essencial do servidor (`index.ts`, `views/`, `package.json`, `tsconfig.json`, `mcp-env.d.ts`) e o `node_modules` instalado.
* **Para a Higiene do Repositório:** Apenas uma pasta de skills existe no projeto (na raiz `.agents/skills/`), preservando o versionamento limpo.
* **Para a Monografia do TCC:** O Capítulo 3 documentará que a inicialização seguiu o gerador canônico de forma automatizada, reprodutível e livre de arquivos transitórios de assistentes externos.
* **Evidências no Repositório:**
  - Documento de decisão: [`docs/decisoes/D-010-adocao-scaffold-padrao-mcp-use.md`](file:///c:/Projetos/react/mcp-tcc/docs/decisoes/D-010-adocao-scaffold-padrao-mcp-use.md)
  - Código gerado: Diretório [`tcc-server/`](file:///c:/Projetos/react/mcp-tcc/tcc-server)
