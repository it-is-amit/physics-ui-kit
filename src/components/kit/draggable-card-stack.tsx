"use client";

import { motion, type PanInfo } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type CardStackDirection = "left" | "right";

export type CardStackItem = {
  id: string;
  content: ReactNode;
};

export type DraggableCardStackProps = {
  /** Cards are ordered top-first. */
  items: CardStackItem[];
  /** Called when a card crosses the distance or velocity threshold. */
  onSwipe?: (id: string, direction: CardStackDirection) => void;
  /** Horizontal distance, in pixels, needed to dismiss a card. */
  threshold?: number;
  /** Spring values for the return animation. */
  physics?: { stiffness?: number; damping?: number };
  className?: string;
};

function directionFor(
  distance: number,
  velocity: number,
  threshold: number,
): CardStackDirection | null {
  if (Math.abs(distance) < threshold && Math.abs(velocity) < 500) return null;
  return distance + velocity >= 0 ? "right" : "left";
}

export { directionFor };

/** A touch-friendly, keyboard-operable stack of cards with a fling gesture. */
export function DraggableCardStack({
  items,
  onSwipe,
  threshold = 120,
  physics = {},
  className,
}: DraggableCardStackProps) {
  const reducedMotion = useReducedMotion();
  const [deck, setDeck] = useState(items);
  const [history, setHistory] = useState<CardStackItem[]>([]);
  const latestItems = useRef(items);
  const stiffness = physics.stiffness ?? 360;
  const damping = physics.damping ?? 28;

  useEffect(() => {
    if (latestItems.current !== items && items.length > deck.length + history.length) {
      setDeck(items);
      setHistory([]);
      latestItems.current = items;
    }
  }, [deck.length, history.length, items]);

  const swipe = useCallback(
    (direction: CardStackDirection) => {
      setDeck((current) => {
        const [top, ...rest] = current;
        if (!top) return current;
        setHistory((previous) => [...previous, top]);
        onSwipe?.(top.id, direction);
        return rest;
      });
    },
    [onSwipe],
  );

  const undo = useCallback(() => {
    setHistory((current) => {
      const last = current.at(-1);
      if (!last) return current;
      setDeck((previous) => [last, ...previous]);
      return current.slice(0, -1);
    });
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      swipe("left");
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      swipe("right");
    }
  }

  const top = deck[0];

  return (
    <section
      aria-label="Draggable card stack"
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn(
        "flex min-h-[390px] flex-col items-center justify-between gap-5 outline-none",
        className,
      )}
    >
      <div className="relative h-[285px] w-full max-w-[360px]">
        {deck.slice(0, 3).map((card, index) => {
          const isTop = index === 0;
          const depth = Math.min(index, 2);
          return (
            <motion.div
              key={card.id}
              drag={isTop && !reducedMotion ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.8}
              onDragEnd={(_event, info: PanInfo) => {
                const direction = directionFor(info.offset.x, info.velocity.x, threshold);
                if (direction) swipe(direction);
              }}
              animate={{
                scale: 1 - depth * 0.06,
                y: depth * 14,
                rotate: isTop ? 0 : depth % 2 ? 3 : -3,
                opacity: 1 - depth * 0.12,
              }}
              transition={{ type: "spring", stiffness, damping }}
              className={cn(
                "absolute inset-x-0 top-0 flex min-h-[260px] touch-none select-none items-center justify-center rounded-[24px] border-2 border-ink bg-surface p-6 text-center shadow-[5px_5px_0_var(--ink)]",
                isTop ? "z-10 cursor-grab active:cursor-grabbing" : "pointer-events-none",
              )}
              style={{ zIndex: 10 - index }}
            >
              <div className="w-full">{card.content}</div>
            </motion.div>
          );
        })}
        {!top ? (
          <div className="absolute inset-0 flex items-center justify-center rounded-[24px] border-2 border-dashed border-ink/25 text-sm font-semibold text-muted">
            The stack is empty.
          </div>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => swipe("left")}
          disabled={!top}
          className="hard-button min-h-11 bg-peach px-4 text-sm font-bold"
        >
          Dismiss
        </button>
        <button
          type="button"
          onClick={() => swipe("right")}
          disabled={!top}
          className="hard-button min-h-11 bg-lime px-4 text-sm font-bold"
        >
          Keep
        </button>
        <button
          type="button"
          onClick={undo}
          disabled={history.length === 0}
          className="min-h-11 rounded-full border-2 border-ink/25 px-4 text-sm font-bold text-muted transition-colors hover:border-ink hover:text-ink"
        >
          Undo
        </button>
      </div>
      <p className="text-center text-xs font-semibold text-muted">
        Focus the stack, then use ← or →.
      </p>
    </section>
  );
}
