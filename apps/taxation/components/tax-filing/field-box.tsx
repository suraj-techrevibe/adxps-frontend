import React from "react";

export function FieldBox({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset className="relative border border-gray-200 rounded-[10px] focus-within:border-yellow-400 transition-colors px-3 pt-1 pb-2">
      <legend className="text-xs text-gray-500 px-1">{label}</legend>
      {children}
    </fieldset>
  );
}
