"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { forwardRef, type ButtonHTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type ElasticButtonVariant = "solid" | "outline" | "ghost";
export type ElasticButtonSize = "sm" | "md" | "lg";

export type ElasticButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragEnd" | "onDragStart" | "onAnimationStart" | "onAnimationEnd"
> & {
  /** The visual treatment for the button. */
  variant?: ElasticButtonVariant;
  /** The minimum touch target and horizontal padding. */
  size?: ElasticButtonSize;
  /** Pull the button a few pixels toward a nearby pointer. */
  magnetic?: boolean;
  /** Spring stiffness used for the button's settle. */
  stiffness?: number;
  /** Spring damping used for the button's settle. */
  damping?: number;
};

const variantClasses: Record<ElasticButtonVariant, string> = {
  solid: "bg-accent text-white",
  outline: "bg-surface text-ink",
  ghost: "border-transparent bg-transparent text-ink shadow-none hover:bg-ink/5",
};

const sizeClasses: Record<ElasticButtonSize, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-5 text-sm sm:text-base",
  lg: "min-h-14 px-7 text-base sm:text-lg",
};

function magneticOffset(event: PointerEvent<HTMLButtonElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  const distanceX = event.clientX - (rect.left + rect.width / 2);
  const distanceY = event.clientY - (rect.top + rect.height / 2);
  const distance = Math.hypot(distanceX, distanceY);
  if (distance > 80) return { x: 0, y: 0 };
  const strength = Math.max(0, (80 - distance) / 80);
  return {
    x: Math.max(-10, Math.min(10, distanceX * 0.14 * strength)),
    y: Math.max(-10, Math.min(10, distanceY * 0.14 * strength)),
  };
}

/** A button that compresses on press and settles with a small spring. */
export const ElasticButton = forwardRef<HTMLButtonElement, ElasticButtonProps>(
  function ElasticButton(
    {
      variant = "solid",
      size = "md",
      magnetic = false,
      stiffness = 420,
      damping = 24,
      className,
      onPointerMove,
      onPointerLeave,
      ...props
    },
    ref,
  ) {
    const reducedMotion = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness, damping });
    const springY = useSpring(y, { stiffness, damping });
    const classes = cn(
      "hard-button inline-flex items-center justify-center font-bold disabled:pointer-events-none",
      variantClasses[variant],
      sizeClasses[size],
      className,
    );

    if (reducedMotion) {
      return <button ref={ref} className={classes} {...props} />;
    }

    return (
      <motion.button
        ref={ref}
        className={classes}
        style={{ x: magnetic ? springX : undefined, y: magnetic ? springY : undefined }}
        whileHover={{ y: magnetic ? undefined : -2 }}
        whileTap={{ scaleX: 1.04, scaleY: 0.92 }}
        transition={{ type: "spring", stiffness, damping }}
        onPointerMove={(event) => {
          if (magnetic) {
            const offset = magneticOffset(event);
            x.set(offset.x);
            y.set(offset.y);
          }
          onPointerMove?.(event);
        }}
        onPointerLeave={(event) => {
          x.set(0);
          y.set(0);
          onPointerLeave?.(event);
        }}
        {...props}
      />
    );
  },
);
