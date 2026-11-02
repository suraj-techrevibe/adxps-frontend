"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Reorder, useDragControls } from "motion/react";
import {
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ChevronUp,
  ChevronDown,
  GripVertical,
  Upload,
  X,
} from "lucide-react";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Badge } from "@workspace/ui/components/badge";
import { Spinner } from "@workspace/ui/components/spinner";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@workspace/ui/components/alert-dialog";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
  FileUploadTrigger,
} from "@workspace/ui/components/file-upload";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet";
import { useUploadAssetMutation } from "@/store/api/asset-api";
import {
  useGetEventGalleryImagesQuery,
  useAddEventGalleryImageMutation,
  useUpdateEventGalleryImageMutation,
  useReorderEventGalleryImagesMutation,
  useDeleteEventGalleryImageMutation,
} from "@/store/api/event-api";
import { EventGalleryImage } from "@workspace/types/event";

/**
 * Applies a locally saved id order on top of the server-provided images.
 * Images that appeared since the order was saved (e.g. a newly added or
 * unhidden image) are kept at the end, mirroring the backend behaviour.
 */
function applyOrderedIds(
  images: EventGalleryImage[],
  orderedIds: string[] | null
): EventGalleryImage[] {
  if (!orderedIds) return images;

  const byId = new Map(images.map((image) => [image.id, image]));
  const ordered = orderedIds
    .map((id) => byId.get(id))
    .filter((image): image is EventGalleryImage => Boolean(image));

  for (const image of images) {
    if (!orderedIds.includes(image.id)) ordered.push(image);
  }

  return ordered;
}

/** How long to wait after the user stops reordering before persisting. */
const REORDER_DEBOUNCE_MS = 400;

