"use client";

import React from "react";
import Image from "next/image";

const CARDS = [
    {
        title: "Personalized Support",
        text: "Get the help you need, when you need it. Our friendly and knowledgeable team offers one-on-one support to answer your questions and guide you through your tax return.",
        bg: "#F7941E",
        titleColor: "#151515",
        textColor: "#424141",
        image: "/services/1.png",
        // Figma: left 309/1280, top 80/704
        pos: { left: "24.1%", top: "11.4%" },
        imgPos: { left: "58.8%", top: "0%" },
    },
    {
        title: "Maximized Refunds",
        text: "We go beyond basic filing to uncover every deduction and credit you're entitled to. Our thorough review process is designed to help you keep more of what you've earned.",
        bg: "#2A2662",
        titleColor: "#FFBD59",
        textColor: "#FFBD59",
        image: "/services/2.png",
        // Figma: left 632/1280, top 334/704
        pos: { left: "49.4%", top: "47.4%" },
        imgPos: { left: "82.6%", top: "29.4%" },
    },
    {
        title: "Secure & Confidential",
        text: "Get the help you need, when you need it. Our friendly and knowledgeable team offers one-on-one support to answer your questions and guide you through your tax return.",
        bg: "#C5C2C2",
        titleColor: "#2A2662",
        textColor: "#2A2662",
        image: "/services/3.png",
        // Figma: left 256/1280, top 467/704
        pos: { left: "20%", top: "66.3%" },
        imgPos: { left: "53.7%", top: "80.1%" },
    },
];

