# `/api/ensino/minha-turma-virtual/{pk}/`

| Campo | Valor |
|-------|-------|
| **Método** | `GET` |
| **Módulo API** | `ensino` (aulas e rotina) |
| **Auth** | Token do aluno |
| **Status Teste** | ✅ Testado em 2026-05-23 |
| **Divergência Doc** | ⚠️ Parcial |

## Parâmetros
- `pk` (inteiro, obrigatório, path) — ID primário do diário (identificador da turma virtual).

## Resposta Real (Resumo)
Retorna um **mega-payload** contendo as informações agregadas de todo o diário do aluno. Em uma única chamada, a API traz:
- Os dados da disciplina (`componente_curricular`, datas, `locais_de_aula`).
- A lista completa de **professores** vinculados, com foto, matrícula e e-mail.
- A lista de todos os **participantes** (os colegas de classe), com nome e foto.
- Todo o histórico e previsão de **aulas**, detalhando data, quantidade de horas e o conteúdo ministrado em cada uma.
- O acervo completo de **materiais de aula** (PDFs e arquivos) vinculados àquela disciplina.

## Divergência com OpenAPI
O OpenAPI documenta vagamente as sub-listas utilizando `{ "additionalProp1": {} }`, escondendo o modelo real dos objetos. 
Na prática, além de preencher perfeitamente os objetos, a lista de `aulas` traz uma chave surpresa que não constava nos exemplos originais: o inteiro `"faltas"`. Isso significa que a turma virtual retorna, para cada aula ministrada, se o aluno levou ou não uma falta naquele dia.

## Resposta Completa (Estrutura Resumida)
<details>
<summary>Expandir JSON</summary>

```json
{
  "id": 7949,
  "ano_letivo": "2026",
  "periodo_letivo": "1",
  "componente_curricular": "GRAD.4031 - PROGRAMAÇÃO PARA DISPOSITIVOS MÓVEIS...",
  "professores": [
    {
      "foto": "url",
      "nome": "Docente Responsável Exemplo C",
      "matricula": "214XXXX",
      "email": "docente.c@ifs.edu.br"
    }
  ],
  "locais_de_aula": [
    "LAB DE INFORMÁTICA 01 - COINF (LAG)"
  ],
  "data_inicio": "2026-03-09",
  "data_fim": "2026-07-21",
  "participantes": [
    {
      "foto": "url",
      "nome": "NOME DO COLEGA DE CLASSE",
      "matricula": "2024000000",
      "email": "colega@academico.ifs.edu.br"
    }
  ],
  "aulas": [
    {
      "data": "2026-07-21",
      "etapa": 2,
      "quantidade": 4,
      "faltas": 0,
      "professor": "Docente Responsável Exemplo C",
      "conteudo": "Entrega de notas, feedback e fechamento."
    }
  ],
  "materiais_de_aula": [
    {
      "url": "/media/edu/material_aula/guia_dart.pdf",
      "descricao": "Guia Dart",
      "data_vinculacao": "2026-03-23"
    }
  ]
}
```
</details>

## Implicações para Integração
- **Tipagem:** Objeto único altamente aninhado. O Agente deve varrer suas sub-chaves com cuidado.
- **Uso no MCP:** **Este é o "Santo Graal" das consultas de diário!** Em vez de o Assistente Virtual fazer quatro ou cinco requisições separadas (para buscar alunos, professores, aulas e materiais), basta bater em `turma-virtual` para ter toda a radiografia da disciplina em milissegundos. É excelente para fluxos do tipo: *"Me dê um resumo completo da disciplina de Programação Móvel"*. E ainda permite o Agente deduzir faltas específicas por dia.
