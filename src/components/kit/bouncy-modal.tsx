"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type PanInfo } from "motion/react";
import { X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { springTransition, type SpringPhysics } from "@/lib/motion/springs";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type BouncyModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: ReactNode;
  from?: "trigger" | "top" | "bottom";
  dismissible?: boolean;
  physics?: SpringPhysics;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

/** A Radix dialog with continuous spring entrances, exits, and a practical unsaved-changes wobble. */
export function BouncyModal({
  open,
  onOpenChange,
  trigger,
  from = "trigger",
  dismissible = true,
  physics = "bouncy",
  title,
  description,
  children,
  className,
}: BouncyModalProps) {
  const reducedMotion = useReducedMotion();
  const [present, setPresent] = useState(open);
  const [closing, setClosing] = useState(false);
  const [wobble, setWobble] = useState(0);
  const dragAmount = useMotionValue(0);
  const jellyX = useSpring(useTransform(dragAmount, [-1, 0, 1], [1.018, 1, 0.982]), { stiffness: 540, damping: 24, mass: 0.8, restDelta: 0.001, restSpeed: 0.001 });
  const jellyY = useSpring(useTransform(dragAmount, [-1, 0, 1], [0.982, 1, 1.018]), { stiffness: 540, damping: 24, mass: 0.8, restDelta: 0.001, restSpeed: 0.001 });
  const entranceY = from === "top" ? -80 : from === "bottom" ? 80 : 18;

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (open) {
      setPresent(true);
      setClosing(false);
    } else if (present) {
      setClosing(true);
    }
  }, [open, present]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function requestClose() {
    if (!dismissible) {
      setWobble((value) => value + 1);
      return;
    }
    setClosing(true);
    onOpenChange(false);
  }

  function finishExit() {
    if (!closing) return;
    setPresent(false);
    setClosing(false);
  }

  return (
    <Dialog.Root
      open={open || present}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) requestClose();
        else onOpenChange(true);
      }}
    >
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}
      <Dialog.Portal forceMount>
        <AnimatePresence initial={false}>
          {present ? (
            <>
              <Dialog.Overlay forceMount asChild>
                <motion.div
                  key="modal-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: closing || reducedMotion && !open ? 0 : 1 }}
                  exit={{ opacity: 0 }}
                  transition={reducedMotion ? { duration: 0.01 } : springTransition("natural")}
                  className="bouncy-modal__backdrop"
                />
              </Dialog.Overlay>
              <Dialog.Content
                forceMount
                asChild
                onInteractOutside={(event) => {
                  if (!dismissible) {
                    event.preventDefault();
                    setWobble((value) => value + 1);
                  }
                }}
              >
                <motion.div
                  key="modal-content"
                  drag={reducedMotion ? false : "y"}
                  dragConstraints={{ top: 0, bottom: 0 }}
                  dragElastic={{ top: 0.05, bottom: 0.6 }}
                  onDrag={(_event, info: PanInfo) => {
                    if (!reducedMotion) dragAmount.set(Math.max(-1, Math.min(1, info.offset.y / 140)));
                  }}
                  onDragEnd={(_event, info: PanInfo) => {
                    dragAmount.set(0);
                    if (info.offset.y > 120 || info.velocity.y > 500) requestClose();
                  }}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: entranceY, rotate: -0.6 }}
                  animate={
                    reducedMotion
                      ? { opacity: closing ? 0 : 1 }
                      : closing
                        ? { opacity: 0, scale: 0.97, y: 48, rotate: 0.4 }
                        : { opacity: 1, scale: 1, y: 0, rotate: 0 }
                  }
                  transition={reducedMotion ? { duration: 0.01 } : springTransition(physics, "bouncy")}
                  onAnimationComplete={finishExit}
                  style={{ scaleX: reducedMotion ? undefined : jellyX, scaleY: reducedMotion ? undefined : jellyY }}
                  className={cn("bouncy-modal", !reducedMotion && "bouncy-modal--draggable", className)}
                  data-wobble={wobble}
                >
                  <div className="bouncy-modal__header">
                    <div>
                      <Dialog.Title className="bouncy-modal__title">{title}</Dialog.Title>
                      {description ? <Dialog.Description className="bouncy-modal__description">{description}</Dialog.Description> : null}
                    </div>
                    <Dialog.Close asChild>
                      <button type="button" aria-label="Close dialog" className="bouncy-modal__close">
                        <X aria-hidden="true" size={18} />
                      </button>
                    </Dialog.Close>
                  </div>
                  <div className="bouncy-modal__body">{children}</div>
                  {!reducedMotion ? <p className="bouncy-modal__hint">Drag down to dismiss.</p> : null}
                </motion.div>
              </Dialog.Content>
            </>
          ) : null}
        </AnimatePresence>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
