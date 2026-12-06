import { describe, expect, it } from 'vitest'
import {
  EQUIPMENT_SLOTS,
  ITEM_CATALOG,
  PROVISIONAL_GAMEPLAY_CONFIG,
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
  purchaseItem,
  removeItemAtIndex,
  removeItems,
  sortInventory,
  sellItemAtIndex,
  unequipItem,
} from './itemSystem'

describe('inventory item operations', () => {
  it('adds and stacks items without exceeding stack limits or capacity', () => {
    const inventory = createEmptyInventory(2)
    const first = addItems(inventory, 'wood', 98)
    expect(first.remainder).toBe(0)

    const second = addItems(first.inventory, 'wood', 3)
    expect(second.inventory[0]?.quantity).toBe(99)
    expect(second.inventory[1]?.quantity).toBe(2)
    expect(second.remainder).toBe(0)

    const full = addItems(second.inventory, 'stone', 1)
    expect(full.remainder).toBe(1)
    expect(inventory).toEqual([null, null])
  })

  it('removes items atomically and refuses unavailable quantities', () => {
    const inventory = addItems(createEmptyInventory(2), 'wood', 3).inventory
    expect(removeItems(inventory, 'wood', 4)).toBeNull()
    expect(removeItems(inventory, 'wood', 2)?.[0]?.quantity).toBe(1)
    expect(removeItemAtIndex(inventory, 0, 2)?.[0]?.quantity).toBe(1)
    expect(removeItemAtIndex(inventory, 0, 4)).toBeNull()
  })

  it('moves, stacks, and sorts inventory entries', () => {
    const inventory = addItems(createEmptyInventory(4), 'wood', 3).inventory
    const withStone = addItems(inventory, 'stone', 2).inventory

    expect(moveInventoryItem(withStone, 0, 1)?.[1]?.quantity).toBe(3)
    const sorted = sortInventory(withStone)
    expect(sorted[0]?.itemId).toBe('wood')
    expect(sorted[1]?.itemId).toBe('stone')
  })
})

describe('equipment and crafting', () => {
  it('supports all six confirmed equipment slots', () => {
    expect(EQUIPMENT_SLOTS).toEqual([
      'helmet',
      'upperArmor',
      'lowerArmor',
      'boots',
      'bracelets',
      'hands',
    ])
  })

  it('equips the matching item into each of the six equipment slots', () => {
    const gear = [
      ['reinforcedCap', 'helmet'],
      ['patchedTunic', 'upperArmor'],
      ['reinforcedTrousers', 'lowerArmor'],
      ['travelBoots', 'boots'],
      ['workBracers', 'bracelets'],
      ['smithingGloves', 'hands'],
    ] as const
    let inventory = createEmptyInventory(gear.length)
    for (const [itemId] of gear) {
      inventory = addItems(inventory, itemId, 1).inventory
    }

    let equipment = createEmptyEquipment()
    for (const [itemId, slot] of gear) {
      const index = inventory.findIndex((entry) => entry?.itemId === itemId)
      const result = equipInventoryItem(inventory, equipment, index)
      expect(result?.equipment[slot]).toBe(itemId)
      if (!result) throw new Error(`Could not equip ${itemId}`)
      inventory = result.inventory
      equipment = result.equipment
    }
    expect(Object.values(equipment)).toEqual(gear.map(([itemId]) => itemId))
  })

  it('equips compatible items and returns replaced equipment to inventory', () => {
    const inventory = addItems(createEmptyInventory(4), 'reinforcedCap', 1).inventory
    const first = equipInventoryItem(inventory, createEmptyEquipment(), 0)
    expect(first?.equipment.helmet).toBe('reinforcedCap')

    const withSecond = addItems(first?.inventory ?? [], 'reinforcedCap', 1).inventory
    const replaced = equipInventoryItem(withSecond, first?.equipment ?? createEmptyEquipment(), 0)
    expect(replaced?.inventory.filter((entry) => entry?.itemId === 'reinforcedCap')).toHaveLength(1)
  })

  it('replaces equipment using the inventory space freed by the new item', () => {
    const inventory = addItems(createEmptyInventory(1), 'reinforcedCap', 1).inventory
    const equipment = { ...createEmptyEquipment(), helmet: 'reinforcedCap' as const }
    const replaced = equipInventoryItem(inventory, equipment, 0)
    expect(replaced?.inventory[0]?.itemId).toBe('reinforcedCap')
    expect(replaced?.equipment.helmet).toBe('reinforcedCap')
  })

  it('does not unequip into a full inventory', () => {
    const inventory = addItems(createEmptyInventory(1), 'wood', 1).inventory
    const equipment = { ...createEmptyEquipment(), boots: 'travelBoots' as const }
    expect(unequipItem(inventory, equipment, 'boots')).toBeNull()
  })

  it('calculates equipped bonuses and item sale quotes', () => {
    const equipment = {
      ...createEmptyEquipment(),
      helmet: 'reinforcedCap' as const,
      upperArmor: 'patchedTunic' as const,
    }
    expect(calculateEquipmentBonuses(equipment).armorClass).toBe(3)
    expect(calculateSellPrice('wood', 4)).toBe(8)
    expect(calculateSellPrice('knowledgeBook', 1)).toBe(2)
  })

  it('buys and sells items atomically with the shared inventory and currency', () => {
    const inventory = addItems(createEmptyInventory(2), 'wood', 2).inventory
    const purchase = purchaseItem(inventory, 10, 'knowledgeBook', 1, 5)
    expect(purchase).toMatchObject({ ok: true, currency: 5 })
    if (!purchase.ok) throw new Error('Expected the purchase to succeed')
    expect(purchase.inventory[1]).toEqual({ itemId: 'knowledgeBook', quantity: 1 })

    const sale = sellItemAtIndex(purchase.inventory, purchase.currency, 0, 1)
    expect(sale).toMatchObject({ itemId: 'wood', price: 2, currency: 7 })
    expect(sale?.inventory[0]?.quantity).toBe(1)
  })

  it('does not charge for a purchase when funds or inventory capacity are insufficient', () => {
    const inventory = addItems(createEmptyInventory(1), 'wood', 1).inventory
    expect(purchaseItem(inventory, 4, 'knowledgeBook', 1, 5)).toEqual({
      ok: false,
      reason: 'insufficient-funds',
    })
    expect(purchaseItem(inventory, 5, 'knowledgeBook', 1, 5)).toEqual({
      ok: false,
      reason: 'inventory-full',
    })
    expect(inventory[0]).toEqual({ itemId: 'wood', quantity: 1 })
  })

  it('consumes recipe materials and adds the output only when it fits', () => {
    const recipe = PROVISIONAL_GAMEPLAY_CONFIG.recipes[0]
    let inventory = createEmptyInventory(8)
    for (const [itemId, quantity] of Object.entries(recipe.ingredients)) {
      inventory = addItems(inventory, itemId as keyof typeof ITEM_CATALOG, quantity).inventory
    }

    const crafted = craftRecipe(inventory, recipe)
    expect(crafted?.some((entry) => entry?.itemId === recipe.output)).toBe(true)
    expect(craftRecipe(createEmptyInventory(1), recipe)).toBeNull()

    let fullInventory = createEmptyInventory(3)
    for (const [itemId, quantity] of Object.entries(recipe.ingredients)) {
      fullInventory = addItems(fullInventory, itemId as keyof typeof ITEM_CATALOG, quantity + 1).inventory
    }
    expect(craftRecipe(fullInventory, recipe)).toBeNull()
    expect(fullInventory.every(Boolean)).toBe(true)
  })
})
