import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { serviceDetailSection } from "@/constants/service-section";

export function ServicesSection() {
    return (
        <section id="plan-events" className="w-full py-16">
            <div className="mx-auto grid w-full max-w-[80rem] items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr]">
                {/* Image */}
                <RevealWrapper className="relative">
                    <div className="relative aspect-[4/3] -rotate-1 overflow-hidden rounded-2xl border-[6px] border-white shadow-[0_20px_60px_rgba(20,22,43,0.18)]">
                        <Image
                            src={serviceDetailSection.backgroundImage}
                            alt={serviceDetailSection.heading}
                            unoptimized
                            fill
                            className="object-cover object-center"
                        />
                    </div>
                    <span className="pointer-events-none absolute -left-2 top-6 hidden -rotate-12 font-[family-name:var(--font-script)] text-3xl leading-none text-primary sm:block">
                        We Plan Events
                    </span>
                </RevealWrapper>

                {/* Copy */}
                <div className="flex flex-col gap-5">
                    <RevealWrapper>
                        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                            {serviceDetailSection.label}
                        </p>
                    </RevealWrapper>

                    <RevealWrapper>
                        <h2 className="font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl">
                            {serviceDetailSection.heading}
                        </h2>
                    </RevealWrapper>

                    <RevealWrapper>
                        <p className="text-base leading-relaxed text-muted-foreground">
                            {serviceDetailSection.description}
                        </p>
                    </RevealWrapper>

                    <RevealWrapper>
                        <ul className="flex flex-col gap-3">
                            {serviceDetailSection.whatWeOffer.items.map((feature, index) => (
                                <li key={index} className="flex items-start gap-3 text-sm text-foreground/80">
                                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                                        <Check className="size-3.5" />
                                    </span>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </RevealWrapper>

                    <RevealWrapper>
                        <Link
                            prefetch={false}
                            href={serviceDetailSection.cta.href}
                            className="inline-flex h-11 w-fit items-center gap-2 rounded-full border border-primary px-6 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                        >
                            {serviceDetailSection.cta.label}
                            <ArrowRight className="size-4" />
                        </Link>
                    </RevealWrapper>
                </div>
            </div>

            {/* Community support */}
            <div className="mx-auto mt-16 w-full max-w-[80rem] px-6">
                <RevealWrapper className="mb-6 max-w-2xl">
                    <h3 className="font-serif text-2xl font-medium text-foreground">
                        {serviceDetailSection.communitySupport.heading}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {serviceDetailSection.communitySupport.description}
                    </p>
                </RevealWrapper>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {serviceDetailSection.communitySupport.items.map((item, index) => (
                        <RevealWrapper key={index} className="h-full">
                            <div className="h-full rounded-2xl border border-border/60 bg-white p-5 shadow-[0_2px_12px_rgba(20,22,43,0.04)]">
                                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {item.description}
                                </p>
                            </div>
                        </RevealWrapper>
                    ))}
                </div>
            </div>
        </section>
    );
}