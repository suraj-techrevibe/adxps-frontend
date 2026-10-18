"use client";

import * as React from "react";
import Image from "next/image";
import Cropper, { type Area } from "react-easy-crop";
import { CheckIcon, ImageIcon, RefreshCcwIcon, XIcon } from "lucide-react";

import { Button } from "./button";
import { Slider } from "./slider";
import { Spinner } from "./spinner";
import { toast } from "./sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./dialog";
import { cn } from "../lib/utils";
import { createCroppedImageFile } from "../lib/crop-image";

/**
 * Cover ratios of the event detail hero: `aspect-[2/1] sm:aspect-[21/9] md:aspect-[24/9]`.
 * The crop frame follows the same breakpoints so the selection matches the render.
 */
const COVER_ASPECT_MOBILE = 2 / 1;
const COVER_ASPECT_SM = 21 / 9;
const COVER_ASPECT_MD = 24 / 9;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

function resolveCoverAspect(): number {
  if (typeof window === "undefined") return COVER_ASPECT_MD;
  if (window.matchMedia("(min-width: 768px)").matches) return COVER_ASPECT_MD;
  if (window.matchMedia("(min-width: 640px)").matches) return COVER_ASPECT_SM;
  return COVER_ASPECT_MOBILE;
}

function coverAspectLabel(aspect: number): string {
  if (aspect === COVER_ASPECT_MD) return "24:9";
  if (aspect === COVER_ASPECT_SM) return "21:9";
  return "2:1";
}

function useCoverAspect(): number {
  const [aspect, setAspect] = React.useState(resolveCoverAspect);

  React.useEffect(() => {
    const queries = [
      window.matchMedia("(min-width: 768px)"),
      window.matchMedia("(min-width: 640px)"),
    ];
    const update = () => setAspect(resolveCoverAspect());
    for (const query of queries) query.addEventListener("change", update);
    return () => {
      for (const query of queries) query.removeEventListener("change", update);
    };
  }, []);

  return aspect;
}

export interface EventCoverCropperProps {
  /** Object URL (or remote URL) of the image to position. */
  src: string;
  fileName?: string;
  /** Original file MIME type, so the cropped output keeps the same format. */
  sourceType?: string;
  /** Called with the cropped file; the parent handles the actual upload. */
  onSave: (file: File) => Promise<void> | void;
  onCancel: () => void;
  isSaving?: boolean;
  className?: string;
}

/**
 * Cover image editor: the user drags and zooms the image inside a fixed frame
 * that matches the event detail hero ratio, sees a live 16:9 card preview of
 * the same selection, then saves the cropped result.
 */
