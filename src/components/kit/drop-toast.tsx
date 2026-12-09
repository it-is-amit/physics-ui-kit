"use client";

import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from "motion/react";
import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { springTransition, type SpringPhysics } from "@/lib/motion/springs";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type ToastPosition = "top-center" | "top-right" | "bottom-center" | "bottom-right";
export type ToastTone = "info" | "success" | "error";

export type ToastAction = {
  label: string;
  onClick: () => void;
};

export type DropToastOptions = {
  id?: string;
  description?: string;
  duration?: number;
  action?: ToastAction;
  dismissible?: boolean;
  physics?: SpringPhysics;
};

type ToastItem = Omit<DropToastOptions, "id" | "duration"> & {
  id: string;
  message: string;
  tone: ToastTone;
  duration: number;
};

export type ToastUpdate = Partial<Omit<ToastItem, "id">>;

type ToastEvent =
  | { type: "add"; item: ToastItem }
  | { type: "update"; id: string; patch: ToastUpdate }
  | { type: "dismiss"; id?: string };

const listeners = new Set<(event: ToastEvent) => void>();
let sequence = 0;

function nextId() {
  sequence += 1;
  return `toast-${sequence}`;
}

function createItem(message: string, tone: ToastTone, options: DropToastOptions = {}): ToastItem {
  return {
    ...options,
    id: options.id ?? nextId(),
    message,
    tone,
    duration: options.duration ?? 5000,
    dismissible: options.dismissible ?? true,
  };
}

function emit(event: ToastEvent) {
  listeners.forEach((listener) => listener(event));
}

function show(message: string, tone: ToastTone, options?: DropToastOptions) {
  const item = createItem(message, tone, options);
  emit({ type: "add", item });
  return item.id;
}

export type ToastPromiseOptions<T> = {
  loading: string;
  success: string | ((value: T) => string);
  error: string | ((error: unknown) => string);
} & Omit<DropToastOptions, "id">;

export type ToastApi = {
  (message: string, options?: DropToastOptions): string;
  success: (message: string, options?: DropToastOptions) => string;
  error: (message: string, options?: DropToastOptions) => string;
  info: (message: string, options?: DropToastOptions) => string;
  loading: (message: string, options?: DropToastOptions) => string;
  update: (id: string, patch: ToastUpdate) => void;
  dismiss: (id?: string) => void;
  promise: <T>(promise: Promise<T>, options: ToastPromiseOptions<T>) => Promise<T>;
};

/** Global event-backed toast API. Mount one Toaster near the app root. */
export const toast = Object.assign(
  (message: string, options?: DropToastOptions) => show(message, "info", options),
  {
    success: (message: string, options?: DropToastOptions) => show(message, "success", options),
    error: (message: string, options?: DropToastOptions) => show(message, "error", options),
    info: (message: string, options?: DropToastOptions) => show(message, "info", options),
    loading: (message: string, options?: DropToastOptions) => show(message, "info", { ...options, duration: Infinity }),
    update: (id: string, patch: ToastUpdate) => emit({ type: "update", id, patch }),
    dismiss: (id?: string) => emit({ type: "dismiss", id }),
    promise: async <T,>(promise: Promise<T>, options: ToastPromiseOptions<T>) => {
      const id = show(options.loading, "info", { description: options.description, physics: options.physics, action: options.action, dismissible: options.dismissible, duration: Infinity });
      try {
        const value = await promise;
        emit({ type: "update", id, patch: { message: typeof options.success === "function" ? options.success(value) : options.success, tone: "success", duration: options.duration ?? 5000 } });
        return value;
      } catch (error) {
        emit({ type: "update", id, patch: { message: typeof options.error === "function" ? options.error(error) : options.error, tone: "error", duration: options.duration ?? 6000 } });
        throw error;
      }
    },
  } satisfies Omit<ToastApi, keyof Function>,
) as ToastApi;

const positionClasses: Record<ToastPosition, string> = {
  "top-center": "toast-viewport--top-center",
  "top-right": "toast-viewport--top-right",
  "bottom-center": "toast-viewport--bottom-center",
  "bottom-right": "toast-viewport--bottom-right",
};

type ToastCardProps = {
  item: ToastItem;
  index: number;
  expanded: boolean;
  position: ToastPosition;
  reducedMotion: boolean;
  onDismiss: (id: string) => void;
};

