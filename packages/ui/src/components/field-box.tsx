import React from "react";

export function FieldBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset className="relative border border-input rounded-[10px] focus-within:border-ring focus-within:ring-1 focus-within:ring-ring transition-colors px-3 pt-1 pb-2">
      <legend className="text-xs text-muted-foreground px-1">{label}</legend>
      {children}
    </fieldset>
  );
}
