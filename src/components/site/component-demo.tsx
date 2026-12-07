"use client";

import { useState } from "react";
import {
  BouncyModal,
  DraggableCardStack,
  ElasticButton,
  FallingTags,
  toast,
} from "@/components/kit";
import { DemoStage } from "@/components/site/demo-stage";
import { PhysicsControls } from "@/components/site/physics-controls";
import {
  clampPhysicsConfig,
  DEFAULT_PHYSICS_CONFIG,
  type PhysicsConfig,
} from "@/lib/physics/config";
import type { ComponentMeta } from "@/registry/components";

export function ComponentDemo({ component }: { component: ComponentMeta }) {
  const [config, setConfig] = useState<PhysicsConfig>(() => clampPhysicsConfig(component.physics));
  const [resetKey, setResetKey] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [spring, setSpring] = useState({ stiffness: 420, damping: 24 });

  function updateConfig(next: Partial<PhysicsConfig>) {
    setConfig((current) => clampPhysicsConfig(next, current));
  }

  function reset() {
    setConfig(DEFAULT_PHYSICS_CONFIG);
    setSpring({ stiffness: 420, damping: 24 });
    setModalOpen(false);
    setResetKey((key) => key + 1);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <DemoStage onReset={reset}>
        {component.slug === "elastic-button" ? (
          <div className="flex flex-col items-center gap-5 text-center">
            <ElasticButton magnetic stiffness={spring.stiffness} damping={spring.damping}>
              Press me
            </ElasticButton>
            <p className="text-xs font-semibold text-muted">
              Hover, press, release. It has opinions.
            </p>
          </div>
        ) : null}
        {component.slug === "gravity-toast" ? (
          <div className="flex flex-col items-center gap-5 text-center">
            <ElasticButton
              variant="solid"
              onClick={() =>
                toast({
                  title: "It landed.",
                  description: "That notification has a little gravity.",
                  tone: "success",
                })
              }
            >
              Drop a toast
            </ElasticButton>
            <p className="text-xs font-semibold text-muted">
              Six can share the stage. The seventh waits.
            </p>
          </div>
        ) : null}
        {component.slug === "draggable-card-stack" ? (
          <div className="w-full max-w-[390px]">
            <DraggableCardStack
              key={resetKey}
              items={[
                {
                  id: "orange",
                  content: (
                    <div>
                      <span className="text-5xl">🍊</span>
                      <p className="display mt-4 text-2xl font-black">Orange theory</p>
                      <p className="mt-2 text-sm text-muted">Fling me left or right.</p>
                    </div>
                  ),
                },
                {
                  id: "cloud",
                  content: (
                    <div>
                      <span className="text-5xl">☁️</span>
                      <p className="display mt-4 text-2xl font-black">Soft landing</p>
                      <p className="mt-2 text-sm text-muted">The next card is ready.</p>
                    </div>
                  ),
                },
                {
                  id: "star",
                  content: (
                    <div>
                      <span className="text-5xl">⭐</span>
                      <p className="display mt-4 text-2xl font-black">One more</p>
                      <p className="mt-2 text-sm text-muted">Nothing precious here.</p>
                    </div>
                  ),
                },
              ]}
              threshold={120}
              physics={spring}
            />
          </div>
        ) : null}
        {component.slug === "falling-tags" ? (
          <div className="w-full max-w-[560px]">
            <FallingTags
              key={resetKey}
              items={["Matter", "Motion", "React", "TypeScript", "Tactile", "60fps", "Accessible"]}
              height={290}
              physics={config}
              onTagClick={(label) =>
                toast({ title: `${label} says hi`, tone: "info", duration: 1800 })
              }
            />
          </div>
        ) : null}
        {component.slug === "bouncy-modal" ? (
          <BouncyModal
            open={modalOpen}
            onOpenChange={setModalOpen}
            trigger={<ElasticButton variant="outline">Open the modal</ElasticButton>}
            title="A modal with mass"
            description="It respects focus, Escape, reduced motion, and your curiosity."
            physics={{ ...spring, dismissThreshold: 110 }}
          >
            <div className="rounded-[18px] border-2 border-ink/15 bg-paper p-5">
              <p className="font-semibold">Drag down gently to let it go.</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                The dialog is powered by Radix, not wishful thinking.
              </p>
            </div>
          </BouncyModal>
        ) : null}
      </DemoStage>
      <PhysicsControls
        config={config}
        onChange={updateConfig}
        onReset={reset}
        controls={
          component.category === "Matter"
            ? ["gravity", "bounce", "friction", "airFriction"]
            : ["bounce", "friction"]
        }
        spring={component.category === "Motion" ? spring : undefined}
        onSpringChange={(next) => setSpring((current) => ({ ...current, ...next }))}
      />
    </div>
  );
}
