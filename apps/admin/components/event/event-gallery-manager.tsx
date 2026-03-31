"use client";

import React, { useState } from "react";
import Image from "next/image";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card";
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
import { useUploadAssetMutation } from "@/store/api/asset-api";
import {
  useGetEventGalleryImagesQuery,
  useAddEventGalleryImageMutation,
  useUpdateEventGalleryImageMutation,
  useReorderEventGalleryImageMutation,
  useDeleteEventGalleryImageMutation,
} from "@/store/api/event-api";
import { EventGalleryImage } from "@workspace/types/event";

export default function EventGalleryManager() {
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const { data, isLoading, isFetching } = useGetEventGalleryImagesQuery("limit=100&sortBy=rank:asc");
  const [uploadAsset, { isLoading: isUploading }] = useUploadAssetMutation();
  const [addImage, { isLoading: isAdding }] = useAddEventGalleryImageMutation();
  const [updateImage] = useUpdateEventGalleryImageMutation();
  const [reorderImage] = useReorderEventGalleryImageMutation();
  const [deleteImage] = useDeleteEventGalleryImageMutation();

  const images: EventGalleryImage[] = data?.results ?? [];
  const activeImages = images.filter((img) => img.isActive);
  const hiddenImages = images.filter((img) => !img.isActive);

  async function handleUpload() {
    if (!uploadFiles[0]) return;
    try {
      const formData = new FormData();
      formData.append("file", uploadFiles[0]);
      const asset = await uploadAsset(formData).unwrap();
      await addImage({
        url: asset.url,
        rank: images.length + 1,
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
      await updateImage({ id: image.id, body: { isActive: !image.isActive } }).unwrap();
      toast.success(image.isActive ? "Image hidden." : "Image visible.");
    } catch {
      toast.error("Failed to update image.");
    }
  }

  async function handleReorder(image: EventGalleryImage, direction: "up" | "down") {
    const newRank = direction === "up" ? image.rank - 1 : image.rank + 1;
    if (newRank < 1 || newRank > activeImages.length) return;
    try {
      await reorderImage({ id: image.id, body: { rank: newRank } }).unwrap();
    } catch {
      toast.error("Failed to reorder image.");
    }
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
    <Card>
      <CardHeader>
        <CardTitle>Landing Page Gallery</CardTitle>
        <CardDescription>
          Manage images displayed in the gallery section on the landing page. Drag or use arrows to reorder.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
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
                      <p className="text-muted-foreground text-xs">PNG, JPG, JPEG up to 2MB</p>
                    </div>
                    <FileUploadTrigger asChild>
                      <Button variant="outline" size="sm" className="mt-2 w-fit" type="button">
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
          <div className="flex items-center justify-center py-12">
            <Spinner />
          </div>
        ) : images.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-12 text-center">
            <p className="text-muted-foreground text-sm">No gallery images yet.</p>
            <p className="text-muted-foreground text-xs mt-1">Upload an image above to get started.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {isFetching && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Spinner className="size-3" />
                <span>Refreshing…</span>
              </div>
            )}

            {/* Active images — ranked */}
            {activeImages.length > 0 && (() => {
              const centerIndex = Math.floor(activeImages.length / 2);
              return (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    Visible on landing page ({activeImages.length})
                  </p>
                  {activeImages.map((image, index) => (
                    <GalleryImageRow
                      key={image.id}
                      image={image}
                      isFirst={index === 0}
                      isLast={index === activeImages.length - 1}
                      isCenter={index === centerIndex}
                      showRankControls
                      onToggleActive={handleToggleActive}
                      onReorder={handleReorder}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              );
            })()}

            {/* Hidden images — no rank controls */}
            {hiddenImages.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Hidden ({hiddenImages.length})
                </p>
                {hiddenImages.map((image) => (
                  <GalleryImageRow
                    key={image.id}
                    image={image}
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
      </CardContent>
    </Card>
  );
}

interface GalleryImageRowProps {
  image: EventGalleryImage;
  isFirst: boolean;
  isLast: boolean;
  isCenter?: boolean;
  showRankControls: boolean;
  onToggleActive: (image: EventGalleryImage) => void;
  onReorder: (image: EventGalleryImage, direction: "up" | "down") => void;
  onDelete: (id: string) => void;
}

function GalleryImageRow({
  image,
  isFirst,
  isLast,
  isCenter = false,
  showRankControls,
  onToggleActive,
  onReorder,
  onDelete,
}: GalleryImageRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border p-3">
      {/* Rank + grip (active images only) */}
      {showRankControls ? (
        <>
          <div className="flex flex-col items-center gap-1 text-muted-foreground shrink-0">
            <GripVertical className="size-4" />
            <span className="text-xs font-medium tabular-nums">{image.rank}</span>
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
        <div className="w-10 shrink-0" />
      )}

      {/* Thumbnail */}
      <div className="relative size-16 shrink-0 rounded-md overflow-hidden border bg-muted">
        <Image
          src={image.url}
          alt={`Gallery image ${image.rank}`}
          fill
          className="object-cover"
          sizes="64px"
        />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Status badge */}
      <div className="flex items-center gap-1.5 shrink-0">
        {isCenter && (
          <Badge variant="outline" className="text-xs border-blue-500 text-blue-600">
            Center
          </Badge>
        )}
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
          className="size-8"
          onClick={() => onToggleActive(image)}
          title={image.isActive ? "Hide image" : "Show image"}
        >
          {image.isActive ? (
            <EyeOff className="size-4 text-muted-foreground" />
          ) : (
            <Eye className="size-4 text-muted-foreground" />
          )}
        </Button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-destructive hover:text-destructive"
              title="Delete image"
            >
              <Trash2 className="size-4" />
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete gallery image?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove the image from the landing page gallery.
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
