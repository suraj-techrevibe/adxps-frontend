"use client";

import { CheckIcon, HeartIcon, LockKeyholeIcon } from "lucide-react";
import React from "react";

import { Button } from "@workspace/ui/components/button";
import { toast } from "@workspace/ui/components/sonner";

import { cn } from "@workspace/ui/lib/utils";
import { useDonateToEventMutation } from "@/store/api/eventApi";

const PRESET_AMOUNTS = [5, 10, 15];
const AMOUNT_MESSAGES: Record<number, string> = {
  5: "Thank you!",
  10: "You're amazing!",
  15: "Making a difference!",
};

type EventDonationCardProps = {
  eventSlug?: string;
  currency?: string;
};

export function EventDonationCard({
  eventSlug,
  currency = "AUD",
}: EventDonationCardProps) {
  const [selected, setSelected] = React.useState<number | null>(5);
  const [custom, setCustom] = React.useState<string>("");
  const [donateToEvent, { isLoading }] = useDonateToEventMutation();

  function selectAmount(amount: number) {
    setSelected(amount);
    setCustom("");
  }

  function handleCustom(value: string) {
    setCustom(value);
    setSelected(null);
  }

  function donationAmount(): number {
    if (selected) return selected;
    if (custom) {
      const n = parseFloat(custom);
      return isNaN(n) ? 0 : n;
    }
    return 0;
  }

  const amount = donationAmount();
  const displayAmount = amount > 0 ? amount : selected;

  async function handleDonate() {
    if (amount <= 0 || !eventSlug) return;

    try {
      const res = await donateToEvent({
        slug: eventSlug,
        body: {
          amount,
          currency,
        },
      }).unwrap();

      window.location.href = res.url;
    } catch {
      toast.error("Failed to process donation. Please try again.");
    }
  }

  return (
    <section className="h-fit rounded-2xl border border-[#eadfd2] bg-[#fffaf3] px-4 py-4 shadow-[0_12px_32px_rgba(75,52,25,0.1)]">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-white/80 bg-gradient-to-br from-[#fde68a] via-[#f59e0b] to-[#d97706] shadow-[0_10px_18px_rgba(245,158,11,0.22)] ring-2 ring-[#fef3c7]">
            <HeartIcon className="size-6 text-white" strokeWidth={3} />
            <span className="absolute -right-0.5 top-0.5 size-1.5 rotate-45 rounded-[1px] bg-[#fcd34d]" />
            <span className="absolute -right-2 top-3 size-2 rotate-45 rounded-[1px] bg-[#fcd34d]" />
          </span>
          <div className="min-w-0">
            <h3 className="text-xl font-bold leading-tight text-[#06265b]">
              Support this event
            </h3>
            <p className="mt-0.5 text-xs leading-snug text-[#687385]">
              Your support helps us create more moments like this.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {PRESET_AMOUNTS.map((value) => (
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
                ${value}
              </span>
              <span
                className={cn(
                  "mt-2 text-[11px] leading-tight text-[#69605c]",
                  selected === value && "text-[#a61139]"
                )}
              >
                {AMOUNT_MESSAGES[value]}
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
          disabled={amount <= 0 || isLoading}
          onClick={handleDonate}
        >
          <HeartIcon
            className={cn(
              "size-5 transition-all text-[#fbbf24]",
              amount > 0 && "fill-[#fbbf24]"
            )}
          />
          {isLoading
            ? "Redirecting..."
            : amount > 0
              ? `Donate $${displayAmount}`
              : "Choose an amount"}
        </Button>

        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#77726e]">
          <LockKeyholeIcon className="size-3.5" />
          <span>Secure donation</span>
          <span aria-hidden="true">•</span>
          <span>Your information is safe with us.</span>
        </p>
      </div>
    </section>
  );
}
