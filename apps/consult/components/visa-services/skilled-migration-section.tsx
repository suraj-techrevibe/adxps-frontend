import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

export function SkilledMigrationSection() {
  return (
    <section className="relative w-full bg-[#fff7e9] px-3 pb-10 pt-0 min-[390px]:px-4 sm:px-6 sm:pb-12 md:px-8 md:pb-16 lg:px-10 xl:px-6">
      <div className="mx-auto w-full max-w-[80rem]">
        <RevealWrapper>
          <div className="mb-4 flex items-center justify-center gap-2 sm:mb-[18px] sm:gap-[9px]">
            <Image
              src="/images/most-popular-icon.png"
              alt=""
              width={22}
              height={22}
              className="h-[19px] w-[19px] object-contain sm:h-[22px] sm:w-[22px]"
            />

            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#ff9418] min-[390px]:text-[12px] sm:text-[14px] sm:tracking-[0.18em] lg:text-[15px]">
              Most Popular
            </p>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={0.15}>
          <article className="relative grid overflow-hidden rounded-[18px] border border-white/90 bg-[#fffaf3] shadow-[0_8px_26px_rgba(60,45,20,0.04)] sm:rounded-[20px] md:min-h-[330px] md:grid-cols-2 xl:min-h-[350px] xl:rounded-[15px]">
            <div className="relative flex min-h-[200px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#fff0d8]/65 via-[#fff7e9]/75 to-[#fffaf3] min-[390px]:min-h-[215px] sm:min-h-[240px] md:min-h-[330px] xl:min-h-[350px]">
              <div className="pointer-events-none absolute left-[14%] top-[14%] h-[130px] w-[130px] rounded-full bg-[#ffd99b]/10 blur-[50px] sm:h-[160px] sm:w-[160px] xl:h-[180px] xl:w-[180px] xl:blur-[60px]" />

              <div className="pointer-events-none absolute bottom-[6%] right-[8%] h-[120px] w-[120px] rounded-full bg-white/35 blur-[45px] sm:h-[140px] sm:w-[140px] xl:h-[160px] xl:w-[160px] xl:blur-[55px]" />

              <Image
                src="/images/skilled-migration-target.png"
                alt="Skilled migration target"
                width={155}
                height={155}
                priority
                sizes="(max-width: 640px) 120px, (max-width: 1024px) 140px, 155px"
                className="relative z-10 h-[112px] w-auto object-contain min-[390px]:h-[122px] sm:h-[135px] md:h-[140px] xl:h-[150px]"
              />
            </div>

            <div className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-px bg-white/95 md:block" />

            <div className="relative flex flex-col justify-center bg-[#fffdfa]/65 px-5 py-7 min-[390px]:px-6 min-[390px]:py-8 sm:px-8 sm:py-9 md:min-h-[330px] md:px-8 md:py-8 lg:px-10 xl:min-h-[350px] xl:px-[52px] xl:py-[30px]">
              <span className="inline-flex w-fit items-center rounded-full bg-[#ff9418] px-3 py-[5px] text-[10px] font-medium uppercase tracking-[0.11em] text-[#29256d] min-[390px]:text-[11px] sm:px-[13px] sm:text-[12px] md:text-[13px] md:tracking-[0.13em]">
                Work &amp; Skills
              </span>

              <h2 className="mt-3 text-[27px] font-bold leading-[1.05] tracking-tight text-[#29256d] min-[390px]:text-[29px] sm:text-[32px] md:text-[30px] lg:text-[33px] xl:mt-[13px] xl:text-[35px]">
                Skilled Migration
              </h2>

              <span className="mt-3 inline-flex w-fit items-center rounded-full bg-[#d5d1c8] px-3 py-[6px] text-[10px] font-semibold uppercase text-[#ff9418] min-[390px]:text-[11px] sm:px-[13px] sm:text-[12px] md:text-[13px] xl:mt-[13px] xl:py-[7px] xl:text-[14px]">
                Subclass 189/190/141
              </span>

              <p className="mt-4 max-w-[460px] text-[14px] leading-[1.6] text-[#77736f] min-[390px]:text-[15px] sm:text-[16px] sm:leading-7 md:text-[15px] lg:text-[17px] xl:mt-[12px] xl:max-w-[420px] xl:text-[19px] xl:leading-[1.45]">
                From skilled work visas to student pathways — we cover every
                route to Australia.
              </p>

              <Link
                prefetch={false}
                href="/contact"
                className="group mt-6 inline-flex w-fit items-center gap-3 text-[14px] font-semibold text-[#ff9418] transition-colors hover:text-[#e9850c] min-[390px]:text-[15px] sm:gap-4 sm:text-[16px] xl:mt-[27px] xl:gap-[18px] xl:text-[17px]"
              >
                Enquiry this pathway

                <ArrowRightIcon className="h-[15px] w-[15px] transition-transform duration-300 group-hover:translate-x-1 sm:h-[16px] sm:w-[16px] xl:h-[17px] xl:w-[17px]" />
              </Link>
            </div>
          </article>
        </RevealWrapper>
      </div>
    </section>
  );
}