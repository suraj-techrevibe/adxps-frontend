"use client";

import React from "react";
import Image from "next/image";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { ctaBanner } from "@/constants/cta-banner";
import { useRouter } from "next/navigation";

export function CtaBannerSection() {

    const navigate = useRouter();

    return (
        <section
            id="contact-us"
            className="relative w-full overflow-hidden min-h-[492px] bg-[#1e2a6e] px-6 py-20 sm:py-12 lg:py-16 flex flex-col items-center justify-center text-center"
        >
            {/* Background pattern image overlay */}
            <div
                className="pointer-events-none absolute inset-0 opacity-10"
                aria-hidden="true"
            >
                <Image
                    src={ctaBanner.backgroundPattern}
                    alt=""
                    fill
                    className="object-cover object-center"
                />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-8 max-w-2xl mx-auto">
                <RevealWrapper>
                    <h2 className="scroll-m-20 text-3xl md:text-4xl font-serif font-normal tracking-tight text-white leading-snug">
                        {ctaBanner.heading}
                    </h2>
                </RevealWrapper>

                <RevealWrapper>
                    <Button
                        onClick={() => navigate.push("/contact")}
                        className="bg-[#f5a623] hover:bg-[#e09610] text-black uppercase tracking-widest cursor-pointer text-xs font-semibold px-8 py-3 rounded-none"
                    >
                        <a >{ctaBanner.ctaLabel}</a>
                    </Button>
                </RevealWrapper>
            </div>
        </section>
    );
}