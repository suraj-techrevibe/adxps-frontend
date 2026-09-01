import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IdCard } from "lucide-react";

interface RplCalloutBannerProps {
  backgroundImageSrc?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function RplCalloutBanner({
  backgroundImageSrc = "/rpl-banner-bg.jpg",
  eyebrow = "RELATED",
  title = "No formal qualification yet? RPL may get you there faster",
  description = "If you already have relevant work experience, a Recognition of Prior Learning assessment can lead to a nationally recognised qualification without repeating study you don't need.",
  ctaLabel = "See RPL Assessment",
  ctaHref = "#",
}: RplCalloutBannerProps) {
  return (
    <section className="w-full px-6 py-10 md:px-16">
      <div className="relative mx-auto max-w-[80rem] overflow-hidden rounded-[32px] bg-neutral-500">
        {/* background image */}
        <div className="absolute inset-0 -z-20">
          <Image
            src={backgroundImageSrc}
            alt=""
            fill
            className="object-cover"
          />
        </div>
        {/* contrast overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-neutral-400/40 via-neutral-500/30 to-neutral-600/50" />

        {/* decorative wave lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-[#241a5e]/20"
          preserveAspectRatio="none"
          viewBox="0 0 1440 420"
          fill="none"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <path
              key={i}
              d={`M0 ${60 + i * 24} C 220 ${20 + i * 18}, 480 ${120 + i * 14}, 760 ${50 + i * 20} C 1040 ${-10 + i * 22}, 1220 ${140 + i * 10}, 1440 ${70 + i * 16}`}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}
        </svg>

        {/* content */}
        <div className="relative flex flex-col items-center px-8 py-16 text-center md:px-16">
          <div className="mb-4 flex items-center justify-center gap-2">
            <IdCard className="size-5 text-[#241a5e]" strokeWidth={2} />
            <span className="text-sm font-bold tracking-[0.18em] text-[#241a5e]">
              {eyebrow}
            </span>
          </div>

          <h2 className="max-w-4xl text-3xl font-extrabold leading-tight text-[#241a5e] md:text-[42px]">
            {title}
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white md:text-xl">
            {description}
          </p>

          <Link
            href={ctaHref}
            className="mt-8 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#f5a53f] to-[#ee8a26] px-9 py-4 text-lg font-semibold text-white shadow-md transition-transform hover:scale-[1.02]"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
