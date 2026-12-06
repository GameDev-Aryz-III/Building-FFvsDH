import {
  EQUIPMENT_SLOTS,
  ITEM_CATALOG,
  PROVISIONAL_GAMEPLAY_CONFIG,
  type EquipmentAttribute,
  type EquipmentSlot,
  type ItemId,
  type RecipeDefinition,
} from '../config/itemCatalog'

export type InventoryEntry = {
  itemId: ItemId
  quantity: number
}

export type Inventory = Array<InventoryEntry | null>
export type Equipment = Record<EquipmentSlot, ItemId | null>

export type EquipmentBonuses = Record<EquipmentAttribute, number>
export type PurchaseResult =
  | { ok: true; inventory: Inventory; currency: number }
  | { ok: false; reason: 'insufficient-funds' | 'inventory-full' }

export function createEmptyInventory(
  capacity: number = PROVISIONAL_GAMEPLAY_CONFIG.inventoryCapacity,
): Inventory {
  if (!Number.isInteger(capacity) || capacity < 1) {
    throw new RangeError('A capacidade do inventário deve ser um inteiro positivo.')
  }
  return Array.from({ length: capacity }, () => null)
}

export function createEmptyEquipment(): Equipment {
  return Object.fromEntries(EQUIPMENT_SLOTS.map((slot) => [slot, null])) as Equipment
}

export function addItems(
  inventory: Inventory,
  itemId: ItemId,
  quantity: number,
): { inventory: Inventory; remainder: number } {
  assertPositiveQuantity(quantity)
  const definition = ITEM_CATALOG[itemId]
  if (!definition) {
    throw new Error(`Item desconhecido: ${itemId}`)
  }

  const next = inventory.map((entry) => (entry ? { ...entry } : null))
  let remainder = quantity

  for (const entry of next) {
    if (entry?.itemId !== itemId) continue
    const accepted = Math.min(definition.maxStack - entry.quantity, remainder)
    entry.quantity += accepted
    remainder -= accepted
    if (remainder === 0) return { inventory: next, remainder }
  }

  for (let index = 0; index < next.length && remainder > 0; index += 1) {
    if (next[index] !== null) continue
    const accepted = Math.min(definition.maxStack, remainder)
    next[index] = { itemId, quantity: accepted }
    remainder -= accepted
  }

  return { inventory: next, remainder }
}

export function removeItems(
  inventory: Inventory,
  itemId: ItemId,
  quantity: number,
): Inventory | null {
  assertPositiveQuantity(quantity)
  const available = inventory.reduce(
    (total, entry) => total + (entry?.itemId === itemId ? entry.quantity : 0),
    0,
  )
  if (available < quantity) return null

  let remaining = quantity
  const next = inventory.map((entry) => (entry ? { ...entry } : null))
  for (let index = 0; index < next.length && remaining > 0; index += 1) {
    const entry = next[index]
    if (entry?.itemId !== itemId) continue
    const removed = Math.min(entry.quantity, remaining)
    entry.quantity -= removed
    remaining -= removed
    if (entry.quantity === 0) next[index] = null
  }
  return next
}

export function removeItemAtIndex(
  inventory: Inventory,
  index: number,
  quantity: number,
): Inventory | null {
  assertPositiveQuantity(quantity)
  const entry = Number.isInteger(index) ? inventory[index] : null
  if (!entry || entry.quantity < quantity) return null

  const next = inventory.map((item) => (item ? { ...item } : null))
  const selected = next[index]
  if (!selected) return null
  selected.quantity -= quantity
  if (selected.quantity === 0) next[index] = null
  return next
}

export function moveInventoryItem(
  inventory: Inventory,
  sourceIndex: number,
  targetIndex: number,
): Inventory | null {
  if (
    !Number.isInteger(sourceIndex) ||
    !Number.isInteger(targetIndex) ||
    sourceIndex < 0 ||
    targetIndex < 0 ||
    sourceIndex >= inventory.length ||
    targetIndex >= inventory.length ||
    sourceIndex === targetIndex ||
    !inventory[sourceIndex]
  ) {
    return null
  }

  const next = inventory.map((entry) => (entry ? { ...entry } : null))
  const source = next[sourceIndex]
  const target = next[targetIndex]
  if (!source) return null

  if (target === null) {
    next[targetIndex] = source
    next[sourceIndex] = null
    return next
  }

  if (target.itemId === source.itemId) {
    const limit = ITEM_CATALOG[source.itemId].maxStack
    const moved = Math.min(limit - target.quantity, source.quantity)
    if (moved === 0) return null
    target.quantity += moved
    source.quantity -= moved
    if (source.quantity === 0) next[sourceIndex] = null
    return next
  }

  next[sourceIndex] = target
  next[targetIndex] = source
  return next
}

