import Image from "next/image";
import { Images } from "lucide-react";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { getGallery, type GalleryItem } from "@/src/data/gallery";
import { GalleryMore } from "./GalleryMore";

const previewLimit = 6;
const imageSizes =
  "auto, (min-width: 76rem) 22rem, (min-width: 64rem) 28vw, (min-width: 23rem) 45vw, calc(100vw - 2.5rem)";

function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <ul
      role="list"
      className="grid grid-cols-1 gap-4 min-[23rem]:grid-cols-2 md:gap-5 lg:grid-cols-3 lg:gap-6"
    >
      {items.map(({ filename, title, image }) => (
        <li key={filename} data-reveal="card" className="min-w-0">
          <figure
            data-gallery-hover
            className="flex h-full flex-col overflow-hidden rounded-2xl border border-forest-green/15 bg-white/35 motion-safe:transition-shadow motion-safe:duration-300 motion-safe:hover:shadow-lg motion-safe:hover:shadow-forest-green/10"
          >
            <div className="relative aspect-9/16 overflow-hidden bg-forest-green/5">
              <div className="absolute inset-[3%]">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes={imageSizes}
                  loading="lazy"
                  className="object-contain"
                />
              </div>
            </div>
            <figcaption className="p-3 text-sm leading-snug font-extrabold text-pretty wrap-anywhere sm:p-5 sm:text-lg">
              {title}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function ImageGallery() {
  const gallery = getGallery();
  const preview = gallery.slice(0, previewLimit);
  const more = gallery.slice(previewLimit);

  return (
    <section
      id="cerita"
      aria-labelledby="gallery-title"
      tabIndex={-1}
      className="mx-auto w-full max-w-site px-page-gutter pb-section-block text-forest-green"
    >
      <ScrollReveal>
        <div className="grid gap-4 border-t border-forest-green/20 pt-9 pb-7 md:grid-cols-[1.25fr_1fr] md:items-end md:gap-10 md:pt-13 md:pb-10">
          <h2
            id="gallery-title"
            data-reveal="heading"
            className="max-w-[18ch] text-[clamp(2rem,4vw,3.65rem)] leading-[1.08] font-extrabold tracking-[-0.052em] text-balance"
          >
            Galeri Konten
          </h2>
          <p data-reveal="copy" className="max-w-[34ch] leading-relaxed text-pretty text-ink md:justify-self-end">
            Intip berbagai cerita, inspirasi, dan konten menarik dari dunia pertanian.
          </p>
        </div>

        {preview.length > 0 ? (
          <GalleryGrid items={preview} />
        ) : (
          <div
            data-reveal="card"
            className="grid justify-items-center gap-3 rounded-panel border border-forest-green/15 bg-fresh-lime/20 px-5 py-10 text-center"
          >
            <Images aria-hidden="true" size={28} />
            <h3 className="text-lg font-extrabold">Belum ada konten di galeri</h3>
            <p className="text-sm text-ink">Konten terbaru Dunia Kretif akan tampil di sini.</p>
          </div>
        )}
      </ScrollReveal>

      {more.length > 0 && (
        <GalleryMore>
          <GalleryGrid items={more} />
        </GalleryMore>
      )}
    </section>
  );
}
