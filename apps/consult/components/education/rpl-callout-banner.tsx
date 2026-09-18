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
  backgroundImageSrc = "/images/rpl-assessment-photo.png",
  eyebrow = "RELATED",
  title = "No formal qualification yet? RPL may get you there faster",
  description = "If you already have relevant work experience, a Recognition of Prior Learning assessment can lead to a nationally recognised qualification without repeating study you don't need.",
  ctaLabel = "See RPL Assessment",
  ctaHref = "/rpl-assessment",
}: RplCalloutBannerProps) {
  return (
    <section className="w-full px-3 py-7 min-[390px]:px-4 min-[390px]:py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 xl:px-16">
      <div className="relative isolate mx-auto w-full max-w-[80rem] overflow-hidden rounded-[20px] bg-neutral-500 min-[390px]:rounded-[22px] sm:rounded-[26px] md:rounded-[30px] xl:rounded-[32px]">
        <div className="absolute inset-0 z-0">
          <Image
            src={backgroundImageSrc}
            alt=""
            fill
            quality={100}
            sizes="(max-width: 640px) 94vw, (max-width: 1280px) 90vw, 1280px"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 z-[1] bg-gradient-to-br from-neutral-500/70 via-neutral-600/65 to-[#292568]/75" />

        <div className="absolute inset-0 z-[2] bg-[#241a5e]/10" />

        <svg
          className="pointer-events-none absolute inset-0 z-[3] h-full w-full text-[#241a5e]/20"
          preserveAspectRatio="none"
          viewBox="0 0 1440 420"
          fill="none"
          aria-hidden="true"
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

        <div className="relative z-10 flex flex-col items-center px-4 py-9 text-center min-[390px]:px-5 min-[390px]:py-10 sm:px-8 sm:py-12 md:px-12 md:py-14 lg:px-16 lg:py-16 xl:py-[70px]">
          <div className="mb-3 flex items-center justify-center gap-2 sm:mb-4">
            <IdCard
              className="size-4 shrink-0 text-[#241a5e] sm:size-5"
              strokeWidth={2}
            />

            <span className="text-[11px] font-bold tracking-[0.14em] text-[#241a5e] min-[390px]:text-[12px] sm:text-sm sm:tracking-[0.18em]">
              {eyebrow}
            </span>
          </div>

          <h2 className="max-w-[920px] text-[27px] font-extrabold leading-[1.12] tracking-[-0.5px] text-[#241a5e] min-[390px]:text-[29px] sm:text-[34px] md:text-[38px] lg:text-[42px] lg:leading-tight xl:text-[44px]">
            {title}
          </h2>

          <p className="mt-4 max-w-[850px] text-[14px] leading-6 text-white/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.2)] min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[17px] lg:text-[19px] lg:leading-8 xl:text-xl">
            {description}
          </p>

          <Link
            prefetch={false}
            href={ctaHref}
            className="mt-6 inline-flex h-[52px] w-full max-w-[280px] items-center justify-center rounded-[12px] bg-gradient-to-r from-[#f5a53f] to-[#ee8a26] px-5 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(238,138,38,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-[0_12px_28px_rgba(238,138,38,0.28)] min-[390px]:h-[54px] min-[390px]:max-w-[300px] min-[390px]:text-[16px] sm:mt-7 sm:h-[58px] sm:w-auto sm:max-w-none sm:rounded-[14px] sm:px-8 sm:text-[17px] md:mt-8 md:px-9 lg:h-[60px] lg:text-lg"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}