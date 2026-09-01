import React from "react";
import { Compass } from "lucide-react";

import { cn } from "@workspace/ui/lib/utils";
import type { LucideIcon } from "lucide-react";
import { MessageCircleMore } from "lucide-react";

export interface HelpItem {
    id: string;
    icon: LucideIcon | string;
    title: string;
    description: string;
    align: "left" | "center";
    size?: "default" | "large";
}

export const howWeHelpItems: HelpItem[] = [
    {
        id: "1",
        icon: MessageCircleMore,
        title: "Identify Suitable Options",
        description: "Identify Suitable Courses And Institutions",
        align: "left",
    },
    {
        id: "2",
        icon: MessageCircleMore,
        title: "Understand Requirements",
        description: "Understand Admission Requirements",
        align: "left",
    },
    {
        id: "3",
        icon: "📚",
        title: "Prepare Applications",
        description: "Prepare And Submit Applications",
        align: "center",
        size: "large",
    },
    {
        id: "4",
        icon: MessageCircleMore,
        title: "Offer And Enrolment Support",
        description: "Assist With Offer Letter And Enrolment Processes",
        align: "center",
    },
    {
        id: "5",
        icon: MessageCircleMore,
        title: "Progression Planning",
        description: "Explore Career And Study Progression Opportunities",
        align: "center",
    },
];

function HelpCard({ item }: { item: HelpItem }) {
    const isCentered = item.align === "center";

    return (
        <div
            className={cn(
                "relative flex min-h-[174px] flex-col justify-center rounded-2xl border border-white/20 bg-[#241c66] px-7 py-7 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md",
                isCentered ? "text-center items-center" : "text-left items-start"
            )}
        >
            <div className="flex flex-col items-center gap-4">
                {typeof item.icon === "string" ? (
                    <span className="text-4xl leading-none">{item.icon}</span>
                ) : (
                    <item.icon className="size-9 text-white" strokeWidth={1.75} />
                )}
                <h3 className="text-xl font-extrabold leading-tight text-white">
                    {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/70">{item.description}</p>
            </div>
        </div>
    );
}

export function HowWeHelpStudents() {
    const [identify, understand, prepare, offer, progression] = howWeHelpItems as [
        HelpItem,
        HelpItem,
        HelpItem,
        HelpItem,
        HelpItem,
    ];

    return (
        <section className="relative w-full overflow-hidden bg-[#241c66] py-20 md:py-24">
            {/* decorative squiggle lines */}
            <svg
                className="pointer-events-none absolute inset-0 h-full w-full text-white/10"
                preserveAspectRatio="none"
                viewBox="0 0 2576 1160"
                fill="none"
            >
                <path
                    d="M760 0 C 700 90, 820 160, 760 260 C 700 360, 520 380, 470 470 C 420 560, 300 560, 200 610 C 110 655, 40 620, 0 560"
                    stroke="currentColor"
                    strokeWidth="2"
                />
                <path
                    d="M1340 720 C 1400 780, 1300 830, 1360 900 C 1420 970, 1560 950, 1620 1010 C 1670 1060, 1650 1120, 1600 1160"
                    stroke="currentColor"
                    strokeWidth="2"
                />
            </svg>

            <div className="relative mx-auto grid max-w-[80rem] grid-cols-1 gap-10 px-6 md:grid-cols-[0.62fr_1fr]">
                {/* Left column */}
                <div>
                    <div className="mb-4 flex items-center gap-2">
                        <Compass className="size-5 text-white" strokeWidth={1.75} />
                        <span className="text-sm font-semibold tracking-[0.18em] text-white">
                            WHAT WE HELP WITH
                        </span>
                    </div>

                    <h2 className="text-[40px] font-extrabold leading-tight text-white md:text-[46px]">
                        How We Help Students
                    </h2>

                    <p className="mt-4 max-w-sm text-xl leading-snug text-[#a3a17e]">
                        Our education consultants work closely with students to:
                    </p>
                </div>

                {/* Right column — responsive grid cards */}
                <div className="grid grid-cols-2 gap-4">
                    {howWeHelpItems.map((item) => (
                        <HelpCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}
