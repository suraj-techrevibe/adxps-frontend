"use client";

import React from "react";
import { DownloadIcon } from "lucide-react";
import { Button } from "@workspace/ui/components/button";

interface EventBookingExportButtonProps {
  onExport: (eventId?: string | number) => void | Promise<void>;
  selectedEventId?: string | number;
}

export function EventBookingExportButton({
  onExport,
  selectedEventId,
}: EventBookingExportButtonProps) {
  return (
    <Button
      variant="outline"
      size="default"
      onClick={() => onExport(selectedEventId)}
      className="cursor-pointer"
    >
      <DownloadIcon className="size-4" />
      Download Excel
    </Button>
  );
}
