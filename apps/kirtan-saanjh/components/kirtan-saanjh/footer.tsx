import React from "react";
import Image from "next/image";
import { Phone, Globe } from "lucide-react";

const sponsors = [
    { src: "/kirtan-saanjh/icons/sponsor/gold.png", label: "GOLD SPONSOR" },
    { src: "/kirtan-saanjh/icons/sponsor/silver.png", label: "SILVER SPONSOR" },
    { src: "/kirtan-saanjh/icons/sponsor/venue.png", label: "VENUE PARTNER" },
    { src: "/kirtan-saanjh/icons/sponsor/travel.png", label: "TRAVEL PARTNER" },
    { src: "/kirtan-saanjh/icons/sponsor/production.png", label: "PRODUCTION PARTNER" },
    { src: "/kirtan-saanjh/icons/sponsor/food.png", label: "FOOD PARTNER" },
    { src: "/kirtan-saanjh/icons/sponsor/charity.png", label: "CHARITY PARTNER" },
];

export default function KirtanFooter(): React.ReactElement {
    return (
        <footer className="w-full relative overflow-hidden" style={{ minHeight: "450px"  }}>
            <Image src="/kirtan-saanjh/footer.png" alt="" width={2880} height={1188} className="w-full h-auto object-cover hidden md:block" priority />
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .marquee-track {
                    animation: marquee 25s linear infinite;
                }
            `}</style>
            <div className="absolute inset-0 z-20 flex flex-col items-center px-6 md:px-16 pt-24 md:pt-60">
                <div className="flex flex-col items-center gap-6">
                    <span className="text-[#F7941E] text-center capitalize"
                        style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: "20px", lineHeight: 1 }}>
                        With thanks to our partners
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

                <div className="mt-8 md:mt-auto w-full flex flex-col gap-8">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-0">
                        <div>
                            <div className="relative" style={{ width: "clamp(160px, 25vw, 280px)", height: "clamp(50px, 8vw, 80px)" }}>
                                <Image src="/kirtan-saanjh/log.png" alt="Kirtan Saanjh" fill className="object-contain object-left" />
                            </div>
                            <p className="text-[#B08F68] leading-none"
                                style={{ fontFamily: "Poppins, sans-serif", fontWeight: 400, fontSize: "clamp(0.95rem, 3vw, 1.5rem)" }}>
                                One purpose. One community.<br />
                                One heart. An AD Events initiative.
                            </p>
                        </div>
                        <div className="text-left md:text-right">
                            <p className="text-white text-base flex items-center gap-2"><Phone size={16} /> (02) 9059 8258</p>
                            <p className="text-white/80 text-base mt-1 flex items-center gap-2"><Globe size={16} /> kirtan.adxps.com.au</p>
                        </div>
                    </div>
                    <p className="text-white/40 text-xs text-center w-full mx-auto px-4 py-2">
                        &copy; 2026 AD Events, a division of AD Express Services Pty Ltd. Bring your family. Bring your friends. Bring your heart.
                    </p>
                </div>
            </div>
        </footer>
    );
}
