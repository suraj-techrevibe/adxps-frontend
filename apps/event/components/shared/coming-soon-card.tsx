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
                <CalendarDays className="size-10 stroke-[1.5]" />
            </div>
            <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#1A1B3A]">{title}</h3>
                <p className="mx-auto max-w-[420px] text-sm text-slate-500">
                    {description}
                </p>
            </div>
        </div>
    );
}