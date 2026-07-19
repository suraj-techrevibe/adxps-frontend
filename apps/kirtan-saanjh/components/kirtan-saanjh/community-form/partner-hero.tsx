"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function KirtanPartnerHero(): React.ReactElement {
    return (
        <div className="relative">
            <Link
                href="/"
                className="absolute top-4 left-4 z-20 cursor-pointer flex items-center gap-1.5 text-white/70 hover:text-white transition-colors text-sm font-medium p-3"
            >
                <ArrowLeft className="size-5" />
                Back
            </Link>
            <section className="relative w-full overflow-hidden flex items-center justify-center min-h-[260px] md:min-h-[340px]">
                <Image
                    src="/kirtan-saanjh/communityform.png"
                    alt="Kirtan community gathering"
                    fill
                    className="object-cover object-center"
                    priority
                />
                <div className="absolute inset-0 pointer-events-none"
                    style={{
                        background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.30) 100%)",
                    }}
                />

                <div className="relative z-10 flex flex-col items-center text-center px-4 md:px-6 py-10 md:py-14 gap-3">
                    <div className="relative flex items-center justify-center mb-2">
                        {/* Left line */}
                        <div className="absolute right-1/2 translate-x-[-60px] w-[110px] h-[1px] bg-[#E8A020]/40 rounded-full" />
                        {/* Right line */}
                        <div className="absolute left-1/2 translate-x-[60px] w-[110px] h-[1px] bg-[#E8A020]/40 rounded-full" />
                        {/* Glow aura */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-20 h-20 rounded-full bg-[#E8A020]/15 blur-2xl" />
                        </div>
                        {/* Lotus with drop-shadow */}
                        <div className="relative drop-shadow-[0_0_14px_rgba(232,160,32,0.7)]">
                            <Image src="/kirtan-saanjh/lotus.png" alt="" width={44} height={40} />
                        </div>
                    </div>
                    <h1 className="leading-none text-[clamp(1.8rem,4.5vw,3rem)] font-['Poppins',_sans-serif]">
                        <span className="block font-semibold text-white">
                            Join the Community.
                        </span>
                        <span className="block font-semibold text-[#E8A020]">
                            Partner in Purpose.
                        </span>
                    </h1>
                    <p className="text-center text-white/80 text-[clamp(0.9rem,1.5vw,1.125rem)] max-w-2xl font-['Poppins',_sans-serif] font-normal leading-relaxed">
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
