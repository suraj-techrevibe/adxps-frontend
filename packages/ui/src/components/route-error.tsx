"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangleIcon, RotateCcwIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";

export function RouteErrorFallback({
  error,
  reset,
  homeHref = "/",
}: {
  error: Error & { digest?: string };
  reset: () => void;
  homeHref?: string;
}) {
  return (
    <section
      role="alert"
      className="flex min-h-[60dvh] w-full flex-col items-center justify-center gap-6 px-6 py-16 text-center"
    >
      <div className="grid size-14 place-items-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangleIcon className="size-7" />
      </div>

      <div className="max-w-md space-y-2">
        <h1 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Something went wrong
        </h1>
        <p className="text-sm text-muted-foreground">
          {error.message || "We encountered an unexpected error while loading this page."}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button type="button" onClick={reset} className="gap-2">
          <RotateCcwIcon className="size-4" />
          Try again
        </Button>
        <Button variant="outline" asChild>
          <Link href={homeHref} prefetch={false}>
            Back to Home
          </Link>
        </Button>
      </div>
    </section>
  );
}
