import {
  ITEM_CATALOG,
  PROVISIONAL_GAMEPLAY_CONFIG,
  type EquipmentSlot,
  type ItemId,
} from '../config/itemCatalog'
import {
  addItems,
  calculateEquipmentBonuses,
  calculateSellPrice,
  createEmptyEquipment,
  createEmptyInventory,
  craftRecipe,
  equipInventoryItem,
  moveInventoryItem,
  removeItemAtIndex,
  removeItems,
  purchaseItem,
  sellItemAtIndex,
  sortInventory,
  unequipItem,
  type Equipment,
  type Inventory,
} from '../systems/itemSystem'
import { KeyboardMovementInput } from '../systems/keyboardMovement'

export type GameplayPanel = 'inventory' | 'forge' | 'market' | null

export type NearbyInteraction = {
  id: string
  title: string
  action: string
}

export type GameNotice = {
  text: string
  kind: 'info' | 'success' | 'warning'
}

export type GameSnapshot = {
  inventory: Inventory
  equipment: Equipment
  activePanel: GameplayPanel
  nearbyInteraction: NearbyInteraction | null
  notice: GameNotice | null
  forgeRestored: boolean
  currency: number
}

const initialInventory = PROVISIONAL_GAMEPLAY_CONFIG.startingItems.reduce(
  (inventory, startingItem) => {
    const result = addItems(inventory, startingItem.itemId, startingItem.quantity)
    if (result.remainder > 0) {
      throw new Error(`O inventário inicial excede a capacidade: ${startingItem.itemId}`)
    }
    return result.inventory
  },
  createEmptyInventory(),
)

let snapshot: GameSnapshot = {
  inventory: initialInventory,
  equipment: createEmptyEquipment(),
  activePanel: null,
  nearbyInteraction: null,
  notice: {
    text: 'Kit provisório recebido. Equipe uma ferramenta e aproxime-se de um recurso.',
    kind: 'info',
  },
  forgeRestored: false,
  currency: PROVISIONAL_GAMEPLAY_CONFIG.startingCurrency,
}

const listeners = new Set<() => void>()
const movementInput = new KeyboardMovementInput()
let interactionHandler: (() => void) | null = null

function publish(next: GameSnapshot): void {
  snapshot = next
  listeners.forEach((listener) => listener())
}

function notify(text: string, kind: GameNotice['kind'] = 'info'): void {
  publish({ ...snapshot, notice: { text, kind } })
}

