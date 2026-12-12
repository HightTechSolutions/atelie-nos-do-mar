# Ateliê Nós do Mar

Site vitrine do Ateliê Nós do Mar (peças artesanais em crochê e fio de malha) e manual visual de gravação de vídeos.

## Run locally
```
npm install
npm run dev
```
Node 22.12+. Abre em http://localhost:4321.

## Adicionar uma peça
1. Coloque as fotos em `src/assets/pieces/` (jpg, png, webp ou avif; foto HEIC do iPhone precisa virar jpg antes).
2. Adicione uma entrada em `src/data/pieces.ts` com os nomes dos arquivos em `photos`.

Um nome de arquivo errado quebra o build de propósito, para o erro não chegar ao site. Sem foto, a peça aparece com uma ilustração provisória nas cores dela.

## Documentation
Everything lives in `docs/` (requirements, architecture, decisions, specs, knowledge, deploy). `CLAUDE.md` says where each thing is.
