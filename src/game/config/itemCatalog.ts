export type EquipmentSlot =
  | 'helmet'
  | 'upperArmor'
  | 'lowerArmor'
  | 'boots'
  | 'bracelets'
  | 'hands'

export type ItemCategory = 'material' | 'tool' | 'equipment' | 'knowledge'

export type ItemId =
  | 'wood'
  | 'fiber'
  | 'stone'
  | 'fieldAxe'
  | 'stonePickaxe'
  | 'reinforcedCap'
  | 'patchedTunic'
  | 'reinforcedTrousers'
  | 'travelBoots'
  | 'workBracers'
  | 'smithingGloves'
  | 'knowledgeBook'

export type EquipmentAttribute = 'strength' | 'dexterity' | 'intelligence' | 'armorClass'

export type ItemDefinition = {
  id: ItemId
  name: string
  description: string
  category: ItemCategory
  icon: string
  maxStack: number
  sellValue: number
  slot?: EquipmentSlot
  modifiers?: Partial<Record<EquipmentAttribute, number>>
}

export type RecipeDefinition = {
  id: string
  name: string
  output: ItemId
  ingredients: Partial<Record<ItemId, number>>
}

export type ShopOffer = {
  itemId: ItemId
  price: number
}

export const ITEM_CATALOG: Record<ItemId, ItemDefinition> = {
  wood: {
    id: 'wood',
    name: 'Madeira',
    description: 'Material obtido ao cortar árvores.',
    category: 'material',
    icon: '🪵',
    maxStack: 99,
    sellValue: 2,
  },
  fiber: {
    id: 'fiber',
    name: 'Fibra vegetal',
    description: 'Fibra coletada de arbustos e plantas.',
    category: 'material',
    icon: '🌿',
    maxStack: 99,
    sellValue: 1,
  },
  stone: {
    id: 'stone',
    name: 'Pedra',
    description: 'Material extraído de rochas.',
    category: 'material',
    icon: '🪨',
    maxStack: 99,
    sellValue: 2,
  },
  fieldAxe: {
    id: 'fieldAxe',
    name: 'Machadinha de campo',
    description: 'Ferramenta de trabalho. Permite coletar madeira.',
    category: 'tool',
    icon: '🪓',
    maxStack: 1,
    sellValue: 12,
    slot: 'hands',
  },
  stonePickaxe: {
    id: 'stonePickaxe',
    name: 'Picareta simples',
    description: 'Ferramenta de trabalho. Permite extrair pedra.',
    category: 'tool',
    icon: '⛏️',
    maxStack: 1,
    sellValue: 14,
    slot: 'hands',
  },
  reinforcedCap: {
    id: 'reinforcedCap',
    name: 'Capacete reforçado',
    description: 'Proteção simples para a cabeça.',
    category: 'equipment',
    icon: '🪖',
    maxStack: 1,
    sellValue: 18,
    slot: 'helmet',
    modifiers: { armorClass: 1 },
  },
  patchedTunic: {
    id: 'patchedTunic',
    name: 'Armadura superior remendada',
    description: 'Uma proteção leve feita para o trabalho diário.',
    category: 'equipment',
    icon: '🧥',
    maxStack: 1,
    sellValue: 26,
    slot: 'upperArmor',
    modifiers: { armorClass: 2 },
  },
  reinforcedTrousers: {
    id: 'reinforcedTrousers',
    name: 'Armadura inferior reforçada',
    description: 'Calças reforçadas para jornadas de exploração.',
    category: 'equipment',
    icon: '👖',
    maxStack: 1,
    sellValue: 20,
    slot: 'lowerArmor',
    modifiers: { armorClass: 1 },
  },
  travelBoots: {
    id: 'travelBoots',
    name: 'Botas de viagem',
    description: 'Botas resistentes para caminhar pelo campo.',
    category: 'equipment',
    icon: '🥾',
    maxStack: 1,
    sellValue: 16,
    slot: 'boots',
    modifiers: { dexterity: 1 },
  },
  workBracers: {
    id: 'workBracers',
    name: 'Braceletes de trabalho',
    description: 'Braceletes simples para proteger os antebraços.',
    category: 'equipment',
    icon: '🧤',
    maxStack: 1,
    sellValue: 14,
    slot: 'bracelets',
    modifiers: { strength: 1 },
  },
  smithingGloves: {
    id: 'smithingGloves',
    name: 'Luvas de ferreiro',
    description: 'Luvas reforçadas para trabalhos na ferraria.',
    category: 'equipment',
    icon: '🧤',
    maxStack: 1,
    sellValue: 22,
    slot: 'hands',
    modifiers: { strength: 1 },
  },
  knowledgeBook: {
    id: 'knowledgeBook',
    name: 'Livro de conhecimentos',
    description: 'O conteúdo e os efeitos de estudo ainda não estão definidos.',
    category: 'knowledge',
    icon: '📖',
    maxStack: 1,
    sellValue: 2,
  },
}

