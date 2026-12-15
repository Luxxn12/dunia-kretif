"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollReveal } from "@/components/animation/ScrollReveal";

export function GalleryMore({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <details
      className="group/gallery mt-7 open:flex open:flex-col open:gap-7"
      onToggle={(event) => {
        const details = event.currentTarget;
        setOpen(details.open);

        if (!details.open) {
          details.querySelector("summary")?.scrollIntoView({ block: "nearest", behavior: "instant" });
        }

        // Opening or closing the grid changes the position of the sections below it.
        ScrollTrigger.refresh(true);
      }}
    >
      <summary className="mx-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-full border border-forest-green/30 px-5 text-sm font-extrabold hover:bg-fresh-lime/40 motion-safe:transition-colors group-open/gallery:order-last [&::-webkit-details-marker]:hidden">
        <span className="group-open/gallery:hidden">Lihat Semua Konten</span>
        <span className="hidden group-open/gallery:inline">Tampilkan Lebih Sedikit</span>
        <ChevronDown
          aria-hidden="true"
          className="size-4 group-open/gallery:rotate-180 motion-safe:transition-transform"
        />
      </summary>
      <ScrollReveal enabled={open}>{children}</ScrollReveal>
    </details>
  );
}
