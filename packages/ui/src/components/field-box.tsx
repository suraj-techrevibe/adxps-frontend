import React from "react";
import { cn } from "@workspace/ui/lib/utils";

export function FieldBox({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <fieldset className={cn("relative border border-gray-200 rounded-[10px] focus-within:border-yellow-400 transition-colors px-3 pt-1 pb-2", className)}>
      <legend className="text-xs text-muted-foreground px-1">{label}</legend>
      {children}
    </fieldset>
  );
}
