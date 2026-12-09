"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useDragControls, useMotionValue, useSpring, useTransform, type PanInfo } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useMemo, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { clamp, nearestIndex, rubberband, type SpringPhysics, springTransition } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type SnapPoint = string | number;

export type SnapSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  snapPoints?: SnapPoint[];
  defaultSnap?: number | SnapPoint;
  side?: "bottom" | "right";
  dismissible?: boolean;
  physics?: SpringPhysics;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

function pointToPixels(point: SnapPoint, dimension: number) {
  if (typeof point === "number") return point;
  if (point.endsWith("%")) return (Number.parseFloat(point) / 100) * dimension;
  return Number.parseFloat(point);
}

function defaultIndex(points: SnapPoint[], value: number | SnapPoint | undefined) {
  if (typeof value === "number") return clamp(value, 0, points.length - 1);
  if (value !== undefined) {
    const index = points.findIndex((point) => point === value);
    if (index >= 0) return index;
  }
  return Math.max(0, points.length - 2);
}

/** A responsive bottom sheet or right drawer with velocity-aware snapping. */
export function SnapSheet({
  open,
  onOpenChange,
  snapPoints = ["30%", "60%", "100%"],
  defaultSnap,
  side = "bottom",
  dismissible = true,
  physics = "natural",
  title,
  description,
  children,
  className,
}: SnapSheetProps) {
  const reducedMotion = useReducedMotion();
  const dragControls = useDragControls();
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [snapIndex, setSnapIndex] = useState(() => defaultIndex(snapPoints, defaultSnap));
  const [present, setPresent] = useState(open);
  const [closing, setClosing] = useState(false);
  const dragAmount = useMotionValue(0);
  const shapeX = useSpring(useTransform(dragAmount, [-1, 0, 1], side === "bottom" ? [1.02, 1, 1.02] : [0.985, 1, 1.015]), { stiffness: 520, damping: 25, mass: 0.8, restDelta: 0.001, restSpeed: 0.001 });
  const shapeY = useSpring(useTransform(dragAmount, [-1, 0, 1], side === "bottom" ? [0.985, 1, 0.985] : [1.015, 1, 0.985]), { stiffness: 520, damping: 25, mass: 0.8, restDelta: 0.001, restSpeed: 0.001 });
  const points = useMemo(
    () => snapPoints.map((point) => pointToPixels(point, side === "bottom" ? viewport.height || 720 : viewport.width || 1024)),
    [side, snapPoints, viewport.height, viewport.width],
  );
  const activeSnapIndex = clamp(snapIndex, 0, Math.max(0, points.length - 1));
  const currentPoint = points[activeSnapIndex] ?? points[0] ?? 0;
  const offset = side === "bottom" ? Math.max(0, (viewport.height || 720) - currentPoint) : Math.max(0, (viewport.width || 1024) - currentPoint);

  useEffect(() => {
    const update = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    // This effect mirrors controlled dialog state into the exit-presence state.
    if (open) {
      setPresent(true);
      setClosing(false);
    } else if (present) {
      setClosing(true);
    }
  }, [open, present]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function requestClose() {
    if (!dismissible) return;
    setClosing(true);
    onOpenChange(false);
  }

  function finishExit() {
    if (!closing) return;
    setPresent(false);
    setClosing(false);
  }

  function settleFromDrag(info: PanInfo) {
    const movement = side === "bottom" ? info.offset.y : info.offset.x;
    const releaseVelocity = side === "bottom" ? info.velocity.y : info.velocity.x;
    if (movement > 130 || (releaseVelocity > 650 && movement > 24)) {
      requestClose();
      return;
    }
    const currentPixels = points[activeSnapIndex] ?? 0;
    const minPoint = points[0] ?? 0;
    const maxPoint = points[points.length - 1] ?? currentPixels;
    const projectedRaw = currentPixels - movement - releaseVelocity * 0.18;
    const projected = clamp(projectedRaw, minPoint, maxPoint) + rubberband(projectedRaw < minPoint ? projectedRaw - minPoint : projectedRaw > maxPoint ? projectedRaw - maxPoint : 0, Math.max(1, maxPoint - minPoint));
    let next = nearestIndex(points, projected);
    if (Math.abs(releaseVelocity) > 500) next = activeSnapIndex + (releaseVelocity < 0 ? 1 : -1);
    setSnapIndex(clamp(next, 0, points.length - 1));
  }

  return (
    <Dialog.Root
      open={open || present}
      onOpenChange={(nextOpen) => (nextOpen ? onOpenChange(true) : requestClose())}
    >
      <Dialog.Portal forceMount>
        <AnimatePresence initial={false}>
          {present ? (
            <>
              <Dialog.Overlay forceMount asChild>
                <motion.div
                  key="sheet-backdrop"
                  className="snap-sheet__backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: closing ? 0 : Math.min(0.65, 0.3 + (activeSnapIndex / Math.max(1, points.length - 1)) * 0.35) }}
                  exit={{ opacity: 0 }}
                  transition={reducedMotion ? { duration: 0.01 } : springTransition("natural")}
                />
              </Dialog.Overlay>
              <Dialog.Content forceMount asChild>
                <motion.div
                  key="sheet-content"
                  drag={reducedMotion ? false : side === "bottom" ? "y" : "x"}
                  dragControls={dragControls}
                  dragListener={false}
                  dragConstraints={side === "bottom" ? { top: 0, bottom: 0 } : { left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDrag={(_event, info) => {
                    if (!reducedMotion) {
                      const movement = side === "bottom" ? info.offset.y : info.offset.x;
                      dragAmount.set(Math.max(-1, Math.min(1, movement / 140)));
                    }
                  }}
                  onDragEnd={(_event, info) => {
                    dragAmount.set(0);
                    settleFromDrag(info);
                  }}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, [side === "bottom" ? "y" : "x"]: offset + 80 }}
                  animate={reducedMotion ? { opacity: closing ? 0 : 1 } : { opacity: closing ? 0 : 1, [side === "bottom" ? "y" : "x"]: closing ? offset + 90 : offset }}
                  transition={reducedMotion ? { duration: 0.01 } : springTransition(physics, "natural")}
                  onAnimationComplete={finishExit}
                  style={{ scaleX: reducedMotion ? undefined : shapeX, scaleY: reducedMotion ? undefined : shapeY, "--sheet-size": `${currentPoint}px` } as CSSProperties}
                  className={cn("snap-sheet", `snap-sheet--${side}`, className)}
                >
                  <div
                    className="snap-sheet__handle-area"
                    onPointerDown={(event: PointerEvent<HTMLDivElement>) => {
                      if (!reducedMotion) dragControls.start(event);
                    }}
                  >
                    <span className="snap-sheet__handle" />
                    <div className="snap-sheet__header">
                      <div>
                        <Dialog.Title className="snap-sheet__title">{title}</Dialog.Title>
                        {description ? <Dialog.Description className="snap-sheet__description">{description}</Dialog.Description> : null}
                      </div>
                      <Dialog.Close asChild>
                        <button type="button" className="snap-sheet__close" aria-label="Close sheet">
                          <X aria-hidden="true" size={18} />
                        </button>
                      </Dialog.Close>
                    </div>
                  </div>
                  <div className="snap-sheet__content">{children}</div>
                </motion.div>
              </Dialog.Content>
            </>
          ) : null}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
