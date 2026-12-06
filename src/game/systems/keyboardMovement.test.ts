import { describe, expect, it } from 'vitest'
import { KeyboardMovementInput } from './keyboardMovement'

describe('KeyboardMovementInput', () => {
  it('maps WASD and arrow keys to movement axes', () => {
    const input = new KeyboardMovementInput()
    input.setKey('a', true, true)
    input.setKey('ArrowDown', true, true)
    expect(input.getAxes()).toEqual({ horizontal: -1, vertical: 1 })
  })

  it('cancels opposing keys and releases keys on interface priority', () => {
    const input = new KeyboardMovementInput()
    input.setKey('a', true, true)
    input.setKey('d', true, true)
    expect(input.getAxes()).toEqual({ horizontal: 0, vertical: 0 })

    input.setKey('a', true, false)
    expect(input.getAxes()).toEqual({ horizontal: 1, vertical: 0 })
  })

  it('clears held keys when focus or panel state changes', () => {
    const input = new KeyboardMovementInput()
    input.setKey('w', true, true)
    input.clear()
    expect(input.getAxes()).toEqual({ horizontal: 0, vertical: 0 })
  })
})
