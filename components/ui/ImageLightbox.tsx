"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/data/gallery";
import { SafeImage } from "@/components/ui/SafeImage";

export function ImageLightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const open = index !== null;
  const item = index !== null ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight" && index !== null) {
        onChange((index + 1) % items.length);
      }
      if (event.key === "ArrowLeft" && index !== null) {
        onChange((index - 1 + items.length) % items.length);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, index, items.length, onClose, onChange]);

  if (!item || index === null) return null;

  return (
    <div className="fixed inset-0 z-[70] bg-[var(--overlay)]">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={item.caption}
        tabIndex={-1}
        className="flex h-full flex-col px-4 py-4 sm:px-8"
        onTouchStart={(event) => {
          startX.current = event.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          if (startX.current == null) return;
          const delta = (event.changedTouches[0]?.clientX ?? startX.current) - startX.current;
          if (delta > 48) onChange((index - 1 + items.length) % items.length);
          if (delta < -48) onChange((index + 1) % items.length);
          startX.current = null;
        }}
      >
        <div className="flex items-center justify-between text-white">
          <p className="text-sm">
            {index + 1} / {items.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 place-items-center rounded-full bg-white/10"
            aria-label="Close photograph"
          >
            <X size={18} />
          </button>
        </div>
        <div className="relative my-4 min-h-0 flex-1">
          <SafeImage
            src={item.src}
            alt={item.alt}
            fill
            sizes="100vw"
            className="object-contain"
            priority
          />
        </div>
        <div className="flex items-center justify-between gap-4 text-white">
          <button
            type="button"
            aria-label="Previous photograph"
            onClick={() => onChange((index - 1 + items.length) % items.length)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10"
          >
            <ChevronLeft size={18} />
          </button>
          <p className="text-center text-sm leading-relaxed">{item.caption}</p>
          <button
            type="button"
            aria-label="Next photograph"
            onClick={() => onChange((index + 1) % items.length)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
