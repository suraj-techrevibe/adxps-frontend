import { Skeleton } from "@workspace/ui/components/skeleton";

export default function ReferralOverviewSkeleton() {
    return (
        <div className="space-y-3">
            {/* Hero CTA card */}
            <div className="rounded-xl border border-border/60 p-5 space-y-4">
                <div className="space-y-1.5">
                    <Skeleton className="h-3 w-20 bg-muted" />
                    <Skeleton className="h-5 w-64 bg-muted" />
                    <Skeleton className="h-4 w-48 bg-muted" />
                </div>
                <div className="flex gap-2">
                    <Skeleton className="h-9 flex-1 bg-muted" />
                    <Skeleton className="h-9 w-24 shrink-0 bg-muted rounded-md" />
                </div>
            </div>

            {/* Reward callout */}
            <div className="rounded-xl border border-border/60 p-4 flex items-center gap-3">
                <Skeleton className="size-8 rounded-lg bg-muted shrink-0" />
                <div className="space-y-1.5 flex-1">
                    <Skeleton className="h-3.5 w-40 bg-muted" />
                    <Skeleton className="h-3 w-56 bg-muted" />
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 divide-x divide-border/50 rounded-xl border border-border/60">
                {[0, 1, 2].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-2 py-5">
                        <Skeleton className="h-4 w-4 rounded-sm bg-muted" />
                        <Skeleton className="h-6 w-8 bg-muted" />
                        <Skeleton className="h-2.5 w-14 bg-muted" />
                    </div>
                ))}
            </div>
        </div>
    );
}