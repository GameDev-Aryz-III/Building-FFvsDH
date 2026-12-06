# Status do Projeto

## Farms & Forges VS Dungeons & Hordes

Este documento descreve o estado técnico implementado e verificado no ciclo
atual. Decisões de design não se tornam implementadas só por estarem
aprovadas. Consulte
[`DECISOES.md`](./DECISOES.md) para estados decisórios,
[`GAME_DESIGN.md`](./GAME_DESIGN.md) para regras e
[`ROADMAP.md`](./ROADMAP.md) para etapas futuras.

## Resumo

O projeto é um protótipo de navegador com uma cena explorável da propriedade e
um primeiro ciclo funcional de gameplay. React e Phaser compartilham um único
estado de sessão em memória. O jogador pode coletar recursos, reconstruir a
ferraria, fabricar e equipar itens, organizar a mochila e comprar/vender em um
mercado provisório. Os valores econômicos, receitas, rendimentos e alguns
efeitos continuam temporários e não aprovados como regras definitivas.

## Stack instalada e usada

| Tecnologia | Estado observado |
|---|---|
| React / React DOM 19.3.1 | Instalados e usados na aplicação |
| Phaser 3.90.0 | Instalado e usado na cena |
| TypeScript 6.0.3 | Instalado e usado |
| Vite 8.4.1 | Instalado; scripts de desenvolvimento e build |
| ESLint 10.16.0 | Instalado; script de lint |
| Supabase | Não instalado nem integrado |
| Vitest 5.1.2 | Instalado e configurado para testar sistemas puros do jogo |
| Playwright | Não instalado nem configurado como suíte do projeto |
| PostgreSQL | Sem integração no protótipo |

O projeto possui comandos `npm run dev`, `npm run build`, `npm run lint`,
`npm test` e `npm run preview`. Há testes unitários para movimento,
interações e regras de itens. O README informa requisito de Node.js `^20.19.0` ou
`>=22.12.0` para Vite 8.

Git/GitHub constam como ferramentas decididas, mas a inspeção anterior não
identificou a pasta de trabalho como repositório Git. Isso não altera a decisão
documentada sobre a stack pretendida.

## Estrutura observada

```text
src/
├── App.tsx
├── App.css
├── components/
│   └── GameplayUI.tsx
└── game/
    ├── PhaserGame.tsx
    ├── config/
    │   ├── gameConfig.ts
    │   └── itemCatalog.ts
    ├── entities/
    │   └── Player.ts
    ├── scenes/
    │   └── PropertyScene.ts
    ├── state/
    │   └── gameStore.ts
    └── systems/
        ├── itemSystem.ts
        ├── itemSystem.test.ts
        ├── keyboardMovement.ts
        ├── keyboardMovement.test.ts
        ├── worldInteractions.ts
        ├── worldInteractions.test.ts
        ├── playerMovement.ts
        └── playerMovement.test.ts

public/
└── assets/
```

Há uma cena: `PropertyScene`, e uma entidade de personagem: `Player`. A lógica
de itens fica em `itemSystem.ts`, o catálogo e valores provisórios em
`itemCatalog.ts`, e o estado compartilhado de sessão em `gameStore.ts`.

## O que funciona

### Integração e apresentação

- `App.tsx` instancia a experiência Phaser e apresenta título, indicação dos
  controles, botão para tela cheia e instrução para sair com `Esc`.
- A tela cheia se aplica à área do jogo, não à página inteira.
- `gameConfig.ts` configura o Phaser para pixel art, com suavização
  desabilitada, escala ajustada à área disponível e arredondamento de pixels.
- Foi registrada validação manual anterior de carregamento da cena, entrada e
  saída de tela cheia com `Esc`, sem erros de console observados naquela
  verificação.

### Cena e movimentação

- `PropertyScene` cria um mapa provisório da propriedade com terreno,
  construções, vegetação e água.
- `Player` utiliza os oito sprites direcionais existentes, sem deformar os
  PNGs; sprite-base documentado de 48×48 pixels.
- WASD e setas direcionais movem o personagem.
- `calculatePlayerMovement` em `src/game/systems/playerMovement.ts` calcula
  velocidade e direção sem depender de Phaser; `PropertyScene` consome o
  resultado e mantém a mesma velocidade e normalização diagonal anteriores.
