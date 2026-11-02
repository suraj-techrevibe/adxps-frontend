"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { ctaBanner } from "@/constants/cta-banner";

export function CtaBannerSection() {
    const navigate = useRouter();

    return (
        <section id="contact-us" className="w-full px-6 py-12">
            <RevealWrapper>
                <div className="relative mx-auto flex w-full max-w-[80rem] flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-secondary px-8 py-10 sm:flex-row sm:items-center sm:px-12">
                    <div className="pointer-events-none absolute -left-6 top-1/2 h-24 w-16 -translate-y-1/2 rounded-full bg-primary/25" />

                    <div className="relative max-w-2xl sm:pl-8">
                        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                            Let&apos;s create something amazing
                        </p>
                        <h2 className="mt-2 font-serif text-2xl font-medium leading-snug text-foreground first-letter:uppercase md:text-3xl">
                            {ctaBanner.heading}
                        </h2>
                    </div>

                    <Button
                        onClick={() => navigate.push("/contact")}
                        className="relative h-12 shrink-0 rounded-full px-7 text-sm font-medium"
                    >
                        {ctaBanner.ctaLabel}
                        <ArrowRight className="size-4" />
                    </Button>
                </div>
            </RevealWrapper>
        </section>
    );
}