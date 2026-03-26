import React from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@workspace/ui/components/button";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { serviceDetailSection } from "@/constants/service-section";

export function ServicesSection() {
    return (
        <section
            id="plan-events"
            className="relative w-full overflow-hidden min-h-screen flex items-center"
        >
            {/* Background image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={serviceDetailSection.backgroundImage}
                    alt="Services background"
                    fill
                    className="object-cover object-center"
                    priority
                />
                <div className="absolute inset-0 bg-[#1e2a6e]/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-[80rem] mx-auto px-6 md:p-0 py-16 lg:py-24">
                <div className="max-w-3xl flex flex-col gap-6">


                    <RevealWrapper>
                        <p className="text-sm font-medium text-white/70 uppercase tracking-widest">
                            {serviceDetailSection.label}
                        </p>
                    </RevealWrapper>

                    <RevealWrapper>
                        <h2 className="scroll-m-20 text-4xl md:text-5xl font-serif font-normal text-white leading-tight">
                            {serviceDetailSection.heading}
                        </h2>
                    </RevealWrapper>

                    <RevealWrapper>
                        <p className="text-sm text-white/80 leading-relaxed">
                            {serviceDetailSection.description}
                        </p>
                    </RevealWrapper>
                    {/* Heading */}
                    <RevealWrapper>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-[1.2]">
                            {serviceDetailSection.whatWeOffer.heading}
                        </h2>
                    </RevealWrapper>

                    {/* What We Offer items */}
                    <RevealWrapper>
                        <ul className="flex flex-col gap-2 mt-2">
                            {serviceDetailSection.whatWeOffer.items.map((feature, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-2 text-sm sm:text-base text-white/80"
                                >
                                    <span className="mt-1 text-white/50">•</span>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </RevealWrapper>

                    {/* Community Support Section */}
                    <RevealWrapper>
                        <div className="mt-8 flex flex-col gap-4">
                            <h3 className="text-xl sm:text-2xl font-serif text-white">
                                {serviceDetailSection.communitySupport.heading}
                            </h3>
                            <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                                {serviceDetailSection.communitySupport.description}
                            </p>

                            <ul className="flex flex-col gap-3 mt-2">
                                {serviceDetailSection.communitySupport.items.map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-2 text-sm sm:text-base text-white/80"
                                    >
                                        <span className="mt-1 text-white/50">•</span>
                                        <span>
                                            <span className="font-semibold text-white">{item.label}</span>
                                            {" — "}
                                            {item.description}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </RevealWrapper>

                    {/* CTA Section */}
                    <RevealWrapper>
                        <div className="mt-10 flex flex-col gap-4">
                            <h3 className="text-xl sm:text-2xl font-serif text-white">
                                {serviceDetailSection.cta.heading}
                            </h3>
                            <p className="text-sm sm:text-base text-white/70">
                                {serviceDetailSection.cta.description}
                            </p>

                            <Button
                                asChild
                                className="mt-2 w-fit bg-[#f5a623] hover:bg-[#e09610] text-white uppercase tracking-[0.15em] text-xs sm:text-sm font-semibold px-8 py-3 rounded-none"
                            >
                                <Link prefetch={false} href={serviceDetailSection.cta.href}>
                                    {serviceDetailSection.cta.label}
                                </Link>
                            </Button>
                        </div>
                    </RevealWrapper>

                </div>
            </div>
        </section>
    );
}