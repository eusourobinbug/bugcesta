# Avisos de terceiros

O código do BugCesta é distribuído sob a licença MIT (veja `LICENSE`). Os itens abaixo são de terceiros ou ficam fora dessa licença e mantêm seus próprios direitos.

## Marca e artes Robin Bug

Nome, personagem, artes e marca **Robin Bug**, incluindo `robin-bug.webp` e o ícone do BugCesta, não são liberados pela licença MIT para uso como marca, logotipo ou identidade visual de terceiros.

## Fontes tipográficas (carregadas via Google Fonts)

As fontes não são empacotadas neste repositório; elas são carregadas do Google Fonts quando a página abre:

- **Chakra Petch** — SIL Open Font License 1.1
- **Inter** — SIL Open Font License 1.1
- **JetBrains Mono** — SIL Open Font License 1.1

Se as fontes forem hospedadas localmente em uma versão futura, os textos da licença OFL e os avisos de copyright de cada fonte devem acompanhar os arquivos.

## jsQR (carregado via CDN quando necessário)

- **jsQR 1.4.0** — Apache License 2.0
- Projeto: https://github.com/cozmo/jsQR
- Uso no BugCesta: baixado de `cdn.jsdelivr.net` somente quando o navegador não oferece `BarcodeDetector` e o usuário pede para ler um QR Code. Nenhum arquivo do jsQR é redistribuído neste repositório.

Se o jsQR for incorporado localmente em uma versão futura, o texto da licença Apache 2.0 e a atribuição devem acompanhar o arquivo.

## Referências, dados e links públicos

- **DIEESE:** referência para os itens da cesta básica. O BugCesta não aplica as quantidades oficiais e não calcula o custo oficial da cesta. Sem vínculo oficial com o DIEESE.
- **SEFAZ e governos estaduais:** links de consulta de NFC-e e de aplicativos regionais de preços (como Menor Preço Brasil e Preço da Hora) são apenas atalhos para serviços públicos. Sem vínculo oficial.
- **Manual do DANFE NFC-e:** referência pública do formato do QR Code e da chave de acesso.
- **Marcas de produtos:** nomes citados no catálogo e nas palavras-chave servem só para reconhecer itens da nota fiscal. Não há uso de logotipos ou imagens de embalagens, nem sugestão de endosso.

## Ícones de interface

Os ícones da interface são traços SVG simples incluídos no próprio código-fonte; nenhuma biblioteca de ícones é carregada pela página.