- A velocidade registrada é 190 unidades por segundo.
- A câmera acompanha o personagem; configuração observada: lerp 0,08.
- O mundo usa dimensões de 1800×1200 e viewport lógico de 960×600; tiles de
  32×32. A escala visual atual não deve ser interpretada como zoom de gameplay.
- Há colisões com limites do mapa e objetos selecionados, como construções e
  árvores. As interações são espaciais e dependem de alcance; não existe um
  sistema geral de colisão.
- `Esc` sai da tela cheia; não é um comando de gameplay.

### Controles, interface e interações

- **E** executa a ação contextual do alvo próximo, identificado na tela.
  Recursos coletáveis são esgotados após a coleta para impedir duplicação.
- Casa, caixa de correio, barris, quadro, árvores, arbustos, rochas e ferraria
  respondem à interação; ações sem sistema correspondente informam a limitação.
- Abrir painel bloqueia movimento/interação concorrente; **I** abre/fecha
  mochila e **Esc** fecha o painel. Ao retornar, os alvos são recalculados.
- Madeira requer machadinha equipada em Mãos; pedra requer picareta; arbustos
  fornecem fibra. Inventário cheio impede a coleta sem consumir o recurso.

### Inventário, itens, equipamento e comércio

- Catálogo tipado com nome, descrição, categoria, ícone, valor de venda,
  empilhamento, compatibilidade e modificadores provisórios.
- Mochila em memória com capacidade e pilhas provisórias; adicionar, remover,
  consumir, mover, trocar, empilhar e organizar são operações testáveis.
- Os seis espaços confirmados (capacete, armadura superior, armadura inferior,
  botas, braceletes e mãos) aceitam seus itens compatíveis. Troca/desequipar
  devolve o item à mochila e respeita capacidade.
- Equipamentos atualizam bônus provisórios de Força, Destreza, Inteligência e
  CA. Não há atributos-base ou cálculo de combate implementados.
- Quadro de comércio acessível pela placa da propriedade permite comprar ofertas
  por Reais e vender itens da mochila; compras verificam saldo e capacidade,
  venda exige confirmação. Saldo inicial, preços, ofertas e acesso são
  temporários.

### Ferraria e fabricação

- Reconstruir a ferraria verifica e consome os materiais de forma atômica;
  sucesso abre a bancada e ativa um feedback visual provisório.
- Receitas consomem materiais do inventário compartilhado, criam itens reais e
  não alteram parcialmente o inventário quando faltam materiais/espaço.
- Ferramentas e equipamentos fabricados podem ser armazenados e equipados.

### Cenário e assets

- O cenário utiliza assets ambientais do Cozy World Kit Starter para terreno,
  casa/construções, árvores, vegetação e objetos.
- A ferraria abandonada é uma representação provisória em `Phaser.Graphics`;
  não foi identificado asset específico de ferraria no kit.
- A cena contém campo de terra, caminhos, lago e área livre para exploração,
  além do terreno gramado.
- A inspeção anterior encontrou 89 PNGs em `public/assets` (81 ambientais e
  oito sprites do protagonista). O kit possui arquivos sob
  `public/assets/environment/cozy_world_kit_starter/`; por estar em `public`,
  seus arquivos são copiados para o build, incluindo conteúdo não usado pela
  cena.
- A origem/licença dos oito sprites do protagonista não foi identificada nos
  documentos consultados. Não os atribuir ao kit sem confirmação.

## O que está apenas visual ou provisório

- A ferraria ainda usa formas gráficas provisórias; reconstrução e fabricação
  funcionam, mas a arte da construção não é final.
- Comércio, receitas, saldo, pilhas, capacidade, rendimentos e modificadores
  estão em `PROVISIONAL_GAMEPLAY_CONFIG` e não são decisões aprovadas.
- A placa é acesso temporário ao comércio, não uma decisão sobre localização ou
  apresentação final de lojas.
- O livro pode ser comprado/armazenado, mas conteúdo e efeitos de estudo ainda
  não estão definidos.
- O cenário ainda não implementa agricultura, combate, progressão ou recursos
  do personagem.
- Não há áudio identificado.

## Sistemas ausentes

