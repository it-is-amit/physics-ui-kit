"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type * as Matter from "matter-js";
import { clampPhysicsConfig, type BodyOptions, type PhysicsConfig } from "@/lib/physics/config";
import {
  createPointerDrag,
  updatePointerDrag,
  type PointerPosition,
} from "@/lib/physics/pointer-drag";
import { syncBodies, type BodyDomEntry } from "@/lib/physics/sync-dom";

const FIXED_STEP = 1000 / 60;
const MAX_FRAME_TIME = 100;
const MAX_BODIES = 40;

type MatterModule = typeof Matter;

type RegisteredEntry = BodyDomEntry & {
  element: HTMLElement;
  initial: { x: number; y: number; angle: number };
  resizeObserver?: ResizeObserver;
};

type PendingEntry = { element: HTMLElement; options?: BodyOptions };

export type PhysicsWorldOptions = Partial<PhysicsConfig>;

export type PhysicsWorld = {
  containerRef: RefObject<HTMLDivElement | null>;
  register: (element: HTMLElement, options?: BodyOptions) => () => void;
  startDrag: (element: HTMLElement, position: PointerPosition) => boolean;
  moveDrag: (position: PointerPosition) => void;
  endDrag: (velocity?: PointerPosition) => void;
  config: PhysicsConfig;
  setConfig: (next: Partial<PhysicsConfig>) => void;
  reset: () => void;
  ready: boolean;
};

function readElementSize(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return { width: Math.max(1, rect.width), height: Math.max(1, rect.height) };
}

/**
 * Owns one Matter engine and one fixed-timestep loop for a stage.
 * Matter is loaded only after the stage has mounted and entered the viewport.
 */
