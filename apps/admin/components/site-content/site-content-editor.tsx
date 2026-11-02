"use client";

import { useEffect, useState } from "react";
import { CloudAlertIcon, SaveIcon, Trash2Icon } from "lucide-react";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";
import { Spinner } from "@workspace/ui/components/spinner";
import { Switch } from "@workspace/ui/components/switch";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@workspace/ui/components/alert-dialog";
import { RichTextEditor } from "@/rich-text-editor";
import { ContentScopeEnum, SiteContent, SiteContentTypeEnum } from "@workspace/types/site-content";
import { useDeleteSiteContentMutation, useGetSiteContentsQuery, useUpdateSiteContentMutation } from "@/store/api/site-content-api";
import { effectiveDateToInput, scopeLabel, typeLabel } from "@/components/site-content/site-content-utils";
import { cn } from "@workspace/ui/lib/utils";

type LocalDraft = {
  title: string;
  slug: string;
  body: string;
  effectiveDate: string;
  isPublished: boolean;
};

function emptyDraft(scope: ContentScopeEnum, type: SiteContentTypeEnum): LocalDraft {
  return {
    title: `${typeLabel(type)} - ${scopeLabel(scope)}`,
    slug: type === SiteContentTypeEnum.PRIVACY_POLICY ? "privacy-policy" : "terms-of-service",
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

export function SiteContentEditor({ scope, type }: { scope: ContentScopeEnum; type: SiteContentTypeEnum }) {
  const { data, isLoading, isError } = useGetSiteContentsQuery({ scope, type, limit: 1 });
  const document = data?.results[0];
  const [draft, setDraft] = useState<LocalDraft>(() => emptyDraft(scope, type));
  const [updateSiteContent, { isLoading: isSaving }] = useUpdateSiteContentMutation();
  const [deleteSiteContent, { isLoading: isDeleting }] = useDeleteSiteContentMutation();

  useEffect(() => {
    setDraft(document ? documentToDraft(document) : emptyDraft(scope, type));
  }, [document, scope, type]);

  const hasChanges = !document || JSON.stringify(draft) !== JSON.stringify(documentToDraft(document));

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

  if (isLoading) return <div className="flex justify-center py-16"><Spinner /></div>;
  if (isError) {
    return <div className="flex flex-col items-center gap-2 py-16 text-center"><CloudAlertIcon className="size-8 text-muted-foreground" /><p className="text-sm text-muted-foreground">Could not load this document.</p></div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Document details</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-sm font-medium">Title</label>
            <Input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="Enter document title" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Slug</label>
            <Input value={draft.slug} onChange={(event) => setDraft({ ...draft, slug: event.target.value })} placeholder="terms-of-service" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Effective date</label>
            <Input type="date" value={draft.effectiveDate} onChange={(event) => setDraft({ ...draft, effectiveDate: event.target.value })} />
          </div>
          <div className="flex items-center gap-3">
            <Switch checked={draft.isPublished} onCheckedChange={(isPublished) => setDraft({ ...draft, isPublished })} />
            <label className="text-sm font-medium">Published on the public site</label>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-none">
        <CardHeader><CardTitle className="text-base">Document content</CardTitle></CardHeader>
        <RichTextEditor value={draft.body}
          className={cn("h-full min-h-56 w-full min-w-0 rounded-lg px-3")}
          onChange={(body) => setDraft({ ...draft, body: typeof body === "string" ? body : "" })} placeholder={`${typeLabel(type)} content...`} />
      </Card>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {document ? (
          <AlertDialog>
            <AlertDialogTrigger asChild><Button variant="outline" disabled={isDeleting}><Trash2Icon className="size-4" /> Unpublish</Button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader><AlertDialogTitle>Unpublish this document?</AlertDialogTitle><AlertDialogDescription>This removes the document from its public site. You can restore it by saving it again.</AlertDialogDescription></AlertDialogHeader>
              <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={unpublish} disabled={isDeleting}>{isDeleting ? "Unpublishing..." : "Unpublish"}</AlertDialogAction></AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ) : <span />}
        <Button onClick={save} disabled={isSaving || !hasChanges}><SaveIcon className="size-4" /> {isSaving ? "Saving..." : document ? "Save changes" : "Create document"}</Button>
      </div>
    </div>
  );
}
