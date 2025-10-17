import * as React from "react";
import { Loader2Icon } from "lucide-react";

import { cn } from "@workspace/ui/lib/utils";

export const ImageOverlay = React.memo(() => {
  return (
    <div
      className={cn(
        "flex flex-row items-center justify-center",
        "absolute inset-0 rounded bg-[var(--mt-overlay)] opacity-100 transition-opacity"
      )}
    >
      <Loader2Icon className="size-7 animate-spin" />
    </div>
  );
});

ImageOverlay.displayName = "ImageOverlay";
