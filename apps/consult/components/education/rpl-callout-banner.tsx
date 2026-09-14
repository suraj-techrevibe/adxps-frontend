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
    <section className="w-full px-4 py-8 sm:px-6 sm:py-10 md:px-10 lg:px-16">
      <div className="relative mx-auto w-full max-w-[80rem] overflow-hidden rounded-[22px] bg-neutral-500 sm:rounded-[26px] md:rounded-[32px]">
        <div className="absolute inset-0 -z-20">
          <Image
            src={backgroundImageSrc}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-neutral-400/40 via-neutral-500/30 to-neutral-600/50" />

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-[#241a5e]/20"
          preserveAspectRatio="none"
          viewBox="0 0 1440 420"
          fill="none"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <path
              key={`left-${i}`}
              d={`M 0 ${350 - i * 20}
                  C ${40 + i * 14} ${255 - i * 10},
                    ${150 + i * 18} ${165 - i * 2},
                    ${325 + i * 24} ${155 + i * 9}
                  C ${560 + i * 18} ${185 + i * 14},
                    ${865 + i * 10} ${315 + i * 11},
                    1440 ${355 - i * 6}`}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}

          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={`right-${i}`}
              d={`M ${880 + i * 24} -20
                  C ${930 + i * 18} ${35 + i * 5},
                    ${1010 + i * 16} ${95 + i * 10},
                    ${1115 + i * 12} ${175 + i * 14}
                  C ${1230 + i * 10} ${255 + i * 11},
                    ${1340 + i * 6} ${330 + i * 7},
                    1440 ${300 + i * 8}`}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}
        </svg>

        <div className="relative flex flex-col items-center px-4 py-10 text-center sm:px-8 sm:py-12 md:px-12 md:py-16 lg:px-16">
          <div className="mb-3 flex items-center justify-center gap-2 sm:mb-4">
            <IdCard
              className="size-4 shrink-0 text-[#241a5e] sm:size-5"
              strokeWidth={2}
            />

            <span className="text-[12px] font-bold tracking-[0.15em] text-[#241a5e] sm:text-sm sm:tracking-[0.18em]">
              {eyebrow}
            </span>
          </div>

          <h2 className="max-w-4xl text-[28px] font-extrabold leading-[1.15] text-[#241a5e] sm:text-[34px] md:text-[38px] lg:text-[42px] lg:leading-tight">
            {title}
          </h2>

          <p className="mt-4 max-w-3xl text-[15px] leading-7 text-white sm:mt-5 sm:text-[17px] md:text-lg lg:text-xl lg:leading-relaxed">
            {description}
          </p>

          <Link
            href={ctaHref}
            className="mt-6 inline-flex min-h-[54px] w-full max-w-[300px] items-center justify-center rounded-xl bg-gradient-to-r from-[#f5a53f] to-[#ee8a26] px-5 py-3 text-[16px] font-semibold text-white shadow-md transition-transform hover:scale-[1.02] sm:mt-8 sm:w-auto sm:max-w-none sm:rounded-2xl sm:px-9 sm:py-4 sm:text-lg"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}