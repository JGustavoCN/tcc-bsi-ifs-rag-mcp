# Perfil e Matrícula

Dados cadastrais, de matrícula e identificação do aluno logado.

## Endpoints

| Endpoint | Rota | Status | Resumo |
|----------|------|--------|--------|
| [`meus-dados-aluno`](meus-dados-aluno.md) | `/api/ensino/meus-dados-aluno/` | ✅ | Retorna o curso, período atual e o IRA do estudante autenticado |
| [`aluno-matriculado`](aluno-matriculado.md) | `/api/ensino/aluno-matriculado/` | ✅ | Requer matrícula na query. Traz dados básicos e foto_base64 |
| `aluno-resumido` | `/api/ensino/aluno-resumido/` | ⏳ | — |
