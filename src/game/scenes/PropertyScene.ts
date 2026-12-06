import Phaser from 'phaser'
import { Player } from '../entities/Player'
import {
  calculatePlayerMovement,
  type PlayerDirection,
} from '../systems/playerMovement'
import { findClosestInteraction } from '../systems/worldInteractions'
import type { WorldInteractionTarget } from '../systems/worldInteractions'
import { gameStore } from '../state/gameStore'
import {
  PROVISIONAL_GAMEPLAY_CONFIG,
  type ItemId,
} from '../config/itemCatalog'

const WORLD_WIDTH = 1800
const WORLD_HEIGHT = 1200
const TILE_SIZE = 32
const PLAYER_SPEED = 190
const INTERACTION_RANGE = 88
const PROP_SCALE = 1.35
const BUILDING_SCALE = 1.45
const FORGE_TEXTURE = 'provisional-abandoned-forge'
const FARM_AREA = { left: 832, top: 352, right: 1728, bottom: 960 }
const LAKE = { x: 680, y: 515, radiusX: 112, radiusY: 72 }

const ASSET_ROOT = '/assets/environment/cozy_world_kit_starter'
const PLAYER_ROOT = '/assets/sprites/player/alpha_sprites'

const PLAYER_ASSETS: Record<PlayerDirection, string> = {
  front: 'mc_alpha_front.png',
  'front-left': 'mc_alpha_front-left.png',
  'front-right': 'mc_alpha_front-right.png',
  left: 'mc_alpha_left.png',
  right: 'mc_alpha_right.png',
  back: 'mc_alpha_back.png',
  'back-left': 'mc_alpha_back-left.png',
  'back-right': 'mc_alpha_back-right.png',
}

const PROP_ASSETS = {
  cottage: `${ASSET_ROOT}/props/buildings_128/small_stone_cottage.png`,
  cottageShadow: `${ASSET_ROOT}/props/shadows/buildings/small_stone_cottage_shadow.png`,
  largeTree: `${ASSET_ROOT}/props/props_64/large_oak_tree.png`,
  smallTree: `${ASSET_ROOT}/props/props_32/round_leafy_oak_tree.png`,
  bush: `${ASSET_ROOT}/props/props_32/small_round_bush.png`,
  flowers: `${ASSET_ROOT}/props/props_32/yellow_flowers_patch.png`,
  grass: `${ASSET_ROOT}/props/props_32/tall_grass_tuft.png`,
  rock: `${ASSET_ROOT}/props/props_32/mossy_rock.png`,
  barrel: `${ASSET_ROOT}/props/props_32/wooden_barrel.png`,
  fencePost: `${ASSET_ROOT}/props/props_32/wooden_fence_post.png`,
  fence: `${ASSET_ROOT}/props/props_32/wooden_fence_segment.png`,
  sign: `${ASSET_ROOT}/props/props_32/wooden_signpost.png`,
  mailbox: `${ASSET_ROOT}/props/props_32/mailbox_red.png`,
  treeShadow: `${ASSET_ROOT}/props/shadows/shadow_ellipse_56.png`,
  playerShadow: `${ASSET_ROOT}/props/shadows/shadow_ellipse_28.png`,
  lilyPads: `${ASSET_ROOT}/props/water_64/lily_pads_lotus.png`,
}

const TERRAIN_FRAMES: Record<string, number> = {
  llll: 0,
  lllu: 1,
  llul: 2,
  lluu: 3,
  lull: 4,
  lulu: 5,
  luul: 6,
  luuu: 7,
  ulll: 8,
  ullu: 9,
  ulul: 10,
  uluu: 11,
  uull: 12,
  uulu: 13,
  uuul: 14,
  uuuu: 15,
}
const QUIET_GRASS_FILLS = [4, 7, 8, 9] as const

type Point = {
  x: number
  y: number
}

type TreePlacement = {
  x: number
  y: number
  texture: 'largeTree' | 'smallTree'
  collisionWidth: number
  collisionHeight: number
}

type SceneInteraction = WorldInteractionTarget & {
  getAction: () => string
  isAvailable: () => boolean
  execute: () => void
}

export class PropertyScene extends Phaser.Scene {
  private player!: Player
  private shadow!: Phaser.GameObjects.Image
  private forgeGlow!: Phaser.GameObjects.Graphics
  private interactions: SceneInteraction[] = []

  constructor() {
    super('PropertyScene')
  }