export const EQUIPMENT_SLOTS: readonly EquipmentSlot[] = [
  'helmet',
  'upperArmor',
  'lowerArmor',
  'boots',
  'bracelets',
  'hands',
]

export const EQUIPMENT_SLOT_LABELS: Record<EquipmentSlot, string> = {
  helmet: 'Capacete',
  upperArmor: 'Armadura superior',
  lowerArmor: 'Armadura inferior',
  boots: 'Botas',
  bracelets: 'Braceletes',
  hands: 'Mãos',
}

export const PROVISIONAL_GAMEPLAY_CONFIG = {
  status: 'Valores temporários de protótipo; não são decisões de design aprovadas.',
  inventoryCapacity: 24,
  discardQuantity: 1,
  discardRequiresConfirmation: true,
  tradeQuantity: 1,
  tradeRequiresSellConfirmation: true,
  startingCurrency: 120,
  marketAccess: 'Acesso temporário pelo quadro de comércio da propriedade; local definitivo pendente.',
  startingItems: [
    { itemId: 'fieldAxe', quantity: 1 },
    { itemId: 'stonePickaxe', quantity: 1 },
    { itemId: 'wood', quantity: 2 },
    { itemId: 'stone', quantity: 1 },
    { itemId: 'fiber', quantity: 1 },
  ] satisfies Array<{ itemId: ItemId; quantity: number }>,
  resourceYield: {
    tree: { itemId: 'wood', quantity: 2 },
    bush: { itemId: 'fiber', quantity: 2 },
    rock: { itemId: 'stone', quantity: 2 },
  } satisfies Record<string, { itemId: ItemId; quantity: number }>,
  forgeRestorationCost: { wood: 6, stone: 4, fiber: 2 } satisfies Partial<
    Record<ItemId, number>
  >,
  shopOffers: [
    { itemId: 'reinforcedCap', price: 60 },
    { itemId: 'patchedTunic', price: 100 },
    { itemId: 'reinforcedTrousers', price: 75 },
    { itemId: 'travelBoots', price: 55 },
    { itemId: 'workBracers', price: 45 },
    { itemId: 'smithingGloves', price: 80 },
    { itemId: 'knowledgeBook', price: 5 },
  ] satisfies ShopOffer[],
  recipes: [
    {
      id: 'reinforced-cap',
      name: 'Capacete reforçado',
      output: 'reinforcedCap',
      ingredients: { wood: 2, fiber: 2, stone: 1 },
    },
    {
      id: 'patched-tunic',
      name: 'Armadura superior remendada',
      output: 'patchedTunic',
      ingredients: { wood: 2, fiber: 3, stone: 1 },
    },
    {
      id: 'reinforced-trousers',
      name: 'Armadura inferior reforçada',
      output: 'reinforcedTrousers',
      ingredients: { wood: 1, fiber: 3, stone: 1 },
    },
    {
      id: 'travel-boots',
      name: 'Botas de viagem',
      output: 'travelBoots',
      ingredients: { wood: 1, fiber: 2, stone: 1 },
    },
    {
      id: 'work-bracers',
      name: 'Braceletes de trabalho',
      output: 'workBracers',
      ingredients: { wood: 1, fiber: 2, stone: 1 },
    },
    {
      id: 'smithing-gloves',
      name: 'Luvas de ferreiro',
      output: 'smithingGloves',
      ingredients: { wood: 1, fiber: 2, stone: 2 },
    },
  ] satisfies RecipeDefinition[],
} as const
