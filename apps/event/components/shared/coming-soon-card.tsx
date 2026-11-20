import { CalendarDays } from "lucide-react";
import { cn } from "@workspace/ui/lib/utils";

type ComingSoonCardProps = {
    title?: string;
    description?: string;
    className?: string;
};

export function ComingSoonCard({
    title = "More events coming soon",
    description = "We're working on bringing more amazing events to your region. Stay tuned!",
    className,
}: ComingSoonCardProps) {
    return (
        <div
            className={cn(
                "flex h-full min-h-[220px] min-w-0 flex-col items-center justify-center gap-4 rounded-xl border border-[#f5a623]/30 bg-[#FFFDF5] p-8 text-center",
                className
            )}
        >
            <div className="text-[#f5a623]">
                {/* If you want the exact icon with the little sparks, you can use a custom SVG here */}
                <CalendarDays className="size-8 stroke-[1.5] md:size-10" />
            </div>
            <div className="space-y-2">
                <h3 className="text-base font-bold leading-snug text-[#1A1B3A] md:text-xl">{title}</h3>
                <p className="mx-auto max-w-[420px] text-xs text-slate-500 md:text-sm">
                    {description}
                </p>
            </div>
        </div>
    );
}
