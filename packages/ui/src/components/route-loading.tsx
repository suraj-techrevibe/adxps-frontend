"use client";

import React from "react";
import { Lottie } from "lottie-react";

import loadingAnimation from "../assets/loading-lottie.json";

export function RouteLoadingFallback({
  label = "Loading...",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60dvh] w-full flex-col items-center justify-center gap-3 px-6 py-16 text-center"
    >
      <div className="size-24">
        <Lottie src={loadingAnimation} loop aria-hidden="true" />
      </div>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}
