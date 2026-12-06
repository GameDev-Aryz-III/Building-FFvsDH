import { describe, expect, it } from 'vitest'
import {
  calculatePlayerMovement,
  getPlayerFacingDirection,
} from './playerMovement'

describe('calculatePlayerMovement', () => {
  it('returns zero velocity and no facing when there is no input', () => {
    expect(calculatePlayerMovement(0, 0, 190)).toEqual({
      velocity: { x: 0, y: 0 },
      facing: null,
    })
  })

  it('preserves the configured speed for cardinal movement', () => {
    expect(calculatePlayerMovement(0, 1, 190).velocity).toEqual({
      x: 0,
      y: 190,
    })
  })

  it('normalizes diagonal movement to the configured speed', () => {
    const { velocity } = calculatePlayerMovement(1, 1, 190)

    expect(Math.hypot(velocity.x, velocity.y)).toBeCloseTo(190)
  })
})

describe('getPlayerFacingDirection', () => {
  it.each([
    [0, 1, 'front'],
    [-1, 1, 'front-left'],
    [1, 1, 'front-right'],
    [-1, 0, 'left'],
    [1, 0, 'right'],
    [0, -1, 'back'],
    [-1, -1, 'back-left'],
    [1, -1, 'back-right'],
  ] as const)(
    'maps input (%i, %i) to %s',
    (horizontal, vertical, expectedDirection) => {
      expect(getPlayerFacingDirection(horizontal, vertical)).toBe(
        expectedDirection,
      )
    },
  )
})
