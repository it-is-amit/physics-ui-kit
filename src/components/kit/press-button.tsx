"use client";

import { Slot } from "@radix-ui/react-slot";
import { AlertCircle, Check, LoaderCircle } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { resolveSpring, springTransition, type SpringPhysics } from "@/lib/motion/springs";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type PressButtonVariant = "solid" | "outline" | "ghost" | "danger";
export type PressButtonSize = "sm" | "md" | "lg";
export type PressButtonStatus = "idle" | "loading" | "success" | "error";

export type PressButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragEnd" | "onDragStart" | "onAnimationStart" | "onAnimationEnd"
> & {
  /** The button surface and semantic tone. */
  variant?: PressButtonVariant;
  /** Touch target and visual scale. */
  size?: PressButtonSize;
  /** Shows a spring-driven loading/success/error state. */
  status?: PressButtonStatus;
  /** Alias for a controlled loading state. */
  loading?: boolean;
  /** Requires an uninterrupted 800ms press before calling onConfirm. */
  holdToConfirm?: boolean;
  /** Called once after a hold reaches 800ms. */
  onConfirm?: () => void;
  /** Pull the button toward a pointer within 80px. */
  magnetic?: boolean;
  /** A named or custom spring. */
  physics?: SpringPhysics;
  /** Render one child and merge the button behavior into it. */
  asChild?: boolean;
  /** Optional leading icon. */
  icon?: ReactNode;
};

const variantClasses: Record<PressButtonVariant, string> = {
  solid: "press-button--solid",
  outline: "press-button--outline",
  ghost: "press-button--ghost",
  danger: "press-button--danger",
};

const sizeClasses: Record<PressButtonSize, string> = {
  sm: "press-button--sm",
  md: "press-button--md",
  lg: "press-button--lg",
};

function pointerOffset(event: PointerEvent<HTMLButtonElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const dx = event.clientX - rect.left - rect.width / 2;
  const dy = event.clientY - rect.top - rect.height / 2;
  const distance = Math.hypot(dx, dy);
  if (distance > 80) return { x: 0, y: 0, rotate: 0 };
  const strength = (80 - distance) / 80;
  return {
    x: Math.max(-8, Math.min(8, dx * 0.12 * strength)),
    y: Math.max(-5, Math.min(5, dy * 0.08 * strength)),
    rotate: Math.max(-4, Math.min(4, dx / Math.max(1, rect.width) * 8)),
  };
}

