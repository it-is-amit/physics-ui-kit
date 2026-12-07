"use client";

import { useEffect, useState } from "react";

function readPreference() {
  if (typeof window === "undefined") return false;
  const systemReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return systemReduced || document.documentElement.dataset.motion === "reduced";
}

/** Returns true when the operating system or the site's motion toggle asks for less motion. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : {
            matches: false,
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
          };
    const update = () => setReduced(readPreference());
    update();
    media.addEventListener("change", update);
    window.addEventListener("kinetix:motion-change", update);
    return () => {
      media.removeEventListener("change", update);
      window.removeEventListener("kinetix:motion-change", update);
    };
  }, []);

  return reduced;
}
