export type Point = { x: number; y: number };

export function pointerVelocity(previous: Point, current: Point, elapsedMs: number): Point {
  const elapsed = Math.max(1, elapsedMs);
  return {
    x: (current.x - previous.x) / elapsed * 16.667,
    y: (current.y - previous.y) / elapsed * 16.667,
  };
}

export function speed(velocity: Point) {
  return Math.hypot(velocity.x, velocity.y);
}

export function velocityRotation(velocity: Point, limit = 8) {
  return Math.max(-limit, Math.min(limit, velocity.x * 0.04));
}

export function velocitySquash(velocity: Point) {
  const amount = Math.min(0.08, speed(velocity) * 0.0009);
  return {
    x: 1 + amount,
    y: 1 - amount * 0.625,
  };
}
