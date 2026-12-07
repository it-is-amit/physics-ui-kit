"use client";

import { useCallback, useEffect, useMemo, useRef, type PointerEvent } from "react";
import { cn } from "@/lib/cn";
import { usePhysicsWorld } from "@/lib/physics/use-physics-world";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type FallingTag = string | { label: string; color?: string };

export type FallingTagsProps = {
  items: FallingTag[];
  height?: number;
  onTagClick?: (label: string) => void;
  physics?: Parameters<typeof usePhysicsWorld>[0];
  className?: string;
};

const palette = ["var(--lime)", "var(--lilac)", "var(--sky)", "var(--peach)"];

/** A Matter-powered pile of draggable pills with a static chip fallback. */
export function FallingTags({
  items,
  height = 280,
  onTagClick,
  physics,
  className,
}: FallingTagsProps) {
  const reducedMotion = useReducedMotion();
  const world = usePhysicsWorld(physics);
  const { containerRef, register, startDrag, moveDrag, endDrag } = world;
  const tags = useMemo(
    () =>
      items.map((item, index) => ({
        id: `${typeof item === "string" ? item : item.label}-${index}`,
        label: typeof item === "string" ? item : item.label,
        color:
          typeof item === "string"
            ? palette[index % palette.length]
            : (item.color ?? palette[index % palette.length]),
      })),
    [items],
  );
  const elementRefs = useRef(new Map<string, HTMLElement>());
  const cleanupRefs = useRef(new Map<string, () => void>());
  const dragId = useRef<string | null>(null);
  const moved = useRef(false);

  const registerElement = useCallback(
    (id: string, element: HTMLElement | null, index: number) => {
      cleanupRefs.current.get(id)?.();
      cleanupRefs.current.delete(id);
      if (!element) {
        elementRefs.current.delete(id);
        return;
      }
      elementRefs.current.set(id, element);
      if (reducedMotion) return;
      const width = containerRef.current?.clientWidth ?? 320;
      cleanupRefs.current.set(
        id,
        register(element, {
          x: Math.max(30, ((index + 1) / (tags.length + 1)) * width),
          y: -40 - index * 12,
        }),
      );
    },
    [containerRef, reducedMotion, register, tags.length],
  );

  useEffect(() => {
    if (reducedMotion) {
      cleanupRefs.current.forEach((cleanup) => cleanup());
      cleanupRefs.current.clear();
      return;
    }
    elementRefs.current.forEach((element, id) => {
      if (!cleanupRefs.current.has(id)) {
        const index = tags.findIndex((tag) => tag.id === id);
        if (index >= 0) registerElement(id, element, index);
      }
    });
  }, [reducedMotion, registerElement, tags]);

  function pointerPosition(event: PointerEvent<HTMLElement>) {
    const rect = containerRef.current?.getBoundingClientRect();
    return rect
      ? { x: event.clientX - rect.left, y: event.clientY - rect.top }
      : { x: event.clientX, y: event.clientY };
  }

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Falling tags playground"
      style={{ height }}
      className={cn(
        "paper-grid relative overflow-hidden rounded-[24px] border-2 border-ink bg-surface p-4",
        reducedMotion && "flex flex-wrap content-start gap-3 overflow-auto",
        className,
      )}
    >
      {tags.map((tag, index) => (
        <button
          key={tag.id}
          ref={(element) => registerElement(tag.id, element, index)}
          type="button"
          onClick={() => {
            if (!moved.current) onTagClick?.(tag.label);
            moved.current = false;
          }}
          onPointerDown={(event) => {
            if (reducedMotion) return;
            moved.current = false;
            event.currentTarget.setPointerCapture(event.pointerId);
            const point = pointerPosition(event);
            if (startDrag(event.currentTarget, point)) dragId.current = tag.id;
          }}
          onPointerMove={(event) => {
            if (dragId.current !== tag.id) return;
            moved.current = true;
            moveDrag(pointerPosition(event));
          }}
          onPointerUp={(event) => {
            if (dragId.current === tag.id) {
              const velocity = { x: event.movementX * 0.35, y: event.movementY * 0.35 };
              endDrag(velocity);
              dragId.current = null;
            }
          }}
          onPointerCancel={() => {
            if (dragId.current === tag.id) {
              endDrag();
              dragId.current = null;
            }
          }}
          style={{ backgroundColor: tag.color, touchAction: reducedMotion ? "auto" : "none" }}
          className={cn(
            "inline-flex min-h-11 items-center rounded-full border-2 border-ink px-4 text-sm font-black shadow-[3px_3px_0_var(--ink)] outline-none transition-colors hover:bg-surface focus-visible:ring-2 focus-visible:ring-accent",
            reducedMotion ? "relative" : "absolute left-0 top-0 cursor-grab active:cursor-grabbing",
          )}
        >
          {tag.label}
        </button>
      ))}
    </div>
  );
}
