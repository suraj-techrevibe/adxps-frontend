import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IdCard, ArrowRight } from "lucide-react";

import { artReviewCases } from "@/constants/visa-refusal";

export function ArtReviewCasesSection() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[80rem] px-6 py-16 md:py-20">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard className="size-5 text-[#2c1f6b]" strokeWidth={2} />
            <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
              CASES WE HANDLE
            </span>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#241a5e] md:text-5xl">
            Every Type of ART Review
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We handle ART reviews for all visa types — partner visa refusals,
            character cancellations, student visa cancellations, and more.
            If there is a review pathway, we pursue it.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {artReviewCases.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border-2 bg-[#e9e9ea] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.25)]"
                style={{ borderColor: item.accent.border }}
              >
                {/* image header with color wash */}
                <div className="relative h-[230px] w-full">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                  {/* color wash, strong on the left, fading toward the photo */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(100deg, ${item.accent.gradientFrom} 0%, ${item.accent.gradientFrom}00 55%)`,
                    }}
                  />
                  {/* bottom fade into the card body */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#e9e9ea]" />

                  {/* icon + label */}
                  <div className="absolute left-6 top-6 flex flex-col items-start gap-2">
                    <Icon
                      className="size-9"
                      style={{ color: item.accent.text }}
                      strokeWidth={1.75}
                    />
                    <span
                      className="text-sm font-bold tracking-[0.14em]"
                      style={{ color: item.accent.text }}
                    >
                      {item.label}
                    </span>
                  </div>
                </div>

                {/* content */}
                <div className="px-6 pb-7 pt-2">
                  <h3 className="text-2xl font-extrabold leading-snug text-[#241a5e]">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-[#5b5a63]">
                    {item.description}
                  </p>
                  <Link
                    href={item.ctaHref}
                    className="mt-5 inline-flex items-center gap-1.5 font-bold text-[#ee8a26] hover:underline"
                  >
                    {item.ctaLabel}
                    <ArrowRight className="size-4" strokeWidth={2.5} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
