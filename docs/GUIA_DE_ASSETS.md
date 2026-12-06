# Guia de Assets

## Farms & Forges VS Dungeons & Hordes

Este guia define convenções para organizar, nomear, importar e utilizar assets
visuais e de áudio. Ele não fixa dimensões universais nem substitui os termos
de licença dos pacotes de origem.

## Organização

Assets prontos para uso pelo jogo ficam em `public/assets/`, separados por
categoria:

```text
public/assets/
├── characters/
├── equipment/
├── terrain/
├── tilesets/
├── buildings/
├── interiors/
├── vegetation/
├── objects/
├── effects/
└── audio/
```

- `terrain/`: imagens de terreno ou elementos de chão usados individualmente.
- `tilesets/`: conjuntos de tiles usados para compor mapas.
- `buildings/` e `interiors/`: construções e ambientes internos.
- `audio/`: música e efeitos sonoros organizados em subpastas quando necessário.

Manter arquivos-fonte originais de pacotes fora dos diretórios servidos pelo
jogo, por exemplo em `asset-sources/<pacote>/originals/`. A organização exata
desse diretório pode acompanhar o processo de trabalho; os arquivos publicados
em `public/assets/` devem ser cópias preparadas para uso. Não sobrescrever,
editar ou renomear os originais do pacote.

### Estado observado no repositório

O Cozy World Kit Starter está atualmente sob
`public/assets/environment/cozy_world_kit_starter/` e, por estar dentro de
`public/`, seus arquivos são copiados para o build. Isso diverge da
recomendação acima de manter fontes originais fora dos diretórios publicados.
Não mover, excluir ou renomear esses arquivos como parte de uma tarefa de
documentação; antes de reorganizá-los, verificar a procedência, os termos e
quais arquivos são necessários. A cena usa assets do pacote para terreno,
construção, vegetação e objetos; detalhes e pendências de atribuição estão em
[`ASSET_CREDITS.md`](./ASSET_CREDITS.md).

Oito sprites do protagonista, com base documentada de 48×48 pixels, também
existem no projeto. A origem/licença desses sprites não deve ser atribuída ao
Cozy World Kit sem confirmação.

## Nomenclatura

- Usar nomes em minúsculas, sem espaços e com palavras separadas por `_`.
- Preferir nomes descritivos e estáveis, em inglês para manter consistência com
  o código.
- Identificar categoria, elemento e, quando aplicável, variante, estado,
  direção ou número sequencial.
- Evitar nomes vagos como `new`, `final2` ou `image`.

Exemplos:

```text
characters/player_base.png
characters/player_walk_down.png
equipment/iron_helmet.png
tilesets/property_spring.png
buildings/abandoned_forge.png
interiors/forge_workshop.png
vegetation/oak_tree_01.png
objects/wooden_crate.png
effects/sparkle.png
audio/music/property_theme.ogg
```

Os exemplos são convenções de nome, não uma lista de conteúdo confirmado nem
uma especificação de dimensões ou formato obrigatório.

## Formatos e dimensões

- Preservar o formato e as dimensões dos arquivos originais dos pacotes.
- Para pixel art própria ou preparada para o jogo, PNG é adequado quando for
  necessária imagem raster sem perdas ou transparência. Não converter um asset
  externo sem necessidade e sem verificar os termos aplicáveis.
- Escolher formatos de áudio compatíveis com os navegadores e com a pipeline do
  projeto; respeitar o formato fornecido pelo pacote sempre que possível.
- Não há um tamanho de tile universal definido neste guia. O tamanho deve
  seguir o tileset escolhido e a configuração do mapa.
- Tamanho de tile descreve uma célula do mapa; tamanho de sprite descreve a
  imagem ou quadro de uma entidade; dimensões de construção variam conforme a
  arte e sua composição no mapa. Um valor não determina os demais.
- A direção artística define sprite-base de 48×48 pixels para o personagem
  principal. Essa dimensão não deve ser aplicada automaticamente a outros
  personagens ou categorias.
- Registrar dimensões e metadados relevantes de cada pacote sem inferir
  especificações que o fornecedor não documentou.

## Personagens e equipamentos

Manter arte de personagens e de equipamentos em categorias separadas. Isso
permite localizar e atualizar cada asset sem pressupor uma técnica específica
de composição ou equipamento visual.

Se um pacote fornecer personagens e equipamentos em imagens separadas,
preservar essa separação na cópia preparada. Requisitos de alinhamento,
camadas, pontos de ancoragem e compatibilidade entre peças devem seguir os
metadados do pacote ou uma especificação aprovada para o projeto.

## Spritesheets e animações

- Manter spritesheets na categoria correspondente e identificar personagem ou
  entidade, estado e direção no nome do arquivo.
- Registrar a disposição dos quadros e os metadados de animação fornecidos pelo
  pacote; não presumir grade, quantidade de quadros, ordem ou duração.
- Quando a organização original for documentada, preservar essa informação
  junto ao pacote e usar os mesmos limites de quadros ao configurar a animação.
- Evitar alterar a imagem-fonte apenas para adequá-la a uma suposição de
  dimensão ou sequência.

## Importação e uso no Phaser

1. Verificar a origem, os termos de uso e os requisitos de atribuição; registrar
   o pacote em [`ASSET_CREDITS.md`](./ASSET_CREDITS.md).
2. Preservar os arquivos originais fora de `public/assets/` e copiar apenas os
   assets necessários para suas categorias de destino.
3. Consultar as dimensões e os metadados efetivamente fornecidos pelo pacote.
4. Carregar os arquivos do mundo pelo Phaser na etapa de pré-carregamento da
   cena, usando o carregador adequado ao tipo de asset, como imagem,
   spritesheet ou áudio.
5. Referenciar arquivos em `public/assets/` pelo caminho público correspondente
   a partir de `/assets/`. Para um arquivo em
   `public/assets/characters/player_base.png`, por exemplo, o caminho público é
   `/assets/characters/player_base.png`.
6. Usar as chaves registradas no Phaser ao criar objetos e animações na cena.
   Manter a lógica de carregamento junto à estrutura de cenas/configuração do
   jogo, sem acoplar a simulação do mundo a componentes React.

Detalhes de carregamento, recorte de quadros e reprodução devem corresponder
ao formato e aos metadados reais do asset.
