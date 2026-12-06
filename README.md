<<<<<<< HEAD
# Building-FFvsDH
Building an Isekai RPG
=======
# Farms & Forges VS Dungeons & Hordes

Protótipo de RPG single-player para navegador, desenvolvido com React, Phaser,
TypeScript e Vite. A cena da propriedade permite explorar, coletar recursos,
reconstruir a ferraria, fabricar e equipar itens, organizar a mochila e testar
compra e venda provisórias.

## Requisitos

- Node.js `^20.19.0` ou `>=22.12.0` (requisito do Vite 8).
- npm.

## Executar

```bash
npm install
npm run dev
```

Abra no navegador o endereço local exibido pelo Vite.

### Controles e interações

- **WASD** ou **setas:** movimentar; a câmera acompanha o personagem.
- **E:** interagir com o elemento próximo indicado na tela.
- **I:** abrir/fechar a mochila; **Esc:** fechar a interface.
- Use o botão da interface para colocar somente a área do jogo em tela cheia;
  pressione **Esc** quando não houver uma interface aberta para sair.
- Na mochila, selecione dois espaços para mover ou trocar itens. Selecione um
  item para equipá-lo, descartá-lo (com confirmação) ou consultar seus dados.
- Use o **quadro de comércio provisório** da propriedade para comprar ofertas
  com Reais e vender itens da mochila. Valores, saldo inicial e acesso ao
  mercado são temporários e não representam decisões definitivas.
- Equipe a machadinha para coletar madeira e a picareta para extrair pedra.
  Arbustos fornecem fibra. Reúna materiais e interaja com a ferraria para
  reconstruí-la; a bancada permite fabricar equipamentos.

Inventário, equipamentos, moeda e ferraria são mantidos apenas em memória:
recarregar a página reinicia a sessão do protótipo.

O estado implementado, as limitações e os sistemas ainda planejados estão em
[`docs/STATUS_DO_PROJETO.md`](docs/STATUS_DO_PROJETO.md); o escopo de produto
permanece descrito em [`docs/ESCOPO_ALFA.md`](docs/ESCOPO_ALFA.md).

## Verificações

```bash
npm run build
npm run lint
npm test
```
>>>>>>> 2ddc148 (first commit)