export const gameStore = {
  getSnapshot(): GameSnapshot {
    return snapshot
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },

  setNearbyInteraction(interaction: NearbyInteraction | null): void {
    const current = snapshot.nearbyInteraction
    if (
      current?.id === interaction?.id &&
      current?.title === interaction?.title &&
      current?.action === interaction?.action
    ) {
      return
    }
    publish({ ...snapshot, nearbyInteraction: interaction })
  },

  setInteractionHandler(handler: (() => void) | null): void {
    interactionHandler = handler
  },

  triggerInteraction(): void {
    if (snapshot.activePanel === null) interactionHandler?.()
  },

  setMovementKey(key: string, isPressed: boolean): void {
    movementInput.setKey(key, isPressed, snapshot.activePanel === null)
  },

  clearMovementInput(): void {
    movementInput.clear()
  },

  getMovementAxes() {
    return movementInput.getAxes()
  },

  toggleInventory(): void {
    movementInput.clear()
    interactionHandler = null
    publish({
      ...snapshot,
      activePanel: snapshot.activePanel === 'inventory' ? null : 'inventory',
      nearbyInteraction: null,
      notice: null,
    })
  },

  openForge(): void {
    if (!snapshot.forgeRestored) {
      notify('A ferraria ainda está abandonada. Reúna os materiais para reconstruí-la.', 'warning')
      return
    }
    movementInput.clear()
    interactionHandler = null
    publish({
      ...snapshot,
      activePanel: 'forge',
      nearbyInteraction: null,
      notice: null,
    })
  },

  openMarket(): void {
    movementInput.clear()
    interactionHandler = null
    publish({
      ...snapshot,
      activePanel: 'market',
      nearbyInteraction: null,
      notice: null,
    })
  },

  closePanel(): void {
    if (snapshot.activePanel === null) return
    movementInput.clear()
    interactionHandler = null
    publish({ ...snapshot, activePanel: null, nearbyInteraction: null })
  },

  notify(text: string, kind: GameNotice['kind'] = 'info'): void {
    notify(text, kind)
  },

  collect(itemId: ItemId, quantity: number): boolean {
    const result = addItems(snapshot.inventory, itemId, quantity)
    if (result.remainder > 0) {
      notify('Inventário cheio. Libere um espaço antes de coletar.', 'warning')
      return false
    }
    publish({
      ...snapshot,
      inventory: result.inventory,
      notice: {
        text: `Coletado: ${ITEM_CATALOG[itemId].name} × ${quantity}.`,
        kind: 'success',
      },
    })
    return true
  },

  restoreForge(): boolean {
    if (snapshot.forgeRestored) {
      this.openForge()
      return true
    }

    let inventory = snapshot.inventory
    const missing: string[] = []
    for (const [rawItemId, quantity] of Object.entries(
      PROVISIONAL_GAMEPLAY_CONFIG.forgeRestorationCost,
    )) {
      const itemId = rawItemId as ItemId
      const available = inventory.reduce(
        (total, entry) => total + (entry?.itemId === itemId ? entry.quantity : 0),
        0,
      )
      if (available < quantity) {
        missing.push(`${ITEM_CATALOG[itemId].name} ${available}/${quantity}`)
      }
    }
    if (missing.length > 0) {
      notify(`Materiais insuficientes para a reconstrução: ${missing.join(', ')}.`, 'warning')
      return false
    }

    for (const [rawItemId, quantity] of Object.entries(
      PROVISIONAL_GAMEPLAY_CONFIG.forgeRestorationCost,
    )) {
      const removed = removeItems(inventory, rawItemId as ItemId, quantity)
      if (!removed) {
        throw new Error('A validação dos materiais da ferraria ficou inconsistente.')
      }
      inventory = removed
    }

    movementInput.clear()
    interactionHandler = null
    publish({
      ...snapshot,
      inventory,
      forgeRestored: true,
      activePanel: 'forge',
      notice: { text: 'Ferraria reconstruída. A bancada está disponível.', kind: 'success' },
    })
    return true
  },

  craft(recipeId: string): boolean {
    if (!snapshot.forgeRestored || snapshot.activePanel !== 'forge') {
      notify('A bancada da ferraria não está disponível.', 'warning')
      return false
    }
    const recipe = PROVISIONAL_GAMEPLAY_CONFIG.recipes.find(
      (candidate) => candidate.id === recipeId,
    )
    if (!recipe) {
      throw new Error(`Receita desconhecida: ${recipeId}`)
    }

    const nextInventory = craftRecipe(snapshot.inventory, recipe)
    if (!nextInventory) {
      notify('Materiais insuficientes ou inventário cheio para esta receita.', 'warning')
      return false
    }
    publish({
      ...snapshot,
      inventory: nextInventory,
      notice: { text: `Fabricado: ${ITEM_CATALOG[recipe.output].name}.`, kind: 'success' },
    })
    return true
  },

  equip(inventoryIndex: number): boolean {
    const selected = snapshot.inventory[inventoryIndex]
    const result = equipInventoryItem(snapshot.inventory, snapshot.equipment, inventoryIndex)
    if (!result) {
      notify('Não foi possível equipar: verifique o tipo do item e o espaço no inventário.', 'warning')
      return false
    }
    if (!selected) return false
    publish({
      ...snapshot,
      inventory: result.inventory,
      equipment: result.equipment,
      notice: {
        text: `Equipado: ${ITEM_CATALOG[selected.itemId].name}.`,
        kind: 'success',
      },
    })
    return true
  },

  unequip(slot: EquipmentSlot): boolean {
    const result = unequipItem(snapshot.inventory, snapshot.equipment, slot)
    if (!result) {
      notify('Não foi possível desequipar: o inventário pode estar cheio.', 'warning')
      return false
    }
    publish({
      ...snapshot,
      inventory: result.inventory,
      equipment: result.equipment,
      notice: { text: 'Item devolvido ao inventário.', kind: 'success' },
    })
    return true
  },

  moveInventory(sourceIndex: number, targetIndex: number): boolean {
    const inventory = moveInventoryItem(snapshot.inventory, sourceIndex, targetIndex)
    if (!inventory) return false
    publish({ ...snapshot, inventory })
    return true
  },

  organizeInventory(): void {
    publish({ ...snapshot, inventory: sortInventory(snapshot.inventory) })
  },

  discard(inventoryIndex: number): boolean {
    const entry = snapshot.inventory[inventoryIndex]
    if (!entry) return false
    const inventory = removeItemAtIndex(
      snapshot.inventory,
      inventoryIndex,
      PROVISIONAL_GAMEPLAY_CONFIG.discardQuantity,
    )
    if (!inventory) return false
    publish({
      ...snapshot,
      inventory,
      notice: { text: `Descartado: ${ITEM_CATALOG[entry.itemId].name}.`, kind: 'warning' },
    })
    return true
  },

  buyItem(itemId: ItemId): boolean {
    const offer = PROVISIONAL_GAMEPLAY_CONFIG.shopOffers.find(
      (candidate) => candidate.itemId === itemId,
    )
    if (!offer) {
      throw new Error(`Item sem oferta no mercado: ${itemId}`)
    }
    const result = purchaseItem(
      snapshot.inventory,
      snapshot.currency,
      itemId,
      PROVISIONAL_GAMEPLAY_CONFIG.tradeQuantity,
      offer.price,
    )
    if (!result.ok && result.reason === 'insufficient-funds') {
      notify('Reais insuficientes para esta compra.', 'warning')
      return false
    }
    if (!result.ok) {
      notify('Inventário cheio. Libere um espaço antes de comprar.', 'warning')
      return false
    }
    publish({
      ...snapshot,
      inventory: result.inventory,
      currency: result.currency,
      notice: {
        text: `Comprado: ${ITEM_CATALOG[itemId].name} por ${offer.price} Reais.`,
        kind: 'success',
      },
    })
    return true
  },

  sellInventoryItem(inventoryIndex: number): boolean {
    const quantity = PROVISIONAL_GAMEPLAY_CONFIG.tradeQuantity
    const result = sellItemAtIndex(
      snapshot.inventory,
      snapshot.currency,
      inventoryIndex,
      quantity,
    )
    if (!result) {
      notify('Não foi possível vender a quantidade selecionada.', 'warning')
      return false
    }
    publish({
      ...snapshot,
      inventory: result.inventory,
      currency: result.currency,
      notice: {
        text: `Vendido: ${ITEM_CATALOG[result.itemId].name} × ${quantity} por ${result.price} Reais.`,
        kind: 'success',
      },
    })
    return true
  },

  getAvailableCount(itemId: ItemId): number {
    return snapshot.inventory.reduce(
      (total, entry) => total + (entry?.itemId === itemId ? entry.quantity : 0),
      0,
    )
  },

  getEquipmentBonuses() {
    return calculateEquipmentBonuses(snapshot.equipment)
  },

  getSellQuote(itemId: ItemId, quantity: number): number {
    return calculateSellPrice(itemId, quantity)
  },
}
