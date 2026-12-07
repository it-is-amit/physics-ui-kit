import type { Body } from "matter-js";

export type BodyDomEntry = {
  body: Body;
  element: HTMLElement;
  width: number;
  height: number;
};

/** Writes only compositor-friendly transforms. Layout measurements happen when an entry is registered/resized. */
export function syncBodyToDom(entry: BodyDomEntry) {
  const { body, element, width, height } = entry;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;
  element.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${body.angle}rad)`;
}

export function syncBodies(entries: Iterable<BodyDomEntry>) {
  for (const entry of entries) syncBodyToDom(entry);
}
