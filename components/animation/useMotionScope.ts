"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const motionAllowed = "(prefers-reduced-motion: no-preference)";
let scrollTriggerRegistered = false;

type MatchMotion = (query: string, animate: (context: gsap.Context) => void | (() => void)) => void;
export type SetupMotion = (root: HTMLDivElement, match: MatchMotion) => void;

export function useMotionScope(setup: SetupMotion, enabled = true) {
  const scope = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = scope.current;
    if (!root || !enabled) return;

    if (!scrollTriggerRegistered) {
      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerRegistered = true;
    }
    const media = gsap.matchMedia(root);

    setup(root, (query, animate) => media.add(query, animate));

    // MatchMedia owns the animations for each query. The component scope owns its cleanup.
    const ctx = gsap.context(() => () => media.revert(), root);
    return () => ctx.revert();
  }, [enabled, setup]);

  return scope;
}