export function EventCoverCropper({
  src,
  fileName,
  sourceType,
  onSave,
  onCancel,
  isSaving = false,
  className,
}: EventCoverCropperProps) {
  const aspect = useCoverAspect();
  const aspectLabel = coverAspectLabel(aspect);

  const [crop, setCrop] = React.useState({ x: 0, y: 0 });
  const [zoom, setZoom] = React.useState(MIN_ZOOM);
  const [croppedAreaPixels, setCroppedAreaPixels] = React.useState<Area | null>(null);
  const [naturalSize, setNaturalSize] = React.useState<{ width: number; height: number } | null>(
    null
  );
  const [isProcessing, setIsProcessing] = React.useState(false);

  const isBusy = isSaving || isProcessing;

  const handleCropChange = React.useCallback((nextCrop: { x: number; y: number }) => {
    setCrop(nextCrop);
  }, []);

  const handleCropDataChange = React.useCallback((_area: Area, areaPixels: Area) => {
    setCroppedAreaPixels(areaPixels);
  }, []);

  const handleMediaLoaded = React.useCallback(
    (mediaSize: { naturalWidth: number; naturalHeight: number }) => {
      setNaturalSize({ width: mediaSize.naturalWidth, height: mediaSize.naturalHeight });
    },
    []
  );

  function handleReset() {
    setCrop({ x: 0, y: 0 });
    setZoom(MIN_ZOOM);
  }

  async function handleSave() {
    if (!croppedAreaPixels || isBusy) return;
    try {
      setIsProcessing(true);
      const file = await createCroppedImageFile(src, croppedAreaPixels, {
        fileName,
        sourceType,
      });
      await onSave(file);
    } catch (error) {
      toast.error(
        error instanceof Error && error.message
          ? error.message
          : "Failed to process cover image."
      );
    } finally {
      setIsProcessing(false);
    }
  }

  // Map the selection into a 16:9 card box exactly the way the event cards
  // render it (object-cover, centered), so the user sees the real card crop.
  const cardPreview = React.useMemo(() => {
    if (!croppedAreaPixels || !naturalSize) return null;
    const { x, y, width, height } = croppedAreaPixels;
    if (width <= 0 || height <= 0) return null;

    const cardAspect = 16 / 9;
    const coverAspect = width / height;

    let visX = x;
    let visY = y;
    let visW = width;
    let visH = height;
    if (coverAspect > cardAspect) {
      // Cover is wider than the card: crop the sides (matches object-cover).
      visH = height;
      visW = height * cardAspect;
      visX = x + (width - visW) / 2;
    } else {
      visW = width;
      visH = width / cardAspect;
      visY = y + (height - visH) / 2;
    }
    if (visW <= 0 || visH <= 0) return null;

    return {
      widthPct: (naturalSize.width / visW) * 100,
      leftPct: (-visX / visW) * 100,
      topPct: (-visY / visH) * 100,
    };
  }, [croppedAreaPixels, naturalSize]);

  return (
    <div className={cn("space-y-4", className)}>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_200px]">
        {/* Interactive editing area — same aspect ratio as the detail hero */}
        <div className="space-y-3">
          <div
            className="relative w-full min-h-[150px] overflow-hidden rounded-lg border bg-zinc-900"
            style={{ aspectRatio: String(aspect) }}
          >
            <Cropper
              image={src}
              crop={crop}
              zoom={zoom}
              rotation={0}
              aspect={aspect}
              objectFit="cover"
              restrictPosition
              minZoom={MIN_ZOOM}
              maxZoom={MAX_ZOOM}
              showGrid
              zoomWithScroll
              onCropChange={handleCropChange}
              onZoomChange={setZoom}
              onCropComplete={handleCropDataChange}
              onCropAreaChange={handleCropDataChange}
              onMediaLoaded={handleMediaLoaded}
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="w-12 shrink-0 text-xs font-medium text-muted-foreground">Zoom</span>
            <Slider
              className="flex-1"
              min={MIN_ZOOM}
              max={MAX_ZOOM}
              step={0.01}
              value={[zoom]}
              onValueChange={(values) => setZoom(values[0] ?? MIN_ZOOM)}
              disabled={isBusy}
              aria-label="Zoom cover image"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReset}
              disabled={isBusy}
            >
              <RefreshCcwIcon className="size-3.5" />
              Reset
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">
            Drag to reposition, scroll or pinch to zoom. The bright frame is exactly what gets
            saved ({aspectLabel}).
          </p>
        </div>

        {/* Live preview of how the same selection renders on event cards */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Card preview (16:9)</p>
          <div className="relative w-full aspect-video overflow-hidden rounded-md border bg-muted">
            {cardPreview ? (
              <Image
                src={src}
                alt="Cover card preview"
                width={naturalSize?.width ?? 1}
                height={naturalSize?.height ?? 1}
                unoptimized
                className="absolute max-w-none"
                style={{
                  width: `${cardPreview.widthPct}%`,
                  height: "auto",
                  left: `${cardPreview.leftPct}%`,
                  top: `${cardPreview.topPct}%`,
                }}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <ImageIcon className="size-5 text-muted-foreground" />
              </div>
            )}
          </div>
          <p className="text-[11px] leading-snug text-muted-foreground">
            Shows how this cover appears on the smaller event cards.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isBusy}>
          <XIcon className="size-4" />
          Cancel
        </Button>
        <Button type="button" onClick={handleSave} disabled={isBusy || !croppedAreaPixels}>
          {isBusy ? <Spinner className="size-4" /> : <CheckIcon className="size-4" />}
          Save cover
        </Button>
      </div>
    </div>
  );
}

export interface CoverCropDialogProps {
  /** Object URL of the selected image; `null` closes the dialog. */
  src: string | null;
  fileName?: string;
  sourceType?: string;
  /** Receives the cropped file; the parent uploads it and clears `src` on success. */
  onSave: (file: File) => Promise<void> | void;
  onCancel: () => void;
  isSaving?: boolean;
}

/**
 * Modal wrapper around {@link EventCoverCropper}. Stays open while `src` is set;
 * close is ignored while `isSaving` so an in-flight upload is never discarded.
 * A failed `onSave` should throw — the cropper shows a toast and keeps the dialog open.
 */
export function CoverCropDialog({
  src,
  fileName,
  sourceType,
  onSave,
  onCancel,
  isSaving = false,
}: CoverCropDialogProps) {
  return (
    <Dialog
      open={!!src}
      onOpenChange={(open) => {
        if (!open && !isSaving) onCancel();
      }}
    >
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Crop cover image</DialogTitle>
          <DialogDescription>
            Drag and zoom so the important part sits inside the frame. The frame matches how the
            cover renders on the event detail page.
          </DialogDescription>
        </DialogHeader>
        {src && (
          <EventCoverCropper
            src={src}
            fileName={fileName}
            sourceType={sourceType}
            onSave={onSave}
            onCancel={onCancel}
            isSaving={isSaving}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
