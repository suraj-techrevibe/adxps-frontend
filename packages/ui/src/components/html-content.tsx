"use client";

import React from "react";

import { cn } from "@workspace/ui/lib/utils";

interface HtmlContentProps extends React.HTMLAttributes<HTMLDivElement> {
  html?: string | null;
}

export function HtmlContent({ html, className, ...props }: HtmlContentProps) {
  if (!html) {
    return (
      <p className="text-muted-foreground">
        Policy content has not been published yet.
      </p>
    );
  }

  return (
    <div
      className={cn("prose prose-neutral dark:prose-invert max-w-none", className)}
      dangerouslySetInnerHTML={{ __html: html }}
      {...props}
    />
  );
}
