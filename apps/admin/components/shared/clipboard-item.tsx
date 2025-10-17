"use client";

import React from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";

type ClipboardItemProps = {
  text: string | null;
};

export function ClipboardItem({ text }: ClipboardItemProps) {
  const [isCopied, setIsCopied] = React.useState<boolean>(false);

  async function copyToClipboard() {
    if (text) {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs font-mono border px-3 py-2 rounded-lg flex-1 truncate">
        {text ?? "-"}
      </span>
      <Button
        size="icon"
        variant="ghost"
        onClick={copyToClipboard}
        disabled={!text}
        className="rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700"
      >
        {isCopied ? (
          <CheckIcon className="size-4 text-muted-foreground" />
        ) : (
          <CopyIcon className="size-4 text-muted-foreground" />
        )}
      </Button>
    </div>
  );
}
