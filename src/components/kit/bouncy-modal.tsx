"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { motion, type PanInfo } from "motion/react";
import { type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export type BouncyModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: ReactNode;
  title: string;
  description?: string;
  children: ReactNode;
  physics?: { stiffness?: number; damping?: number; dismissThreshold?: number };
  className?: string;
};

/** A focus-trapped Radix dialog that arrives and dismisses with a gentle spring. */
export function BouncyModal({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  physics = {},
  className,
}: BouncyModalProps) {
  const reducedMotion = useReducedMotion();
  const stiffness = physics.stiffness ?? 340;
  const damping = physics.damping ?? 28;
  const dismissThreshold = physics.dismissThreshold ?? 120;

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/55"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
          />
        </Dialog.Overlay>
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(560px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 outline-none">
          <motion.div
            drag={reducedMotion ? false : "y"}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.08, bottom: 0.7 }}
            onDragEnd={(_event, info: PanInfo) => {
              if (info.offset.y > dismissThreshold || info.velocity.y > 500) onOpenChange(false);
            }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.86, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", stiffness, damping }}
            className={cn(
              "max-h-[min(720px,calc(100vh-32px))] overflow-y-auto rounded-[28px] border-2 border-ink bg-surface p-6 shadow-[7px_7px_0_var(--ink)] sm:p-8",
              !reducedMotion && "cursor-grab touch-none active:cursor-grabbing",
              className,
            )}
          >
            <div className="flex items-start justify-between gap-5">
              <div>
                <Dialog.Title className="display text-3xl font-black tracking-[-0.06em]">
                  {title}
                </Dialog.Title>
                {description ? (
                  <Dialog.Description className="mt-2 max-w-prose text-sm leading-6 text-muted">
                    {description}
                  </Dialog.Description>
                ) : null}
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close dialog"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper transition-transform hover:rotate-6"
                >
                  <X aria-hidden="true" size={18} />
                </button>
              </Dialog.Close>
            </div>
            <div className="mt-7">{children}</div>
            {!reducedMotion ? (
              <p className="mt-6 text-center text-xs font-semibold text-muted">
                Drag down to dismiss.
              </p>
            ) : null}
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
