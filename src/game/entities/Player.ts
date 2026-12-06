import Phaser from 'phaser'
import type { PlayerDirection } from '../systems/playerMovement'

const PLAYER_TEXTURES: Record<PlayerDirection, string> = {
  front: 'player-front',
  'front-left': 'player-front-left',
  'front-right': 'player-front-right',
  left: 'player-left',
  right: 'player-right',
  back: 'player-back',
  'back-left': 'player-back-left',
  'back-right': 'player-back-right',
}

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, PLAYER_TEXTURES.front)

    scene.add.existing(this)
    scene.physics.add.existing(this)
    this.setCollideWorldBounds(true)
    this.setScale(1.3)

    const body = this.body
    if (!(body instanceof Phaser.Physics.Arcade.Body)) {
      throw new Error('Não foi possível inicializar a colisão do personagem.')
    }

    body.setSize(20, 18)
    body.setOffset(14, 25)
  }

  setFacing(direction: PlayerDirection): void {
    const texture = PLAYER_TEXTURES[direction]
    if (this.texture.key !== texture) {
      this.setTexture(texture)
    }
  }
}
