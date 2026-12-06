import { describe, expect, it } from 'vitest'
import { findClosestInteraction } from './worldInteractions'

const targets = [
  { id: 'far', title: 'Árvore distante', action: 'E · Coletar', x: 90, y: 0 },
  { id: 'near', title: 'Arbusto próximo', action: 'E · Coletar', x: 25, y: 0 },
]

describe('findClosestInteraction', () => {
  it('selects only the nearest target within range', () => {
    expect(findClosestInteraction(0, 0, targets, 50)?.id).toBe('near')
    expect(findClosestInteraction(0, 0, targets, 20)).toBeNull()
  })

  it('accepts a target exactly at the interaction range', () => {
    expect(findClosestInteraction(0, 0, targets, 25)?.id).toBe('near')
  })

  it('rejects invalid interaction ranges', () => {
    expect(() => findClosestInteraction(0, 0, targets, -1)).toThrow(RangeError)
  })
})
