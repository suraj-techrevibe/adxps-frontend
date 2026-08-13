"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Globe, FileText } from "lucide-react";
import { useGetSectionContentQuery } from "@/store/api/kirtanSaanjhApi";

interface SponsorItem {
    src: string;
    label: string;
}

interface FooterContent {
    sponsorLabel?: string;
    sponsors?: SponsorItem[];
    tagline?: string;
    taglineSub?: string;
    phone?: string;
    website?: string;
    copyright?: string;
    logoImage?: string;
    footerImage?: string;
}

const DEFAULT_SPONSORS: SponsorItem[] = [
    { src: "/kirtan-saanjh/icons/sponsor/gold.png", label: "GOLD SPONSOR" },
    { src: "/kirtan-saanjh/icons/sponsor/silver.png", label: "SILVER SPONSOR" },
    { src: "/kirtan-saanjh/icons/sponsor/venue.png", label: "VENUE PARTNER" },
    { src: "/kirtan-saanjh/icons/sponsor/travel.png", label: "TRAVEL PARTNER" },
    { src: "/kirtan-saanjh/icons/sponsor/production.png", label: "PRODUCTION PARTNER" },
    { src: "/kirtan-saanjh/icons/sponsor/food.png", label: "FOOD PARTNER" },
    { src: "/kirtan-saanjh/icons/sponsor/charity.png", label: "CHARITY PARTNER" },
];

export default function KirtanFooter(): React.ReactElement {
    const { data: content } = useGetSectionContentQuery("footer");
    const c = (content?.data ?? {}) as FooterContent;
    const sponsors = c.sponsors ?? DEFAULT_SPONSORS;

    return (
        <footer className="w-full relative overflow-hidden bg-[#0D1F3C]">
            <Image src={c.footerImage || "/kirtan-saanjh/footer.png"} alt="" width={2880} height={1088} className="w-full h-auto hidden md:block" priority />
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .marquee-track {
                    animation: marquee 25s linear infinite;
                }
                @media (min-width: 768px) {
                    .footer-content {
                        margin-top: calc(-1088 / 2880 * 100%);
                        min-height: calc(100vw * 1088 / 2880);
                    }
                }
            `}</style>
            <div className="footer-content relative z-20 flex flex-col items-center px-6 md:px-16 pt-24 md:pt-45 justify-between">
                <div className="flex flex-col items-center gap-6">
                    <span className="text-[#F7941E] text-center capitalize text-xl"
                        style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, lineHeight: 1 }}>
                        {c.sponsorLabel || "With thanks to our partners"}
                    </span>
                    <div className="w-full overflow-hidden">
                        <div className="flex gap-6 md:gap-16 marquee-track" style={{ width: "fit-content" }}>
                            {[...sponsors, ...sponsors, ...sponsors, ...sponsors].map((item, i) => (
                                <div key={i} className="flex flex-col items-center gap-1.5 flex-shrink-0">
                                    <div className="h-10 md:h-14 flex items-center justify-center">
                                        <Image src={item.src} alt={item.label} width={120} height={60} className="object-contain max-h-full" />
                                    </div>
                                    <span className="text-white/60 text-[0.65rem] font-semibold tracking-[0.12em] uppercase">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-8 md:mt-29 w-full flex flex-col gap-8">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-0">
                        <div>
                            <div className="relative" style={{ width: "clamp(160px, 25vw, 280px)", height: "clamp(50px, 8vw, 80px)" }}>
                                <Image src={c.logoImage || "/kirtan-saanjh/Kirtan-saanjh-logo-file/Footer-logo-horeantel-svg.svg"} alt="Kirtan Saanjh" fill className="object-contain object-left" />
                            </div>
                            <p className="text-[#B08F68] leading-none"
                                style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: "clamp(0.95rem, 3vw, 1.5rem)" }}>
                                {c.tagline || "One purpose. One community."}<br />
                                {c.taglineSub || "One heart. An AD Events initiative."}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="w-full flex flex-col md:flex-row justify-between items-start gap-6 pt-8">
                    <div className="flex flex-row flex-wrap items-center gap-x-5 gap-y-1">
                        <span className="text-[#D4AF6A] text-xs font-semibold tracking-[0.12em] uppercase">Policies</span>
                        <Link href="/policies?tab=terms" className="text-white/50 hover:text-[#F7941E] text-sm transition-colors">
                            Terms & Conditions
                        </Link>
                        <Link href="/policies?tab=privacy" className="text-white/50 hover:text-[#F7941E] text-sm transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/policies?tab=volunteer-agreement" className="text-white/50 hover:text-[#F7941E] text-sm transition-colors">
                            Volunteer Agreement
                        </Link>
                        <Link href="/policies?tab=media-consent" className="text-white/50 hover:text-[#F7941E] text-sm transition-colors">
                            Media Consent
                        </Link>
                    </div>
                    <div className="text-left md:text-right flex flex-col items-start md:items-end">
                        <p className="text-white text-base flex items-center gap-2"><Phone size={16} /> {c.phone || "(02) 9059 8258"}</p>
                    <p className="text-white/80 text-base mt-1 flex items-center gap-2"><Globe size={16} /> {c.website || "kirtan.adxps.com.au"}</p>
                    </div>
                </div>

                <div className="text-left md:text-right w-full flex flex-col justify-between items-start md:items-end">
                    <p className="text-white/40 text-xs text-center w-full mx-auto px-4 py-2 mt-8">
                        {c.copyright || "© 2026 AD Events, a division of AD Express Services Pty Ltd. Bring your family. Bring your friends. Bring your heart."}
                    </p>
                </div>
            </div>
        </footer>
    );
}