export function sortInventory(inventory: Inventory): Inventory {
  const entries = inventory
    .filter((entry): entry is InventoryEntry => entry !== null)
    .map((entry) => ({ ...entry }))
    .sort((left, right) => {
      const categoryOrder = ['material', 'tool', 'equipment', 'knowledge']
      const categoryDifference =
        categoryOrder.indexOf(ITEM_CATALOG[left.itemId].category) -
        categoryOrder.indexOf(ITEM_CATALOG[right.itemId].category)
      return (
        categoryDifference ||
        ITEM_CATALOG[left.itemId].name.localeCompare(ITEM_CATALOG[right.itemId].name, 'pt-BR')
      )
    })
  return [...entries, ...Array.from({ length: inventory.length - entries.length }, () => null)]
}

export function equipInventoryItem(
  inventory: Inventory,
  equipment: Equipment,
  inventoryIndex: number,
): { inventory: Inventory; equipment: Equipment } | null {
  if (!Number.isInteger(inventoryIndex) || inventoryIndex < 0 || inventoryIndex >= inventory.length) {
    return null
  }
  const selected = inventory[inventoryIndex]
  if (!selected) return null
  const definition = ITEM_CATALOG[selected.itemId]
  if (!definition.slot) return null

  const nextInventory = inventory.map((entry) => (entry ? { ...entry } : null))
  const nextEquipment = { ...equipment }
  nextInventory[inventoryIndex] = null

  const previous = nextEquipment[definition.slot]
  if (previous) {
    const result = addItems(nextInventory, previous, 1)
    if (result.remainder > 0) return null
    nextInventory.splice(0, nextInventory.length, ...result.inventory)
  }

  nextEquipment[definition.slot] = selected.itemId
  return { inventory: nextInventory, equipment: nextEquipment }
}

export function unequipItem(
  inventory: Inventory,
  equipment: Equipment,
  slot: EquipmentSlot,
): { inventory: Inventory; equipment: Equipment } | null {
  const itemId = equipment[slot]
  if (!itemId) return null
  const result = addItems(inventory, itemId, 1)
  if (result.remainder > 0) return null
  return {
    inventory: result.inventory,
    equipment: { ...equipment, [slot]: null },
  }
}

export function calculateEquipmentBonuses(equipment: Equipment): EquipmentBonuses {
  const bonuses: EquipmentBonuses = {
    strength: 0,
    dexterity: 0,
    intelligence: 0,
    armorClass: 0,
  }

  for (const itemId of Object.values(equipment)) {
    if (!itemId) continue
    const modifiers = ITEM_CATALOG[itemId].modifiers
    if (!modifiers) continue
    for (const [attribute, value] of Object.entries(modifiers)) {
      if (value !== undefined) {
        bonuses[attribute as EquipmentAttribute] += value
      }
    }
  }
  return bonuses
}

export function calculateSellPrice(itemId: ItemId, quantity: number): number {
  assertPositiveQuantity(quantity)
  return ITEM_CATALOG[itemId].sellValue * quantity
}

export function purchaseItem(
  inventory: Inventory,
  currency: number,
  itemId: ItemId,
  quantity: number,
  price: number,
): PurchaseResult {
  assertPositiveQuantity(quantity)
  if (!Number.isInteger(currency) || currency < 0) {
    throw new RangeError('O saldo deve ser um inteiro não negativo.')
  }
  if (!Number.isInteger(price) || price < 0) {
    throw new RangeError('O preço deve ser um inteiro não negativo.')
  }
  if (currency < price) return { ok: false, reason: 'insufficient-funds' }

  const result = addItems(inventory, itemId, quantity)
  if (result.remainder > 0) return { ok: false, reason: 'inventory-full' }
  return {
    ok: true,
    inventory: result.inventory,
    currency: currency - price,
  }
}

export function sellItemAtIndex(
  inventory: Inventory,
  currency: number,
  index: number,
  quantity: number,
): { inventory: Inventory; currency: number; itemId: ItemId; price: number } | null {
  assertPositiveQuantity(quantity)
  if (!Number.isInteger(currency) || currency < 0) {
    throw new RangeError('O saldo deve ser um inteiro não negativo.')
  }
  const entry = Number.isInteger(index) ? inventory[index] : null
  if (!entry || entry.quantity < quantity) return null

  const price = calculateSellPrice(entry.itemId, quantity)
  const nextInventory = removeItemAtIndex(inventory, index, quantity)
  if (!nextInventory) return null
  return {
    inventory: nextInventory,
    currency: currency + price,
    itemId: entry.itemId,
    price,
  }
}

export function craftRecipe(
  inventory: Inventory,
  recipe: RecipeDefinition,
): Inventory | null {
  let next = inventory
  for (const [itemId, quantity] of Object.entries(recipe.ingredients) as Array<[ItemId, number]>) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new RangeError(`Quantidade inválida na receita ${recipe.id}.`)
    }
    const result = removeItems(next, itemId, quantity)
    if (!result) return null
    next = result
  }

  const output = addItems(next, recipe.output, 1)
  return output.remainder === 0 ? output.inventory : null
}

function assertPositiveQuantity(quantity: number): void {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new RangeError('A quantidade deve ser um inteiro positivo.')
  }
}
