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

export function PlaygroundClient() {
  const [config, setConfig] = useState<PhysicsConfig>(DEFAULT_PHYSICS_CONFIG);
  const [resetKey, setResetKey] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [spring, setSpring] = useState({ stiffness: 420, damping: 24 });

  function reset() {
    setConfig(DEFAULT_PHYSICS_CONFIG);
    setSpring({ stiffness: 420, damping: 24 });
    setModalOpen(false);
    setResetKey((key) => key + 1);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="grid gap-6">
        <DemoStage onReset={reset}>
          <div className="grid w-full gap-5 sm:grid-cols-2">
            <div className="rounded-[20px] border-2 border-ink/15 bg-peach p-5">
              <p className="text-xs font-black uppercase tracking-[0.14em]">Motion</p>
              <ElasticButton
                className="mt-12"
                magnetic
                stiffness={spring.stiffness}
                damping={spring.damping}
              >
                Elastic button
              </ElasticButton>
            </div>
            <div className="rounded-[20px] border-2 border-ink/15 bg-lime p-5">
              <p className="text-xs font-black uppercase tracking-[0.14em]">Toast</p>
              <ElasticButton
                className="mt-12"
                variant="outline"
                onClick={() =>
                  toast({
                    title: "Hello from the sandbox",
                    description: "Physics is a setting, not a personality.",
                    tone: "info",
                  })
                }
              >
                Drop a toast
              </ElasticButton>
            </div>
          </div>
        </DemoStage>
        <DemoStage onReset={reset}>
          <div className="grid w-full gap-6 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.14em]">Card stack</p>
              <DraggableCardStack
                key={resetKey}
                items={[
                  {
                    id: "one",
                    content: (
                      <div>
                        <span className="text-5xl">🪩</span>
                        <p className="display mt-3 text-2xl font-black">Disco mode</p>
                        <p className="mt-2 text-sm text-muted">Drag this card away.</p>
                      </div>
                    ),
                  },
                  {
                    id: "two",
                    content: (
                      <div>
                        <span className="text-5xl">🫧</span>
                        <p className="display mt-3 text-2xl font-black">Bubble up</p>
                        <p className="mt-2 text-sm text-muted">The next one has arrived.</p>
                      </div>
                    ),
                  },
                ]}
                onSwipe={(id, direction) =>
                  toast({ title: `${id} went ${direction}`, tone: "success", duration: 1600 })
                }
                physics={spring}
              />
            </div>
            <div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.14em]">Tags</p>
              <FallingTags
                key={resetKey}
                items={["Play", "Pause", "Fling", "Settle", "Repeat"]}
                height={300}
                physics={config}
                onTagClick={(label) =>
                  toast({ title: `You found ${label}`, tone: "info", duration: 1600 })
                }
              />
            </div>
          </div>
        </DemoStage>
        <DemoStage onReset={reset}>
          <BouncyModal
            open={modalOpen}
            onOpenChange={setModalOpen}
            trigger={<ElasticButton variant="outline">Open bouncy modal</ElasticButton>}
            title="One global dial"
            description="This playground gives every toy the same set of knobs."
            physics={{ ...spring, dismissThreshold: 120 }}
          >
            <p className="text-sm leading-7 text-muted">
              The backdrop fades. Focus stays in the dialog. Dragging down past the line dismisses
              it.
            </p>
          </BouncyModal>
        </DemoStage>
      </div>
      <PhysicsControls
        config={config}
        onChange={(next) => setConfig((current) => clampPhysicsConfig(next, current))}
        onReset={reset}
        controls={["gravity", "bounce", "friction", "airFriction"]}
        spring={spring}
        onSpringChange={(next) => setSpring((current) => ({ ...current, ...next }))}
      />
    </div>
  );
}
