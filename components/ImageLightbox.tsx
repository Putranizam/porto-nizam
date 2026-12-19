"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export default function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!image) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#09090B]/95 p-4 sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup tampilan gambar"
        className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors duration-200 hover:border-border-strong hover:text-accent sm:top-6 sm:right-6"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-3"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="92vw"
          className="max-h-[82vh] w-auto rounded-lg border border-border object-contain"
          priority
        />
        {image.label && (
          <p className="text-center font-mono text-xs text-muted">
            {image.label}
          </p>
        )}
      </div>
    </div>
  );
}
