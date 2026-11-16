# `/api/ensino/mensagens/entrada/{status}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (comunicação) |
| **Auth** | Token do aluno / servidor |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Anomalia Severa |

## Parâmetros
- `status` (string, obrigatório, path) — Categoria da caixa de mensagens. Valores permitidos: `nao-lidas`, `lidas`, `todas`, `lixeira`.
- `page` (inteiro, opcional, query) — Número da página para resultados paginados. Padrão: 1.

## Resposta Real (Resumo)
Retorna uma lista paginada das mensagens institucionais recebidas pelo usuário logado na categoria solicitada. 
Cada mensagem possui ID, status, remetente (id, nome e email), lista de destinatários, assunto, o conteúdo do corpo da mensagem formatado em HTML e a data de envio.

## Divergência com OpenAPI
A documentação no `openapi.json` sugere que o campo `status` dentro de cada mensagem deveria retornar uma string simples como `"nao-lidas"` ou `"lidas"`.
Contudo, devido a um provável erro na serialização do backend do SUAP, a API está retornando a **representação string bruta da classe Enum do Python**, por exemplo `"MensagemStatusEnum.lidas"`.

## Resposta Completa (Exemplo Parcial)
<details>
<summary>Expandir JSON</summary>

```json
{
  "results": [
    {
      "id": 11293,
      "status": "MensagemStatusEnum.lidas",
      "remetente": {
        "id": 72913,
        "nome": "Docente Responsável Exemplo C",
        "email": "docente.c@ifs.edu.br"
      },
      "destinatarios": [],
      "assunto": "Aula hoje - 14/04",
      "conteudo": "<p data-end=\"17\" data-start=\"0\">Boa tarde, turma.</p>\r\n\r\n...",
      "data_envio": "14/04/2026 14:41:28",
      "registro_leitura": true,
      "registro_exclusao": false
    }
  ],
  "count": 63,
  "next": null,
  "previous": null
}
```
</details>

## Notas e Avisos
> [!WARNING]
> **Bug de Serialização do SUAP**: O campo `"status"` nas mensagens não devolve um valor limpo. Você precisará tratar strings "sujas" como `"MensagemStatusEnum.lidas"`.
> **Conteúdo em HTML**: O campo `"conteudo"` retorna as mensagens renderizadas em marcação HTML, exigindo um parser no frontend ou no Agente para que não exiba as tags ao usuário.
> O array de destinatários (`"destinatarios": []`) costuma vir vazio para comunicados em massa para preservar privacidade (BCC).

## Implicações para Integração
- **Tipagem:** Retorno paginado (`PagedMensagemSchema`). O campo status quebra as garantias de tipagem de enum.
- **Uso no MCP:** O Assistente Virtual pode checar rotineiramente `/api/ensino/mensagens/entrada/nao-lidas/` para alertar o usuário ativamente se algum professor ou a coordenação mandou um recado importante. Muito útil como um *Skill* de notificação push.
