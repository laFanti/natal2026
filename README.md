# Álbum de Natal 2026

Site estático para GitHub Pages. Os arquivos `index.html`, `style.css`, `app.js` e `config.js` ficam na raiz. As fotos e o áudio ficam em `assets/`.

## Conteúdo

A página usa as 12 fotos `foto 1.jpeg` até `foto 12.jpeg` e a música `ily season.mp3`. Ela tenta tocar automaticamente ao abrir a página e continua em loop. Alguns navegadores bloqueiam áudio automático. Nesse caso, a música começa na primeira interação com a página.

Para ajustar a carta, os destaques, a capa, as fotos e a música, edite `config.js`. Preencha `dataInicio` no formato `AAAA-MM-DD` para mostrar a contagem de dias juntos. Enquanto estiver vazio, a página mostra ∞. Os textos dos destaques são sugestões e podem ser personalizados.

## Publicação

No GitHub Pages, use a branch principal e a pasta `/(root)`. Os caminhos dos arquivos são relativos para funcionar em `/natal2026/`.

As fotos e o áudio enviados a um repositório público também ficam públicos.
