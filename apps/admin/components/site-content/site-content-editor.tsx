"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import Image from "next/image";
import { CloudAlertIcon, SaveIcon, Trash2Icon, UploadIcon } from "lucide-react";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";
import { Spinner } from "@workspace/ui/components/spinner";
import { Switch } from "@workspace/ui/components/switch";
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
import { RichTextEditor } from "@/rich-text-editor";
import {
  ContentScopeEnum,
  SiteContent,
  SiteContentTypeEnum,
} from "@workspace/types/site-content";
import {
  useDeleteSiteContentMutation,
  useGetSiteContentsQuery,
  useUpdateSiteContentMutation,
} from "@/store/api/site-content-api";
import {
  effectiveDateToInput,
  scopeLabel,
  typeLabel,
} from "@/components/site-content/site-content-utils";
import { cn } from "@workspace/ui/lib/utils";
import { useUploadAssetMutation } from "@/store/api/asset-api";

type LocalDraft = {
  title: string;
  slug: string;
  body: string;
  effectiveDate: string;
  isPublished: boolean;
};

function emptyDraft(
  scope: ContentScopeEnum,
  type: SiteContentTypeEnum,
): LocalDraft {
  return {
    title:
      type === SiteContentTypeEnum.CHATBOT_ICON
        ? "Chatbot Launcher Icon"
        : `${typeLabel(type)} - ${scopeLabel(scope)}`,
    slug:
      type === SiteContentTypeEnum.CHATBOT_ICON
        ? "chatbot-icon"
        : type === SiteContentTypeEnum.PRIVACY_POLICY
          ? "privacy-policy"
          : "terms-of-service",
    body: "",
    effectiveDate: new Date().toISOString().slice(0, 10),
    isPublished: true,
  };
}

function documentToDraft(document: SiteContent): LocalDraft {
  return {
    title: document.title,
    slug: document.slug,
    body: document.body,
    effectiveDate: effectiveDateToInput(document.effectiveDate),
    isPublished: document.isPublished,
  };
}

export function SiteContentEditor({
  scope,
  type,
}: {
  scope: ContentScopeEnum;
  type: SiteContentTypeEnum;
}) {
  const { data, isLoading, isError } = useGetSiteContentsQuery({
    scope,
    type,
    limit: 1,
  });
  const document = data?.results[0];
  const [draft, setDraft] = useState<LocalDraft>(() => emptyDraft(scope, type));
  const [updateSiteContent, { isLoading: isSaving }] =
    useUpdateSiteContentMutation();
  const [deleteSiteContent, { isLoading: isDeleting }] =
    useDeleteSiteContentMutation();
  const [uploadAsset, { isLoading: isUploading }] = useUploadAssetMutation();
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(document ? documentToDraft(document) : emptyDraft(scope, type));
  }, [document, scope, type]);

  const hasChanges =
    !document ||
    JSON.stringify(draft) !== JSON.stringify(documentToDraft(document));

  async function save() {
    try {
      await updateSiteContent({
        scope,
        type,
        body: { ...draft, effectiveDate: draft.effectiveDate || undefined },
      }).unwrap();
      toast.success(`${typeLabel(type)} saved`);
    } catch {
      toast.error("Failed to save content");
    }
  }

  async function unpublish() {
    try {
      await deleteSiteContent({ scope, type }).unwrap();
      toast.success(`${typeLabel(type)} unpublished`);
    } catch {
      toast.error("Failed to unpublish content");
    }
  }

  async function uploadIcon(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["image/png", "image/webp"].includes(file.type)) {
      toast.error("Choose a transparent PNG or WebP image");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);
      const asset = await uploadAsset(formData).unwrap();
      setDraft((current) => ({ ...current, body: asset.url }));
      toast.success("Chatbot icon uploaded");
    } catch {
      toast.error("Failed to upload chatbot icon");
    }
  }

  if (isLoading)
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  if (isError) {
    return (
      <div className="flex flex-col items-center gap-2 py-16 text-center">
        <CloudAlertIcon className="size-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          Could not load this document.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {type === SiteContentTypeEnum.CHATBOT_ICON ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Chatbot launcher image</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Upload a transparent PNG or WebP. The image is shown without a
              background on all public sites.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex size-24 shrink-0 items-center justify-center rounded-lg border border-dashed bg-[linear-gradient(45deg,#e5e7eb_25%,transparent_25%),linear-gradient(-45deg,#e5e7eb_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e5e7eb_75%),linear-gradient(-45deg,transparent_75%,#e5e7eb_75%)] bg-[length:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0]">
                {draft.body ? (
                  <Image
                    src={draft.body}
                    alt="Chatbot icon preview"
                    width={72}
                    height={72}
                    unoptimized
                    className="size-[72px] object-contain"
                  />
                ) : (
                  <span className="text-xs text-muted-foreground">
                    No image
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/webp"
                  className="hidden"
                  onChange={uploadIcon}
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={isUploading}
                  onClick={() => fileRef.current?.click()}
                >
                  <UploadIcon className="size-4" />
                  {isUploading ? "Uploading..." : "Upload image"}
                </Button>
                {draft.body ? (
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setDraft({ ...draft, body: "" })}
                  >
                    Remove image
                  </Button>
                ) : null}
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Document details</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-sm font-medium">Title</label>
                <Input
                  value={draft.title}
                  onChange={(event) =>
                    setDraft({ ...draft, title: event.target.value })
                  }
                  placeholder="Enter document title"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Slug</label>
                <Input
                  value={draft.slug}
                  onChange={(event) =>
                    setDraft({ ...draft, slug: event.target.value })
                  }
                  placeholder="terms-of-service"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Effective date</label>
                <Input
                  type="date"
                  value={draft.effectiveDate}
                  onChange={(event) =>
                    setDraft({ ...draft, effectiveDate: event.target.value })
                  }
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  checked={draft.isPublished}
                  onCheckedChange={(isPublished) =>
                    setDraft({ ...draft, isPublished })
                  }
                />
                <label className="text-sm font-medium">
                  Published on the public site
                </label>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-none">
            <CardHeader>
              <CardTitle className="text-base">Document content</CardTitle>
            </CardHeader>
            <RichTextEditor
              value={draft.body}
              className={cn("h-full min-h-56 w-full min-w-0 rounded-lg px-3")}
              onChange={(body) =>
                setDraft({
                  ...draft,
                  body: typeof body === "string" ? body : "",
                })
              }
              placeholder={`${typeLabel(type)} content...`}
            />
          </Card>
        </>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {document ? (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" disabled={isDeleting}>
                <Trash2Icon className="size-4" /> Unpublish
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Unpublish this {typeLabel(type).toLowerCase()}?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This removes the {typeLabel(type).toLowerCase()} from the
                  public site. You can restore it by saving it again.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={unpublish} disabled={isDeleting}>
                  {isDeleting ? "Unpublishing..." : "Unpublish"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : (
          <span />
        )}
        <Button
          onClick={save}
          disabled={
            isSaving || !hasChanges || (!document && !draft.body.trim())
          }
        >
          <SaveIcon className="size-4" />{" "}
          {isSaving
            ? "Saving..."
            : document
              ? "Save changes"
              : type === SiteContentTypeEnum.CHATBOT_ICON
                ? "Create icon setting"
                : "Create document"}
        </Button>
      </div>
    </div>
  );
}
