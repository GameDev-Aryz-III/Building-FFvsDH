export type MovementAxes = {
  horizontal: number
  vertical: number
}

const MOVEMENT_KEYS = new Set([
  'w',
  'a',
  's',
  'd',
  'arrowup',
  'arrowleft',
  'arrowdown',
  'arrowright',
])

export class KeyboardMovementInput {
  private readonly pressedKeys = new Set<string>()

  setKey(key: string, isPressed: boolean, enabled: boolean): void {
    const normalizedKey = key.toLowerCase()
    if (!MOVEMENT_KEYS.has(normalizedKey)) return

    if (!enabled || !isPressed) {
      this.pressedKeys.delete(normalizedKey)
    } else {
      this.pressedKeys.add(normalizedKey)
    }
  }

  clear(): void {
    this.pressedKeys.clear()
  }

  getAxes(): MovementAxes {
    return {
      horizontal:
        Number(this.pressedKeys.has('d') || this.pressedKeys.has('arrowright')) -
        Number(this.pressedKeys.has('a') || this.pressedKeys.has('arrowleft')),
      vertical:
        Number(this.pressedKeys.has('s') || this.pressedKeys.has('arrowdown')) -
        Number(this.pressedKeys.has('w') || this.pressedKeys.has('arrowup')),
    }
  }
}