  preload(): void {
    this.load.spritesheet(
      'terrain-grass-dirt',
      `${ASSET_ROOT}/terrain/atlas/grass_dirt.png`,
      { frameWidth: TILE_SIZE, frameHeight: TILE_SIZE },
    )
    this.load.spritesheet(
      'terrain-grass-water',
      `${ASSET_ROOT}/terrain/atlas/grass_water.png`,
      { frameWidth: TILE_SIZE, frameHeight: TILE_SIZE },
    )

    for (let index = 1; index <= 10; index += 1) {
      this.load.image(
        `grass-fill-${index}`,
        `${ASSET_ROOT}/fills/grass/grass_fill_${String(index).padStart(2, '0')}.png`,
      )
    }

    for (let index = 1; index <= 16; index += 1) {
      this.load.image(
        `grass-variant-${index}`,
        `${ASSET_ROOT}/fills/grass/grass_variant_${String(index).padStart(2, '0')}.png`,
      )
    }

    for (const [direction, fileName] of Object.entries(PLAYER_ASSETS)) {
      this.load.image(`player-${direction}`, `${PLAYER_ROOT}/${fileName}`)
    }

    for (const [key, path] of Object.entries(PROP_ASSETS)) {
      this.load.image(`property-${key}`, path)
    }
  }

