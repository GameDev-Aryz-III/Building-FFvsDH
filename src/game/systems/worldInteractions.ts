export type WorldInteractionTarget = {
  id: string
  title: string
  action: string
  x: number
  y: number
}

export function findClosestInteraction<T extends WorldInteractionTarget>(
  playerX: number,
  playerY: number,
  targets: readonly T[],
  range: number,
): T | null {
  if (!Number.isFinite(range) || range < 0) {
    throw new RangeError('O alcance de interação deve ser um número não negativo.')
  }

  let closest: T | null = null
  let closestDistance = range

  for (const target of targets) {
    const distance = Math.hypot(target.x - playerX, target.y - playerY)
    if (distance <= closestDistance) {
      closest = target
      closestDistance = distance
    }
  }

  return closest
}