| Sistema | Estado |
|---|---|
| Nível geral, limite 5, experiência e progressão de habilidades | NÃO IMPLEMENTADO |
| Atributos-base, HP/CA de combate, energia/vigor e mana | NÃO IMPLEMENTADO |
| Habilidades, conhecimentos e estudo | NÃO IMPLEMENTADO |
| Inventário, itens, seis slots de equipamento, coleta e bônus provisórios | IMPLEMENTADO (protótipo; detalhes numéricos provisórios) |
| Agricultura, cultivos e calendário | NÃO IMPLEMENTADO |
| Reconstrução da ferraria e fabricação de equipamentos | IMPLEMENTADO (custos/receitas provisórios) |
| Economia, preços, compras e vendas | IMPLEMENTADO (saldo/ofertas/preços provisórios) |
| Mineração e dungeon de três andares | NÃO IMPLEMENTADO |
| Companheiros, formações A/B e grupo | NÃO IMPLEMENTADO |
| Combate e hordas | NÃO IMPLEMENTADO |
| Tempo, estações, atividades em segundo plano e sono | NÃO IMPLEMENTADO |
| Login Google, acesso de visitante e persistência | NÃO IMPLEMENTADO |
| Supabase, políticas RLS e banco de dados | NÃO IMPLEMENTADO |

“Não implementado” descreve o código observado; não cancela requisitos
confirmados. Acesso de visitante e regras de controles de combate continuam a
confirmar conforme [`DECISOES.md`](./DECISOES.md).

## Controles observados

| Entrada | Comportamento implementado |
|---|---|
| WASD | Movimentar personagem |
| Setas direcionais | Movimentar personagem |
| E | Interagir com o alvo contextual próximo |
| I | Abrir/fechar mochila |
| Esc | Fechar interface; se nenhuma estiver aberta, sair da tela cheia |
| Mouse | Selecionar/mover itens, equipar/desequipar, organizar, comprar/vender e confirmar ações na interface |
| Botão de tela cheia | Alternar tela cheia da área de jogo |
| Mouse para combate, seleção de alvo, ataques e consumíveis | Não implementado; aprovação/regras a confirmar |
| Remapeamento de controles | Não implementado; a confirmar |

As opções de mouse e teclas de combate citadas para verificação não são
decisões documentadas nem comportamentos do protótipo.

## Validação conhecida e riscos

- Neste ciclo, `npm test` passou com 29 testes em 4 arquivos, cobrindo
  movimento, seleção de interação, operações de inventário, os seis slots,
  bônus, compras/vendas atômicas e fabricação.
- Neste ciclo, `npm run build` e `npm run lint` passaram.
- O build emitiu aviso de bundle JavaScript acima do limite padrão de 500 kB
  (1,45 MB sem gzip); não houve erro de compilação.
- A validação manual no navegador confirmou movimentação até um alvo,
  abertura/fechamento por teclado, coleta de madeira e pedra com as ferramentas
  apropriadas, compra e venda com alteração de saldo e bônus ao equipar.
- O fluxo completo de reconstrução e fabricação havia sido validado no ciclo
  anterior; esta rodada não altera essas regras, além do catálogo provisório.
- Ainda não há testes de integração nem suíte Playwright.
- As restrições de uso pessoal e não comercial do Cozy World Kit Starter
  precisam ser respeitadas; versão, texto exato de atribuição e termos
  completos ainda precisam ser verificados antes de distribuição.
- Os arquivos do pacote dentro de `public/assets` são enviados ao build,
  inclusive os não usados; a organização/origem precisa ser revisada antes de
  qualquer publicação, sem alterar os originais inadvertidamente.

## Próximos marcos técnicos

1. Preservar valores temporários fora das regras aprovadas e resolver decisões
   que bloqueiam sistemas dependentes: nomenclatura de
   Vigor, controles, atributos/recursos, tempo e demais pendências relevantes.
2. Implementar progressão, agricultura e demais sistemas da propriedade apenas
   com regras suficientes, sem bloquear partes independentes.
3. Evoluir exploração, grupo, combate e hordas somente após formalizar suas
   regras.
4. Planejar Supabase, autenticação Google e persistência para a etapa prevista
   da alfa; não presumir fluxo de visitante.
5. Confirmar origem, termos e atribuição dos assets antes de distribuir o jogo.

Esses marcos não alteram o escopo por si só. A ordem geral está em
[`ESCOPO_ALFA.md`](./ESCOPO_ALFA.md) e no [`ROADMAP.md`](./ROADMAP.md).
