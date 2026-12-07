"use client";

import { X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { usePhysicsWorld } from "@/lib/physics/use-physics-world";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type ToastTone = "info" | "success" | "error";

export type ToastOptions = {
  id?: string;
  title: string;
  description?: string;
  tone?: ToastTone;
  duration?: number;
};

export type ToastItem = Required<Pick<ToastOptions, "id" | "title" | "tone" | "duration">> &
  Pick<ToastOptions, "description">;

export type ToastState = { visible: ToastItem[]; queued: ToastItem[] };

type ToastContextValue = {
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);
const listeners = new Set<(item: ToastItem) => void>();
let sequence = 0;

function normalizeToast(options: ToastOptions): ToastItem {
  sequence += 1;
  return {
    id: options.id ?? `toast-${sequence}`,
    title: options.title,
    description: options.description,
    tone: options.tone ?? "info",
    duration: options.duration ?? 4200,
  };
}

export function enqueueToast(state: ToastState, item: ToastItem, limit = 6): ToastState {
  return state.visible.length < limit
    ? { ...state, visible: [...state.visible, item] }
    : { ...state, queued: [...state.queued, item] };
}

export function dismissToast(state: ToastState, id: string): ToastState {
  const visible = state.visible.filter((item) => item.id !== id);
  const next = state.queued[0];
  return next
    ? { visible: [...visible, next], queued: state.queued.slice(1) }
    : { visible, queued: state.queued };
}

/** Adds a toast to the nearest mounted ToastProvider. */
export function toast(options: ToastOptions) {
  const item = normalizeToast(options);
  listeners.forEach((listener) => listener(item));
  return item.id;
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}

type ToastCardProps = {
  item: ToastItem;
  index: number;
  reducedMotion: boolean;
  register: ReturnType<typeof usePhysicsWorld>["register"];
  onDismiss: (id: string) => void;
};

function ToastCard({ item, index, reducedMotion, register, onDismiss }: ToastCardProps) {
  const unregisterRef = useRef<(() => void) | null>(null);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(item.id), item.duration);
    return () => window.clearTimeout(timer);
  }, [item.duration, item.id, onDismiss]);

  return (
    <article
      ref={(element) => {
        unregisterRef.current?.();
        unregisterRef.current = null;
        if (element && !reducedMotion) {
          const width = window.innerWidth;
          unregisterRef.current = register(element, {
            x: Math.max(32, width - 190 - (index % 2) * 24),
            y: -80 - index * 16,
          });
        }
      }}
      role={item.tone === "error" ? "alert" : "status"}
      aria-live={item.tone === "error" ? "assertive" : "polite"}
      onPointerDown={(event) => {
        startX.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerUp={(event) => {
        const distance = startX.current === null ? 0 : event.clientX - startX.current;
        startX.current = null;
        if (Math.abs(distance) > 50 || distance === 0) onDismiss(item.id);
      }}
      className={cn(
        "pointer-events-auto group relative flex w-[min(360px,calc(100vw-32px))] items-start gap-3 rounded-[18px] border-2 border-ink bg-surface p-4 shadow-[4px_4px_0_var(--ink)]",
        reducedMotion ? "relative mb-3" : "absolute left-0 top-0",
      )}
      style={{ touchAction: "none" }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mt-1 h-3 w-3 shrink-0 rounded-full border-2 border-ink",
          item.tone === "success" && "bg-lime",
          item.tone === "error" && "bg-accent",
          item.tone === "info" && "bg-sky",
        )}
      />
      <div className="min-w-0 flex-1">
        <p className="font-bold leading-5">{item.title}</p>
        {item.description ? (
          <p className="mt-1 text-sm leading-5 text-muted">{item.description}</p>
        ) : null}
      </div>
      <button
        type="button"
        aria-label={`Dismiss ${item.title}`}
        onClick={() => onDismiss(item.id)}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/10 hover:text-ink"
      >
        <X aria-hidden="true" size={16} />
      </button>
    </article>
  );
}

/** Renders a collision-aware toast stage. Mount once near the application root. */
export function ToastProvider({ children }: Readonly<{ children: ReactNode }>) {
  const reducedMotion = useReducedMotion();
  const physics = usePhysicsWorld({
    gravity: 1.05,
    bounce: 0.22,
    friction: 0.38,
    airFriction: 0.015,
  });
  const { containerRef, register } = physics;
  const [items, setItems] = useState<ToastState>({ visible: [], queued: [] });

  useEffect(() => {
    const listener = (item: ToastItem) => {
      setItems((current) => enqueueToast(current, item));
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const dismiss = useCallback((id: string) => {
    setItems((current) => dismissToast(current, id));
  }, []);

  const emitToast = useCallback((options: ToastOptions) => toast(options), []);
  const contextValue = { toast: emitToast, dismiss };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div
        ref={containerRef}
        role="region"
        aria-label="Notifications"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        <div
          className={cn(
            reducedMotion &&
              "absolute bottom-4 right-4 flex flex-col-reverse items-end sm:bottom-6 sm:right-6",
          )}
        >
          {items.visible.map((item, index) => (
            <ToastCard
              key={item.id}
              item={item}
              index={index}
              reducedMotion={reducedMotion}
              register={register}
              onDismiss={dismiss}
            />
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
}

/** Alias for consumers who want to mount the component by its visual name. */
export const GravityToast = ToastProvider;
