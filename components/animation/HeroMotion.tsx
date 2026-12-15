"use client";

import type { ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionAllowed, useMotionScope, type SetupMotion } from "./useMotionScope";

const setupHero: SetupMotion = (root, match) => {
  const scene = root.querySelector("[data-hero-scene]");
  if (!scene) return;

  let sceneSeen = false;

  match(motionAllowed, (context) => {
    if (sceneSeen) return;
    const bounds = scene.getBoundingClientRect();

    const float = () => {
      gsap.timeline({ defaults: { repeat: 1, yoyo: true, ease: "sine.inOut" } })
        .to("[data-hero-float]", { y: -3.5, duration: 1.75 }, 0.78)
        .to("[data-hero-label]", { y: -2.5, stagger: 0.14, duration: 1.6 }, 0.96)
        .to("[data-hero-cloud]", {
          x: (index: number) => index === 0 ? 4 : -3,
          duration: 1.8,
        }, 1.08);
    };

    // The artwork can begin offscreen on mobile. Desktop artwork must not dim after hydration.
    if (bounds.top < window.innerHeight + 8) {
      sceneSeen = true;
      if (bounds.bottom > 0) float();
      return;
    }

    gsap.set(scene, { opacity: 0.84, y: 24 });
    ScrollTrigger.create({
      trigger: scene,
      start: "clamp(top-=24px 85%)",
      end: "bottom 15%",
      once: true,
      onEnter() {
        if (context.isReverted) return;
        sceneSeen = true;

        context.add(() => {
          if (scene.getBoundingClientRect().bottom <= 0) {
            gsap.set(scene, { clearProps: "opacity,transform" });
            return;
          }

          gsap.to(scene, {
            opacity: 1,
            y: 0,
            duration: 1.05,
            ease: "power2.out",
            clearProps: "opacity,transform",
          });
          float();
        });
      },
    });
  });

  match(`${motionAllowed} and (min-width: 64rem)`, () => {
    gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: root,
        start: "clamp(top top)",
        end: "bottom top",
        scrub: 0.9,
      },
    })
      .to('[data-hero-depth="sky"]', { y: 13 }, 0)
      .to('[data-hero-depth="hills"]', { y: 7 }, 0)
      .to('[data-hero-depth="plants"]', { y: -8 }, 0);
  });
};

export function HeroMotion({ children }: { children: ReactNode }) {
  const scope = useMotionScope(setupHero);
  return <div ref={scope}>{children}</div>;
}
