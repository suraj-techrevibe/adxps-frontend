"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { BookmarkIcon, ClockIcon } from "lucide-react";
import ScrollOrnament from "./scroll-ornament";

// Types

interface CommunityUpdate {
    id: number;
    title: string;
    body: string;
    tag: string;
    image: string;
}

// Data

const UPDATES: CommunityUpdate[] = [
    {
        id: 1,
        title: "Kirtan Saanjh is set for 24 July",
        body: "Doors open 6:30 PM at The Garden Function Centre, Merrylands. Volunteers are being placed across setup, hospitality, and music.",
        tag: "JULY 2026",
        image: "/images/kirtan-mountain-1.jpg",
    },
    {
        id: 2,
        title: "Volunteer briefing evening",
        body: "A short online catch-up for everyone who's registered to volunteer, to walk through the evening's flow and roles.",
        tag: "COMING UP",
        image: "/images/kirtan-mountain-2.jpg",
    },
    {
        id: 3,
        title: "Community group is growing",
        body: "New faces are joining the WhatsApp community each week. Come say hello and meet who you'll be sitting in circle with.",
        tag: "ONGOING",
        image: "/images/kirtan-mountain-3.jpg",
    },
];

// Update card

function UpdateCard({ update }: { update: CommunityUpdate }): React.ReactElement {
    return (
        <div className="relative flex-1 min-w-0 rounded-2xl overflow-hidden" style={{ minHeight: "clamp(220px, 50vw, 300px)" }}>
            {/* BG image */}
            <Image
                src={update.image}
                alt={update.title}
                fill
                className="object-cover object-center"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60" />

            {/* Top text */}
            <div className="absolute top-0 left-0 right-0 p-5 z-10">
                <h3 className="text-white font-semibold text-sm leading-snug mb-1.5">
                    {update.title}
                </h3>
                <p className="text-white/75 text-xs leading-relaxed">
                    {update.body}
                </p>
            </div>

            {/* Bottom bar */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-5 py-3 z-10">
                <div className="flex items-center gap-1.5">
                    <ClockIcon size={12} className="text-white/60" />
                    <span className="text-white/70 text-[0.65rem] font-semibold tracking-widest uppercase">
                        {update.tag}
                    </span>
                </div>
                <button className="text-white/60 hover:text-white transition-colors">
                    <BookmarkIcon size={15} />
                </button>
            </div>
        </div>
    );
}

// Main Section

export default function KirtanCommunitySection(): React.ReactElement {
    const [activeDot, setActiveDot] = useState<number>(0);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = cardRefs.current.findIndex(
                            (ref) => ref === entry.target
                        );
                        if (index !== -1) setActiveDot(index);
                    }
                });
            },
            { threshold: 0.6 }
        );

        cardRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, []);

    function scrollToCard(index: number) {
        cardRefs.current[index]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "start",
        });
    }

    return (
        <section className="w-full px-6 md:px-16 pt-12" style={{ backgroundColor: "#0D1F3C" }}>

            {/* Top ornaments + header */}
            <div className="relative flex items-start justify-center w-full mb-8">
                {/* Left corner ornament */}
                <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2">
                    <ScrollOrnament />
                </div>
                {/* Right corner ornament */}
                <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2">
                    <ScrollOrnament flip />
                </div>

                {/* Header text */}
                <div className="px-4 text-center">
                    <p className="text-[0.65rem] font-bold tracking-[0.22em] uppercase text-white/50 mb-2">
                        From the Community
                    </p>
                    <h2 className="text-2xl md:text-3xl font-semibold text-white leading-tight mb-3">
                        Monthly updates &amp; activities
                    </h2>
                    <p className="text-white/65 text-sm md:text-base leading-relaxed max-w-2xl">
                        A running log of what the community has been up to — swap these in as each month unfolds.
                    </p>
                </div>
            </div>

            {/* Cards row */}
            <div className="flex flex-row gap-5 mb-8 overflow-x-auto snap-x snap-mandatory md:overflow-visible md:snap-none scroll-smooth" style={{ minHeight: "300px" }}>
                {UPDATES.map((u, i) => (
                    <div
                        key={u.id}
                        ref={(el) => { cardRefs.current[i] = el; }}
                        className="snap-start flex-shrink-0 w-[80vw] md:flex-1 md:w-auto md:flex-shrink"
                        style={{ minHeight: "clamp(220px, 50vw, 300px)" }}
                    >
                        <UpdateCard update={u} />
                    </div>
                ))}
            </div>

            {/* Pagination dots */}
            <div className="flex justify-center items-center gap-3">
                {[0, 1, 2].map((i) => (
                    <button
                        key={i}
                        onClick={() => scrollToCard(i)}
                        className={`rounded-full transition-all ${activeDot === i
                            ? "w-3 h-3 bg-white/70"
                            : "w-2.5 h-2.5 border border-white/40 bg-transparent"
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}