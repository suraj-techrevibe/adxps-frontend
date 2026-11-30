"use client";

import { useMemo, useState } from "react";
import { PencilIcon, SearchIcon } from "lucide-react";

import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";
import { Textarea } from "@workspace/ui/components/textarea";
import { Switch } from "@workspace/ui/components/switch";
import { toast } from "@workspace/ui/components/sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import { ContentScopeEnum, FAQ } from "@workspace/types/site-content";
import { useGetFaqsQuery, useUpsertFaqMutation } from "@/store/api/faq-api";
import {
  scopeLabel,
  SITE_CONTENT_SCOPES,
} from "@/components/site-content/site-content-utils";

export function FaqManager() {
  const [search, setSearch] = useState("");
  const [scope, setScope] = useState("ALL");
  const [editing, setEditing] = useState<FAQ | null>(null);
  const { data, isLoading } = useGetFaqsQuery({ limit: 100 });
  const [upsert, { isLoading: isSaving }] = useUpsertFaqMutation();
  const faqs = useMemo(
    () =>
      (data?.results ?? []).filter((faq) => {
        const matchesScope = scope === "ALL" || faq.scope === scope;
        const text =
          `${faq.question} ${faq.answer} ${scopeLabel(faq.scope)}`.toLowerCase();
        return matchesScope && text.includes(search.trim().toLowerCase());
      }),
    [data?.results, scope, search],
  );

  function startNew() {
    const selectedScope =
      scope === "ALL" ? ContentScopeEnum.CORE : (scope as ContentScopeEnum);
    const nextId = String(
      Math.max(
        0,
        ...(data?.results ?? [])
          .filter((faq) => faq.scope === selectedScope)
          .map((faq) => Number(faq.legacyId) || 0),
      ) + 1,
    );
    setEditing({
      id: "new",
      scope: selectedScope,
      legacyId: nextId,
      question: "",
      answer: "",
      sortOrder:
        data?.results.filter((faq) => faq.scope === selectedScope).length ?? 0,
      isPublished: true,
      createdAt: "",
      updatedAt: "",
    });
  }

  async function save() {
    if (!editing) return;
    try {
      await upsert({
        scope: editing.scope,
        legacyId: editing.legacyId,
        body: {
          question: editing.question,
          answer: editing.answer,
          sortOrder: editing.sortOrder,
          isPublished: editing.isPublished,
        },
      }).unwrap();
      toast.success("FAQ saved and queued for AI indexing");
      setEditing(null);
    } catch {
      toast.error("Unable to save FAQ");
    }
  }

  return (
    <Card>
      <CardHeader className="gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-base">
            FAQs for AI and public content
          </CardTitle>
          <Button size="sm" onClick={startNew}>
            Add FAQ
          </Button>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row md:max-w-xl">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search FAQs…"
              className="pl-9"
            />
          </div>
          <Select value={scope} onValueChange={setScope}>
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="All sites" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All sites</SelectItem>
              {SITE_CONTENT_SCOPES.map((item) => (
                <SelectItem key={item} value={item}>
                  {scopeLabel(item)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {editing ? (
          <div className="space-y-4 rounded-lg border p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-medium">
                  {editing.id === "new"
                    ? "Add FAQ"
                    : `Edit FAQ ${editing.legacyId}`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {scopeLabel(editing.scope)}
                </p>
              </div>
              <Badge variant={editing.isPublished ? "default" : "secondary"}>
                {editing.isPublished ? "Published" : "Unpublished"}
              </Badge>
            </div>
            <Input
              value={editing.question}
              onChange={(event) =>
                setEditing({ ...editing, question: event.target.value })
              }
              placeholder="Question"
            />
            <Textarea
              value={editing.answer}
              onChange={(event) =>
                setEditing({ ...editing, answer: event.target.value })
              }
              placeholder="Answer"
              rows={5}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-sm">
                <Switch
                  checked={editing.isPublished}
                  onCheckedChange={(isPublished) =>
                    setEditing({ ...editing, isPublished })
                  }
                />
                Published and available to the AI
              </label>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                <Button
                  onClick={save}
                  disabled={
                    isSaving ||
                    !editing.question.trim() ||
                    !editing.answer.trim()
                  }
                >
                  {isSaving ? "Saving…" : "Save FAQ"}
                </Button>
              </div>
            </div>
          </div>
        ) : null}
        {isLoading ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Loading FAQs…
          </p>
        ) : faqs.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No FAQs found.
          </p>
        ) : (
          <div className="divide-y rounded-lg border">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="flex flex-col gap-3 p-4 md:flex-row md:items-start md:justify-between"
              >
                <div className="min-w-0">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{scopeLabel(faq.scope)}</Badge>
                    <Badge variant={faq.isPublished ? "default" : "secondary"}>
                      {faq.isPublished ? "Published" : "Unpublished"}
                    </Badge>
                  </div>
                  <p className="font-medium">{faq.question}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="shrink-0"
                  onClick={() => setEditing(faq)}
                >
                  <PencilIcon className="size-3.5" /> Edit
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
