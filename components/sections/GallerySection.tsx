"use client";

import { useMemo, useState } from "react";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gallery, galleryCategories, type GalleryCategory } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GallerySection() {
  const [filter, setFilter] = useState<(typeof galleryCategories)[number]>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      filter === "All"
        ? gallery
        : gallery.filter((item) => item.categories.includes(filter as GalleryCategory)),
    [filter]
  );

  return (
    <section id="gallery" className="section">
      <div className="content-shell">
        <SectionHeading
          eyebrow="Gallery"
          title="Photographs."
          description="Personal photographs. The project does not include workplace or academic images, so those are not invented here."
        />
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Photograph categories">
          {galleryCategories.map((category) => {
            const selected = filter === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setFilter(category);
                  setOpenIndex(null);
                }}
                className={cn(
                  "min-h-11 rounded-full border px-4 text-sm",
                  selected
                    ? "border-accent bg-accent-bg text-ink"
                    : "border-line bg-paper text-slate"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <ul className="mt-8 columns-1 gap-4 sm:columns-2">
          {visible.map((item, index) => (
            <li key={item.id} className="mb-4 break-inside-avoid">
              <figure>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={item.caption}
                  className="block w-full overflow-hidden rounded-2xl border border-line bg-mist text-left shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <SafeImage
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="h-auto w-full"
                  />
                </button>
                <figcaption className="mt-2 text-sm text-muted">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <ImageLightbox
        items={visible}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onChange={setOpenIndex}
      />
    </section>
  );
}
