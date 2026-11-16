# Conteúdos e Materiais

Aulas ministradas, materiais didáticos, tópicos de aula e downloads de PDFs.

## Endpoints

| Endpoint | Rota | Status | Resumo |
|----------|------|--------|--------|
| [`aulas`](aulas.md) | `/api/ensino/diarios/{id_diario}/aulas/` | ✅ | Lista de aulas (com conteúdo e faltas) do diário |
| [`materiais-diario`](materiais-diario.md) | `/api/ensino/diarios/{id_diario}/materiais/` | ✅ | Lista de materiais didáticos vinculados ao diário |
| [`material-detalhe`](material-detalhe.md) | `/api/ensino/materiais/{id_material}/` | ✅ | Retorna o detalhe e a URL de um único material didático |
| [`material-pdf`](material-pdf.md) | `/api/ensino/materiais/{id_diario}/{id_material}/pdf/` | ✅ | (404) Obsoleto/Quebrado. Retornaria o PDF de um material |
| [`topicos`](topicos.md) | `/api/ensino/diarios/{id_diario}/topicos/` | ✅ | Lista os tópicos de discussão (fórum) do diário |
