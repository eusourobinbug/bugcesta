# BugCesta 🧺

🎭 O Robin Bug cria. 🤖 O Bugzinho explica. 💻 Você usa de graça.

A BugCesta é uma lista de compras gratuita em português, direto no navegador: **122 produtos** por categoria, itens de referência da cesta básica, comparação de preços, ofertas anotadas e leitura do QR Code da nota fiscal (NFC-e) para ajudar a controlar o gasto do mercado.

Meu plano maligno? Você não pagar nada.

## ⬇️ Baixar ou usar online

- **Usar online:** https://eusourobinbug.github.io/bugcesta/
- **Baixar:** [BugCesta 1.0.0](https://github.com/eusourobinbug/bugcesta/releases/tag/v1.0.0) — baixe `BugCesta-1.0.0-web.zip` em **Assets**.

> Aprendi uma coisa! Vem que eu te mostro. — Bugzinho

## Como usar

1. Abra a [versão web](https://eusourobinbug.github.io/bugcesta/).
2. Monte sua lista pelo catálogo ou pelos atalhos de essenciais e itens da cesta.
3. Anote preços, marque o que entrou no carrinho e finalize a compra para comparar os meses.
4. Para aproveitar uma nota fiscal, escaneie o QR Code da NFC-e, confira os itens na página oficial da SEFAZ e cole o texto da consulta no BugCesta para revisar antes de salvar.

Também dá para instalar como aplicativo (PWA):

- **Android/Chrome e computador:** use a opção “Instalar app” do navegador, quando ela aparecer.
- **iPhone/Safari:** toque em Compartilhar e depois em “Adicionar à Tela de Início”.

Depois da primeira visita, a interface principal pode abrir sem internet. Fontes externas e alguns recursos de leitura de QR podem precisar de conexão, como explicado em [PRIVACY.md](PRIVACY.md).

## O que esta versão faz — e o que não faz

- Salva lista, compras, ofertas e preferências **neste aparelho**, no `localStorage` do navegador.
- Não tem conta, sincronização em nuvem nem leitura de foto por IA nesta versão pública.
- Não busca preços sozinha em sites de governo ou mercados. Links externos só abrem quando você toca neles.
- Compara preços registrados por você. Confira unidade, tamanho da embalagem, desconto e condições da oferta: comparar pacote de 5 kg com preço por kg, por exemplo, pode enganar.
- Os itens marcados como cesta são uma referência inspirada no DIEESE. O BugCesta soma preços por unidade e **não aplica as quantidades oficiais**, portanto não calcula o custo oficial da cesta básica.
- Preços e ofertas podem mudar ou vencer. Confira sempre na loja.

## Nota fiscal e privacidade

A foto do QR Code é processada no navegador. A chave de acesso é conferida (estado, mês, modelo, CNPJ e dígitos verificadores), aparece mascarada na tela e só fica salva junto com o link oficial se você marcar essa opção ao conferir a compra. Links de consulta só são oferecidos quando são HTTPS de domínio oficial `.gov.br`.

O texto colado da página da SEFAZ é processado neste aparelho e não é guardado bruto, mas pode conter CPF, nome, endereço ou forma de pagamento. Apague trechos pessoais antes de colar ou compartilhar telas. Veja [PRIVACY.md](PRIVACY.md) para a lista completa do que fica salvo, das conexões externas e do backup.

O backup é um arquivo JSON **sem criptografia**. Guarde como documento pessoal.

## Ofertas

Você pode anotar ofertas manualmente ou importar um pacote JSON. O arquivo [examples/ofertas-exemplo.json](examples/ofertas-exemplo.json) é apenas um modelo com loja e preços fictícios. Pacotes reais devem informar loja, validade e condições, e só devem ser compartilhados se a fonte permitir a republicação.

## Desenvolvimento

O aplicativo é um HTML único gerado a partir de `src.html`:

```bash
node build.mjs
```

Isso incorpora `icone.svg` e `robin-bug.webp` e gera `index.html`. Edite `src.html`, não `index.html`, e rode o build antes de publicar. Para testar localmente, sirva a pasta com um servidor HTTP simples; abrir por `file://` não ativa o service worker do PWA.

Estrutura principal:

```text
bugcesta/
├── index.html              # versão gerada para publicação
├── src.html                # fonte editável
├── build.mjs               # gera index.html
├── manifest.webmanifest    # instalação como PWA
├── sw.js                   # cache/offline
├── icone.svg
├── robin-bug.webp
├── icons/                  # ícones PNG do PWA
└── examples/               # modelo fictício de pacote de ofertas
```

## Licença e marca

O código é distribuído sob a [licença MIT](LICENSE). Nome, personagem, artes e marca **Robin Bug** não são liberados por essa licença para uso como marca de terceiros. Componentes, fontes, dados e marcas de terceiros mantêm seus próprios direitos e licenças; veja [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Projeto independente, sem vínculo oficial com DIEESE, SEFAZ, governos estaduais ou marcas de produtos citadas apenas como palavras-chave de reconhecimento.

## Problemas e sugestões

Achou um erro ou tem uma ideia? Abra uma conversa na aba **Issues** deste repositório, sem enviar backup, chave de nota, CPF ou outros dados pessoais.

🌎 Vamos fazer do mundo um BUG melhor!
