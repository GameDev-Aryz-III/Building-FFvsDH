# Arquitetura do Sistema

## Farms & Forges VS Dungeons & Hordes

Este documento separa a arquitetura-alvo das partes já observadas no
protótipo. A arquitetura deve servir ao jogo, sem exigir diretórios ou camadas
antes de existir uma necessidade concreta.

## 1. Stack: decisões e estado técnico

| Tecnologia | Responsabilidade planejada | Estado observado |
|---|---|---|
| TypeScript | Linguagem principal | Instalado e utilizado |
| React | Interface tradicional | Instalado e utilizado na aplicação inicial |
| Phaser | Mundo 2D, cenas e entidades | Instalado e utilizado na cena da propriedade |
| Vite | Desenvolvimento e build | Instalado e utilizado |
| ESLint | Análise e padronização | Instalado; comando de lint disponível |
| Supabase | Autenticação Google e persistência | Decidido para a versão planejada; não instalado nem integrado |
| PostgreSQL | Banco de dados planejado via Supabase | Não existe integração de dados no protótipo |
| Vitest 5.1.2 | Testes unitários | Instalado e configurado; cobre movimento, interações e regras puras de itens |
| Playwright | Testes ponta a ponta | Decidido como ferramenta prevista; não instalado nem configurado |
| Git/GitHub | Versionamento | Decisão documentada; repositório não foi identificado como Git na inspeção referenciada |

As dependências e suas versões efetivamente instaladas estão em
[`STATUS_DO_PROJETO.md`](./STATUS_DO_PROJETO.md). Uma escolha confirmada não
deve ser relatada como integração existente.

## 2. Responsabilidades planejadas

### React

Menus, HUD, inventário, painéis, equipamentos, configurações, comércio e telas
de conta/carregamento. React não deve assumir diretamente a simulação espacial
do mundo.

### Phaser

Cenas, mapas, entidades, movimentação, animações, interações espaciais e
renderização do mundo. Estado persistente não deve ficar preso a objetos
internos do Phaser.

### Coordenação React–Phaser

Manter uma única representação dos dados compartilhados. A comunicação deve
ser explícita e centralizada apenas na medida exigida pelo crescimento real.
Personagem selecionado, vida/recursos, inventário, equipamentos e estado da
exploração são dados que devem ter uma única fonte quando compartilhados.

**Estado atual:** React instancia a experiência Phaser e apresenta a mochila,
equipamentos, bancada e mercado. `game/state/gameStore.ts` mantém um único
estado de sessão em memória; React o assina com `useSyncExternalStore`, enquanto
Phaser lê os eixos de movimento e registra o alvo/ação contextual. A camada
compartilhada coordena inventário, equipamento, moeda, notificações e estado da
ferraria; não persiste dados após recarregar a página.

## 3. Lógica de domínio

Regras de jogo devem ficar separadas da apresentação e ser testáveis sem
renderizar a cena. Domínios já implementados em `game/systems`: movimentação por teclado,
seleção de interação contextual e regras puras de inventário, equipamentos,
comércio e fabricação. Os sistemas de progressão, habilidades, agricultura,
exploração avançada, combate, hordas e tempo continuam por implementar conforme
as regras aprovadas.

Não criar módulos vazios nem abstrações antecipadas. A cena ainda contém a
responsabilidade de construir o mapa, renderizar objetos, detectar alcance e
conectar interações espaciais ao estado compartilhado.

A regra de cálculo de velocidade/direção do personagem foi extraída para
`src/game/systems/playerMovement.ts` e é consumida por `PropertyScene`. Ela não
acessa objetos Phaser, permitindo testes unitários sem renderização. Essa
extração não cria um modelo geral de domínio nem altera as regras de movimento.

As operações de itens e fabricação ficam em
`src/game/systems/itemSystem.ts`; catálogo, receitas e valores temporários ficam
em `src/game/config/itemCatalog.ts`. A apresentação React está em
`src/components/GameplayUI.tsx`. Parâmetros ainda sem decisão estão
centralizados em `PROVISIONAL_GAMEPLAY_CONFIG` e identificados como provisórios
na interface; não devem ser tratados como regras confirmadas.

## 4. Estrutura observada

O protótipo possui, entre outros:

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
        ├── keyboardMovement.ts
        └── worldInteractions.ts

public/
└── assets/
```

Essa é a estrutura atualmente implementada, não uma arquitetura completa de
todos os sistemas da alfa. A listagem de pastas e sistemas está em
[`STATUS_DO_PROJETO.md`](./STATUS_DO_PROJETO.md).

## 5. Estrutura-alvo possível

À medida que os sistemas forem implementados, a organização poderá evoluir
para separar interface, cenas/entidades, integração, domínio e infraestrutura.
Uma estrutura semelhante à abaixo é apenas referência:

```text
src/
├── app/
├── components/
├── game/
│   ├── config/
│   ├── scenes/
│   ├── entities/
│   └── integration/
├── domain/
├── infrastructure/
├── hooks/
├── utils/
└── types/
```

Não criar esses diretórios por antecipação. Definir módulos com base nos
requisitos implementados e preservar a separação entre lógica e apresentação.

## 6. Supabase e persistência planejados

Supabase foi escolhido para autenticação Google e persistência na versão
planejada. O progresso deve ser serializável; não persistir diretamente
objetos internos de Phaser ou referências React.

Quando implementado:

- não expor segredos no cliente;
- usar somente credenciais públicas apropriadas no frontend;
- aplicar RLS aos dados de usuário;
- validar permissões e dados;
- não confiar no cliente para operações que exigem validação de segurança.

Frequência e gatilhos de salvamento, recuperação de sessão e eventual acesso de
visitante continuam sem definição completa. ACONF-01 está em
[`DECISOES.md`](./DECISOES.md).

## 7. Testes e comandos

Vitest está instalado e configurado para testes unitários. O conjunto atual
verifica movimento, seleção de interações e regras de inventário, equipamento,
comércio e fabricação. Playwright segue como ferramenta prevista para fluxos
de navegador e ainda não está configurado como suíte do projeto. Os comandos
existentes e os resultados conhecidos estão em
[`STATUS_DO_PROJETO.md`](./STATUS_DO_PROJETO.md) e no
[`README.md`](../README.md).

Vite fornece desenvolvimento e build; ESLint fornece lint.

## 8. Dependências, build e versionamento

Justificar qualquer dependência nova e verificar compatibilidade com as
versões instaladas. Registrar no README somente comandos que existam.
Alterações arquiteturais devem responder a uma necessidade demonstrada e
explicitar impactos. Seguir as práticas de versionamento documentadas no
projeto, sem executar operações destrutivas sem autorização.

## 9. Princípios

1. Separar lógica de domínio e apresentação.
2. Evitar duplicação de estado.
3. Manter módulos coesos e testáveis.
4. Evitar abstrações desnecessárias e sistemas antecipados.
5. Preservar funcionalidade existente.
6. Distinguir continuamente o planejado do implementado.
