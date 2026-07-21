"use client";

import React from "react";
import { Baloo_2, Kalam, Poppins } from "next/font/google";
import { useGetSectionContentQuery } from "@/store/api/kirtanSaanjhApi";

const baloo = Baloo_2({ subsets: ["latin"], weight: ["500", "700", "800"] });
const kalam = Kalam({ subsets: ["latin"], weight: ["700"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "700", "800"] });

interface EventInfoBarContent {
    badgeText?: string;
    badgeSubText?: string;
    items?: { label: string; value: string }[];
}

const DEFAULT_ITEMS = [
    { label: "Date", value: "24 July 2026 · Friday" },
    { label: "Venue", value: "The Garden Function Centre, Merrylands NSW" },
    { label: "Time", value: "6:30 PM – 9:00 PM" },
];

function DateGridIcon(): React.ReactElement {
    return (
        <svg viewBox="0 0 34 34" fill="none" className="shrink-0 w-5 md:w-7 h-5 md:h-7">
            <rect x="4" y="4" width="11" height="11" rx="3" stroke="#9A9A9A" strokeWidth="2.2" />
            <rect x="19" y="4" width="11" height="11" rx="3" stroke="#9A9A9A" strokeWidth="2.2" />
            <rect x="4" y="19" width="11" height="11" rx="3" stroke="#9A9A9A" strokeWidth="2.2" />
            <rect x="19" y="19" width="11" height="11" rx="3" stroke="#9A9A9A" strokeWidth="2.2" />
        </svg>
    );
}

function VenuePinIcon(): React.ReactElement {
    return (
        <svg viewBox="0 0 34 34" fill="none" className="shrink-0 w-5 md:w-7 h-5 md:h-7">
            <path d="M17 4c-5.6 0-10 4.3-10 9.8C7 21.3 17 30 17 30s10-8.7 10-16.2C27 8.3 22.6 4 17 4z" stroke="#9A9A9A" strokeWidth="2.2" fill="none" />
            <circle cx="17" cy="13.5" r="3.6" stroke="#9A9A9A" strokeWidth="2.2" fill="none" />
        </svg>
    );
}

function TimeCalendarIcon(): React.ReactElement {
    return (
        <svg viewBox="0 0 34 34" fill="none" className="shrink-0 w-5 md:w-7 h-5 md:h-7">
            <rect x="4" y="7" width="26" height="23" rx="4" stroke="#9A9A9A" strokeWidth="2.2" />
            <line x1="10.5" y1="3.5" x2="10.5" y2="10.5" stroke="#9A9A9A" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="23.5" y1="3.5" x2="23.5" y2="10.5" stroke="#9A9A9A" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="4" y1="14" x2="30" y2="14" stroke="#9A9A9A" strokeWidth="2.2" />
            <rect x="9.5" y="18" width="3.4" height="3.4" rx="1" fill="#9A9A9A" />
            <rect x="15.3" y="18" width="3.4" height="3.4" rx="1" fill="#9A9A9A" />
            <rect x="21.1" y="18" width="3.4" height="3.4" rx="1" fill="#9A9A9A" />
            <rect x="9.5" y="23.5" width="3.4" height="3.4" rx="1" fill="#9A9A9A" />
            <rect x="15.3" y="23.5" width="3.4" height="3.4" rx="1" fill="#9A9A9A" />
        </svg>
    );
}

const ICON_MAP: Record<string, React.ReactNode> = {
    date: <DateGridIcon />,
    venue: <VenuePinIcon />,
    time: <TimeCalendarIcon />,
};

function UpcomingEventsBadge({ badgeText, badgeSubText }: { badgeText?: string; badgeSubText?: string }): React.ReactElement {
    return (
        <div
            className="absolute -top-3 left-4 z-20 inline-flex items-center gap-2
                 rounded-[4px] border-dashed px-2 h-[32px]"
            style={{ borderWidth: "0.8px", borderColor: "#F7941E" }}
        >
            <div className="flex flex-col leading-tight">
                <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F7941E] shrink-0" />
                    <span className={`${kalam.className} text-[#F7941E] text-[9px] sm:text-[10px] tracking-wide whitespace-nowrap`}>
                        {badgeText || "Upcoming Saanjh"}
                    </span>
                </div>
                <span
                    className={`${baloo.className} font-extrabold text-white text-[9px] sm:text-[10px] uppercase tracking-wide -mt-px whitespace-nowrap`}
                >
                    {badgeSubText || "Joining this program"}
                </span>
            </div>
        </div>
    );
}

export default function EventInfoBar(): React.ReactElement {
    const { data: content } = useGetSectionContentQuery("event-info-bar");
    const c = (content?.data ?? {}) as EventInfoBarContent;
    const items = c.items ?? DEFAULT_ITEMS;

    return (
        <div className="relative w-full px-4 md:px-0 max-w-[849px] mx-auto my-3">
            <UpcomingEventsBadge badgeText={c.badgeText} badgeSubText={c.badgeSubText} />

            <div className="rounded-[16px] bg-gradient-to-r from-white/15 via-white/10 to-white/15 backdrop-blur-[2px] h-auto min-h-[130px] md:h-[130px] px-2 py-3">
                <div className="flex flex-col sm:flex-row items-stretch h-full gap-2 md:gap-4">
                    {items.map((item, idx) => (
                        <React.Fragment key={item.label}>
                            {idx > 0 && (
                                <div className="hidden sm:block w-px bg-black/40 self-center h-[55%]" />
                            )}
                            <div className={`flex items-center gap-2 md:gap-3 px-2 ${idx === 1 ? "flex-[2]" : "flex-1"}`}>
                                {ICON_MAP[item.label.toLowerCase()] || <DateGridIcon />}
                                <div className="flex flex-col">
                                    <span
                                        className={`${poppins.className} font-normal text-white text-sm md:text-xl leading-none`}
                                    >
                                        {item.label}
                                    </span>
                                    <span
                                        className={`${poppins.className} font-normal text-white/70 text-xs md:text-sm leading-none mt-1`}
                                    >
                                        {item.value}
                                    </span>
                                </div>
                            </div>
                        </React.Fragment>
                    ))}
                </div>
            </div>
        </div>
    );
}
