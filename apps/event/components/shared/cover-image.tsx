"use client";

import * as React from "react";
import Image from "next/image";
import { CalendarIcon } from "lucide-react";

import { cn } from "@workspace/ui/lib/utils";

type CoverImageProps = {
  /** Image URL. When missing, `fallback` (or the default placeholder) renders. */
  src?: string | null;
  alt: string;
  /** Sizing for the frame — keep the surface's current size/aspect ratio here. */
  className?: string;
  /** Extra classes for the sharp foreground image (e.g. grayscale). */
  imgClassName?: string;
  /** Extra classes for the blurred backdrop layer. */
  blurClassName?: string;
  /** Custom empty state (e.g. initials avatar). */
  fallback?: React.ReactNode;
  sizes?: string;
  priority?: boolean;
};

/**
 * Event cover that always shows the complete uploaded image.
 *
 * The frame keeps its own size/aspect ratio, the image is centred with
 * `object-contain` (never cropped or zoomed), and any leftover space is filled
 * with a blurred copy of the same image.
 */
export function CoverImage({
  src,
  alt,
  className,
  imgClassName,
  blurClassName,
  fallback,
  sizes = "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw",
  priority = false,
}: CoverImageProps) {
  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {src ? (
        <>
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 scale-110 bg-cover bg-center blur-xl opacity-60",
              blurClassName,
            )}
            style={{ backgroundImage: `url("${src}")` }}
          />
          <Image
            unoptimized
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className={cn("object-contain object-center", imgClassName)}
          />
        </>
      ) : (
        (fallback ?? (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-orange-100 to-amber-50">
            <CalendarIcon className="size-8 text-orange-300" />
          </div>
        ))
      )}
    </div>
  );
}
