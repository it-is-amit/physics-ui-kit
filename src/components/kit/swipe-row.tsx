"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { MoreHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { rubberband, springTransition, type SpringPhysics } from "@/lib/motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type SwipeActionTone = "neutral" | "danger" | "accent";

export type SwipeAction = {
  label: string;
  icon?: ReactNode;
  tone?: SwipeActionTone;
  onAction: () => void;
};

export type SwipeRowProps = {
  actions: SwipeAction[];
  children: ReactNode;
  onCommit?: () => void;
  commitThreshold?: number;
  physics?: SpringPhysics;
  className?: string;
};

/** An email/list row that reveals real actions while preserving keyboard access. */
export function SwipeRow({
  actions,
  children,
  onCommit,
  commitThreshold = 0.7,
  physics = "natural",
  className,
}: SwipeRowProps) {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [actionWidth, setActionWidth] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const actionRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const x = useSpring(rawX, resolveSpringForRow(physics));
  const width = actionWidth || actions.length * 88;
  const squashX = useTransform(x, [-width, 0, 24], [1.035, 1, 0.985]);
  const squashY = useTransform(x, [-width, 0, 24], [0.965, 1, 1.015]);
  const dragRotate = useTransform(x, [-width, 0, 24], [-1.2, 0, 0.8]);

  useEffect(() => {
    if (!actionRef.current) return;
    const update = () => setActionWidth(actionRef.current?.getBoundingClientRect().width ?? 0);
    update();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(actionRef.current);
    return () => observer?.disconnect();
  }, [actions.length]);

  function snap(nextOpen: boolean) {
    setOpen(nextOpen);
    rawX.set(nextOpen ? -width : 0);
  }

  function commit() {
    rawX.set(-Math.max(width, window.innerWidth));
    onCommit?.();
    setAnnouncement("Item deleted");
  }

  function handleDragEnd(info: { offset: { x: number }; velocity: { x: number } }) {
    const leftDistance = Math.max(0, -info.offset.x);
    const resistedDistance = leftDistance > width ? width + rubberband(leftDistance - width, width) : leftDistance;
    const fast = info.velocity.x < -500;
    if (resistedDistance >= width * commitThreshold && info.offset.x < 0) {
      commit();
      return;
    }
    snap(fast || info.offset.x < -width * 0.35);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Delete") {
      event.preventDefault();
      commit();
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      snap(!open);
    }
  }

  const handleAction = (action: SwipeAction) => {
    action.onAction();
    snap(false);
    setAnnouncement(`${action.label} completed`);
  };

  return (
    <div
      className={cn("swipe-row", className)}
      tabIndex={0}
      role="group"
      aria-label="Swipeable list item"
      onKeyDown={onKeyDown}
    >
      <div ref={actionRef} className="swipe-row__actions" aria-hidden={!open}>
        {actions.map((action) => (
          <button
            type="button"
            key={action.label}
            className={cn("swipe-row__action", `swipe-row__action--${action.tone ?? "neutral"}`)}
            onClick={() => handleAction(action)}
            tabIndex={open ? 0 : -1}
          >
            {action.icon}
            <span>{action.label}</span>
          </button>
        ))}
      </div>
      <motion.div
        drag={reducedMotion ? false : "x"}
        dragConstraints={{ left: -width, right: 0 }}
        dragElastic={0.12}
        style={{ x: reducedMotion ? undefined : x, scaleX: reducedMotion ? undefined : squashX, scaleY: reducedMotion ? undefined : squashY, rotate: reducedMotion ? undefined : dragRotate }}
        animate={reducedMotion ? { opacity: 1 } : { opacity: 1 }}
        transition={springTransition(physics, "natural")}
        onDragEnd={(_event, info) => handleDragEnd(info)}
        className="swipe-row__surface"
      >
        <div className="swipe-row__content">{children}</div>
        <button type="button" className="swipe-row__menu" aria-label={open ? "Hide row actions" : "Show row actions"} onClick={() => snap(!open)}>
          <MoreHorizontal aria-hidden="true" size={18} />
        </button>
      </motion.div>
      <AnimatePresence>
        {announcement ? (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="sr-only" aria-live="polite">
            {announcement}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function resolveSpringForRow(physics: SpringPhysics) {
  const config = typeof physics === "object" ? physics : undefined;
  return {
    stiffness: config?.stiffness ?? (physics === "playful" ? 260 : 220),
    damping: config?.damping ?? 24,
    mass: config?.mass ?? 1,
  };
}
