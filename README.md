# The Last of My Twenties — microsite

Site estático, responsivo, sem backend, npm ou build.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub, por exemplo `forever-a-cool-kid`.
2. Extraia o ZIP e envie **o conteúdo da pasta** (incluindo assets/ e .nojekyll) à raiz da branch `main`.
3. Abra **Settings > Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
5. Quando o deploy terminar, Pages exibirá o endereço (tipicamente `https://SEU-USUARIO.github.io/forever-a-cool-kid/`).

Os caminhos relativos funcionam em subpastas e outros hosts estáticos. Para testar localmente, rode `python3 -m http.server 8000` na pasta e acesse `http://localhost:8000`.

## Personalizar

- `config.js`: endereço, orientações, Google Maps, Waze, playlist e álbum. Campos vazios não geram botões fictícios; o endereço fica indicado como informação compartilhada diretamente com convidados.
- `index.html`: programação, informações, fotos, títulos e checklist.
- `styles.css`: paleta, tipografia e layout; variáveis no início do arquivo.
- `assets/`: três recortes de fotos originais, sem reconstrução facial; textura extraída do template do convite; favicon.
- `app.js`: contagem regressiva, menu mobile, checklist persistente e links opcionais.
- `weekend.ics`: evento de 04/12/2026 às 17h a 06/12/2026 às 12h, horário de São Paulo.

## Tipografia

As artes foram geradas como imagens, sem uma fonte digital identificável com certeza. O site aproxima a estética com Bodoni Moda (títulos) e Libre Baskerville (textos), via Google Fonts. Quando indisponíveis, usa fontes serifadas locais. Nenhum arquivo de fonte é distribuído.

## Privacidade

GitHub Pages normalmente publica o site na internet. `noindex` é um pedido aos buscadores, não proteção de acesso. As fotografias ficam públicas após publicação. Revise as imagens e não inclua endereço, dados pessoais ou links privados se não quiser torná-los acessíveis a terceiros. Não há analytics ou backend; o checklist é salvo no navegador. A fonte externa pode receber as informações usuais de uma requisição web.
