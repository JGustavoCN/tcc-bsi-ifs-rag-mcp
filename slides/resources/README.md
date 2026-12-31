# Ativos da Apresentação (`slides/resources/`)

Esta pasta reúne **ativos exclusivos dos slides** que precisam ser versionados fora de `slides/build/` (que é ignorada pelo Git).

- **`demo.mp4`** (~4 MB) — demonstração em vídeo comprimida do protótipo, referenciada no Slide 7.
  - Durante o build (`make slides`, `make slides-notas`, `make slides-all`), o arquivo é sincronizado automaticamente para `slides/build/apresentacao/demo.mp4` e `slides/build/notas/demo.mp4`, garantindo que o link local `run:demo.mp4` e a anotação `\movie` funcionem na mesma pasta do PDF.
- Imagens extras usadas apenas nos slides também podem ficar aqui (a pasta já entra no `\graphicspath` de `slides/apresentacao.tex`).

> **Dica de versionamento:** mantenha vídeos e mídias bem abaixo de 50 MB (o GitHub bloqueia *pushes* acima de 100 MB). Vídeos brutos grandes devem permanecer em `cache/` (ignorado no Git).
