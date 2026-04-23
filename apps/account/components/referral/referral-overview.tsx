"use client";

import React from "react";
import {
  Check,
  Copy,
  CloudOff,
  Users,
  UserCheck,
  Clock,
  Sparkles,
  Gift,
} from "lucide-react";

import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Badge } from "@workspace/ui/components/badge";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty";
import { toast } from "@workspace/ui/components/sonner";

import { useGetMyReferralQuery } from "@/store/api/referral-api";
import ReferralOverviewSkeleton from "./referral-overview-skeleton";

const POINTS_PER_REFERRAL = 25;

export function ReferralOverview() {
  const [copied, setCopied] = React.useState(false);
  const { data, isLoading, isSuccess } = useGetMyReferralQuery();

  const handleCopy = React.useCallback(async () => {
    if (!data) return;
    try {
      await navigator.clipboard.writeText(data.shareLink);
      setCopied(true);
      toast.success("Link copied — share it to earn points!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link.");
    }
  }, [data]);

  if (isLoading) return <ReferralOverviewSkeleton />;

  if (!isSuccess) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CloudOff />
          </EmptyMedia>
          <EmptyTitle>Couldn't load referral info</EmptyTitle>
          <EmptyDescription>Please try again later.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  const { shareLink, summary } = data;
  const earnedPoints = summary.verifiedReferredUsers * POINTS_PER_REFERRAL;

  return (
    <div className="space-y-3">
      {/* Primary CTA — share link */}
      <div className="rounded-xl border border-border/60 bg-card p-5 space-y-4">
        <div className="space-y-0.5">
          <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground/70">
            Your Referral Link
          </p>
          <p className="text-sm font-medium text-foreground">
            Share this link and earn{" "}
            <span className="text-emerald-500 font-semibold">
              {POINTS_PER_REFERRAL} points
            </span>{" "}
            for every verified signup.
          </p>
          <p className="text-xs text-muted-foreground/70">
            Points are added to your account once the referred user verifies
            their email.
          </p>
        </div>

        <div className="flex gap-2">
          <Input
            readOnly
            value={shareLink}
            className="h-9 text-xs bg-muted/40 border-border/50 text-muted-foreground focus-visible:ring-0 focus-visible:border-border"
          />
          <Button
            variant="default"
            size="sm"
            className="h-9 px-3 shrink-0 gap-1.5"
            onClick={handleCopy}
            aria-label={copied ? "Copied" : "Copy link"}
          >
            {copied ? (
              <>
                <Check className="size-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                Copy Link
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Points earned callout */}
      <div className="rounded-xl border border-border/60 bg-card px-4 py-3.5 flex items-center gap-3">
        <div className="size-9 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
          <Gift className="size-4 text-emerald-500" strokeWidth={1.75} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-snug">
            You've earned{" "}
            <span className="text-emerald-500 font-semibold tabular-nums">
              {earnedPoints} pts
            </span>
          </p>
          <p className="text-xs text-muted-foreground/70">
            From {summary.verifiedReferredUsers} verified referral
            {summary.verifiedReferredUsers !== 1 ? "s" : ""} ·{" "}
            {POINTS_PER_REFERRAL} pts each
          </p>
        </div>
        {summary.pendingReferredUsers > 0 && (
          <Badge
            variant="secondary"
            className="shrink-0 text-[11px] gap-1 text-amber-600 bg-amber-500/10 border-0"
          >
            <Sparkles className="size-3" />
            {summary.pendingReferredUsers} pending
          </Badge>
        )}
      </div>

      {/* Stats breakdown */}
      <div className="grid grid-cols-3 divide-x divide-border/50 rounded-xl border border-border/60 bg-card">
        <div className="flex flex-col items-center justify-center gap-1.5 py-5 px-2">
          <Users
            className="size-4 text-muted-foreground/60"
            strokeWidth={1.75}
          />
          <p className="text-2xl font-semibold tabular-nums leading-none">
            {summary.totalReferredUsers}
          </p>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/60">
            Invited
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-1.5 py-5 px-2">
          <UserCheck
            className="size-4 text-emerald-500"
            strokeWidth={1.75}
          />
          <p className="text-2xl font-semibold tabular-nums leading-none">
            {summary.verifiedReferredUsers}
          </p>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/60">
            Verified
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-1.5 py-5 px-2">
          <Clock className="size-4 text-amber-500" strokeWidth={1.75} />
          <p className="text-2xl font-semibold tabular-nums leading-none">
            {summary.pendingReferredUsers}
          </p>
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/60">
            Pending
          </p>
        </div>
      </div>
    </div>
  );
}