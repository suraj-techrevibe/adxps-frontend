import React from "react";
import Image from "next/image";
import Link from "next/link";

// Types

interface InfoItem {
    icon: React.ReactNode;
    label: string;
    value: string;
}

interface PillarItem {
    icon: React.ReactNode;
    label: string;
}

// SVG Icons

function CalendarIcon(): React.ReactElement {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="2" y="4" width="16" height="14" rx="2" stroke="white" strokeWidth="1.4" fill="none" />
            <line x1="6" y1="2" x2="6" y2="6" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="14" y1="2" x2="14" y2="6" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="2" y1="9" x2="18" y2="9" stroke="white" strokeWidth="1.4" />
        </svg>
    );
}

function PinIcon(): React.ReactElement {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 2C7.2 2 5 4.2 5 7c0 4.5 5 11 5 11s5-6.5 5-11c0-2.8-2.2-5-5-5z"
                stroke="white" strokeWidth="1.4" fill="none" />
            <circle cx="10" cy="7" r="2" stroke="white" strokeWidth="1.4" fill="none" />
        </svg>
    );
}

function ClockIcon(): React.ReactElement {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8" stroke="white" strokeWidth="1.4" fill="none" />
            <path d="M10 6v4l3 2" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// Data

const PILLARS: PillarItem[] = [
    { icon: <Image src="/kirtan-saanjh/icons/lotus.png" alt="Devotion" width={28} height={28} />, label: "DEVOTION" },
    { icon: <Image src="/kirtan-saanjh/icons/med.png" alt="Meditation" width={28} height={28} />, label: "MEDITATION" },
    { icon: <Image src="/kirtan-saanjh/icons/peace.png" alt="Peace" width={28} height={28} />, label: "PEACE" },
    { icon: <Image src="/kirtan-saanjh/icons/community.png" alt="Community" width={28} height={28} />, label: "COMMUNITY" },
    { icon: <Image src="/kirtan-saanjh/icons/music.png" alt="Music" width={28} height={28} />, label: "MUSIC" },
];

const INFO_ITEMS: InfoItem[] = [
    {
        icon: <CalendarIcon />,
        label: "Date",
        value: "24 July 2026 – Friday",
    },
    {
        icon: <PinIcon />,
        label: "Venue",
        value: "The Garden Function Centre, Merrylands NSW",
    },
    {
        icon: <ClockIcon />,
        label: "Time",
        value: "6:30 PM – 9:00 PM",
    },
];

// Main Section

export default function KirtanSaanjhHero(): React.ReactElement {
    return (
        /* Outer frame — thin red/maroon border */
        <div
            className="w-full"
        >
            <section
                className="relative w-full flex flex-col items-center overflow-hidden"
                style={{ minHeight: "100dvh" }}
            >
                {/* ── Background image ── */}
                <Image
                    src="/kirtan-saanjh/hero.jpg"
                    alt="Kirtan Saanjh background"
                    fill
                    className="object-cover"
                    style={{ objectPosition: "center 80%" }}
                    priority
                />

                {/* Dark overlay for readability */}
                <div
                    className="absolute inset-0"
                    style={{ background: "rgba(15, 8, 2, 0.52)" }}
                />

                {/* ── All content above the BG ── */}
                <div className="relative z-10 flex flex-col items-center w-full px-6 pt-10 pb-8 gap-0" style={{ maxWidth: "898px" }}>

                    {/* Welcome to — italic gold script */}
                    <p
                        className="italic text-center"
                        style={{
                            fontFamily: "Georgia, 'Times New Roman', serif",
                            color: "#D4AF6A",
                            fontSize: "clamp(1rem, 2vw, 1.3rem)",
                            letterSpacing: "0.04em",
                            marginBottom: "2px",
                        }}
                    >
                        Welcome to
                    </p>

                    {/* Kirtan Saanjh — large gold serif heading */}
                    <h1
                        className="text-center"
                        style={{
                            fontFamily: "Georgia, 'Times New Roman', serif",
                            color: "#E8C56A",
                            fontSize: "clamp(2.4rem, 6vw, 4rem)",
                            fontWeight: 700,
                            lineHeight: 1.1,
                            letterSpacing: "0.02em",
                            textShadow: "0 2px 20px rgba(212,175,106,0.4)",
                            marginBottom: "10px",
                        }}
                    >
                        Kirtan Saanjh
                    </h1>

                    {/* Gold divider spark */}
                    <div className="flex items-center gap-3 mb-3">
                        <div style={{ width: "60px", height: "1px", background: "linear-gradient(to right, transparent, #D4AF6A)" }} />
                        <span style={{ color: "#D4AF6A", fontSize: "1rem" }}>✦</span>
                        <div style={{ width: "60px", height: "1px", background: "linear-gradient(to left, transparent, #D4AF6A)" }} />
                    </div>

                    {/* WHERE MOMENTS MEET MAGIC */}
                    <p
                        className="text-center"
                        style={{
                            color: "#ffffff",
                            fontSize: "clamp(0.85rem, 3.5vw, 1.3rem)",
                            fontWeight: 700,
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            marginBottom: "8px",
                        }}
                    >
                        Where Moments Meet Magic
                    </p>

                    {/* Subtitle */}
                    <p
                        className="text-center"
                        style={{
                            color: "rgba(255,255,255,0.85)",
                            fontSize: "clamp(0.85rem, 3vw, 1.25rem)",
                            lineHeight: 1.65,
                            maxWidth: "898px",
                            marginBottom: "7px",
                        }}
                    >
                        We don&apos;t just plan events, we craft unforgettable experiences that you and your guests will
                        cherish forever.
                    </p>

                    {/* ── 5 pillar icons ── */}
                    <div className="flex items-start justify-center gap-3 sm:gap-8 mb-4 flex-wrap">
                        {PILLARS.map((p) => (
                            <div key={p.label} className="flex flex-col items-center gap-1.5">
                                {p.icon}
                                <span
                                    style={{
                                        color: "rgba(255,255,255,0.82)",
                                        fontSize: "0.58rem",
                                        letterSpacing: "0.15em",
                                        textTransform: "uppercase",
                                        fontWeight: 600,
                                    }}
                                >
                                    {p.label}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* ── Gold italic community line ── */}
                    <p
                        className="italic"
                        style={{
                            fontFamily: "Georgia, 'Times New Roman', serif",
                            color: "#D4AF6A",
                            fontSize: "clamp(0.9rem, 1.6vw, 1.1rem)",
                            letterSpacing: "0.02em",
                            marginBottom: "6px",
                        }}
                    >
                        All coming together as one community
                    </p>

                    {/* ── Instruments image ── */}
                    <div
                        className="relative w-full"
                        style={{ maxWidth: "580px", aspectRatio: "16/9" }}
                    >
                        <Image
                            src="/kirtan-saanjh/instruments.png"
                            alt="Musical instruments — tanpura, tabla, sitar, diya"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>

                    {/* ── Info bar — date / venue / time ── */}
                    <div
                        className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 w-full mb-6"
                        style={{ maxWidth: "700px" }}
                    >
                        {INFO_ITEMS.map((item, idx) => (
                            <React.Fragment key={item.label}>
                                {/* Divider between items */}
                                {idx > 0 && (
                                    <div
                                        className="hidden sm:block flex-shrink-0"
                                        style={{ width: "1px", height: "36px", background: "rgba(255,255,255,0.2)", margin: "0 20px" }}
                                    />
                                )}
                                <div
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl flex-1"
                                    style={{
                                        background: "rgba(255,255,255,0.09)",
                                        backdropFilter: "blur(8px)",
                                        minWidth: "160px",
                                    }}
                                >
                                    <span className="flex-shrink-0 opacity-80">{item.icon}</span>
                                    <div>
                                        <p
                                            style={{
                                                color: "rgba(255,255,255,0.55)",
                                                fontSize: "0.65rem",
                                                fontWeight: 600,
                                                letterSpacing: "0.1em",
                                                textTransform: "uppercase",
                                                lineHeight: 1,
                                                marginBottom: "3px",
                                            }}
                                        >
                                            {item.label}
                                        </p>
                                        <p
                                            style={{
                                                color: "#ffffff",
                                                fontSize: "0.78rem",
                                                fontWeight: 500,
                                                lineHeight: 1.3,
                                            }}
                                        >
                                            {item.value}
                                        </p>
                                    </div>
                                </div>
                            </React.Fragment>
                        ))}
                    </div>

                    {/* ── CTA buttons ── */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto px-6 sm:px-0">
                        {/* JOIN THE COMMUNITY — dark outlined */}
                        <Link href="/community-form" className="w-full sm:w-auto">
                            <button
                                className="font-bold tracking-widest uppercase transition-all hover:bg-white/10 w-full sm:w-auto cursor-pointer"
                                style={{
                                    padding: "12px 28px",
                                    borderRadius: "6px",
                                    color: "#ffffff",
                                    background: "#2A2662",
                                    fontSize: "0.75rem",
                                    letterSpacing: "0.15em",
                                    backdropFilter: "blur(4px)",
                                }}
                            >
                                Join the Community
                            </button>
                        </Link>

                        {/* GET A CALLBACK — blue filled */}
                        <button
                            className="font-bold tracking-widest uppercase transition-opacity hover:opacity-90 w-full sm:w-auto"
                            style={{
                                padding: "12px 28px",
                                borderRadius: "6px",
                                color: "#ffffff",
                                fontSize: "0.75rem",
                                letterSpacing: "0.15em",
                                background: "rgba(20,12,4,0.55)",
                                border: "none",
                            }}
                        >
                            Get a Callback
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}