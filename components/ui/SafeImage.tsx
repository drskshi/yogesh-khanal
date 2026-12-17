"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function SafeImage({ alt, className, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="grid min-h-48 place-items-center bg-mist px-6 py-16 text-center text-sm text-muted"
      >
        Photograph unavailable
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
