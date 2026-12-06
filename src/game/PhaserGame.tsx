import { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import { createGameConfig } from './config/gameConfig'

function PhaserGame() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const parent = containerRef.current
    if (!parent) {
      return
    }

    const game = new Phaser.Game(createGameConfig(parent))

    return () => {
      game.destroy(true)
    }
  }, [])

  return <div aria-label="Cena interativa da propriedade" className="game-canvas" ref={containerRef} />
}

export default PhaserGame
