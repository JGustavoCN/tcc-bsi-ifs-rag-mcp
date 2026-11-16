# `/api/rh/meus-dados/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `rh` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Sim — A documentação prevê apenas `id`, `nome` e `email`, mas a API retorna diversos dados pessoais extras e os dados completos do vínculo ativo, mesmo para alunos. |

## Parâmetros
Não há parâmetros.

## Resposta Real (Resumo)
Retorna os dados pessoais do usuário logado (nome, CPF, foto, contatos) junto com os detalhes de seu vínculo principal, seja ele Aluno ou Servidor.

## Divergência com OpenAPI
A especificação OpenAPI descreve apenas 3 campos, mas na realidade a API retorna uma grande quantidade de dados pessoais e acadêmicos/funcionais adicionais, não retornando o campo `nome` diretamente na raiz (usa `nome_usual` na raiz e `nome` dentro de `vinculo`).

| Campo | OpenAPI diz | API retorna |
|-------|-------------|-------------|
| `id` | Existe (`integer`) | Retornado normalmente |
| `email` | Existe (`string`) | Retornado normalmente |
| `nome` | Existe (`string`) | **Ausente** (substituído por `nome_usual` na raiz e `nome` dentro de `vinculo`) |
| `matricula` | Não documentado | Retornado (`string`) |
| `cpf` | Não documentado | Retornado (`string`) |
| `rg` | Não documentado | Retornado (`string`) |
| `filiacao` | Não documentado | Retornado (`list`) |
| `data_nascimento`| Não documentado | Retornado (`string`) |
| `tipo_sanguineo` | Não documentado | Retornado (`string`) |
| `url_foto_75x100`| Não documentado | Retornado (`string` - URL) |
| `tipo_vinculo` | Não documentado | Retornado (`string`) - ex: "Aluno" ou "Servidor" |
| `vinculo` | Não documentado | Retornado (`object`) detalhando o vínculo ativo |

## Schema Real (Campos Confirmados)

```json
{
  "id": "integer",
  "matricula": "string",
  "nome_usual": "string",
  "cpf": "string",
  "rg": "string",
  "filiacao": ["string ou null"],
  "data_nascimento": "string (YYYY-MM-DD)",
  "naturalidade": "string",
  "tipo_sanguineo": "string",
  "email": "string",
  "url_foto_75x100": "string (URL)",
  "url_foto_150x200": "string (URL)",
  "tipo_vinculo": "string (ex: Aluno)",
  "vinculo": {
    "id": "integer",
    "matricula": "string",
    "nome": "string",
    "turno": "string",
    "curso": "string",
    "campus": "string",
    "situacao": "string",
    "curriculo_lattes": "string (URL) ou null"
  }
}
```

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "id": 7424,
  "matricula": "202300XXXX",
  "nome_usual": "DISCENTE EXEMPLO",
  "cpf": "***.***.***-**",
  "rg": "None - / - ",
  "filiacao": [
    null,
    null
  ],
  "data_nascimento": "XXXX-XX-XX",
  "naturalidade": "-",
  "tipo_sanguineo": "--------------",
  "email": "discente.exemplo@academico.ifs.edu.br",
  "url_foto_75x100": "https://suap.ifs.edu.br/static/comum/img/default.jpg",
  "url_foto_150x200": "https://suap.ifs.edu.br/static/comum/img/default.jpg",
  "tipo_vinculo": "Aluno",
  "vinculo": {
    "id": 3089,
    "matricula": "202300XXXX",
    "nome": "DISCENTE EXEMPLO TCC",
    "turno": "Vespertino",
    "curso": "SISTEMAS DE INFORMAÇÃO",
    "campus": "LAG",
    "situacao": "Matriculado",
    "cota_sistec": "",
    "cota_mec": "",
    "situacao_sistemica": "Migrado do Sigaa para o SUAP",
    "matricula_regular": false,
    "linha_pesquisa": null,
    "curriculo_lattes": "https://lattes.cnpq.br/0000000000000000"
  }
}
```
</details>

## Notas e Avisos
> [!NOTE]
> Apesar de estar na rota `/api/rh/`, este endpoint retorna os dados independentemente de o usuário ser Servidor ou Aluno, adequando o campo `tipo_vinculo` e os atributos dentro de `vinculo` automaticamente.

> [!WARNING]
> O campo `nome` oficial presente na documentação não é retornado na raiz. O nome completo do usuário estará em `vinculo.nome`, enquanto a raiz oferece o `nome_usual`.

## Implicações para Integração
- **Tipagem:** Cuidado ao usar `UserSchema` do OpenAPI, ele é defasado e não representa os dados reais, especialmente `vinculo` (um objeto aninhado muito rico).
- **Uso no MCP:** Ideal para inicializar o contexto de um agente (por exemplo, saber qual o curso e o campus do aluno, para então buscar informações direcionadas).
- **Para RAG:** Fornece o escopo identitário do usuário, essencial para personalizar a experiência do Assistente Virtual Acadêmico.
