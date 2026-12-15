"use client";

import type { ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionAllowed, useMotionScope, type SetupMotion } from "./useMotionScope";

const revealStyles = {
  heading: { opacity: 0.82, y: 24, duration: 1, delay: 0, ease: "power3.out" },
  copy: { opacity: 0.88, y: 20, duration: 0.98, delay: 0.12, ease: "power2.out" },
  action: { opacity: 0.84, y: 22, duration: 0.95, delay: 0.08, ease: "power2.out" },
  card: { opacity: 0.78, y: 28, duration: 1.08, delay: 0, ease: "power3.out" },
  image: { opacity: 0.84, y: 22, duration: 1.04, delay: 0.06, ease: "power2.out" },
};

const setupReveal: SetupMotion = (root, match) => {
  const items = Array.from(root.querySelectorAll("[data-reveal]"));
  const revealed = new WeakSet<Element>();

  match(motionAllowed, (context) => {
    const pending = items.filter((item) => {
      if (revealed.has(item)) return false;

      // The server renders everything visible. Never dim content already onscreen.
      if (item.getBoundingClientRect().top >= window.innerHeight + 8) return true;
      revealed.add(item);
      return false;
    });
    if (!pending.length) return;

    const styles = new Map<Element, (typeof revealStyles)[keyof typeof revealStyles]>();
    pending.forEach((item) => {
      const kind = item.getAttribute("data-reveal") as keyof typeof revealStyles;
      const style = revealStyles[kind] ?? revealStyles.card;
      styles.set(item, style);
      gsap.set(item, { opacity: style.opacity, y: style.y });
    });

    ScrollTrigger.batch(pending, {
      // Match the normal layout position rather than the prepared visual offset.
      start: ({ trigger }) => {
        const offset = trigger ? styles.get(trigger)?.y ?? 0 : 0;
        return `clamp(top-=${offset}px 85%)`;
      },
      end: "bottom 15%",
      once: true,
      interval: 0.055,
      batchMax: 4,
      onEnter(elements) {
        if (context.isReverted) return;

        context.add(() => {
          elements.sort((first, second) => items.indexOf(first) - items.indexOf(second));
          const entering = elements.filter((element) => {
            revealed.add(element);

            if (element.getBoundingClientRect().bottom > 0) return true;
            // Settle a skipped section offscreen instead of queueing a reveal.
            gsap.set(element, { clearProps: "opacity,transform" });
            return false;
          });

          entering.forEach((element, index) => {
            const style = styles.get(element) ?? revealStyles.card;
            gsap.to(element, {
              opacity: 1,
              y: 0,
              duration: style.duration,
              ease: style.ease,
              delay: style.delay + index * 0.145,
              clearProps: "opacity,transform",
            });
          });

          const leaves = entering.flatMap((element) =>
            Array.from(element.querySelectorAll("[data-reveal-leaf]")),
          );

          if (leaves.length) {
            gsap.to(leaves, {
              rotation: -3,
              y: -2,
              transformOrigin: "50% 100%",
              duration: 0.95,
              delay: 0.26,
              repeat: 1,
              yoyo: true,
              ease: "sine.inOut",
              stagger: 0.14,
            });
          }
        });
      },
    });
  });

  const cards = root.querySelectorAll<HTMLElement>("[data-gallery-hover]");

  if (cards.length) {
    match(`${motionAllowed} and (hover: hover) and (pointer: fine)`, () => {
      const cleanups = Array.from(cards, (card) => {
        const image = card.querySelector("img");
        if (!image) return;

        const lift = gsap.quickTo(card, "y", { duration: 0.34, ease: "power2.out" });
        const zoomX = gsap.quickTo(image, "scaleX", { duration: 0.48, ease: "power2.out" });
        const zoomY = gsap.quickTo(image, "scaleY", { duration: 0.48, ease: "power2.out" });
        const setHover = (active: boolean) => {
          const scale = active ? 1.045 : 1;
          lift(active ? -4 : 0);
          zoomX(scale);
          zoomY(scale);
        };
        const enter = () => setHover(true);
        const leave = () => setHover(false);

        card.addEventListener("pointerenter", enter);
        card.addEventListener("pointerleave", leave);
        if (card.matches(":hover")) enter();

        return () => {
          card.removeEventListener("pointerenter", enter);
          card.removeEventListener("pointerleave", leave);
        };
      });

      return () => cleanups.forEach((cleanup) => cleanup?.());
    });
  }
};

export function ScrollReveal({ children, enabled = true }: { children: ReactNode; enabled?: boolean }) {
  const scope = useMotionScope(setupReveal, enabled);
  return <div ref={scope}>{children}</div>;
}
