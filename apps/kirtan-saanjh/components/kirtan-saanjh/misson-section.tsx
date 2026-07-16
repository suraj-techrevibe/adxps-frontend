import React from "react";

// Types

interface GlassCardProps {
    label: string;
    heading: string;
    body: string;
}

// Glass card component

function GlassCard({ label, heading, body }: GlassCardProps): React.ReactElement {
    return (
        <div
            className="flex flex-col bg-black/20 w-full md:w-[373px] h-auto min-h-[220px] gap-2 rounded-[32px] p-4"
        >
            {/* Amber label */}
            <span
                className="text-[#D4AF6A] text-[0.6rem] font-bold tracking-[0.22em] uppercase"
            >
                {label}
            </span>

            {/* Bold white heading */}
            <h3
                className="text-white text-[0.9rem] font-extrabold tracking-[0.06em] uppercase leading-[1.35] whitespace-pre-line"
            >
                {heading}
            </h3>

            {/* Body text */}
            <p
                className="text-white/80 text-[0.78rem] leading-[1.75]"
            >
                {body}
            </p>
        </div>
    );
}

// Main Section

export default function KirtanWhySection(): React.ReactElement {
    return (
        <section className="relative overflow-hidden min-h-0 md:min-h-[100dvh] bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/kirtan-saanjh/why.jpg')" }}>

            {/* ── Wavy top border ── */}
            <svg className="absolute top-0 left-0 w-full pointer-events-none z-10" viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ height: "clamp(30px, 6vw, 60px)" }}>
                <defs>
                    <filter id="whyTopShadow" x="-10%" y="-10%" width="120%" height="200%">
                        <feDropShadow dx="0" dy="2" stdDeviation="20" floodColor="#002530" floodOpacity="0.5" />
                        <feDropShadow dx="0" dy="4" stdDeviation="2" floodColor="#000000" floodOpacity="0.25" />
                    </filter>
                </defs>
                <path d="M0 40 Q360 0 720 30 Q1080 60 1440 20 L1440 0 L0 0 Z" fill="#0F0802" opacity="0.9" filter="url(#whyTopShadow)" />
            </svg>

            {/* Subtle dark vignette on the right so cards stay readable */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(to right, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.5) 100%)",
                }}
            />

            {/* ── Content: cards pinned to right side ── */}
            <div
                className="relative z-10 flex flex-col justify-center items-center md:items-end h-full w-full px-6 md:px-14 py-10 md:py-14 gap-5"
            >
                <GlassCard
                    label="Our Why"
                    heading={"One Evening Becomes One\nCommunity."}
                    body="From one humble gathering in Merrylands, Kirtan Saanjh has grown into a community united through music and devotion. Our vision is to create a place of belonging for every heart in Sydney."
                />

                <GlassCard
                    label="Our Mission"
                    heading={"What We're Building, Together."}
                    body="We're growing Kirtan Saanjh into a seasonal gathering where community, music, and service come together. Every event strengthens our community in Sydney while supporting children at HORAC Nepal."
                />
            </div>

            {/* ── Wavy bottom border ── */}
            <svg className="absolute bottom-0 left-0 w-full pointer-events-none z-10" viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ height: "clamp(30px, 6vw, 60px)" }}>
                <path d="M0 20 Q360 60 720 30 Q1080 0 1440 40 L1440 60 L0 60 Z" fill="#582C02" opacity="0.9" />
            </svg>
        </section>
    );
}