import { useEffect, useRef, useState } from 'react'
import GameplayUI from './components/GameplayUI'
import PhaserGame from './game/PhaserGame'
import { gameStore } from './game/state/gameStore'
import './App.css'

function App() {
  const gameFrameRef = useRef<HTMLElement>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [fullscreenError, setFullscreenError] = useState('')

  useEffect(() => {
    function updateFullscreenState() {
      setIsFullscreen(document.fullscreenElement === gameFrameRef.current)
    }

    function handleGameplayKeys(event: KeyboardEvent) {
      const key = event.key.toLowerCase()
      const target = event.target
      const isTextEntry =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement)

      if (event.key === 'Escape' && gameStore.getSnapshot().activePanel) {
        event.preventDefault()
        event.stopPropagation()
        gameStore.closePanel()
        return
      }

      if (isTextEntry || event.ctrlKey || event.metaKey || event.altKey) {
        return
      }

      if (key === 'i') {
        event.preventDefault()
        gameStore.toggleInventory()
        return
      }

      if (key === 'e') {
        if (gameStore.getSnapshot().activePanel === null) {
          event.preventDefault()
          gameStore.triggerInteraction()
        }
        return
      }

      if (['w', 'a', 's', 'd', 'arrowup', 'arrowleft', 'arrowdown', 'arrowright'].includes(key)) {
        if (gameStore.getSnapshot().activePanel === null) {
          event.preventDefault()
          gameStore.setMovementKey(event.key, true)
        }
        return
      }

      if (event.key === 'Escape' && document.fullscreenElement === gameFrameRef.current) {
        event.preventDefault()
        void document.exitFullscreen().catch((error: unknown) => {
          console.error('Não foi possível sair da tela cheia pelo teclado.', error)
          setFullscreenError('Não foi possível sair da tela cheia pelo teclado.')
        })
      }
    }

    function releaseGameplayKey(event: KeyboardEvent) {
      gameStore.setMovementKey(event.key, false)
    }

    function clearMovementOnBlur() {
      gameStore.clearMovementInput()
    }

    document.addEventListener('fullscreenchange', updateFullscreenState)
    document.addEventListener('keydown', handleGameplayKeys)
    document.addEventListener('keyup', releaseGameplayKey)
    window.addEventListener('blur', clearMovementOnBlur)
    return () => {
      document.removeEventListener('fullscreenchange', updateFullscreenState)
      document.removeEventListener('keydown', handleGameplayKeys)
      document.removeEventListener('keyup', releaseGameplayKey)
      window.removeEventListener('blur', clearMovementOnBlur)
    }
  }, [])

  async function toggleFullscreen() {
    const gameFrame = gameFrameRef.current
    if (!gameFrame) {
      return
    }

    setFullscreenError('')
    try {
      if (document.fullscreenElement === gameFrame) {
        await document.exitFullscreen()
      } else {
        await gameFrame.requestFullscreen()
      }
    } catch (error) {
      console.error('Não foi possível alterar o modo de tela cheia.', error)
      setFullscreenError(
        'Não foi possível abrir a cena em tela cheia neste navegador.',
      )
    }
  }

  return (
    <main className="game-page">
      <header className="game-header">
        <div>
          <p className="eyebrow">Protótipo jogável</p>
          <h1>Farms &amp; Forges</h1>
          <p className="game-subtitle">Sua propriedade, o começo da aventura.</p>
        </div>
      </header>

      <section
        aria-label="Propriedade do jogador"
        className="game-frame"
        ref={gameFrameRef}
      >
        <PhaserGame />
        <GameplayUI />
        <div className="game-toolbar">
          <p aria-label="Controles do personagem" className="controls">
            <span>Mover</span>
            <kbd>W</kbd>
            <kbd>A</kbd>
            <kbd>S</kbd>
            <kbd>D</kbd>
            <span>ou as setas</span>
            <span className="control-divider" aria-hidden="true">·</span>
            <span>Interagir</span>
            <kbd>E</kbd>
            <span>Bolsa</span>
            <kbd>I</kbd>
          </p>
          <button
            aria-pressed={isFullscreen}
            className="fullscreen-button"
            onClick={toggleFullscreen}
            type="button"
          >
            {isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
          </button>
        </div>
        {fullscreenError && (
          <p className="fullscreen-error" role="alert">
            {fullscreenError}
          </p>
        )}
      </section>

      <p className="game-hint">
        WASD/setas movem · E interage com o objeto próximo · I abre a mochila · Esc fecha a interface ou sai da tela cheia.
      </p>
    </main>
  )
}

export default App
