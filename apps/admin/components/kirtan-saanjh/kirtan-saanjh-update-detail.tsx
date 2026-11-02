"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { CloudAlertIcon, Trash2Icon, SaveIcon, UploadIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu";
import { toast } from "@workspace/ui/components/sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@workspace/ui/components/alert-dialog";

import { cn } from "@workspace/ui/lib/utils";
import {
  KirtanSaanjhUpdateStatusEnum,
} from "@workspace/types/kirtan-saanjh";
import {
  useGetKirtanSaanjhUpdateByIdQuery,
  useCreateKirtanSaanjhUpdateMutation,
  useUpdateKirtanSaanjhUpdateMutation,
  useDeleteKirtanSaanjhUpdateMutation,
} from "@/store/api/kirtan-saanjh-api";
import { useUploadAssetMutation } from "@/store/api/asset-api";
import { kirtanSaanjhUpdateStatuses } from "@/constants/kirtan-saanjh/kirtan-saanjh-statuses";

export function KirtanSaanjhUpdateDetail() {
  const params = useParams<{ updateId: string }>();
  const router = useRouter();
  const isNew = params.updateId === "new";

  const { data: update, isLoading, isError } =
    useGetKirtanSaanjhUpdateByIdQuery(params.updateId, { skip: isNew });
  const [createUpdate, { isLoading: isCreating }] =
    useCreateKirtanSaanjhUpdateMutation();
  const [updateUpdate, { isLoading: isUpdating }] =
    useUpdateKirtanSaanjhUpdateMutation();
  const [deleteUpdate, { isLoading: isDeleting }] =
    useDeleteKirtanSaanjhUpdateMutation();
  const [uploadAsset] = useUploadAssetMutation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tag, setTag] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [externalUrl, setExternalUrl] = useState<string | null>("");
  const [status, setStatus] = useState<KirtanSaanjhUpdateStatusEnum>(
    KirtanSaanjhUpdateStatusEnum.DRAFT
  );
  const [order, setOrder] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  React.useEffect(() => {
    if (update) {
      setTitle(update.title);
      setBody(update.body);
      setTag(update.tag || "");
      setImage(update.image);
      setExternalUrl(update.externalUrl || "");
      setStatus(update.status);
      setOrder(update.order);
    }
  }, [update]);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const result = await uploadAsset(formData).unwrap();
      setImage(result.url);
      toast.success("Image uploaded");
    } catch (error: unknown) {
      const message =
        typeof error === "object" && error !== null && "data" in error
          ? (error as { data: { message: string } }).data?.message
          : "Failed to upload image";
      toast.error(message);
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    if (!title.trim() || !body.trim()) {
      toast.error("Title and body are required");
      return;
    }

    const payload = {
      title: title.trim(),
      body: body.trim(),
      tag: tag.trim() || undefined,
      image,
      externalUrl: externalUrl?.trim() || null,
      order,
    };

    try {
      if (isNew) {
        await createUpdate(payload).unwrap();
        toast.success("Update created");
        router.push("/kirtan-saanjh/updates");
      } else {
        await updateUpdate({ id: params.updateId, body: payload }).unwrap();
        toast.success("Update saved");
      }
    } catch (error: unknown) {
      const message =
        typeof error === "object" && error !== null && "data" in error
          ? (error as { data: { message: string } }).data?.message
          : "Failed to save update";
      toast.error(message);
    }
  }

  async function handleDelete() {
    try {
      await deleteUpdate(params.updateId).unwrap();
      toast.success("Update deleted");
      router.push("/kirtan-saanjh/updates");
    } catch (error: unknown) {
      const message =
        typeof error === "object" && error !== null && "data" in error
          ? (error as { data: { message: string } }).data?.message
          : "Failed to delete update";
      toast.error(message);
    }
  }

  if (!isNew && isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Spinner />
      </div>
    );
  }

  if (!isNew && (isError || !update)) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />
        <div className="text-center">
          <h3 className="font-bold text-xl">Unable to load update</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified update could not be found.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{isNew ? "New Update" : "Edit Update"}</CardTitle>
          <div className="flex items-center gap-2">
            {!isNew && (
              <Button
                variant="destructive"
                size="sm"
                disabled={isDeleting}
                onClick={() => setDeleteDialogOpen(true)}
              >
                <Trash2Icon className="h-4 w-4 mr-1" />
                Delete
              </Button>
            )}
            <Button
              variant="default"
              size="sm"
              disabled={isCreating || isUpdating}
              onClick={handleSave}
            >
              <SaveIcon className="h-4 w-4 mr-1" />
              {isNew ? "Create" : "Save"}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <p className="text-sm text-muted-foreground mb-1">Title *</p>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Update title"
            />
          </div>

          <div className="sm:col-span-2">
            <p className="text-sm text-muted-foreground mb-1">Body *</p>
            <Textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Update body text"
              rows={4}
            />
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Tag</p>
            <Input
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="e.g. JULY 2026"
            />
          </div>

          {!isNew && (
            <div>
              <p className="text-sm text-muted-foreground mb-1">Status</p>
              <DropdownMenu>
                <DropdownMenuTrigger asChild disabled={isUpdating}>
                  <span>
                    <Badge
                      variant="outline"
                      className={cn(
                        kirtanSaanjhUpdateStatuses.find((s) => s.value === status)?.className,
                        "cursor-pointer mt-1"
                      )}
                    >
                      {isUpdating ? (
                        <Spinner className="size-3" />
                      ) : (
                        kirtanSaanjhUpdateStatuses.find((s) => s.value === status)?.label || status
                      )}
                    </Badge>
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-36">
                  {kirtanSaanjhUpdateStatuses.map((s) => (
                    <DropdownMenuItem
                      key={s.value}
                      onClick={async () => {
                        if (!isNew && s.value !== status) {
                          try {
                            await updateUpdate({ id: params.updateId, body: { status: s.value } }).unwrap();
                            setStatus(s.value);
                            toast.success(`Status changed to ${s.label}`);
                          } catch (error: unknown) {
                            const message =
                              typeof error === "object" && error !== null && "data" in error
                                ? (error as { data: { message: string } }).data?.message
                                : "Failed to update status";
                            toast.error(message);
                          }
                        } else {
                          setStatus(s.value);
                        }
                      }}
                    >
                      {s.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

          <div>
            <p className="text-sm text-muted-foreground mb-1">Order</p>
            <Input
              type="number"
              value={order}
              onChange={(e) => setOrder(Number(e.target.value))}
            />
          </div>

          <div className="sm:col-span-2">
            <p className="text-sm text-muted-foreground mb-1">External URL</p>
            <Input
              value={externalUrl || ""}
              onChange={(e) => setExternalUrl(e.target.value || null)}
              placeholder="https://tiktok.com/..."
            />
          </div>

          <div className="sm:col-span-2">
            <p className="text-sm text-muted-foreground mb-1">Image</p>
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <Input
                  value={image || ""}
                  onChange={(e) => setImage(e.target.value || null)}
                  placeholder="Image URL or upload below"
                />
              </div>
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpg,image/jpeg"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <Button
                  variant="outline"
                  size="sm"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <UploadIcon className="h-4 w-4 mr-1" />
                  {uploading ? "Uploading..." : "Upload"}
                </Button>
              </div>
            </div>
            {image && (
              <div className="mt-2 relative w-48 h-28 rounded overflow-hidden border">
                <Image
                  src={image}
                  alt="Preview"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Update</AlertDialogTitle>
            <AlertDialogDescription>
              Delete this community update? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