export function usePhysicsWorld(options: PhysicsWorldOptions = {}): PhysicsWorld {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [config, setConfigState] = useState(() => clampPhysicsConfig(options));
  const [ready, setReady] = useState(false);
  const configRef = useRef(config);
  const engineRef = useRef<Matter.Engine | null>(null);
  const matterRef = useRef<MatterModule | null>(null);
  const entriesRef = useRef(new Map<HTMLElement, RegisteredEntry>());
  const pendingRef = useRef<PendingEntry[]>([]);
  const wallsRef = useRef<Matter.Body[]>([]);
  const rafRef = useRef<number | null>(null);
  const accumulatorRef = useRef(0);
  const previousTimeRef = useRef<number | null>(null);
  const stageSizeRef = useRef({ width: 0, height: 0 });
  const visibleRef = useRef(false);
  const documentVisibleRef = useRef(true);
  const activeRef = useRef(false);
  const dragRef = useRef<{ element: HTMLElement; constraint: Matter.Constraint } | null>(null);

  const startDrag = useCallback((element: HTMLElement, position: PointerPosition) => {
    const engine = engineRef.current;
    const matter = matterRef.current;
    const entry = entriesRef.current.get(element);
    if (!engine || !matter || !entry) return false;
    const constraint = createPointerDrag(matter.Constraint, entry.body, position);
    matter.Composite.add(engine.world, constraint);
    matter.Sleeping.set(entry.body, false);
    dragRef.current = { element, constraint };
    activeRef.current = true;
    return true;
  }, []);

  const moveDrag = useCallback((position: PointerPosition) => {
    if (dragRef.current) updatePointerDrag(dragRef.current.constraint, position);
  }, []);

  const endDrag = useCallback((velocity?: PointerPosition) => {
    const drag = dragRef.current;
    const engine = engineRef.current;
    const matter = matterRef.current;
    if (!drag || !engine || !matter) return;
    const entry = entriesRef.current.get(drag.element);
    matter.Composite.remove(engine.world, drag.constraint);
    if (entry && velocity) matter.Body.setVelocity(entry.body, velocity);
    dragRef.current = null;
    activeRef.current = true;
  }, []);

  const setConfig = useCallback((next: Partial<PhysicsConfig>) => {
    const merged = clampPhysicsConfig(next, configRef.current);
    configRef.current = merged;
    setConfigState(merged);
    const engine = engineRef.current;
    if (engine) {
      engine.gravity.y = merged.gravity;
      for (const entry of entriesRef.current.values()) {
        entry.body.restitution = merged.bounce;
        entry.body.friction = merged.friction;
        entry.body.frictionAir = merged.airFriction;
        if (matterRef.current) matterRef.current.Body.setDensity(entry.body, merged.density);
      }
      activeRef.current = true;
    }
  }, []);

  const reset = useCallback(() => {
    for (const entry of entriesRef.current.values()) {
      const { body, initial } = entry;
      if (matterRef.current) {
        matterRef.current.Body.setPosition(body, { x: initial.x, y: initial.y });
        matterRef.current.Body.setAngle(body, initial.angle);
        matterRef.current.Body.setVelocity(body, { x: 0, y: 0 });
        matterRef.current.Body.setAngularVelocity(body, 0);
        matterRef.current.Sleeping.set(body, false);
        syncBodies([entry]);
      }
    }
    activeRef.current = true;
  }, []);

  const register = useCallback((element: HTMLElement, bodyOptions: BodyOptions = {}) => {
    const pending = { element, options: bodyOptions };
    const engine = engineRef.current;
    const matter = matterRef.current;

    if (!engine || !matter) {
      pendingRef.current.push(pending);
      return () => {
        pendingRef.current = pendingRef.current.filter((item) => item.element !== element);
      };
    }

    if (entriesRef.current.has(element) || entriesRef.current.size >= MAX_BODIES)
      return () => undefined;

    const size = readElementSize(element);
    const { width = size.width, height = size.height, shape = "rectangle" } = bodyOptions;
    const x = bodyOptions.x ?? stageSizeRef.current.width / 2;
    const y = bodyOptions.y ?? -height;
    const body =
      shape === "circle"
        ? matter.Bodies.circle(x, y, Math.max(width, height) / 2, {})
        : matter.Bodies.rectangle(x, y, width, height, {});

    body.restitution = bodyOptions.bounce ?? configRef.current.bounce;
    body.friction = bodyOptions.friction ?? configRef.current.friction;
    body.frictionAir = bodyOptions.airFriction ?? configRef.current.airFriction;
    matter.Body.setDensity(body, bodyOptions.density ?? configRef.current.density);
    if (bodyOptions.angle !== undefined) matter.Body.setAngle(body, bodyOptions.angle);
    if (bodyOptions.isStatic) matter.Body.setStatic(body, true);

    const entry: RegisteredEntry = {
      body,
      element,
      width,
      height,
      initial: { x, y, angle: body.angle },
    };
    entriesRef.current.set(element, entry);
    matter.Composite.add(engine.world, body);
    element.style.transformOrigin = "center center";
    element.style.willChange = "transform";
    syncBodies([entry]);

    if (typeof ResizeObserver !== "undefined") {
      const resizeObserver = new ResizeObserver(([observation]) => {
        const nextWidth = Math.max(1, observation?.contentRect.width ?? entry.width);
        const nextHeight = Math.max(1, observation?.contentRect.height ?? entry.height);
        entry.width = nextWidth;
        entry.height = nextHeight;
      });
      resizeObserver.observe(element);
      entry.resizeObserver = resizeObserver;
    }
    activeRef.current = true;

    return () => {
      entry.resizeObserver?.disconnect();
      entriesRef.current.delete(element);
      matter.Composite.remove(engine.world, body);
      element.style.willChange = "";
      element.style.transform = "";
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const resize = (width: number, height: number) => {
      stageSizeRef.current = { width, height };
      const matter = matterRef.current;
      const engine = engineRef.current;
      if (!matter || !engine) return;
      if (wallsRef.current.length) matter.Composite.remove(engine.world, wallsRef.current);
      const thickness = 80;
      wallsRef.current = [
        matter.Bodies.rectangle(
          width / 2,
          height + thickness / 2,
          width + thickness * 2,
          thickness,
          { isStatic: true },
        ),
        matter.Bodies.rectangle(-thickness / 2, height / 2, thickness, height + thickness * 2, {
          isStatic: true,
        }),
        matter.Bodies.rectangle(
          width + thickness / 2,
          height / 2,
          thickness,
          height + thickness * 2,
          { isStatic: true },
        ),
      ];
      matter.Composite.add(engine.world, wallsRef.current);
    };
    if (typeof ResizeObserver === "undefined") {
      resize(container.clientWidth, container.clientHeight);
      return;
    }
    const observer = new ResizeObserver(([entry]) => {
      const width = entry?.contentRect.width ?? container.clientWidth;
      const height = entry?.contentRect.height ?? container.clientHeight;
      resize(width, height);
    });
    observer.observe(container);
    resize(container.clientWidth, container.clientHeight);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      documentVisibleRef.current = document.visibilityState === "visible";
      if (documentVisibleRef.current) activeRef.current = true;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;
    if (!container) return;
    const stage = container;

    async function loadMatter() {
      const matter = await import("matter-js");
      if (cancelled) return;
      matterRef.current = matter;
      const engine = matter.Engine.create({ enableSleeping: true });
      engine.gravity.y = configRef.current.gravity;
      engineRef.current = engine;
      const width = stageSizeRef.current.width || stage.clientWidth;
      const height = stageSizeRef.current.height || stage.clientHeight;
      const thickness = 80;
      wallsRef.current = [
        matter.Bodies.rectangle(
          width / 2,
          height + thickness / 2,
          width + thickness * 2,
          thickness,
          { isStatic: true },
        ),
        matter.Bodies.rectangle(-thickness / 2, height / 2, thickness, height + thickness * 2, {
          isStatic: true,
        }),
        matter.Bodies.rectangle(
          width + thickness / 2,
          height / 2,
          thickness,
          height + thickness * 2,
          { isStatic: true },
        ),
      ];
      matter.Composite.add(engine.world, wallsRef.current);
      setReady(true);

      for (const pending of pendingRef.current.splice(0))
        register(pending.element, pending.options);

      const frame = (time: number) => {
        if (cancelled) return;
        rafRef.current = requestAnimationFrame(frame);
        if (!visibleRef.current || !documentVisibleRef.current || !activeRef.current) return;
        const previous = previousTimeRef.current ?? time;
        previousTimeRef.current = time;
        accumulatorRef.current += Math.min(MAX_FRAME_TIME, time - previous);
        while (accumulatorRef.current >= FIXED_STEP) {
          matter.Engine.update(engine, FIXED_STEP);
          accumulatorRef.current -= FIXED_STEP;
        }
        syncBodies(entriesRef.current.values());
        const anyAwake = Array.from(entriesRef.current.values()).some(
          (entry) => !entry.body.isSleeping,
        );
        activeRef.current = anyAwake;
      };
      activeRef.current = true;
      rafRef.current = requestAnimationFrame(frame);
    }

    const entries = entriesRef.current;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      void loadMatter();
    };
    const intersectionObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              visibleRef.current = entry?.isIntersecting ?? false;
              if (visibleRef.current) {
                activeRef.current = true;
                start();
              }
            },
            { rootMargin: "120px" },
          );
    if (intersectionObserver) {
      intersectionObserver.observe(container);
    } else {
      visibleRef.current = true;
      start();
    }
    return () => {
      cancelled = true;
      intersectionObserver?.disconnect();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      for (const entry of entries.values()) entry.resizeObserver?.disconnect();
      if (engineRef.current && matterRef.current) matterRef.current.Engine.clear(engineRef.current);
      entries.clear();
      pendingRef.current = [];
      wallsRef.current = [];
      engineRef.current = null;
      matterRef.current = null;
    };
  }, [register]);

  return { containerRef, register, startDrag, moveDrag, endDrag, config, setConfig, reset, ready };
}