export function EventGalleryManagerContent() {
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [pendingOrderIds, setPendingOrderIds] = useState<string[] | null>(null);

  const { data, isLoading, isFetching } = useGetEventGalleryImagesQuery(
    "limit=100&sortBy=rank:asc",
  );
  const [uploadAsset, { isLoading: isUploading }] = useUploadAssetMutation();
  const [addImage, { isLoading: isAdding }] = useAddEventGalleryImageMutation();
  const [updateImage] = useUpdateEventGalleryImageMutation();
  const [reorderImages, { isLoading: isReordering }] =
    useReorderEventGalleryImagesMutation();
  const [deleteImage] = useDeleteEventGalleryImageMutation();

  // Refs give the debounced persist effect and the unmount flush access to the
  // latest mutation handle and in-flight state without re-running themselves.
  const reorderImagesRef = useRef(reorderImages);
  const pendingOrderIdsRef = useRef(pendingOrderIds);
  const isReorderingRef = useRef(isReordering);
  const lastSentOrderRef = useRef<string | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    reorderImagesRef.current = reorderImages;
  }, [reorderImages]);
  useEffect(() => {
    pendingOrderIdsRef.current = pendingOrderIds;
    isReorderingRef.current = isReordering;
  }, [pendingOrderIds, isReordering]);
  useEffect(() => () => {
    mountedRef.current = false;
  }, []);


  const images = useMemo<EventGalleryImage[]>(() => data?.results ?? [], [data]);
  const activeImages = useMemo(
    () => images.filter((img) => img.isActive),
    [images]
  );
  const hiddenImages = useMemo(
    () => images.filter((img) => !img.isActive),
    [images]
  );
  const orderedImages = useMemo(
    () => applyOrderedIds(activeImages, pendingOrderIds),
    [activeImages, pendingOrderIds]
  );

  // Show the optimistic order immediately; only the *persist* is debounced.
  const debouncedOrderIds = useDebounce(pendingOrderIds, REORDER_DEBOUNCE_MS);

  // Drop the optimistic order once the server order reflects it
  useEffect(() => {
    if (!pendingOrderIds) return;

    const serverIds = activeImages.map((image) => image.id);
    const matchesOrder =
      serverIds.length === pendingOrderIds.length &&
      serverIds.every((id, index) => id === pendingOrderIds[index]);

    if (matchesOrder) {
      lastSentOrderRef.current = null;
      setPendingOrderIds(null);
    }
  }, [activeImages, pendingOrderIds]);

  async function handleUpload() {
    if (!uploadFiles[0]) return;
    try {
      const formData = new FormData();
      formData.append("file", uploadFiles[0]);
      const asset = await uploadAsset(formData).unwrap();
      await addImage({
        url: asset.url,
        isActive: true,
      }).unwrap();
      setUploadFiles([]);
      setUploadModalOpen(false);
      toast.success("Gallery image added.");
    } catch {
      toast.error("Failed to add gallery image.");
    }
  }

  async function handleToggleActive(image: EventGalleryImage) {
    try {
      await updateImage({
        id: image.id,
        body: { isActive: !image.isActive },
      }).unwrap();
      toast.success(image.isActive ? "Image hidden." : "Image visible.");
    } catch {
      toast.error("Failed to update image.");
    }
  }

  /**
   * Dispatches a reorder request. The display already shows this order
   * optimistically, so on failure we just drop the local order and let the
   * next refetch restore the last known-good state.
   */
  async function dispatchPersistOrder(nextOrderIds: string[]) {
    if (isReorderingRef.current) return;
    const nextKey = nextOrderIds.join(",");
    if (lastSentOrderRef.current === nextKey) return;

    lastSentOrderRef.current = nextKey;
    try {
      await reorderImagesRef.current({ ids: nextOrderIds }).unwrap();
    } catch {
      if (mountedRef.current) {
        lastSentOrderRef.current = null;
        setPendingOrderIds(null);
        toast.error("Failed to reorder image.");
      }
    }
  }

  // Coalesce rapid drags / arrow clicks into at most one request per pause:
  // the request only fires once the user has held this order for
  // REORDER_DEBOUNCE_MS. While a request is already in flight the effect
  // waits for it to settle (isReordering flips) instead of racing, so the
  // latest held order always wins.
  useEffect(() => {
    if (!debouncedOrderIds || isReorderingRef.current) return;

    const serverKey = activeImages.map((image) => image.id).join(",");
    if (serverKey === debouncedOrderIds.join(",")) {
      lastSentOrderRef.current = null;
      setPendingOrderIds(null);
      return;
    }

    void dispatchPersistOrder(debouncedOrderIds);
  }, [debouncedOrderIds, activeImages, isReordering]);

  // Flush any pending reorder on unmount so a drag immediately followed by
  // closing the sheet isn't silently dropped. Reads refs only, so the empty
  // dependency array is intentional.
  useEffect(() => {
    return () => {
      const pending = pendingOrderIdsRef.current;
      if (!pending || isReorderingRef.current) return;
      if (lastSentOrderRef.current === pending.join(",")) return;
      void reorderImagesRef.current({ ids: pending }).unwrap();
    };
  }, []);

  function handleDragReorder(newOrder: EventGalleryImage[]) {
    // Optimistically update the local order; the debounced effect above
    // coalesces the persist so a single drag only sends one request.
    setPendingOrderIds(newOrder.map((image) => image.id));
  }

  function handleReorder(image: EventGalleryImage, direction: "up" | "down") {
    const index = orderedImages.findIndex((item) => item.id === image.id);
    if (index === -1) return;

    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= orderedImages.length) return;

    const nextOrderIds = orderedImages.map((item) => item.id);
    nextOrderIds.splice(index, 1);
    nextOrderIds.splice(targetIndex, 0, image.id);

    setPendingOrderIds(nextOrderIds);
  }

  async function handleDelete(id: string) {
    try {
      await deleteImage(id).unwrap();
      toast.success("Image deleted.");
    } catch {
      toast.error("Failed to delete image.");
    }
  }

  const isProcessing = isUploading || isAdding;

  function handleFileReject(_file: File, message: string) {
    toast.error(message);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Upload trigger */}
      <div className="flex justify-end">
        <Dialog open={uploadModalOpen} onOpenChange={setUploadModalOpen}>
          <DialogTrigger asChild>
            <Button type="button" size="sm" variant="outline">
              <Plus className="size-4 mr-1" />
              Add Image
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Gallery Image</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <FileUpload
                accept="image/png, image/jpg, image/jpeg"
                maxFiles={1}
                maxSize={2 * 1024 * 1024}
                value={uploadFiles}
                onValueChange={setUploadFiles}
                onFileReject={handleFileReject}
                disabled={isProcessing}
              >
                <FileUploadDropzone>
                  <div className="flex flex-col items-center gap-1 text-center">
                    <div className="flex items-center justify-center rounded-full border p-2.5">
                      <Upload className="size-5 text-muted-foreground" />
                    </div>
                    <p className="font-medium text-sm">Drag & drop image here</p>
                    <p className="text-muted-foreground text-xs">
                      PNG, JPG, JPEG up to 2MB
                    </p>
                  </div>
                  <FileUploadTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2 w-fit"
                      type="button"
                    >
                      Browse file
                    </Button>
                  </FileUploadTrigger>
                </FileUploadDropzone>
                <FileUploadList>
                  {uploadFiles.map((file, index) => (
                    <FileUploadItem key={index} value={file}>
                      <FileUploadItemPreview />
                      <FileUploadItemMetadata />
                      <FileUploadItemDelete asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="size-7"
                          onClick={() => setUploadFiles([])}
                          disabled={isProcessing}
                        >
                          {isProcessing ? <Spinner /> : <X className="size-4" />}
                        </Button>
                      </FileUploadItemDelete>
                    </FileUploadItem>
                  ))}
                </FileUploadList>
              </FileUpload>
              <Button
                type="button"
                onClick={handleUpload}
                disabled={!uploadFiles[0] || isProcessing}
                className="w-full"
              >
                {isProcessing ? <Spinner className="mr-2" /> : null}
                {isProcessing ? "Uploading…" : "Add Image"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Gallery list */}
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Spinner />
        </div>
      ) : images.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-10 text-center">
          <p className="text-muted-foreground text-sm">
            No gallery images yet.
          </p>
          <p className="text-muted-foreground text-xs mt-1">
            Upload an image above to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {isFetching && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Spinner className="size-3" />
              <span>Refreshing…</span>
            </div>
          )}

          {/* Active images — drag to reorder (arrows kept as a fallback) */}
          {orderedImages.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Visible on landing page ({orderedImages.length})
              </p>
              <Reorder.Group
                as="div"
                axis="y"
                values={orderedImages}
                onReorder={handleDragReorder}
                className="space-y-1.5"
              >
                {orderedImages.map((image, index) => (
                  <SortableGalleryImageRow
                    key={image.id}
                    image={image}
                    position={index + 1}
                    isFirst={index === 0}
                    isLast={index === orderedImages.length - 1}
                    dragDisabled={isReordering}
                    onToggleActive={handleToggleActive}
                    onReorder={handleReorder}
                    onDelete={handleDelete}
                  />
                ))}
              </Reorder.Group>
            </div>
          )}

          {/* Hidden images — no rank controls */}
          {hiddenImages.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Hidden ({hiddenImages.length})
              </p>
              {hiddenImages.map((image, index) => (
                <GalleryImageRow
                  key={image.id}
                  image={image}
                  position={index + 1}
                  isFirst={false}
                  isLast={false}
                  showRankControls={false}
                  onToggleActive={handleToggleActive}
                  onReorder={handleReorder}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function EventGalleryManager() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button type="button" size="sm" variant="outline">
          Manage Gallery
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="sm:max-w-[36rem] flex flex-col"
      >
        <SheetHeader>
          <SheetTitle>Manage Landing Page Gallery</SheetTitle>
          <SheetDescription>
            Manage images displayed in the gallery section on the landing page.
            Drag the handle (or use the arrows) to reorder; hide to remove an
            image without deleting it.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-4 pb-4">
          <EventGalleryManagerContent />
        </div>
      </SheetContent>
    </Sheet>
  );
}

interface GalleryImageRowProps {
  image: EventGalleryImage;
  /** 1-based position inside the list it is rendered in */
  position: number;
  isFirst: boolean;
  isLast: boolean;
  showRankControls: boolean;
  dragDisabled?: boolean;
  onDragHandlePointerDown?: (event: React.PointerEvent<HTMLElement>) => void;
  onToggleActive: (image: EventGalleryImage) => void;
  onReorder: (image: EventGalleryImage, direction: "up" | "down") => void;
  onDelete: (id: string) => void;
}

/** Visible gallery image that can be dragged by its handle to reorder. */
function SortableGalleryImageRow({
  dragDisabled = false,
  ...rowProps
}: Omit<GalleryImageRowProps, "showRankControls">) {
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      as="div"
      value={rowProps.image}
      dragControls={dragControls}
      dragListener={false}
      whileDrag={{ scale: 1.02, boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)" }}
      className="rounded-md bg-background"
    >
      <GalleryImageRow
        {...rowProps}
        showRankControls
        dragDisabled={dragDisabled}
        onDragHandlePointerDown={(event) => dragControls.start(event)}
      />
    </Reorder.Item>
  );
}

function GalleryImageRow({
  image,
  position,
  isFirst,
  isLast,
  showRankControls,
  dragDisabled = false,
  onDragHandlePointerDown,
  onToggleActive,
  onReorder,
  onDelete,
}: GalleryImageRowProps) {
  return (
    <div className="flex items-center gap-2 rounded-md border p-2.5">
      {/* Rank + drag handle (active images only) */}
      {showRankControls ? (
        <>
          <div className="flex flex-col items-center gap-0.5 text-muted-foreground shrink-0">
            <button
              type="button"
              aria-label={`Drag to reorder image ${position}`}
              title="Drag to reorder"
              disabled={dragDisabled}
              onPointerDown={onDragHandlePointerDown}
              className="touch-none cursor-grab active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-50"
            >
              <GripVertical className="size-3.5" />
            </button>
            <span className="text-xs font-medium tabular-nums">
              {position}
            </span>
          </div>

          {/* Reorder buttons */}
          <div className="flex flex-col gap-0.5 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className="size-6"
              disabled={isFirst}
              onClick={() => onReorder(image, "up")}
              title="Move up"
            >
              <ChevronUp className="size-3" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-6"
              disabled={isLast}
              onClick={() => onReorder(image, "down")}
              title="Move down"
            >
              <ChevronDown className="size-3" />
            </Button>
          </div>
        </>
      ) : (
        <div className="w-8 shrink-0" />
      )}

      {/* Thumbnail */}
      <div className="relative size-12 shrink-0 rounded overflow-hidden border bg-muted">
        <Image
          src={image.url}
          alt={`Gallery image ${position}`}
          fill
          className="object-cover"
          sizes="48px"
        />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Status badge */}
      <div className="shrink-0">
        <Badge
          variant={image.isActive ? "default" : "secondary"}
          className="text-xs"
        >
          {image.isActive ? "Visible" : "Hidden"}
        </Badge>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="size-7"
          onClick={() => onToggleActive(image)}
          title={image.isActive ? "Hide image" : "Show image"}
        >
          {image.isActive ? (
            <EyeOff className="size-3.5 text-muted-foreground" />
          ) : (
            <Eye className="size-3.5 text-muted-foreground" />
          )}
        </Button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-7 text-destructive hover:text-destructive"
              title="Delete image"
            >
              <Trash2 className="size-3.5" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete gallery image?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove the image from the landing page
                gallery.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                onClick={() => onDelete(image.id)}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
