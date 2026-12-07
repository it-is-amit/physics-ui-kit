/** iOS-style resistance that keeps a dragged surface attached to its limit. */
export function rubberband(distance: number, dimension: number, constant = 0.55) {
  if (dimension <= 0 || distance === 0) return 0;
  const sign = Math.sign(distance);
  const overshoot = Math.abs(distance);
  return sign * ((overshoot * constant * dimension) / (dimension + constant * overshoot));
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function nearestIndex(values: number[], value: number) {
  return values.reduce(
    (closest, candidate, index) =>
      Math.abs(candidate - value) < Math.abs(values[closest] - value) ? index : closest,
    0,
  );
}