/** A button with physical key depth, velocity-preserving release, and production states. */
export const PressButton = forwardRef<HTMLButtonElement, PressButtonProps>(function PressButton(
  {
    variant = "solid",
    size = "md",
    status = "idle",
    loading = false,
    holdToConfirm = false,
    onConfirm,
    magnetic = false,
    physics,
    asChild = false,
    icon,
    className,
    children,
    onClick,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onPointerLeave,
    onKeyDown,
    onKeyUp,
    disabled,
    ...props
  },
  ref,
) {
  const reducedMotion = useReducedMotion();
  const spring = resolveSpring(physics, "snappy");
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const springX = useSpring(x, spring);
  const springY = useSpring(y, spring);
  const springRotate = useSpring(rotate, spring);
  const pressAmount = useMotionValue(0);
  const springPress = useSpring(pressAmount, { stiffness: 720, damping: 26, mass: 0.7, restDelta: 0.001, restSpeed: 0.001 });
  const shapeX = useTransform([springPress, springX], (values) => {
    const [pressed, offsetX] = values as number[];
    return 1 + pressed * 0.028 + offsetX * 0.0015;
  });
  const shapeY = useTransform([springPress, springX], (values) => {
    const [pressed, offsetX] = values as number[];
    return 1 - pressed * 0.065 - offsetX * 0.001;
  });
  const [holdProgress, setHoldProgress] = useState(0);
  const holdTimer = useRef<number | null>(null);
  const holdInterval = useRef<number | null>(null);
  const holdStartedAt = useRef<number | null>(null);
  const confirmed = useRef(false);
  const isLoading = loading || status === "loading";

  const clearHold = useCallback(() => {
    if (holdTimer.current !== null) window.clearTimeout(holdTimer.current);
    if (holdInterval.current !== null) window.clearInterval(holdInterval.current);
    holdTimer.current = null;
    holdInterval.current = null;
    holdStartedAt.current = null;
    setHoldProgress(0);
  }, []);

  const finishHold = useCallback(() => {
    if (!holdToConfirm) return;
    if (!confirmed.current) clearHold();
    confirmed.current = false;
  }, [clearHold, holdToConfirm]);

  const startHold = useCallback(() => {
    if (!holdToConfirm || disabled || isLoading) return;
    clearHold();
    confirmed.current = false;
    holdStartedAt.current = performance.now();
    holdInterval.current = window.setInterval(() => {
      const elapsed = performance.now() - (holdStartedAt.current ?? performance.now());
      setHoldProgress(Math.min(1, elapsed / 800));
    }, 16);
    holdTimer.current = window.setTimeout(() => {
      confirmed.current = true;
      setHoldProgress(1);
      clearHold();
      onConfirm?.();
    }, 800);
  }, [clearHold, disabled, holdToConfirm, isLoading, onConfirm]);

  useEffect(() => clearHold, [clearHold]);

  function setPressed(value: number) {
    if (!reducedMotion) pressAmount.set(value);
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (magnetic && !reducedMotion) {
      const offset = pointerOffset(event);
      x.set(offset.x);
      y.set(offset.y);
      rotate.set(offset.rotate);
    }
  }

  function resetPointer() {
    x.set(0);
    y.set(0);
    rotate.set(0);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Enter" || event.key === " ") {
      setPressed(1);
      if (holdToConfirm) {
        event.preventDefault();
        startHold();
      }
    }
    onKeyDown?.(event);
  }

  function handleKeyUp(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Enter" || event.key === " ") {
      setPressed(0);
      if (holdToConfirm) {
        event.preventDefault();
        finishHold();
      }
    }
    onKeyUp?.(event);
  }

  const classes = cn(
    "press-button group relative inline-flex items-center justify-center gap-2 font-medium",
    variantClasses[variant],
    sizeClasses[size],
    (isLoading || status === "success") && "press-button--compact",
    status === "error" && "press-button--error",
    className,
  );
  const content = status === "success" ? <Check aria-hidden="true" size={18} /> : status === "error" ? <AlertCircle aria-hidden="true" size={18} /> : isLoading ? <LoaderCircle aria-hidden="true" className="animate-spin" size={18} /> : <>{icon}{children}</>;
  const commonProps = {
    ...props,
    ref,
    type: props.type ?? "button",
    className: classes,
    disabled: disabled || isLoading,
    "aria-label": props["aria-label"] ?? (typeof children === "string" ? children : undefined),
    "aria-busy": isLoading || undefined,
    "aria-live": status !== "idle" ? ("polite" as const) : undefined,
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
      if (holdToConfirm) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    },
    onPointerMove: handlePointerMove,
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
      setPressed(1);
      startHold();
      onPointerDown?.(event);
    },
    onPointerUp: (event: PointerEvent<HTMLButtonElement>) => {
      setPressed(0);
      finishHold();
      onPointerUp?.(event);
    },
    onPointerCancel: (event: PointerEvent<HTMLButtonElement>) => {
      setPressed(0);
      finishHold();
      onPointerCancel?.(event);
    },
    onPointerLeave: (event: PointerEvent<HTMLButtonElement>) => {
      setPressed(0);
      resetPointer();
      finishHold();
      onPointerLeave?.(event);
    },
    onKeyDown: handleKeyDown,
    onKeyUp: handleKeyUp,
  };

  if (asChild) {
    return (
      <Slot {...commonProps}>
        {children}
      </Slot>
    );
  }

  if (reducedMotion) {
    return (
      <button {...commonProps}>
        {content}
        {holdToConfirm ? <HoldRing progress={holdProgress} /> : null}
      </button>
    );
  }

  return (
    <motion.button
      {...commonProps}
      style={{ x: magnetic ? springX : undefined, y: magnetic ? springY : undefined, rotate: magnetic ? springRotate : undefined, scaleX: shapeX, scaleY: shapeY }}
      animate={{ x: magnetic ? undefined : 0, y: magnetic ? undefined : 0, rotate: magnetic ? undefined : 0 }}
      whileTap={{ y: 2 }}
      transition={springTransition(physics, "snappy")}
    >
      {content}
      {holdToConfirm ? <HoldRing progress={holdProgress} /> : null}
    </motion.button>
  );
});

function HoldRing({ progress }: { progress: number }) {
  return (
    <svg aria-hidden="true" className="press-button__hold-ring" viewBox="0 0 44 44">
      <circle cx="22" cy="22" r="19" pathLength="1" className="press-button__hold-track" />
      <motion.circle cx="22" cy="22" r="19" pathLength="1" className="press-button__hold-progress" initial={{ pathLength: 0 }} animate={{ pathLength: progress }} transition={{ type: "spring", stiffness: 500, damping: 40 }} />
    </svg>
  );
}