function ToastCard({ item, index, expanded, position, reducedMotion, onDismiss }: ToastCardProps) {
  const [paused, setPaused] = useState(false);
  const [remaining, setRemaining] = useState(item.duration);
  const dragX = useMotionValue(0);
  const squashX = useTransform(dragX, [-180, 0, 180], [1.04, 1, 1.04]);
  const squashY = useTransform(dragX, [-180, 0, 180], [0.96, 1, 0.96]);
  const dragRotate = useTransform(dragX, [-180, 0, 180], [-2.5, 0, 2.5]);
  const lastTick = useRef(0);
  const isFiniteDuration = Number.isFinite(item.duration) && item.duration > 0;
  const entrance = position.startsWith("bottom") ? 90 : -90;
  const stackDirection = position.startsWith("bottom") ? -1 : 1;

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setRemaining(item.duration);
  }, [item.duration, item.id]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!isFiniteDuration) return;
    lastTick.current = performance.now();
    const interval = window.setInterval(() => {
      if (paused) {
        lastTick.current = performance.now();
        return;
      }
      const now = performance.now();
      const elapsed = now - lastTick.current;
      lastTick.current = now;
      setRemaining((current) => {
        const next = Math.max(0, current - elapsed);
        if (next === 0) onDismiss(item.id);
        return next;
      });
    }, 50);
    return () => window.clearInterval(interval);
  }, [isFiniteDuration, item.id, onDismiss, paused]);


  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const distance = Math.max(Math.abs(info.offset.x), Math.abs(info.offset.y));
    const velocity = Math.max(Math.abs(info.velocity.x), Math.abs(info.velocity.y));
    if (distance > 72 || velocity > 500) onDismiss(item.id);
  };

  return (
    <motion.article
      layout
      drag={reducedMotion ? false : "x"}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: entrance, rotate: stackDirection * -1.2, scale: 0.97 }}
      animate={
        reducedMotion
          ? { opacity: 1 }
          : {
              opacity: expanded ? 1 : Math.max(0.52, 1 - index * 0.16),
              y: expanded ? index * stackDirection * 78 : index * stackDirection * 12,
              scale: expanded ? 1 : Math.max(0.9, 1 - index * 0.045),
              rotate: 0,
            }
      }
      exit={{ opacity: 0, transition: { duration: reducedMotion ? 0.01 : 0.12 } }}
      transition={springTransition(item.physics ?? "bouncy", "bouncy")}
      style={{ zIndex: 30 - index, x: dragX, scaleX: squashX, scaleY: squashY, rotate: dragRotate }}
      whileTap={reducedMotion ? undefined : { scaleX: 1.015, scaleY: 0.985 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && item.dismissible !== false) {
          event.preventDefault();
          onDismiss(item.id);
        }
      }}
      tabIndex={0}
      role={item.tone === "error" ? "alert" : "status"}
      aria-live={item.tone === "error" ? "assertive" : "polite"}
      className={cn("drop-toast", `drop-toast--${item.tone}`, index > 0 && "drop-toast--stacked")}
    >
      <span aria-hidden="true" className="drop-toast__tone" />
      <div className="drop-toast__body">
        <p className="drop-toast__message">{item.message}</p>
        {item.description ? <p className="drop-toast__description">{item.description}</p> : null}
        {item.action ? (
          <button type="button" className="drop-toast__action" onClick={() => { item.action?.onClick(); onDismiss(item.id); }}>
            {item.action.label}
          </button>
        ) : null}
      </div>
      {item.dismissible !== false ? (
        <button type="button" className="drop-toast__close" aria-label={`Dismiss ${item.message}`} onClick={() => onDismiss(item.id)}>
          <X aria-hidden="true" size={16} />
        </button>
      ) : null}
      {isFiniteDuration ? (
        <motion.span
          aria-hidden="true"
          className="drop-toast__progress"
          style={{ originX: 0 }}
          animate={{ scaleX: remaining / item.duration }}
          transition={{ type: "tween", ease: "linear", duration: 0.05 }}
        />
      ) : null}
    </motion.article>
  );
}

/** A top- or bottom-anchored, stackable notification surface. */
export function Toaster({ position = "top-center", offset = 32 }: { position?: ToastPosition; offset?: number }) {
  const reducedMotion = useReducedMotion();
  const [items, setItems] = useState<ToastItem[]>([]);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const listener = (event: ToastEvent) => {
      if (event.type === "dismiss") {
        setItems((current) => (event.id ? current.filter((item) => item.id !== event.id) : []));
        return;
      }
      if (event.type === "update") {
        setItems((current) => current.map((item) => item.id === event.id ? { ...item, ...event.patch } : item));
        return;
      }
      setItems((current) => {
        const existing = current.findIndex((item) => item.id === event.item.id);
        if (existing >= 0) {
          const next = [...current];
          next[existing] = event.item;
          return next;
        }
        return [event.item, ...current].slice(0, 3);
      });
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const dismiss = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  return (
    <div
      className={cn("toast-viewport", positionClasses[position])}
      style={{ "--toast-offset": `${offset}px` } as CSSProperties}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocusCapture={() => setExpanded(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
      role="region"
      aria-label="Notifications"
    >
      <AnimatePresence initial={false} mode="popLayout">
        {items.map((item, index) => (
          <ToastCard
            key={item.id}
            item={item}
            index={index}
            expanded={expanded}
            position={position}
            reducedMotion={reducedMotion}
            onDismiss={dismiss}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

/** Visual-name alias for the mounted toaster surface. */
export const DropToast = Toaster;
