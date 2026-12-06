import { useState, useSyncExternalStore } from 'react'
import {
  EQUIPMENT_SLOTS,
  EQUIPMENT_SLOT_LABELS,
  ITEM_CATALOG,
  PROVISIONAL_GAMEPLAY_CONFIG,
  type EquipmentAttribute,
  type ItemId,
} from '../game/config/itemCatalog'
import { gameStore } from '../game/state/gameStore'
import { addItems, calculateSellPrice, craftRecipe } from '../game/systems/itemSystem'

const ATTRIBUTE_LABELS: Record<EquipmentAttribute, string> = {
  strength: 'Força',
  dexterity: 'Destreza',
  intelligence: 'Inteligência',
  armorClass: 'CA',
}

function useGameSnapshot() {
  return useSyncExternalStore(gameStore.subscribe, gameStore.getSnapshot, gameStore.getSnapshot)
}

function InventoryPanel() {
  const game = useGameSnapshot()
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const selectedEntry =
    selectedIndex === null ? null : game.inventory[selectedIndex] ?? null
  const selectedItem = selectedEntry ? ITEM_CATALOG[selectedEntry.itemId] : null
  const occupiedSlots = game.inventory.filter(Boolean).length
  const bonuses = gameStore.getEquipmentBonuses()

  function selectOrMove(index: number) {
    if (selectedIndex === null) {
      if (game.inventory[index]) setSelectedIndex(index)
      return
    }
    if (selectedIndex === index) {
      setSelectedIndex(null)
      return
    }
    if (gameStore.moveInventory(selectedIndex, index)) {
      setSelectedIndex(null)
    } else if (game.inventory[index]) {
      setSelectedIndex(index)
    }
  }

  function equipSelected() {
    if (selectedIndex !== null && gameStore.equip(selectedIndex)) {
      setSelectedIndex(null)
    }
  }

  function discardSelected() {
    if (selectedIndex === null) return
    if (
      PROVISIONAL_GAMEPLAY_CONFIG.discardRequiresConfirmation &&
      !window.confirm(
        `Descartar ${PROVISIONAL_GAMEPLAY_CONFIG.discardQuantity} × ${selectedItem?.name ?? 'este item'}? Esta ação não pode ser desfeita.`,
      )
    ) {
      return
    }
    gameStore.discard(selectedIndex)
    setSelectedIndex(null)
  }

  return (
    <section aria-labelledby="inventory-title" aria-modal="true" className="gameplay-panel" role="dialog">
      <header className="panel-heading">
        <div>
          <p className="panel-kicker">Pertences da jornada</p>
          <h2 id="inventory-title">Mochila &amp; equipamentos</h2>
        </div>
        <div className="panel-heading-actions">
          <button className="secondary-button" onClick={gameStore.openMarket} type="button">
            Comércio
          </button>
          <button aria-label="Fechar inventário" className="panel-close" onClick={gameStore.closePanel} type="button">
            ×
          </button>
        </div>
      </header>

      <p className="prototype-disclaimer">{PROVISIONAL_GAMEPLAY_CONFIG.status}</p>

      <div className="inventory-layout">
        <section className="inventory-section" aria-label="Espaços da mochila">
          <div className="section-heading">
            <h3>Mochila</h3>
            <span>{occupiedSlots}/{game.inventory.length} espaços usados</span>
          </div>
          <p className="panel-help">Selecione um item para ver os detalhes; selecione outro espaço para mover ou trocar.</p>
          <div className="inventory-grid">
            {game.inventory.map((entry, index) => {
              const definition = entry ? ITEM_CATALOG[entry.itemId] : null
              return (
                <button
                  aria-label={
                    entry
                      ? `${definition?.name}, quantidade ${entry.quantity}, espaço ${index + 1}`
                      : `Espaço vazio ${index + 1}`
                  }
                  aria-pressed={selectedIndex === index}
                  className={`inventory-slot${selectedIndex === index ? ' is-selected' : ''}`}
                  key={index}
                  onClick={() => selectOrMove(index)}
                  type="button"
                >
                  {entry && definition && (
                    <>
                      <span aria-hidden="true" className="item-icon">{definition.icon}</span>
                      {entry.quantity > 1 && <span className="item-quantity">{entry.quantity}</span>}
                    </>
                  )}
                  <span className="slot-number">{index + 1}</span>
                </button>
              )
            })}
          </div>
          <button className="secondary-button organize-button" onClick={gameStore.organizeInventory} type="button">
            Organizar mochila
          </button>
        </section>

        <section className="equipment-section" aria-label="Equipamentos">
          <div className="section-heading">
            <h3>Equipamento</h3>
            <span>Seis espaços</span>
          </div>
          <div className="equipment-list">
            {EQUIPMENT_SLOTS.map((slot) => {
              const itemId = game.equipment[slot]
              const item = itemId ? ITEM_CATALOG[itemId] : null
              return (
                <div className={`equipment-slot${item ? ' is-equipped' : ''}`} key={slot}>
                  <span className="equipment-label">{EQUIPMENT_SLOT_LABELS[slot]}</span>
                  {item ? (
                    <span className="equipment-current">
                      <span aria-hidden="true">{item.icon}</span>
                      <span>{item.name}</span>
                      <button
                        aria-label={`Desequipar ${item.name}`}
                        className="text-button"
                        onClick={() => gameStore.unequip(slot)}
                        type="button"
                      >
                        Tirar
                      </button>
                    </span>
                  ) : (
                    <span className="empty-equipment">Vazio</span>
                  )}
                </div>
              )
            })}
          </div>
          <div aria-label="Bônus provisórios dos equipamentos" className="equipment-bonuses">
            <strong>Bônus equipados <span>(provisórios)</span></strong>
            <div className="bonus-values">
              {Object.entries(bonuses).map(([attribute, value]) => (
                <span key={attribute}>
                  {ATTRIBUTE_LABELS[attribute as EquipmentAttribute]} {value > 0 ? '+' : ''}{value}
                </span>
              ))}
            </div>
            <small>Os atributos-base e os efeitos finais ainda dependem das regras de design.</small>
          </div>
        </section>
      </div>

      <section aria-live="polite" className="item-details">
        {selectedEntry && selectedItem ? (
          <>
            <div className="item-details-title">
              <span aria-hidden="true" className="item-icon">{selectedItem.icon}</span>
              <div>
                <h3>{selectedItem.name}</h3>
                <span className="item-category">{categoryLabel(selectedItem.category)}</span>
              </div>
            </div>
            <p>{selectedItem.description}</p>
            <p>
              Quantidade: <strong>{selectedEntry.quantity}</strong>
              {selectedItem.slot && <> · Espaço: <strong>{EQUIPMENT_SLOT_LABELS[selectedItem.slot]}</strong></>}
              {' · '}Valor de venda estimado: <strong>{gameStore.getSellQuote(selectedItem.id, selectedEntry.quantity)} Reais</strong>
            </p>
            <small className="price-note">Valor provisório; consulte as ofertas no quadro de comércio.</small>
            {selectedItem.modifiers && (
              <p className="item-modifiers">
                Efeito provisório:{' '}
                {Object.entries(selectedItem.modifiers)
                  .map(([attribute, value]) => `${ATTRIBUTE_LABELS[attribute as EquipmentAttribute]} +${value}`)
                  .join(', ')}
              </p>
            )}
            <div className="item-actions">
              {selectedItem.slot && (
                <button className="primary-button" onClick={equipSelected} type="button">
                  Equipar
                </button>
              )}
              <button className="secondary-button discard-button" onClick={discardSelected} type="button">
                Descartar {PROVISIONAL_GAMEPLAY_CONFIG.discardQuantity}
              </button>
            </div>
          </>
        ) : (
          <p>Selecione um item para consultar sua descrição, quantidade e ações disponíveis.</p>
        )}
      </section>
    </section>
  )
}

