export type PlayerDirection =
  | 'front'
  | 'front-left'
  | 'front-right'
  | 'left'
  | 'right'
  | 'back'
  | 'back-left'
  | 'back-right'

export type PlayerMovement = {
  velocity: {
    x: number
    y: number
  }
  facing: PlayerDirection | null
}

export function calculatePlayerMovement(
  horizontal: number,
  vertical: number,
  speed: number,
): PlayerMovement {
  const magnitude = Math.hypot(horizontal, vertical)
  if (magnitude === 0) {
    return {
      velocity: { x: 0, y: 0 },
      facing: null,
    }
  }

  return {
    velocity: {
      x: (horizontal / magnitude) * speed,
      y: (vertical / magnitude) * speed,
    },
    facing: getPlayerFacingDirection(horizontal, vertical),
  }
}

export function getPlayerFacingDirection(
  horizontal: number,
  vertical: number,
): PlayerDirection {
  if (vertical > 0) {
    return horizontal < 0
      ? 'front-left'
      : horizontal > 0
        ? 'front-right'
        : 'front'
  }
  if (vertical < 0) {
    return horizontal < 0
      ? 'back-left'
      : horizontal > 0
        ? 'back-right'
        : 'back'
  }
  return horizontal < 0 ? 'left' : 'right'
}
