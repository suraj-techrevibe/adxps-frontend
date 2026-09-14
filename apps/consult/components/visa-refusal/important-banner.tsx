import React from "react";
import Image from "next/image";
import Link from "next/link";

export function ImportantBanner() {
  return (
    <section className="w-full px-4 pb-8 pt-2 sm:px-6 sm:pb-10 sm:pt-3 lg:px-6 lg:pb-12 lg:pt-4">
      <div className="relative mx-auto w-full max-w-[80rem] overflow-hidden rounded-[34px] bg-[#969696]">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1280 360"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <g
            stroke="#5c5784"
            strokeWidth="0.9"
            strokeOpacity="0.34"
          >
            {Array.from({ length: 22 }).map((_, index) => {
              const offset = index * 13;

              return (
                <path
                  key={`lower-${index}`}
                  d={`
                    M -30 ${350 - offset}
                    C 90 ${230 - offset * 0.34},
                      180 ${195 - offset * 0.18},
                      350 ${190 - offset * 0.05}
                    C 560 ${184 + offset * 0.08},
                      750 ${130 + offset * 0.1},
                      950 ${98 + offset * 0.15}
                    C 1100 ${74 + offset * 0.2},
                      1190 ${78 + offset * 0.22},
                      1320 ${88 + offset * 0.25}
                  `}
                />
              );
            })}

            {Array.from({ length: 15 }).map((_, index) => {
              const offset = index * 11;

              return (
                <path
                  key={`upper-${index}`}
                  d={`
                    M -20 ${105 + offset}
                    C 160 ${125 + offset * 0.55},
                      260 ${150 + offset * 0.55},
                      430 ${147 + offset * 0.42}
                    C 625 ${142 + offset * 0.34},
                      755 ${94 + offset * 0.3},
                      920 ${71 + offset * 0.24}
                    C 1070 ${50 + offset * 0.2},
                      1190 ${57 + offset * 0.16},
                      1310 ${80 + offset * 0.12}
                  `}
                />
              );
            })}

            {Array.from({ length: 9 }).map((_, index) => (
              <path
                key={`fan-${index}`}
                d={`
                  M ${20 + index * 10} 365
                  C ${20 + index * 12} 275,
                    ${20 + index * 18} 205,
                    ${110 + index * 35} 165
                  C ${310 + index * 39} 72,
                    ${680 + index * 36} 52,
                    1300 ${65 + index * 13}
                `}
              />
            ))}
          </g>
        </svg>

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-8 py-10 sm:px-10 sm:py-12 md:px-12 lg:grid-cols-[1fr_auto] lg:gap-12 lg:px-14 lg:py-10 xl:px-16">
          <div className="min-w-0">
            <div className="mb-4 flex items-center gap-2">
              <Image
                src="/images/rpl-simple-steps-icon.png"
                alt=""
                width={20}
                height={20}
                className="size-5 object-contain"
              />

              <span className="text-[12px] font-semibold tracking-[0.18em] text-[#2c276f] sm:text-sm">
                IMPORTANT
              </span>
            </div>

            <h2 className="text-[30px] font-extrabold leading-tight tracking-tight text-[#2c276f] sm:text-[36px] md:text-[42px] lg:text-[46px]">
              Deadlines are fixed and short
            </h2>

            <p className="mt-5 max-w-[760px] text-[16px] leading-8 text-white sm:text-[18px] sm:leading-8 md:text-[20px]">
              Review deadlines are typically counted in days, not weeks, from
              the date on your refusal letter, and cannot be extended once
              missed. If you&apos;ve received a refusal or cancellation notice,
              contact us the same day so we can confirm your deadline before it
              passes.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Link
              href="#urgent-review"
              className="inline-flex min-h-[58px] min-w-[290px] items-center justify-center rounded-full border border-white bg-[#302a72] px-8 text-[17px] font-medium text-white shadow-[0_7px_15px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#272160] sm:min-w-[330px] sm:text-[18px] lg:min-w-[350px]"
            >
              Book urgent consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}