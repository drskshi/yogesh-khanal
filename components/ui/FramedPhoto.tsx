"use client";

import { SafeImage } from "@/components/ui/SafeImage";

export function FramedPhoto({
  src,
  alt,
  width,
  height,
  caption,
  priority = false,
  sizes,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  priority?: boolean;
  sizes: string;
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-line border-t-2 border-t-accent bg-mist shadow-portrait">
        <SafeImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes={sizes}
          className="h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-sm leading-relaxed text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
