"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@workspace/ui/components/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { RefreshCw } from "lucide-react";
import EventGalleryManager from "@/components/event/event-gallery-manager";
import { useGetEventGalleryImagesQuery } from "@/store/api/event-api";
import { EventGalleryImage } from "@workspace/types/event";

const QUERY_ARG = "limit=100&sortBy=rank:asc";
const PREVIEW_COUNT = 4;

export default function EventGalleryPreviewCard() {
  const { data, isLoading, isError, refetch } =
    useGetEventGalleryImagesQuery(QUERY_ARG);

  const images: EventGalleryImage[] = data?.results ?? [];
  const activeImages = images.filter((img) => img.isActive);
  const hiddenImages = images.filter((img) => !img.isActive);
  const previewImages = activeImages.slice(0, PREVIEW_COUNT);
  const moreCount = Math.max(activeImages.length - PREVIEW_COUNT, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Landing Page Gallery</CardTitle>
        <CardDescription>
          Manage images shown in the gallery section on the public event landing
          page.
        </CardDescription>
        <CardAction>
          <EventGalleryManager />
        </CardAction>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <PreviewSkeleton />
        ) : isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : images.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <PreviewGrid images={previewImages} moreCount={moreCount} />
            <div className="mt-3 text-xs text-muted-foreground">
              {activeImages.length} visible
              {hiddenImages.length > 0
                ? ` · ${hiddenImages.length} hidden`
                : ""}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function PreviewGrid({
  images,
  moreCount,
}: {
  images: EventGalleryImage[];
  moreCount: number;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {images.map((image, index) => (
        <PreviewThumbnail
          key={image.id}
          image={image}
          isMore={moreCount > 0 && index === images.length - 1}
          moreCount={moreCount}
        />
      ))}
    </div>
  );
}

function PreviewThumbnail({
  image,
  isMore,
  moreCount,
}: {
  image: EventGalleryImage;
  isMore: boolean;
  moreCount: number;
}) {
  const [error, setError] = useState(false);

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-md border bg-muted">
      {error ? (
        <div className="flex h-full w-full items-center justify-center text-muted-foreground">
          <span className="sr-only">Image failed to load</span>
        </div>
      ) : (
        <Image
          src={image.url}
          alt={`Gallery image ${image.rank}`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 50vw, 25vw"
          onError={() => setError(true)}
        />
      )}
      {isMore ? (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
          <span className="text-xs font-medium text-white">
            +{moreCount} more
          </span>
        </div>
      ) : null}
    </div>
  );
}

function PreviewSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {Array.from({ length: PREVIEW_COUNT }).map((_, index) => (
        <div
          key={index}
          className="aspect-square w-full animate-pulse rounded-md bg-muted"
        />
      ))}
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 py-4 text-center">
      <p className="text-sm text-muted-foreground">
        Failed to load gallery images.
      </p>
      <Button type="button" size="sm" variant="outline" onClick={onRetry}>
        <RefreshCw className="size-4 mr-1" />
        Retry
      </Button>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-10 text-center">
      <p className="text-muted-foreground text-sm">No gallery images yet.</p>
      <p className="text-muted-foreground text-xs mt-1">
        Use Manage Gallery in the card header to add images.
      </p>
    </div>
  );
}
