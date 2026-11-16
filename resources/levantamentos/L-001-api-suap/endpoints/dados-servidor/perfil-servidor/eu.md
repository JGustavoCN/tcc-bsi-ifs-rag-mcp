# `/api/rh/eu/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `rh` |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ✅ Não |

## Parâmetros
Não há parâmetros.

## Resposta Real (Resumo)
Retorna um resumo com os principais dados de identificação e contato do usuário logado (nome, e-mails de diferentes categorias, campus, sexo, data de nascimento, CPF e passaporte).

## Divergência com OpenAPI
Nenhuma divergência encontrada. O retorno real reflete exatamente as propriedades presentes no `EuSchema`.

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON</summary>

```json
{
  "identificacao": "202300XXXX",
  "nome_social": "",
  "nome_usual": "DISCENTE EXEMPLO",
  "nome_registro": "DISCENTE EXEMPLO TCC",
  "nome": "DISCENTE EXEMPLO",
  "primeiro_nome": "DISCENTE",
  "ultimo_nome": "EXEMPLO",
  "email": "discente.exemplo@academico.ifs.edu.br",
  "email_secundario": "discente.pessoal@exemplo.com",
  "email_google_classroom": "",
  "email_academico": "discente.exemplo@academico.ifs.edu.br",
  "campus": "LAG",
  "foto": "",
  "tipo_usuario": "Aluno",
  "email_preferencial": "discente.exemplo@academico.ifs.edu.br",
  "cpf": "***.***.***-**",
  "data_de_nascimento": "XXXX-XX-XX",
  "sexo": "M",
  "passaporte": ""
}
```
</details>

## Notas e Avisos
> [!NOTE]
> Ao contrário do `/api/rh/meus-dados/`, este endpoint detalha ativamente as várias categorias de e-mail cadastradas para o usuário (acadêmico, preferencial, google classroom, secundário).

## Implicações para Integração
- **Tipagem:** Retorna todos os dados em `string` e no formato de um objeto simples e flat (não possui sub-objetos complexos como o `vinculo` em `meus-dados`).
- **Uso no MCP:** Extremamente útil para montar perfis básicos ou quando for necessário formatar saudações (fornece primeiro e último nome isoladamente).
- **Para RAG:** Interação mais limpa e focada apenas nas informações de contato e nome social/registro.
