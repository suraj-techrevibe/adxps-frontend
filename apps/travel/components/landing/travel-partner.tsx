"use client";

import React from "react";
import Image from "next/image";

// Types

type PartnerVariant = "ekta-dark" | "ekta-faded" | "trip-card" | "trip-text";

interface PartnerCard {
    id: number;
    variant: PartnerVariant;
    /** scale relative to base 120px — used for depth illusion */
    scale: number;
    /** 0–1 opacity for fade effect on top/bottom rows */
    opacity: number;
}

// Grid data: 4 rows × 2 cols = 8 cards
//
//  Col:    LEFT              RIGHT
//  Row 1:  trip-text (sm)    ekta-faded (sm)      ← top, small, faded
//  Row 2:  ekta-dark (lg)    trip-card  (lg)      ← middle, large, full opacity
//  Row 3:  trip-card (lg)    ekta-dark  (lg)      ← middle, large, full opacity
//  Row 4:  ekta-faded (sm)   trip-text  (sm)      ← bottom, small, faded

const GRID: PartnerCard[][] = [
    [
        { id: 1, variant: "trip-text", scale: 0.75, opacity: 0.55 },
        { id: 2, variant: "ekta-faded", scale: 0.75, opacity: 0.55 },
    ],
    [
        { id: 3, variant: "ekta-dark", scale: 1, opacity: 1 },
        { id: 4, variant: "trip-card", scale: 1, opacity: 1 },
    ],
    [
        { id: 5, variant: "trip-card", scale: 1, opacity: 1 },
        { id: 6, variant: "ekta-dark", scale: 1, opacity: 1 },
    ],
    [
        { id: 7, variant: "ekta-faded", scale: 0.75, opacity: 0.55 },
        { id: 8, variant: "trip-text", scale: 0.75, opacity: 0.55 },
    ],
];

// Individual logo cards─

function EktaDark({ size }: { size: number }): React.ReactElement {
    return (
        <div
            className="flex flex-col items-center justify-center rounded-2xl select-none"
            style={{
                width: size,
                height: size,
                background: "linear-gradient(145deg, #5C3D9E 0%, #3B2070 100%)",
                boxShadow: "0 8px 24px rgba(60,30,110,0.35)",
            }}
        >
            <span
                className="font-extrabold tracking-tight text-white"
                style={{ fontSize: size * 0.2, lineHeight: 1 }}
            >
                EKTA°
            </span>
            <span
                className="tracking-widest text-white uppercase mt-1"
                style={{ fontSize: size * 0.09, opacity: 0.7, letterSpacing: "0.2em" }}
            >
                TRAVELING
            </span>
        </div>
    );
}

function EktaFaded({ size }: { size: number }): React.ReactElement {
    return (
        <div
            className="flex flex-col items-center justify-center rounded-2xl select-none"
            style={{
                width: size,
                height: size,
                background: "linear-gradient(145deg, #C8B8E8 0%, #A090C8 100%)",
                boxShadow: "0 4px 12px rgba(100,80,160,0.15)",
            }}
        >
            <span
                className="font-extrabold tracking-tight"
                style={{ fontSize: size * 0.2, lineHeight: 1, color: "#ffffff", opacity: 0.8 }}
            >
                EKTA°
            </span>
            <span
                className="tracking-widest uppercase mt-1"
                style={{
                    fontSize: size * 0.09,
                    opacity: 0.55,
                    letterSpacing: "0.2em",
                    color: "#ffffff",
                }}
            >
                TRAVELING
            </span>
        </div>
    );
}

function TripCard({ size }: { size: number }): React.ReactElement {
    return (
        <div
            className="flex items-center justify-center rounded-2xl select-none"
            style={{
                width: size,
                height: size,
                background: "#ffffff",
                boxShadow: "0 6px 20px rgba(0,0,0,0.09)",
            }}
        >
            <span
                className="font-extrabold"
                style={{ fontSize: size * 0.175, color: "#0066FF", letterSpacing: "-0.01em" }}
            >
                Trip.com
            </span>
        </div>
    );
}

function TripText({ size }: { size: number }): React.ReactElement {
    // "text only" variant — no card box, just the logo text floating
    return (
        <div
            className="flex items-center justify-center select-none"
            style={{ width: size, height: size }}
        >
            <span
                className="font-extrabold"
                style={{ fontSize: size * 0.175, color: "#0066FF", letterSpacing: "-0.01em" }}
            >
                Trip.com
            </span>
        </div>
    );
}

// Card dispatcher─

function PartnerItem({ card }: { card: PartnerCard }): React.ReactElement {
    const BASE = 120;
    const size = Math.round(BASE * card.scale);

    const inner = (() => {
        switch (card.variant) {
            case "ekta-dark": return <EktaDark size={size} />;
            case "ekta-faded": return <EktaFaded size={size} />;
            case "trip-card": return <TripCard size={size} />;
            case "trip-text": return <TripText size={size} />;
        }
    })();

    return (
        <div
            className="flex items-center justify-center"
            style={{ opacity: card.opacity, transition: "opacity 0.2s" }}
        >
            {inner}
        </div>
    );
}

// Main Section─

export default function TravelPartnersSection(): React.ReactElement {
    return (
        <section
            className="relative w-full overflow-hidden"
        >
            {/* ── World map watermark BG ── */}
            <div className="absolute inset-0 pointer-events-none opacity-10 md:opacity-20">
                <Image
                    src="/images/globe.png"
                    alt="World map background"
                    fill
                    className="object-cover"
                />
            </div>

            {/* ── Content ── */}
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-around max-w-[1280px] mx-auto px-6 md:px-10 py-10 md:py-16 gap-6 md:gap-0">

                {/* LEFT: heading + subtitle */}
                <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left">
                    <h2
                        className="font-extrabold mb-4 md:mb-5"
                        style={{ color: "#1a1a4e", fontSize: "clamp(1.6rem, 3vw, 2.4rem)", lineHeight: 1.2 }}
                    >
                        Our Travel Partners
                    </h2>
                    <p style={{ color: "#4A4A6A", fontSize: "clamp(0.85rem, 1.2vw, 1rem)", lineHeight: 1.75 }}>
                        Proudly partnering with international travelling brands such as:
                    </p>
                </div>

                {/* RIGHT: 2-col partner logo grid */}
                <div className="md:flex-shrink-0">
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(2, auto)",
                            gap: "12px",
                            alignItems: "center",
                            justifyItems: "center",
                        }}
                        className="md:gap-5"
                    >
                        {GRID.map((row) =>
                            row.map((card) => (
                                <PartnerItem key={card.id} card={card} />
                            ))
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}