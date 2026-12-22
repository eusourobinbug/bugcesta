# Privacidade do BugCesta

Última revisão desta versão pública: 22 de dezembro de 2026.

## Resumo

O BugCesta não tem conta, não sincroniza em nuvem e não envia sua lista para um servidor do Robin Bug. Os dados do aplicativo ficam no navegador do seu aparelho, em `localStorage`, na chave `bugcesta.v1`.

Isso não significa “nenhuma conexão externa”: fontes tipográficas e, em alguns aparelhos, a biblioteca de leitura de QR Code são carregadas de serviços de terceiros, e links que você toca abrem sites externos. Os detalhes estão abaixo.

## O que fica salvo neste aparelho

Conforme o uso, o BugCesta pode guardar:

- lista de compras, produtos criados, quantidades, preços e itens marcados;
- compras finalizadas, com data, loja, itens, quantidades, unidades e preços;
- ofertas anotadas ou importadas, com loja e validade;
- estado (UF), cidade, orçamento mensal e preferências de tema/comportamento;
- chave de acesso e link oficial de uma nota **somente se você marcar** “Guardar chave e link oficial da nota neste aparelho” ao conferir a compra.

A foto do QR Code e o texto bruto colado da página da SEFAZ não são guardados pelo aplicativo. Depois da conferência, ficam apenas os itens e dados da compra que você salvar.

Apagar os dados do site no navegador, trocar de aparelho ou usar outro navegador pode fazer esses dados sumirem. Use o backup se quiser guardar uma cópia.

## Nota fiscal (NFC-e)

- A câmera e a foto do QR Code são processadas no navegador.
- A chave de 44 dígitos é validada quanto a estado, ano/mês, modelo, CNPJ e dígitos verificadores.
- A chave aparece mascarada na tela; o botão de copiar copia a chave completa.
- O BugCesta só oferece abrir link de consulta quando ele é HTTPS e de domínio oficial `.gov.br`. Link fora desse padrão é bloqueado e avisado.
- A página da nota e o texto copiado dela podem conter CPF, nome, endereço, forma de pagamento e outros dados pessoais. Apague trechos pessoais antes de colar no aplicativo ou compartilhar capturas de tela.
- Confira itens, quantidades, descontos e total antes de salvar: a leitura automática pode errar e descontos da nota podem não ser tratados por completo.

## Backup

O backup exportado é um JSON **sem criptografia**. Ele pode conter tudo o que está salvo no aplicativo, incluindo lista, preços, lojas, datas, cidade/estado, ofertas e, se você tiver optado por guardar, chave/link de notas.

Guarde o backup como documento pessoal. Não envie para outras pessoas sem conferir o conteúdo. Ao restaurar, o BugCesta valida o formato e limites de tamanho/quantidade antes de substituir os dados locais.

## Conexões externas

O BugCesta pode se conectar a terceiros nestas situações:

1. **Google Fonts:** as fontes Chakra Petch, Inter e JetBrains Mono são carregadas de `fonts.googleapis.com` e `fonts.gstatic.com` quando a página abre. O provedor pode receber dados técnicos normais da requisição, como endereço IP e navegador.
2. **jsDelivr / jsQR:** se o navegador não tiver `BarcodeDetector`, a biblioteca jsQR 1.4.0 é baixada de `cdn.jsdelivr.net` somente quando necessária para ler um QR Code. A foto continua sendo processada no navegador; ela não é enviada para o jsDelivr.
3. **Links tocados por você:** SEFAZ, DIEESE, lojas de aplicativos, buscadores, redes sociais e outros links só abrem por sua ação e passam a seguir as regras do site de destino.
4. **Hospedagem da página:** quem hospeda a versão web pode registrar acessos técnicos normais do servidor.

Não há, nesta versão, leitura de foto por IA nem sincronização em nuvem.

## Permissões

- **Câmera:** pedida somente ao tocar em “Escanear QR”. Você pode negar e usar foto do QR, link ou chave digitada/colada.
- **Arquivos/fotos:** você escolhe manualmente a foto do QR ou o arquivo de backup/ofertas.

## Apagar seus dados

Em Ajustes, “Apagar tudo” limpa lista, compras e ofertas do aplicativo neste navegador. Para remover também cache do PWA e demais dados do site, use as configurações do navegador para limpar os dados deste site.
