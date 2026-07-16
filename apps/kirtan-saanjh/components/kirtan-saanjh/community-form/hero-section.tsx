import React from "react";
import Image from "next/image";

function LotusIcon(): React.ReactElement {
    return (
        <svg width="32" height="28" viewBox="0 0 52 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M26 38 Q26 18 26 8 Q26 18 26 38Z" stroke="#D4AF6A" strokeWidth="1.5" fill="none" />
            <path d="M26 36 Q16 24 10 18 Q18 24 26 36Z" stroke="#D4AF6A" strokeWidth="1.5" fill="none" />
            <path d="M26 36 Q8 28 2 22 Q12 28 26 36Z" stroke="#D4AF6A" strokeWidth="1.2" fill="none" opacity="0.65" />
            <path d="M26 36 Q36 24 42 18 Q34 24 26 36Z" stroke="#D4AF6A" strokeWidth="1.5" fill="none" />
            <path d="M26 36 Q44 28 50 22 Q40 28 26 36Z" stroke="#D4AF6A" strokeWidth="1.2" fill="none" opacity="0.65" />
            <path d="M14 14 L12 10 M16 12 L15 8" stroke="#D4AF6A" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
            <path d="M38 14 L40 10 M36 12 L37 8" stroke="#D4AF6A" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
            <path d="M8 38 Q26 34 44 38" stroke="#D4AF6A" strokeWidth="1" fill="none" opacity="0.45" strokeLinecap="round" />
        </svg>
    );
}

export default function KirtanPartnerHero(): React.ReactElement {
    return (
        <div className="p-[3px] bg-gradient-to-br from-[#C0392B] via-[#922B21] to-[#C0392B]">
            <section
                className="relative w-full overflow-hidden flex items-center justify-center"
                style={{ minHeight: "340px" }}
            >
                {/* ── Background image ── */}
                <Image
                    src="/images/kirtan-gathering.jpg"
                    alt="Kirtan community gathering with candles"
                    fill
                    className="object-cover object-center"
                    priority
                />

                {/* ── Multi-layer dark overlay ── */}
                {/* Sides darker, center lighter to spotlight the text */}
                <div className="absolute inset-0 bg-black/55 pointer-events-none" />
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 100%)",
                    }}
                />

                {/* ── Content ── */}
                <div className="relative z-10 flex flex-col items-center text-center px-6 py-14 gap-3">

                    {/* Lotus icon */}
                    <div className="mb-1">
                        <LotusIcon />
                    </div>

                    {/* Heading */}
                    <h1 className="leading-tight" style={{ fontSize: "clamp(1.6rem, 4vw, 2.6rem)" }}>
                        <span className="block font-bold text-white">
                            Join the Community.
                        </span>
                        <span
                            className="block font-bold"
                            style={{ color: "#E8A020" }}
                        >
                            Partner in Purpose.
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p
                        className="text-center text-white/80 leading-relaxed"
                        style={{
                            fontSize: "clamp(0.8rem, 1.4vw, 0.95rem)",
                            maxWidth: "520px",
                            lineHeight: 1.75,
                        }}
                    >
                        Kirtan Saanjh is more than an event—it&apos;s a movement
                        of devotion, connection, and compassion.
                        <br />
                        Partner with us and help create meaningful experiences while
                        making a lasting impact in our community and beyond.
                    </p>
                </div>
            </section>
        </div>
    );
}