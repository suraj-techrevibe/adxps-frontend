"use client";

import { CheckIcon, HeartIcon, LockKeyholeIcon } from "lucide-react";
import React from "react";

import { Button } from "@workspace/ui/components/button";
import { Badge } from "@workspace/ui/components/badge";
import { toast } from "@workspace/ui/components/sonner";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@workspace/ui/components/drawer";

import { cn } from "@workspace/ui/lib/utils";
import { useCustomPriceCheckoutMutation } from "@/store/api/eventApi";
import { EventInfo } from "@workspace/types/event";
import { FreeRegisterDialog } from "@/components/event-detail/free-register-dialog";

const POSITION_LABELS = ["ThankYou!", "You're amazing!", "Make a difference"];

type EventCustomPriceCardProps = {
  eventInfo: EventInfo;
  hideMobileUI?: boolean;
};

export function EventCustomPriceCard({
  eventInfo,
  hideMobileUI = false,
}: EventCustomPriceCardProps) {
  const [selected, setSelected] = React.useState<number | null>(null);
  const [custom, setCustom] = React.useState<string>("");
  const [showFreeDialog, setShowFreeDialog] = React.useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
  const [customPriceCheckout, { isLoading }] = useCustomPriceCheckoutMutation();

  if (!eventInfo.allowCustomPrice) return null;

  const eventSlug = eventInfo.slug;
  const currency = eventInfo.currency || "AUD";
  const presetAmounts = eventInfo.customPriceAmounts;

  const selectedTicket = eventInfo.tickets[0];
  const isTicketSoldOut: boolean = !!(
    selectedTicket?.isLimited &&
    (selectedTicket?.total ?? 0) - (selectedTicket?.sold ?? 0) <= 0
  );

  React.useEffect(() => {
    if (selected === 0) {
      setShowFreeDialog(true);
      setIsDrawerOpen(false);
    }
  }, [selected]);

  function selectAmount(amount: number) {
    setSelected(amount);
    if (amount !== 0) {
      setCustom("");
    }
  }

  function handleCustom(value: string) {
    setCustom(value);
    setSelected(null);
  }

  function selectedAmount(): number {
    if (selected !== null) return selected;
    if (custom) {
      const n = parseFloat(custom);
      return isNaN(n) ? 0 : n;
    }
    return 0;
  }

  const amount = selectedAmount();

  async function handleCheckout() {
    if (amount <= 0 || !eventSlug) return;

    if (isTicketSoldOut) {
      toast.error("This ticket is sold out.");
      return;
    }

    try {
      const res = await customPriceCheckout({
        slug: eventSlug,
        body: {
          amount,
          currency,
          ticketVariant: eventInfo.tickets[0]?.variant as string,
        },
      }).unwrap();

      if (res.url) {
        window.location.href = res.url;
      }
    } catch {
      toast.error("Failed to process checkout. Please try again.");
    }
  }

  const checkoutContent = isTicketSoldOut ? (
    <div className="flex flex-col items-center justify-center py-8 gap-4 text-center">
      <Badge
        variant="destructive"
        className="text-base px-4 py-2 rounded-full"
      >
        Already sold out
      </Badge>
      <p className="text-sm text-muted-foreground">
        All {eventInfo.tickets[0]?.variant || "ticket"} tickets for this event have been sold.
      </p>
    </div>
  ) : (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-white/80 bg-gradient-to-br from-[#fde68a] via-[#f59e0b] to-[#d97706] shadow-[0_10px_18px_rgba(245,158,11,0.22)] ring-2 ring-[#fef3c7]">
          <HeartIcon className="size-6 text-white" strokeWidth={3} />
        </span>
        <div className="min-w-0">
          <h3 className="text-xl font-bold leading-tight text-[#06265b]">
            Reserve {eventInfo.tickets[0]?.variant || "Ticket"}
          </h3>
          <p className="mt-0.5 text-xs leading-snug text-[#687385]">
            Your support helps us create more moments like this.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {presetAmounts.map((value, index) => (
          <button
            key={value}
            type="button"
            onClick={() => selectAmount(value)}
            className={cn(
              "relative flex min-h-[72px] flex-col items-center justify-center rounded-lg border bg-white/80 px-2 text-center shadow-[0_6px_14px_rgba(83,57,30,0.06)] transition-all duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2",
              selected === value
                ? "border-[#ff1f5c] bg-white text-[#c90d45] shadow-[0_8px_18px_rgba(255,31,92,0.1)]"
                : "border-[#ece2d8] text-[#4a2409] hover:border-[#ffd1aa] hover:bg-white"
            )}
          >
            {selected === value && (
              <span className="absolute right-2 top-2 flex size-5 items-center justify-center rounded-full bg-[#ff1f5c] text-white shadow-[0_4px_9px_rgba(255,31,92,0.22)]">
                <CheckIcon className="size-3.5" strokeWidth={3} />
              </span>
            )}
            <span className="text-xl font-semibold leading-none tracking-normal">
              {value === 0 ? "Free" : `$${value}`}
            </span>
            <span
              className={cn(
                "mt-2 text-[11px] leading-tight text-[#69605c]",
                selected === value && "text-[#a61139]"
              )}
            >
              {POSITION_LABELS[index] ?? ""}
            </span>
          </button>
        ))}
      </div>

      <label className="flex h-12 items-center rounded-lg border border-[#e5dcd4] bg-white px-3 shadow-[0_6px_14px_rgba(83,57,30,0.05)] focus-within:border-[#ff9a32] focus-within:ring-2 focus-within:ring-[#ff9a32]/20">
        <span className="pr-3 text-xl leading-none text-[#423b39]">
          $
        </span>
        <span className="h-6 w-px bg-[#ece5df]" />
        <input
          type="number"
          min={0}
          step={1}
          placeholder="Custom amount"
          value={custom}
          onChange={(e) => handleCustom(e.target.value)}
          className="min-w-0 flex-1 bg-transparent px-3 text-sm text-[#332b29] outline-none placeholder:text-[#8a8580]"
        />
        <span className="rounded-lg border border-[#e8ddd6] bg-[#fffaf7] px-3 py-2 text-xs font-semibold text-[#102a54]">
          {currency}
        </span>
      </label>

      <Button
        className="h-12 w-full rounded-lg bg-gradient-to-r from-[#ffc33d] via-[#ff9329] to-[#ff5a1f] text-base font-bold text-white shadow-[0_10px_18px_rgba(255,118,28,0.2)] hover:from-[#ffc33d] hover:via-[#ff8d24] hover:to-[#ff4d19]"
        size="default"
        disabled={amount <= 0 || isLoading || selected === 0}
        onClick={handleCheckout}
      >
        {isLoading
          ? "Redirecting..."
          : amount > 0
            ? `Reserve ${eventInfo.tickets[0]?.variant || "Ticket"} now`
            : "Choose an amount"}
      </Button>

      {eventInfo.customPriceNote && (
        <p className="text-center text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 leading-relaxed">
          {eventInfo.customPriceNote}
        </p>
      )}

      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#77726e]">
        <LockKeyholeIcon className="size-3.5" />
        <span>Secure checkout</span>
        <span aria-hidden="true">•</span>
        <span>Your information is safe with us.</span>
      </p>
    </div>
  );

  return (
    <>
      <section className={`h-fit rounded-2xl border border-[#eadfd2] bg-[#fffaf3] px-4 py-4 shadow-[0_12px_32px_rgba(75,52,25,0.1)] ${hideMobileUI ? 'block' : 'hidden lg:block'}`}>
        {checkoutContent}
      </section>

      {!hideMobileUI && (
        <div className="lg:hidden fixed bottom-24 left-0 right-0 bg-background border-t border-b border-border px-6 w-full h-20 z-0">
        <div className="flex items-center justify-between w-full h-full">
          <div>
            {isTicketSoldOut ? (
              <>
                <h3 className="text-xl font-extrabold text-destructive">
                  Already sold out
                </h3>
                <p className="text-xs text-muted-foreground">
                  {eventInfo.tickets[0]?.variant || "Ticket"} tickets sold out
                </p>
              </>
            ) : (
              <>
                <h3 className="text-xl font-extrabold">
                  Reserve {eventInfo.tickets[0]?.variant || "Ticket"}
                </h3>
                <p className="text-xs text-muted-foreground">
                  Choose your pass type
                </p>
              </>
            )}
          </div>
          {!isTicketSoldOut && (
            <Button onClick={() => setIsDrawerOpen(true)}>
              Select
            </Button>
          )}
        </div>
      </div>
      )}

      {!hideMobileUI && (
      <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>
              {isTicketSoldOut
                ? `${eventInfo.tickets[0]?.variant || "Ticket"} - Sold Out`
                : `Reserve ${eventInfo.tickets[0]?.variant || "Ticket"}`}
            </DrawerTitle>
            <DrawerDescription className="sr-only">
              {isTicketSoldOut
                ? "Tickets are no longer available"
                : "Choose your pass type"}
            </DrawerDescription>
          </DrawerHeader>

          <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-4">
            {checkoutContent}
          </div>

          <DrawerFooter>
            <Button variant="outline" onClick={() => setIsDrawerOpen(false)}>
              Close
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      )}

      <FreeRegisterDialog
        eventInfo={eventInfo}
        isDialogOpen={showFreeDialog}
        handleChangeDialog={(open) => {
          setShowFreeDialog(open);
          if (!open) setSelected(null);
        }}
      />
    </>
  );
}