function ForgePanel() {
  const game = useGameSnapshot()

  return (
    <section aria-labelledby="forge-title" aria-modal="true" className="gameplay-panel forge-panel" role="dialog">
      <header className="panel-heading">
        <div>
          <p className="panel-kicker">Ferraria da propriedade</p>
          <h2 id="forge-title">Bancada de fabricação</h2>
        </div>
        <button aria-label="Fechar ferraria" className="panel-close" onClick={gameStore.closePanel} type="button">
          ×
        </button>
      </header>
      <p className="prototype-disclaimer">{PROVISIONAL_GAMEPLAY_CONFIG.status}</p>
      <p className="panel-help">Receitas temporárias para testar o fluxo: materiais são consumidos e o equipamento fabricado entra na mochila.</p>

      <div className="recipe-list">
        {PROVISIONAL_GAMEPLAY_CONFIG.recipes.map((recipe) => {
          const output = ITEM_CATALOG[recipe.output]
          const canCraft = craftRecipe(game.inventory, recipe) !== null
          return (
            <article className="recipe-card" key={recipe.id}>
              <div className="recipe-output">
                <span aria-hidden="true" className="item-icon">{output.icon}</span>
                <div>
                  <h3>{recipe.name}</h3>
                  <p>{output.description}</p>
                </div>
              </div>
              <ul className="recipe-cost">
                {Object.entries(recipe.ingredients).map(([rawItemId, quantity]) => {
                  const itemId = rawItemId as ItemId
                  const available = gameStore.getAvailableCount(itemId)
                  return (
                    <li className={available < quantity ? 'is-missing' : ''} key={itemId}>
                      {ITEM_CATALOG[itemId].icon} {ITEM_CATALOG[itemId].name}: {available}/{quantity}
                    </li>
                  )
                })}
              </ul>
              <button
                className="primary-button"
                disabled={!canCraft}
                onClick={() => gameStore.craft(recipe.id)}
                type="button"
              >
                Fabricar
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function MarketPanel() {
  const game = useGameSnapshot()
  const [pendingSellIndex, setPendingSellIndex] = useState<number | null>(null)
  const pendingEntry =
    pendingSellIndex === null ? null : game.inventory[pendingSellIndex] ?? null
  const sellQuantity = PROVISIONAL_GAMEPLAY_CONFIG.tradeQuantity

  function confirmSale() {
    if (pendingSellIndex === null) return
    gameStore.sellInventoryItem(pendingSellIndex)
    setPendingSellIndex(null)
  }

  return (
    <section aria-labelledby="market-title" aria-modal="true" className="gameplay-panel market-panel" role="dialog">
      <header className="panel-heading">
        <div>
          <p className="panel-kicker">Comércio inicial</p>
          <h2 id="market-title">Quadro de ofertas</h2>
        </div>
        <button aria-label="Fechar comércio" className="panel-close" onClick={gameStore.closePanel} type="button">
          ×
        </button>
      </header>
      <p className="prototype-disclaimer">
        {PROVISIONAL_GAMEPLAY_CONFIG.status} {PROVISIONAL_GAMEPLAY_CONFIG.marketAccess}
      </p>
      <p className="market-balance">Seu saldo: <strong>{game.currency} Reais</strong></p>

      <div className="market-layout">
        <section aria-label="Itens à venda" className="market-section">
          <h3>Comprar</h3>
          <div className="market-list">
            {PROVISIONAL_GAMEPLAY_CONFIG.shopOffers.map((offer) => {
              const item = ITEM_CATALOG[offer.itemId]
              const canFit =
                addItems(game.inventory, offer.itemId, PROVISIONAL_GAMEPLAY_CONFIG.tradeQuantity)
                  .remainder === 0
              return (
                <article className="market-card" key={offer.itemId}>
                  <span aria-hidden="true" className="item-icon">{item.icon}</span>
                  <div className="market-item-copy">
                    <strong>{item.name}</strong>
                    <small>{item.description}</small>
                  </div>
                  <button
                    className="primary-button"
                    disabled={game.currency < offer.price || !canFit}
                    onClick={() => gameStore.buyItem(offer.itemId)}
                    type="button"
                  >
                    {offer.price} Reais · Comprar
                  </button>
                </article>
              )
            })}
          </div>
        </section>

        <section aria-label="Itens na mochila" className="market-section">
          <h3>Vender da mochila</h3>
          <p className="panel-help">O preço exibido é por unidade. Equipamentos em uso não podem ser vendidos.</p>
          <div className="market-list">
            {game.inventory.map((entry, index) => {
              if (!entry) return null
              const item = ITEM_CATALOG[entry.itemId]
              return (
                <article className="market-card" key={`${entry.itemId}-${index}`}>
                  <span aria-hidden="true" className="item-icon">{item.icon}</span>
                  <div className="market-item-copy">
                    <strong>{item.name} × {entry.quantity}</strong>
                    <small>{calculateSellPrice(entry.itemId, sellQuantity)} Reais por unidade</small>
                  </div>
                  <button
                    className="secondary-button"
                    onClick={() => {
                      if (PROVISIONAL_GAMEPLAY_CONFIG.tradeRequiresSellConfirmation) {
                        setPendingSellIndex(index)
                      } else {
                        gameStore.sellInventoryItem(index)
                      }
                    }}
                    type="button"
                  >
                    Vender {sellQuantity}
                  </button>
                </article>
              )
            })}
            {game.inventory.every((entry) => entry === null) && (
              <p className="panel-help">Sua mochila está vazia.</p>
            )}
          </div>
          {PROVISIONAL_GAMEPLAY_CONFIG.tradeRequiresSellConfirmation &&
            pendingEntry &&
            pendingSellIndex !== null && (
            <div className="sale-confirmation" role="group" aria-label="Confirmar venda">
              <span>
                Vender {sellQuantity} × {ITEM_CATALOG[pendingEntry.itemId].name} por{' '}
                {calculateSellPrice(pendingEntry.itemId, sellQuantity)} Reais?
              </span>
              <button className="primary-button" onClick={confirmSale} type="button">
                Confirmar venda
              </button>
              <button className="text-button" onClick={() => setPendingSellIndex(null)} type="button">
                Cancelar
              </button>
            </div>
          )}
        </section>
      </div>
    </section>
  )
}

function categoryLabel(category: string): string {
  switch (category) {
    case 'material':
      return 'Material'
    case 'tool':
      return 'Ferramenta'
    case 'equipment':
      return 'Equipamento'
    case 'knowledge':
      return 'Conhecimento'
    default:
      return category
  }
}

function InteractionPrompt() {
  const game = useGameSnapshot()
  if (!game.nearbyInteraction || game.activePanel) return null
  return (
    <div aria-live="polite" className="interaction-prompt">
      <span className="interaction-key">E</span>
      <span>
        <strong>{game.nearbyInteraction.title}</strong>
        <small>{game.nearbyInteraction.action.replace('E · ', '')}</small>
      </span>
    </div>
  )
}

function GameplayNotice() {
  const game = useGameSnapshot()
  if (!game.notice) return null
  return (
    <div aria-live="polite" className={`game-notice notice-${game.notice.kind}`} role="status">
      {game.notice.text}
    </div>
  )
}

function GameplayUI() {
  const game = useGameSnapshot()

  return (
    <div className={`gameplay-ui${game.activePanel ? ' has-panel' : ''}`}>
      <button
        aria-expanded={game.activePanel === 'inventory'}
        className="inventory-shortcut"
        onClick={gameStore.toggleInventory}
        type="button"
      >
        Mochila <kbd>I</kbd>
      </button>
      <InteractionPrompt />
      <GameplayNotice />
      {game.activePanel === 'inventory' && <InventoryPanel />}
      {game.activePanel === 'forge' && <ForgePanel />}
      {game.activePanel === 'market' && <MarketPanel />}
    </div>
  )
}

export default GameplayUI
