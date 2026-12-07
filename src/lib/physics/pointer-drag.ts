import type { Body, Constraint } from "matter-js";

export type PointerPosition = { x: number; y: number };

type ConstraintFactory = {
  create: (options: {
    bodyA: Body;
    pointB: PointerPosition;
    stiffness: number;
    damping: number;
    length: number;
  }) => Constraint;
};

/** A small pointer constraint that never installs Matter.Mouse or captures page scrolling. */
export function createPointerDrag(
  constraintFactory: ConstraintFactory,
  body: Body,
  position: PointerPosition,
  stiffness = 0.22,
): Constraint {
  return constraintFactory.create({
    bodyA: body,
    pointB: position,
    stiffness,
    damping: 0.12,
    length: 0,
  });
}

export function updatePointerDrag(constraint: Constraint, position: PointerPosition) {
  constraint.pointB = position;
}