export default function ServicesSection() {
    return (
        <section className="w-full overflow-hidden my-6 sm:my-10 lg:my-24">

            {/* ── Desktop scattered layout (lg+) ── */}
            {/* paddingTop 55% = 704/1280 aspect ratio from Figma */}
            <div className="hidden lg:block relative w-full" style={{ paddingTop: "55%" }}>
                <div className="absolute inset-0">

                    {/* Center-left: heading text — gradient border via wrapper */}
                    <div
                        className="absolute"
                        style={{
                            left: "2%",
                            top: "33.8%",
                            width: "42.6%",
                            padding: 5,
                            borderRadius: 13,
                            background: "linear-gradient(104.27deg, rgba(42, 38, 98, 0.5) 8.09%, rgba(247, 148, 30, 0.5) 95.29%)",
                        }}
                    ><div
                        className="flex flex-col items-center text-center px-8 gap-1 w-full"
                        style={{ borderRadius: 8, background: "var(--background)" }}
                    >
                            <p className="text-xs font-semibold tracking-widest text-[#F7941E] uppercase">
                                About Us
                            </p>
                            <h2 className="font-semibold text-[#2A2662]" style={{ fontSize: "clamp(20px, 2.5vw, 32px)", lineHeight: 1.1 }}>
                                Simplify Your Tax Obligations
                            </h2>
                            <p className="text-[#737373]" style={{ fontSize: "clamp(12px, 1.5vw, 20px)", lineHeight: 1.4, marginTop: 8 }}>
                                Get the help you need, when you need it.
                                Our friendly and knowledgeable team offers one-on-one support to answer your
                                questions and guide you through your tax return.
                            </p>
                        </div></div>

                    {/* Cards + images */}
                    {CARDS.map((card, i) => (
                        <React.Fragment key={card.title}>
                            {/* Card */}
                            <div
                                className="absolute flex flex-col items-center justify-center text-center px-4 py-3 rounded-[30px]"
                                style={{
                                    left: card.pos.left,
                                    top: card.pos.top,
                                    width: "32.3%",
                                    background: card.bg,
                                    zIndex: 10,
                                }}
                            >
                                <p className="font-semibold" style={{ color: card.titleColor, fontSize: "clamp(12px, 1.5vw, 20px)" }}>
                                    {card.title}
                                </p>
                                <p className="mt-1" style={{ color: card.textColor, fontSize: "clamp(9px, 1.1vw, 14px)", lineHeight: 1.4 }}>
                                    {card.text}
                                </p>
                            </div>

                            {/* Floating image */}
                            <div
                                className="absolute overflow-hidden"
                                style={{
                                    left: card.imgPos.left,
                                    top: card.imgPos.top,
                                    width: "17.2%",
                                    aspectRatio: "220 / 138",
                                    borderRadius: "clamp(16px, 4vw, 56px)",
                                    zIndex: i === 1 ? 5 : 8,
                                }}
                            >
                                <Image src={card.image} alt={card.title} fill className="object-contain" sizes="20vw" />
                            </div>
                        </React.Fragment>
                    ))}

                    {/* Arrows connecting all cards and images */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1280 704" fill="none" preserveAspectRatio="xMidYMid meet">
                        <defs>
                            <linearGradient id="arrowGrad" x1="91.5%" y1="78%" x2="8.5%" y2="22%">
                                <stop offset="19.72%" stopColor="#5E17EB" />
                                <stop offset="70.13%" stopColor="#F59E0B" />
                            </linearGradient>
                            <marker id="arrowHead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                                <path d="M0,0 L0,6 L8,3 z" fill="url(#arrowGrad)" />
                            </marker>
                        </defs>
                        {/* Image 1 bottom-center (863,138) → Card 1 right-center (722,130) */}
                        <path d="M863 38 C830 165 775 155 722 130" stroke="url(#arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#arrowHead)" />
                        {/* Card 1 bottom-left (368,180) → About Us top (338,238) */}
                        <path d="M368 80 C295 188 272 218 338 238" stroke="url(#arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#arrowHead)" />
                        {/* About Us right (571,292) → Card 2 left (632,378) */}
                        <path d="M571 292 C660 265 668 345 732 378" stroke="url(#arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#arrowHead)" />
                        {/* Card 2 right (1045,360) → Image 2 left (1057,240) — sweeps outward */}
                        <path d="M1045 360 C1120 338 1122 268 1157 240" stroke="url(#arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#arrowHead)" />
                        {/* Card 3 top-left (290,467) → About Us bottom (230,368) */}
                        <path d="M265 567 C240 448 248 425 294 425" stroke="url(#arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#arrowHead)" />
                        {/* Card 3 right-center (669,517) → Image 3 left-center (687,633) */}
                        <path d="M669 517 C628 556 645 618 687 633" stroke="url(#arrowGrad)" strokeWidth="2" fill="none" markerEnd="url(#arrowHead)" />
                    </svg>

                </div>
            </div>

            {/* ── Mobile / Tablet layout (< lg) ── */}
            <div className="lg:hidden px-4 sm:px-6 py-10 flex flex-col gap-6">
                <div className="text-center flex flex-col gap-2 mb-2">
                    <p className="text-xs font-semibold tracking-widest text-[#F7941E] uppercase">About Us</p>
                    <h2 className="text-2xl sm:text-3xl font-semibold text-[#2A2662]">Simplify Your Tax Obligations</h2>
                    <p className="text-sm text-[#737373] leading-relaxed max-w-md mx-auto">
                        Accurate tax filing, expert advice, and maximum refunds — all with a team you can trust.
                    </p>
                </div>

                {CARDS.map((card) => (
                    <div
                        key={card.title}
                        className="rounded-[20px] overflow-hidden flex flex-row items-stretch"
                        style={{ background: card.bg }}
                    >
                        {/* Image */}
                        <div className="w-[90px] shrink-0 relative">
                            <Image
                                src={card.image}
                                alt={card.title}
                                fill
                                className="object-cover"
                                sizes="90px"
                            />
                        </div>
                        {/* Text */}
                        <div className="px-4 py-3 flex flex-col gap-1 justify-center">
                            <p className="font-semibold text-sm" style={{ color: card.titleColor }}>
                                {card.title}
                            </p>
                            <p className="text-xs leading-relaxed" style={{ color: card.textColor }}>
                                {card.text}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

        </section>
    );
}
