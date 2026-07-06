# Histórico de Sincronização e Análise de Limitações do MCP (Google Docs ↔ LaTeX)

Este documento registra o histórico da tentativa de sincronização ponta a ponta entre o repositório LaTeX local e o Google Docs, conduzida via ferramentas MCP. Ele detalha as modificações realizadas pelo Agente, o "choque de realidade" encontrado ao visualizar o arquivo exportado (PDF/MD/RTF) e propõe melhorias estruturais para a ponte entre LLMs e o Google Docs.

## 1. O Histórico das Modificações (A Intenção)

Durante o processo de revisão e fechamento do TCC I, o objetivo foi garantir que o Google Docs (usado pelo orientador para revisão) refletisse integralmente a estrutura do LaTeX. O Agente realizou as seguintes ações usando a tool `search_and_replace_text`:

1. **Metadados e Pré-textuais**: Injeção do Título, Resumo e Abstract no topo do documento (substituindo o título original "1.1 Contextualização").
2. **Introdução**: Inserção de um diagrama em arte ASCII (representando o escopo funcional).
3. **Fundamentação**: Injeção do parágrafo introdutório do Capítulo 2 e placeholders para as seções 2.1 a 2.5 (substituindo a âncora "2. FUNDAMENTAÇÃO").
4. **Metodologia**: Injeção do Cronograma de Atividades do TCC II e os Capítulos 4 e 5 (substituindo o trecho final da seção 3.5).

A intenção era criar um espelho textual limpo, permitindo que o orientador tivesse a visão de todo o esqueleto do trabalho.

## 2. O Choque de Realidade (O Resultado Real)

Após a injeção, a análise dos arquivos exportados do Google Docs (armazenados em `resources/cache/`) revelou que a formatação foi drasticamente corrompida devido a **efeitos colaterais de herança de estilo**. 

### 2.1 O Efeito "Cascata de Negrito"
Ao substituir blocos que possuíam formatação original (como o título "1.1 Contextualização" ou "2. FUNDAMENTAÇÃO", que estavam em negrito), **todo o texto injetado herdou o negrito**.
- **Resultado**: O Resumo, o Abstract, e toda a introdução do Capítulo 2 ficaram inteiramente em negrito, dificultando a leitura.

### 2.2 O Efeito "Cascata de Listas" (Bullet Points vazios)
Na Metodologia, a âncora de substituição foi o parágrafo "Participação de Especialistas...", que no Google Docs estava formatado como um item de lista (`bullet`).
- **Resultado**: Todas as quebras de linha (`\n`) do novo texto injetado (o Cronograma inteiro e os Capítulos 4 e 5) foram interpretadas pelo Google Docs como **novos itens da mesma lista**. O cronograma virou uma lista infinita, com vários "bullets" vazios onde deveriam haver apenas espaços em branco, além de herdar o negrito.

### 2.3 A Quebra do Diagrama ASCII
O diagrama de escopo funcional foi injetado como arte ASCII (linhas e pipes `|--`).
- **Resultado**: Como o Google Docs usa fontes proporcionais por padrão (ex: Arial) e não monoespaçadas (ex: Courier New), o espaçamento dos caracteres foi destruído. O diagrama ficou totalmente desalinhado e ininteligível.

## 3. O Problema Omitido pelo MCP

O grande limitador desse fluxo é a **cegueira visual** imposta pelas ferramentas atuais do MCP (`mcp-gdocs`):

1. **Abstração Exagerada**: Tools como `get_doc_skeleton` e `read_doc_content` retornam o texto limpo, omitindo propriedades cruciais da API do Google Docs, como `bullet` (listas) e `textStyle` (negrito, itálico). O Agente acreditava estar manipulando parágrafos normais, quando na verdade estava manipulando itens de lista formatados.
2. **Propagação Indesejada na Substituição**: A tool `search_and_replace_text` da API do Docs nativamente herda a formatação do primeiro caractere substituído. O Agente não tem uma interface via MCP para dizer: *"Substitua esse texto, mas resete a formatação para NORMAL_TEXT"*.

## 4. A Resolução Cirúrgica via MCP

Apesar dessas limitações, foi possível realizar uma intervenção corretiva cirúrgica utilizando as próprias ferramentas do MCP de forma criativa:

1. **Cura do Negrito (`apply_text_style`)**: Com os índices exatos fornecidos pelo esqueleto do documento, a ferramenta `apply_text_style` foi executada em bloco (do índice 144 ao 2742, e do 13266 ao 14210) aplicando a propriedade `NONE`. Isso eliminou imediatamente a praga do negrito excessivo sem alterar o texto.
2. **Cura do Diagrama ASCII (`update_block_by_index`)**: O bloco exato do diagrama quebrado foi substituído por um "Deep Link" limpo para o PDF oficial (`[Diagrama de Escopo Funcional...]`), resolvendo a poluição visual gerada pelas fontes proporcionais do Google Docs.
3. **Cura das Listas Infinitas (`update_block_by_index`)**: Para remover os `bullets` gerados, a ferramenta de atualização posicional foi enviada especificando cada linha do Cronograma com a diretiva `paragraph_style: "NORMAL_TEXT"`. Isso forçou a API do Google Docs a remover o identificador de lista e separar os parágrafos corretamente.

## 5. Dicas, Opções de Soluções e Ideias Arquiteturais

Para que o Agente consiga sincronizar GDocs e LaTeX minimamente bem no futuro (de forma que o orientador consiga avaliar sem poluição visual), as seguintes abordagens e melhorias são recomendadas:

### 5.1 Para o Agente (Workarounds Atuais)
- **Não confie cegamente no texto limpo**: Assuma que substituir títulos ou finais de seção pode herdar formatações (negritos ou listas).
- **Substituição de Diagramas por Links**: Nunca tente injetar diagramas ASCII complexos ou tabelas no Google Docs via texto puro. Sempre exporte a imagem/PDF gerado pelo LaTeX, faça upload no Drive e injete um **link direto** no Google Docs (Deep Link).
- **Manipulação via `update_block_by_index`**: Para textos grandes, prefira o `update_block_by_index` declarando explicitamente `"NORMAL_TEXT"`, pois essa é a única tool que cancela propriedades em cascata.

### 5.2 Para a Evolução das Ferramentas MCP
- **Tool de `append_section` Segura**: Em vez de depender de `replace` em partes sensíveis, criar uma tool que force a inserção de um bloco ao final do documento com estilos explicitamente resetados (`ParagraphStyle: NORMAL_TEXT`, `bullet: null`).
- **Tradução para Markdown**: Melhorar a tool de leitura do MCP para que ela converta as marcações nativas do Docs em Markdown explícito (ex: `* **Item de lista**`). Assim o Agente sabe exatamente o terreno em que está pisando.
- **Limpeza de Estilo no Replace**: Adicionar um parâmetro booleano `clear_formatting=true` na tool de `search_and_replace_text`, para que o texto injetado ignore o estilo do texto substituído.

---
**Conclusão Final**: A sincronização semântica foi alcançada inicialmente e a integridade tipográfica foi restaurada. As limitações do protocolo foram contornadas através de manipulação de índices de baixo nível. Até que as ferramentas MCP suportem controle explícito de estilo de forma declarativa, a melhor estratégia é manter a formatação do Google Docs simples e usar o LaTeX para qualquer necessidade visual estruturada.
