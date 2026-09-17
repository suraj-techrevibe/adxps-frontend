import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { artReviewCases } from "@/constants/visa-refusal";

const cardAccents = [
  {
    border: "#F28C28",
    text: "#A84D00",
    gradient: "#F4A24A",
  },
  {
    border: "#2FAE5B",
    text: "#166534",
    gradient: "#58CD7C",
  },
  {
    border: "#B33445",
    text: "#8F2430",
    gradient: "#E56A78",
  },
  {
    border: "#3778D6",
    text: "#2455A4",
    gradient: "#6BA4EF",
  },
  {
    border: "#7257D9",
    text: "#4935A4",
    gradient: "#9682F1",
  },
  {
    border: "#159A91",
    text: "#0F6F68",
    gradient: "#52CFC5",
  },
];

export function ArtReviewCasesSection() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[80rem] px-6 pb-12 pt-0 md:pb-16 md:pt-0">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="size-5 object-contain"
            />

            <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
              CASES WE HANDLE
            </span>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#241a5e] md:text-5xl">
            Every Type of ART Review
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We handle ART reviews for all visa types — partner visa refusals,
            character cancellations, student visa cancellations, and more. If
            there is a review pathway, we pursue it.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {artReviewCases.map((item, index) => {
            const Icon = item.icon;

            const accent =
              cardAccents[index % cardAccents.length] ?? cardAccents[0]!

            return (
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border-2 bg-[#e9e9ea] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.25)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_24px_50px_-16px_rgba(0,0,0,0.3)]"
                style={{
                  borderColor: accent.border,
                }}
              >
                <div className="relative h-[230px] w-full">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />

                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `linear-gradient(
                        100deg,
                        ${accent.gradient} 0%,
                        ${accent.gradient} 22%,
                        ${accent.gradient}88 38%,
                        ${accent.gradient}00 63%
                      )`,
                    }}
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#e9e9ea]" />

                  <div className="absolute left-6 top-6 z-10 inline-flex flex-col items-center gap-2">
                    <Icon
                      className="size-9 shrink-0"
                      style={{
                        color: accent.text,
                      }}
                      strokeWidth={2}
                    />

                    <span
                      className="whitespace-nowrap text-sm font-bold tracking-[0.14em]"
                      style={{
                        color: accent.text,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                </div>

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

                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={2.5}
                    />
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