# `/api/ensino/diarios/{semestre}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Parcial — sub-objetos podem ser `null` |

## Parâmetros
- `semestre` (path, string, **obrigatório**) — ex: `"2026.1"`
- `page` (query, integer, opcional)

## Resposta Real (Resumo)
Retorna lista paginada de diários (disciplinas) do aluno no semestre especificado. Cada diário contém: dados da disciplina (descrição, sigla, situação, CH, faltas, notas, médias), lista de professores, horários semanais, sala/local e link do ambiente virtual.

## Divergência com OpenAPI
A estrutura fundamental está **correta**, porém sub-objetos documentados como objetos podem vir como `null`:

| Campo | OpenAPI diz | API retorna |
|-------|-------------|-------------|
| `disciplina.situacao` | Objeto `{rotulo, status}` | `null` (quando sem dados) |
| `laboratorio` | Objeto `{id, sala}` | `null` (quando não aplicável) |
| `ambiente_virtual` | String com URL | String vazia `""` (quando não configurado) |

## Schema Real (Campos Confirmados)

```
results[]:
├── id: int
├── disciplina:
│   ├── id: int
│   ├── descricao: string
│   ├── sigla: string
│   ├── situacao: object | null
│   ├── ch_total_aula: int
│   ├── ch_total_relogio: int
│   ├── ch_cumprida_aula: int
│   ├── qtd_faltas: int
│   ├── qtd_avaliacoes: int
│   ├── frequencia: int
│   ├── notas: array
│   └── medias: array
├── professores[]:
│   ├── id: int
│   ├── nome: string
│   ├── matricula: string
│   └── email: string
├── horarios[]:
│   ├── dia: string
│   └── horario: string
├── local:
│   ├── id: int
│   └── sala: string
├── laboratorio: object | null
└── ambiente_virtual: string
```

## Resposta Completa (Exemplo)
<details>
<summary>Expandir JSON (1 de 8 diários)</summary>

```json
{
  "id": 1628,
  "disciplina": {
    "id": 19568,
    "descricao": "ADMINISTRAÇÃO DE BANCO DE DADOS",
    "sigla": "GRAD.4018",
    "situacao": null,
    "ch_total_aula": 0,
    "ch_total_relogio": 0,
    "ch_cumprida_aula": 0,
    "qtd_faltas": 0,
    "qtd_avaliacoes": 0,
    "frequencia": 0,
    "notas": [],
    "medias": []
  },
  "professores": [
    {
      "id": 454,
      "nome": "Docente Responsável Exemplo A",
      "matricula": "158XXXX",
      "email": "docente.a@ifs.edu.br"
    }
  ],
  "horarios": [
    { "dia": "Quarta", "horario": "13:50 - 14:40" },
    { "dia": "Quarta", "horario": "14:40 - 15:30" },
    { "dia": "Quarta", "horario": "15:50 - 16:40" },
    { "dia": "Quarta", "horario": "16:40 - 17:30" }
  ],
  "local": {
    "id": 238,
    "sala": "LAB DE INFORMÁTICA 04 - COINF (LAG)"
  },
  "laboratorio": null,
  "ambiente_virtual": ""
}
```
</details>

## Notas e Avisos

> [!IMPORTANT]
> **Campos nulos:** A modelagem Pydantic/tipagem Python deve usar `Optional` para `situacao`, `laboratorio` e tratar `ambiente_virtual` como string vazia, não null.

> [!TIP]
> Os campos `ch_total_aula`, `frequencia`, `notas` e `medias` retornam zerados/vazios no início do semestre. Eles são preenchidos conforme o semestre avança.

## Implicações para Integração
- **Dependência:** Requer o valor de `semestre` obtido via [`periodos`](periodos.md)
- **Uso no MCP:** O `id` do diário é usado como parâmetro em endpoints de detalhamento como `/api/ensino/diarios/{id_diario}/aulas/`
- **Para RAG:** `disciplina.descricao` pode ser cruzado com ementas do PPC
