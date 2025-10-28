"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2Icon, XIcon } from "lucide-react";

import { Scanner } from "@/barcode-scanner";
import { toast } from "@workspace/ui/components/sonner";

import { cn } from "@workspace/ui/lib/utils";
import { isObject } from "@workspace/utils/is-object";
import { IDetectedBarcode } from "@/barcode-scanner/types";
import { trackerFunctions } from "@/barcode-scanner/config";
import { ApiErrorResponse } from "@workspace/types/response";
import { useVerifyEventTicketByIdMutation } from "@/store/api/event-api";

export function EventTicketScanner() {
  const router = useRouter();

  // const [isPaused, setIsPaused] = React.useState<boolean>(false);

  const [verifyEventTicket, { isLoading: isVerifying }] =
    useVerifyEventTicketByIdMutation();

  async function handleScan(result: IDetectedBarcode[]) {
    try {
      // setIsPaused(true);

      if (result.length === 0) {
        throw new Error("Failed to scan qr code");
      }

      const ticketId = result[0]?.rawValue ?? "";

      if (ticketId.length === 0) {
        throw new Error("Invalid qr code");
      }

      const res = await verifyEventTicket({ ticketId }).unwrap();
      toast.success("Event ticket verified successfully", {
        position: "top-center",
      });
      router.push(`/admin/event-bookings/${res.id}`);
    } catch (error: unknown) {
      let errorMessage = "An unknown error has occurred";

      if (error instanceof Error) {
        errorMessage = error.message;
      } else if (isObject(error) && "data" in error) {
        const apiError = (error as { data?: ApiErrorResponse["data"] }).data;
        if (apiError?.message) {
          errorMessage = apiError.message;
        }
      }

      toast.error(errorMessage, { position: "top-center" });

      // setTimeout(() => {
      //   setIsPaused(false);
      // }, 1000);
    }
  }

  function handleError(error: unknown) {
    if (error instanceof Error) {
      console.log(error.message);
    } else {
      console.log("An unkown error occurred");
    }
  }

  return (
    <Scanner
      formats={["qr_code"]}
      allowMultiple={false}
      sound={true}
      components={{
        tracker: trackerFunctions.outline,
        zoom: false,
        onOff: false,
        torch: true,
        finder: true,
      }}
      constraints={{
        backgroundBlur: true,
        autoGainControl: true,
        aspectRatio: 6 / 19,
      }}
      classNames={{
        container:
          "max-w-xl border-l-0 sm:border-l border-r-0 sm:border-r border-[#404040]",
        video: "bg-[#171717]",
      }}
      // paused={isPaused}
      scanDelay={2000}
      onScan={handleScan}
      onError={handleError}
    >
      <Link
        href="/event-bookings"
        className={cn(
          "absolute top-6 right-6",
          isVerifying ? "pointer-events-none opacity-50" : "pointer-events-auto"
        )}
      >
        <button className="bg-white size-10 flex justify-center items-center rounded-full cursor-pointer">
          <XIcon className="text-black size-6" />
        </button>
      </Link>

      {isVerifying && (
        <Loader2Icon className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin text-white size-8" />
      )}
    </Scanner>
  );
}