  create(): void {
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT)
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT)

    const obstacles: Phaser.GameObjects.Rectangle[] = []
    this.drawTerrain(obstacles)
    this.drawFarmPlot()
    this.drawLakeDetails()
    this.drawHouse(540, 245, obstacles)
    this.drawAbandonedForge(1260, 245, obstacles)
    this.drawVegetation(obstacles)
    this.drawPropertyDetails()

    this.player = new Player(this, 900, 330)
    this.shadow = this.add
      .image(this.player.x, this.player.y + 21, 'property-playerShadow')
      .setOrigin(0.5)
      .setScale(1.3)
      .setDepth(this.player.y + 22)

    for (const obstacle of obstacles) {
      this.physics.add.collider(this.player, obstacle)
    }

    this.cameras.main.startFollow(this.player, true, 0.08, 0.08)
    this.player.setDepth(this.player.y + 24)
  }

  update(): void {
    const gameState = gameStore.getSnapshot()
    this.forgeGlow.setVisible(gameState.forgeRestored)
    if (gameState.activePanel !== null) {
      this.player.setVelocity(0, 0)
      gameStore.setNearbyInteraction(null)
      gameStore.setInteractionHandler(null)
      this.updatePlayerDepth()
      return
    }

    const { horizontal, vertical } = gameStore.getMovementAxes()
    const movement = calculatePlayerMovement(horizontal, vertical, PLAYER_SPEED)
    if (movement.facing !== null) {
      this.player.setFacing(movement.facing)
    }

    this.player.setVelocity(movement.velocity.x, movement.velocity.y)
    this.updatePlayerDepth()

    const availableTargets = this.interactions
      .filter((interaction) => interaction.isAvailable())
      .map((interaction) => ({ ...interaction, action: interaction.getAction() }))
    const target = findClosestInteraction(
      this.player.x,
      this.player.y,
      availableTargets,
      INTERACTION_RANGE,
    )
    gameStore.setNearbyInteraction(
      target
        ? { id: target.id, title: target.title, action: target.action }
        : null,
    )
    gameStore.setInteractionHandler(target ? () => target.execute() : null)
  }

  private updatePlayerDepth(): void {
    this.player.setDepth(this.player.y + 24)
    this.shadow.setPosition(this.player.x, this.player.y + 21)
    this.shadow.setDepth(this.player.y + 22)
  }

  private registerInteraction(
    id: string,
    title: string,
    x: number,
    y: number,
    execute: () => void,
    options: {
      action?: string
      getAction?: () => string
      isAvailable?: () => boolean
    } = {},
  ): void {
    this.interactions.push({
      id,
      title,
      x,
      y,
      action: options.action ?? 'E · Examinar',
      getAction: options.getAction ?? (() => options.action ?? 'E · Examinar'),
      isAvailable: options.isAvailable ?? (() => true),
      execute,
    })
  }

  private registerResourceNode(
    id: string,
    title: string,
    x: number,
    y: number,
    itemId: ItemId,
    quantity: number,
    requiredTool: ItemId | null,
    visual: Phaser.GameObjects.Image,
  ): void {
    let depleted = false
    this.registerInteraction(
      id,
      title,
      x,
      y,
      () => {
        if (depleted) return
        const equippedTool = gameStore.getSnapshot().equipment.hands
        if (requiredTool && equippedTool !== requiredTool) {
          gameStore.notify(
            `Equipe ${requiredTool === 'fieldAxe' ? 'a machadinha' : 'a picareta'} no espaço Mãos para coletar.`,
            'warning',
          )
          return
        }
        if (gameStore.collect(itemId, quantity)) {
          depleted = true
          visual.setAlpha(0.52)
          gameStore.setNearbyInteraction(null)
          gameStore.setInteractionHandler(null)
        }
      },
      {
        action: 'E · Coletar',
        isAvailable: () => !depleted,
      },
    )
  }

  private drawTerrain(obstacles: Phaser.GameObjects.Rectangle[]): void {
    const columns = Math.ceil(WORLD_WIDTH / TILE_SIZE)
    const rows = Math.ceil(WORLD_HEIGHT / TILE_SIZE)
    const dirtVertices = this.createTerrainVertexMap(
      columns + 1,
      rows + 1,
      isInsideFarmArea,
    )
    const waterVertices = this.createTerrainVertexMap(
      columns + 1,
      rows + 1,
      isInsideLake,
    )
    const terrain = this.add
      .renderTexture(0, 0, columns * TILE_SIZE, rows * TILE_SIZE)
      .setOrigin(0)
      .setDepth(0)

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const x = column * TILE_SIZE
        const y = row * TILE_SIZE
        const frameCode = getTerrainFrameCode(dirtVertices, row, column)

        if (frameCode === 'llll') {
          const variantHash = hashGrid(column, row)
          terrain.drawFrame(
            this.getGrassTexture(variantHash),
            undefined,
            x,
            y,
          )
        } else {
          terrain.drawFrame('terrain-grass-dirt', TERRAIN_FRAMES[frameCode], x, y)
        }

        const waterFrameCode = getTerrainFrameCode(waterVertices, row, column)
        if (waterFrameCode !== 'llll') {
          terrain.drawFrame(
            'terrain-grass-water',
            TERRAIN_FRAMES[waterFrameCode],
            x,
            y,
          )
        }

        if (isInsideLake({ x: x + TILE_SIZE / 2, y: y + TILE_SIZE / 2 })) {
          obstacles.push(
            this.addObstacle(x + TILE_SIZE / 2, y + TILE_SIZE / 2, TILE_SIZE, TILE_SIZE),
          )
        }
      }
    }
  }

  private createTerrainVertexMap(
    columns: number,
    rows: number,
    isInside: (point: Point) => boolean,
  ): boolean[][] {
    return Array.from({ length: rows }, (_, row) =>
      Array.from({ length: columns }, (_, column) =>
        isInside({ x: column * TILE_SIZE, y: row * TILE_SIZE }),
      ),
    )
  }

  private getGrassTexture(hash: number): string {
    if (hash % 97 === 0) {
      return `grass-variant-${(hash % 16) + 1}`
    }

    if (hash % 13 === 0) {
      const detailedFill = [1, 2, 3, 5, 6, 10]
      return `grass-fill-${detailedFill[hash % detailedFill.length]}`
    }

    return `grass-fill-${QUIET_GRASS_FILLS[hash % QUIET_GRASS_FILLS.length]}`
  }

  private drawLakeDetails(): void {
    this.add
      .image(LAKE.x, LAKE.y, 'property-lilyPads')
      .setOrigin(0.5)
      .setScale(1.15)
      .setDepth(LAKE.y + 10)
  }

  private drawFarmPlot(): void {
    const furrows = this.add.graphics().setDepth(2)
    furrows.lineStyle(3, 0x484037, 0.55)
    for (let row = 0; row < 7; row += 1) {
      const furrowY = FARM_AREA.top + 52 + row * 70
      furrows.beginPath()
      furrows.moveTo(FARM_AREA.left + 36, furrowY)
      furrows.lineTo(FARM_AREA.left + 330, furrowY + 2)
      furrows.lineTo(FARM_AREA.left + 640, furrowY - 1)
      furrows.lineTo(FARM_AREA.right - 36, furrowY + 1)
      furrows.strokePath()
    }
  }

  private drawHouse(
    x: number,
    y: number,
    obstacles: Phaser.GameObjects.Rectangle[],
  ): void {
    this.add
      .image(x, y, 'property-cottageShadow')
      .setOrigin(0.5, 1)
      .setScale(BUILDING_SCALE)
      .setAlpha(0.42)
      .setDepth(y - 2)
    this.add
      .image(x, y, 'property-cottage')
      .setOrigin(0.5, 1)
      .setScale(BUILDING_SCALE)
      .setDepth(y)

    this.addPropertyProp('mailbox', x + 117, y - 3, y - 3)
    obstacles.push(this.addObstacle(x, y - 8, 108, 24))
    this.registerInteraction(
      'house',
      'Casa da propriedade',
      x,
      y + 20,
      () => gameStore.notify('A casa ainda não possui sistemas de interior ou descanso.'),
    )
    this.registerInteraction(
      'mailbox',
      'Caixa de correio',
      x + 117,
      y + 12,
      () => gameStore.notify('Não há correspondências novas.'),
    )
  }

  private drawAbandonedForge(
    x: number,
    y: number,
    obstacles: Phaser.GameObjects.Rectangle[],
  ): void {
    this.createForgeTexture()
    this.add
      .image(x, y, FORGE_TEXTURE)
      .setOrigin(0.5, 1)
      .setScale(BUILDING_SCALE)
      .setDepth(y)
    this.forgeGlow = this.add
      .graphics()
      .setDepth(y + 16)
      .setVisible(false)
    this.forgeGlow.fillStyle(0xd67a35, 0.9)
    this.forgeGlow.fillRect(x - 5, y - 53, 10, 13)
    this.forgeGlow.fillStyle(0xf2bd56, 0.95)
    this.forgeGlow.fillRect(x - 2, y - 51, 4, 8)

    this.addPropertyProp('barrel', x + 125, y - 1, y - 1)
    this.addPropertyProp('rock', x - 112, y - 3, y - 3)
    obstacles.push(this.addObstacle(x, y - 8, 108, 24))
    this.registerInteraction(
      'forge',
      'Ferraria',
      x,
      y + 16,
      () => {
        if (gameStore.getSnapshot().forgeRestored) {
          gameStore.openForge()
        } else {
          gameStore.restoreForge()
        }
      },
      {
        getAction: () =>
          gameStore.getSnapshot().forgeRestored
            ? 'E · Abrir bancada'
            : 'E · Reconstruir',
      },
    )
    this.registerInteraction(
      'forge-barrel',
      'Barril da ferraria',
      x + 125,
      y + 18,
      () => gameStore.notify('O barril está vazio.'),
    )
  }

  private createForgeTexture(): void {
    if (this.textures.exists(FORGE_TEXTURE)) {
      return
    }

    const forge = this.make.graphics({ x: 0, y: 0 })
    forge.fillStyle(0x311d1b)
    forge.fillRect(12, 50, 104, 65)
    forge.fillStyle(0x6a5947)
    forge.fillPoints(
      [
        { x: 8, y: 56 },
        { x: 23, y: 39 },
        { x: 102, y: 42 },
        { x: 121, y: 59 },
        { x: 115, y: 72 },
        { x: 14, y: 68 },
      ],
      true,
    )
    forge.fillStyle(0x484037)
    forge.fillRect(82, 19, 25, 28)
    forge.fillStyle(0x5c5a52)
    forge.fillRect(85, 21, 19, 24)
    forge.fillStyle(0x311d1b)
    forge.fillRect(88, 20, 13, 6)

    forge.fillStyle(0x827967)
    forge.fillRect(19, 67, 90, 46)
    forge.fillStyle(0x5c5a52)
    for (let row = 0; row < 4; row += 1) {
      const rowY = 70 + row * 10
      const offset = row % 2 === 0 ? 0 : 7
      for (let column = 0; column < 5; column += 1) {
        const stoneX = 22 + offset + column * 17
        if (stoneX < 106) {
          forge.fillRect(stoneX, rowY, 14, 8)
          forge.fillStyle(0x9f9c8d)
          forge.fillRect(stoneX + 2, rowY + 1, 4, 2)
          forge.fillStyle(0x5c5a52)
        }
      }
    }

    forge.fillStyle(0x1f0907)
    forge.fillRect(48, 78, 34, 35)
    forge.fillStyle(0x926445)
    forge.fillRect(50, 81, 5, 30)
    forge.fillRect(75, 81, 5, 30)
    forge.fillRect(55, 87, 18, 4)
    forge.fillRect(55, 101, 18, 4)
    forge.fillStyle(0x311d1b)
    forge.fillRect(87, 78, 16, 17)
    forge.fillStyle(0x434345)
    forge.fillRect(90, 81, 10, 11)

    forge.fillStyle(0x311d1b)
    forge.fillRect(18, 51, 13, 5)
    forge.fillRect(101, 48, 17, 5)
    forge.fillStyle(0xb9b491)
    forge.fillRect(18, 68, 12, 4)
    forge.fillRect(86, 66, 15, 4)

    forge.generateTexture(FORGE_TEXTURE, 128, 128)
    forge.destroy()
  }

  private drawVegetation(obstacles: Phaser.GameObjects.Rectangle[]): void {
    const trees: TreePlacement[] = [
      { x: 170, y: 165, texture: 'largeTree', collisionWidth: 24, collisionHeight: 16 },
      { x: 320, y: 315, texture: 'smallTree', collisionWidth: 16, collisionHeight: 12 },
      { x: 435, y: 430, texture: 'smallTree', collisionWidth: 16, collisionHeight: 12 },
      { x: 260, y: 570, texture: 'largeTree', collisionWidth: 22, collisionHeight: 14 },
      { x: 420, y: 690, texture: 'largeTree', collisionWidth: 22, collisionHeight: 14 },
      { x: 510, y: 1040, texture: 'largeTree', collisionWidth: 24, collisionHeight: 16 },
      { x: 435, y: 1090, texture: 'smallTree', collisionWidth: 16, collisionHeight: 12 },
      { x: 820, y: 195, texture: 'largeTree', collisionWidth: 22, collisionHeight: 14 },
      { x: 1015, y: 245, texture: 'smallTree', collisionWidth: 16, collisionHeight: 12 },
      { x: 790, y: 380, texture: 'largeTree', collisionWidth: 22, collisionHeight: 14 },
      { x: 790, y: 525, texture: 'smallTree', collisionWidth: 16, collisionHeight: 12 },
      { x: 1480, y: 175, texture: 'largeTree', collisionWidth: 24, collisionHeight: 16 },
      { x: 1735, y: 280, texture: 'largeTree', collisionWidth: 24, collisionHeight: 16 },
      { x: 790, y: 720, texture: 'largeTree', collisionWidth: 22, collisionHeight: 14 },
      { x: 1740, y: 1010, texture: 'smallTree', collisionWidth: 16, collisionHeight: 12 },
      { x: 700, y: 1060, texture: 'smallTree', collisionWidth: 16, collisionHeight: 12 },
      { x: 1460, y: 1000, texture: 'largeTree', collisionWidth: 22, collisionHeight: 14 },
      { x: 1190, y: 1090, texture: 'smallTree', collisionWidth: 16, collisionHeight: 12 },
    ]

    for (const tree of trees) {
      this.add
        .image(tree.x, tree.y, 'property-treeShadow')
        .setOrigin(0.5, 0.5)
        .setScale(PROP_SCALE)
        .setAlpha(0.38)
        .setDepth(tree.y - 1)
      const treeImage = this.addPropertyProp(tree.texture, tree.x, tree.y, tree.y)
      this.registerResourceNode(
        `tree-${tree.x}-${tree.y}`,
        'Árvore',
        tree.x,
        tree.y + 12,
        'wood',
        PROVISIONAL_GAMEPLAY_CONFIG.resourceYield.tree.quantity,
        'fieldAxe',
        treeImage,
      )
      obstacles.push(
        this.addObstacle(
          tree.x,
          tree.y - tree.collisionHeight / 2,
          tree.collisionWidth,
          tree.collisionHeight,
        ),
      )
    }

    const bushes: Point[] = [
      { x: 440, y: 515 },
      { x: 750, y: 310 },
      { x: 780, y: 460 },
      { x: 720, y: 620 },
      { x: 415, y: 735 },
      { x: 790, y: 835 },
      { x: 790, y: 900 },
      { x: 790, y: 985 },
      { x: 440, y: 1020 },
      { x: 600, y: 1110 },
      { x: 1760, y: 900 },
      { x: 1760, y: 1090 },
    ]
    for (const bush of bushes) {
      const bushImage = this.addPropertyProp('bush', bush.x, bush.y, bush.y)
      this.registerResourceNode(
        `bush-${bush.x}-${bush.y}`,
        'Arbusto',
        bush.x,
        bush.y + 8,
        'fiber',
        PROVISIONAL_GAMEPLAY_CONFIG.resourceYield.bush.quantity,
        null,
        bushImage,
      )
    }

    const flowers: Point[] = [
      { x: 780, y: 305 },
      { x: 780, y: 430 },
      { x: 750, y: 640 },
      { x: 1660, y: 320 },
      { x: 392, y: 620 },
      { x: 780, y: 650 },
      { x: 740, y: 940 },
      { x: 1510, y: 1005 },
    ]
    for (const flower of flowers) {
      this.addPropertyProp('flowers', flower.x, flower.y, flower.y)
    }

    const grassTufts: Point[] = [
      { x: 480, y: 560 },
      { x: 780, y: 330 },
      { x: 790, y: 600 },
      { x: 790, y: 750 },
      { x: 470, y: 685 },
      { x: 790, y: 860 },
      { x: 790, y: 1040 },
      { x: 1760, y: 710 },
      { x: 395, y: 900 },
      { x: 610, y: 1140 },
      { x: 1690, y: 1080 },
      { x: 1760, y: 650 },
    ]
    for (const tuft of grassTufts) {
      this.addPropertyProp('grass', tuft.x, tuft.y, tuft.y)
    }

    const rocks: Point[] = [
      { x: 790, y: 335 },
      { x: 790, y: 665 },
      { x: 790, y: 930 },
      { x: 600, y: 1050 },
      { x: 390, y: 420 },
    ]
    for (const rock of rocks) {
      const rockImage = this.addPropertyProp('rock', rock.x, rock.y, rock.y)
      this.registerResourceNode(
        `rock-${rock.x}-${rock.y}`,
        'Rocha',
        rock.x,
        rock.y + 8,
        'stone',
        PROVISIONAL_GAMEPLAY_CONFIG.resourceYield.rock.quantity,
        'stonePickaxe',
        rockImage,
      )
    }
  }

  private drawPropertyDetails(): void {
    this.addPropertyProp('sign', 650, 310, 310)
    this.registerInteraction(
      'sign',
      'Placa da propriedade',
      650,
      320,
      () => gameStore.notify('Esta propriedade será o ponto de partida da sua jornada.'),
    )
    this.addPropertyProp('barrel', 1450, 245, 245)
    this.addPropertyProp('fencePost', FARM_AREA.left, FARM_AREA.bottom, FARM_AREA.bottom)
    this.addPropertyProp('fencePost', FARM_AREA.right, FARM_AREA.bottom, FARM_AREA.bottom)
  }

  private addPropertyProp(
    prop: keyof typeof PROP_ASSETS,
    x: number,
    y: number,
    depth: number,
  ): Phaser.GameObjects.Image {
    return this.add
      .image(x, y, `property-${prop}`)
      .setOrigin(0.5, 1)
      .setScale(PROP_SCALE)
      .setDepth(depth)
  }

  private addObstacle(
    x: number,
    y: number,
    width: number,
    height: number,
  ): Phaser.GameObjects.Rectangle {
    const obstacle = this.add
      .rectangle(x, y, width, height, 0xffffff, 0)
      .setVisible(false)
    this.physics.add.existing(obstacle, true)
    return obstacle
  }

}

function hashGrid(column: number, row: number): number {
  let value = Math.imul(column, 374761393) + Math.imul(row, 668265263)
  value = Math.imul(value ^ (value >>> 13), 1274126177)
  return (value ^ (value >>> 16)) >>> 0
}

function getTerrainFrameCode(
  vertices: boolean[][],
  row: number,
  column: number,
): string {
  return [
    vertices[row][column],
    vertices[row][column + 1],
    vertices[row + 1][column + 1],
    vertices[row + 1][column],
  ]
    .map((isTerrain) => (isTerrain ? 'u' : 'l'))
    .join('')
}

function isInsideFarmArea(point: Point): boolean {
  return (
    point.x >= FARM_AREA.left &&
    point.x <= FARM_AREA.right &&
    point.y >= FARM_AREA.top &&
    point.y <= FARM_AREA.bottom
  )
}

function isInsideLake(point: Point): boolean {
  const horizontal = (point.x - LAKE.x) / LAKE.radiusX
  const vertical = (point.y - LAKE.y) / LAKE.radiusY
  return horizontal * horizontal + vertical * vertical <= 1
}
