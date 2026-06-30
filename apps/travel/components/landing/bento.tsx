"use client";

/**
 * SportsBlogGrid.tsx — Bento-style travel blog grid
 *
 * LEFT COLUMN (50%):
 *   [──── Card 1: Wide flat card (India fort) ────]
 *   [Card 4: Med]  [Card 5: Med]
 *
 * RIGHT COLUMN (50%):
 *   [Card 2: Med]  [Card 3: Med]
 *   [──── Card 6: Wide flat card (Rafting) ────]
 */

import React from "react";
import Image from "next/image";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Article {
    id: number;
    date: string;
    title: string;
    slot: "india" | "venice" | "london" | "mediterranean" | "london2" | "rafting";
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const ARTICLES: Article[] = [
    { id: 1, date: "8 June 2026", title: "Sportscast Plan Your Sports Trips.", slot: "india" },
    { id: 2, date: "8 June 2026", title: "Sportscast Plan Your Sports Trips.", slot: "venice" },
    { id: 3, date: "8 June 2026", title: "Sportscast Plan Your Sports Trips.", slot: "london" },
    { id: 4, date: "8 June 2026", title: "Sportscast Plan Your Sports Trips.", slot: "mediterranean" },
    { id: 5, date: "8 June 2026", title: "Sportscast Plan Your Sports Trips.", slot: "london2" },
    { id: 6, date: "8 June 2026", title: "Sportscast Plan Your Sports Trips.", slot: "rafting" },
];

// ─── Card component ───────────────────────────────────────────────────────────

function ArticleCard({
    article,
    style,
    className = "",
    isFirst = false,
}: {
    article: Article;
    style?: React.CSSProperties;
    className?: string;
    isFirst?: boolean;
}) {
    const imgSrc = `/images/bento${article.id}.png`;

    return (
        <div
            className={`relative overflow-hidden rounded-2xl flex flex-col justify-between ${className}`}
            style={style}
        >
            {/* BG image */}
            <Image
                src={imgSrc}
                alt={article.title}
                fill
                className="object-cover"
            />

            {/* White cast overlay for readability (only on non-first cards) */}
            {!isFirst && (
                <div className="absolute inset-0" style={{ background: "rgba(255,255,255,0.35)" }} />
            )}

            {/* Top: date + title */}
            <div className="relative z-10 p-4 md:p-5">
                <span
                    className="text-md font-bold"
                    style={{ color: isFirst ? "#ffffff" : "#2A2662" }}
                >
                    {article.date}
                </span>
                <h3
                    className="font-bold text-xl mt-2"
                    style={{
                        color: isFirst ? "#ffffff" : "#2A2662",
                        lineHeight: 1.3,
                    }}
                >
                    {article.title}
                </h3>
            </div>

            {/* Bottom: Read button */}
            <div className="relative z-10 p-4 md:p-5 pt-0">
                <button
                    className="px-5 md:px-7 py-1.5 md:py-2 rounded-md text-white font-semibold text-xs md:text-sm hover:opacity-90 transition-opacity"
                    style={{
                        background: "#F59E0B"
                    }}
                >
                    Read
                </button>
            </div>
        </div>
    );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

export default function SportsBlogGrid() {
    return (
        <section className="w-full max-w-[1280px] mx-auto px-4 md:px-6 py-8 md:py-12">
            {/* Header */}
            <h2
                className="font-extrabold mb-3"
                style={{ color: "#2A2662", fontSize: "clamp(1.4rem, 3vw, 2rem)", lineHeight: 1.2 }}
            >
                Lorem ipsum dolor sit amet consectetur. Et.
            </h2>
            <p className="mb-8 md:mb-10 text-sm" style={{ color: "#6b6b80", lineHeight: 1.6 }}>
                Lorem ipsum dolor sit amet consectetur. Diam pulvinar iaculis ut tempus. Consectetur at erat.
            </p>

            {/* Bento grid — two equal columns side by side */}
            <div className="flex flex-col md:flex-row gap-3 md:gap-4">

                {/* ── LEFT COLUMN ── */}
                <div className="flex-1 flex flex-col gap-3 md:gap-4">
                    <ArticleCard
                        article={ARTICLES[0]!}
                        style={{ minHeight: "clamp(280px, 45vw, 380px)" }}
                        isFirst
                    />

                    <div className="flex gap-3 md:gap-4" style={{ minHeight: "clamp(320px, 52vw, 440px)" }}>
                        <ArticleCard article={ARTICLES[3]!} className="flex-1" />
                        <ArticleCard article={ARTICLES[4]!} className="flex-1" />
                    </div>
                </div>

                {/* ── RIGHT COLUMN ── */}
                <div className="flex-1 flex flex-col gap-3 md:gap-4">
                    <div className="flex gap-3 md:gap-4" style={{ minHeight: "clamp(320px, 52vw, 440px)" }}>
                        <ArticleCard article={ARTICLES[1]!} className="flex-1" />
                        <ArticleCard article={ARTICLES[2]!} className="flex-1" />
                    </div>

                    <ArticleCard
                        article={ARTICLES[5]!}
                        style={{ minHeight: "clamp(280px, 45vw, 380px)" }}
                    />
                </div>
            </div>
        </section>
    );
}