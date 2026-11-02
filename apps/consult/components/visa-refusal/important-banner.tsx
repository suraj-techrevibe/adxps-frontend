import Image from "next/image";
import Link from "next/link";

export function ImportantBanner() {
  return (
    <section className="w-full px-3 pb-8 pt-2 min-[390px]:px-4 sm:px-6 sm:pb-10 sm:pt-3 md:px-8 lg:px-10 lg:pb-12 lg:pt-4 xl:px-6">
      <div className="relative mx-auto w-full max-w-[80rem] overflow-hidden rounded-[22px] bg-[#969696] min-[390px]:rounded-[26px] sm:rounded-[30px] md:rounded-[34px]">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="importantLeftFlow"
              x1="0"
              y1="40"
              x2="1440"
              y2="390"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#40377f" stopOpacity="0.42" />
              <stop offset="38%" stopColor="#574e97" stopOpacity="0.37" />
              <stop offset="72%" stopColor="#6760a8" stopOpacity="0.33" />
              <stop offset="100%" stopColor="#40377f" stopOpacity="0.36" />
            </linearGradient>

            <linearGradient
              id="importantRightFlow"
              x1="900"
              y1="-60"
              x2="1440"
              y2="430"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#40377f" stopOpacity="0.4" />
              <stop offset="46%" stopColor="#5c549b" stopOpacity="0.36" />
              <stop offset="100%" stopColor="#453d86" stopOpacity="0.39" />
            </linearGradient>
          </defs>

          {/* Wide left ribbon */}
          <g
            stroke="url(#importantLeftFlow)"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            {Array.from({ length: 17 }).map((_, index) => (
              <path
                key={`left-flow-${index}`}
                d={`
                  M -100 ${40 + index * 16}

                  C 70 ${52 + index * 7},
                    195 ${84 + index * 8},
                    320 ${138 + index * 9}

                  C 450 ${194 + index * 8},
                    545 ${250 + index * 7},
                    665 ${290 + index * 6}

                  C 800 ${336 + index * 4},
                    940 ${358 + index * 2},
                    1080 ${348 - index * 3}

                  C 1210 ${340 - index * 4},
                    1320 ${302 - index * 6},
                    1530 ${246 - index * 8}
                `}
              />
            ))}
          </g>

          {/* Wide top-right descending ribbon */}
          <g
            stroke="url(#importantRightFlow)"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            {Array.from({ length: 16 }).map((_, index) => (
              <path
                key={`right-flow-${index}`}
                d={`
                  M ${840 + index * 23} -80

                  C ${900 + index * 19} ${15 + index * 8},
                    ${950 + index * 16} ${105 + index * 12},
                    ${1010 + index * 14} ${190 + index * 15}

                  C ${1080 + index * 12} ${275 + index * 13},
                    ${1160 + index * 9} ${340 + index * 9},
                    ${1250 + index * 6} ${380 + index * 5}

                  C ${1340 + index * 4} ${420 - index * 3},
                    ${1410 + index * 3} ${420 - index * 5},
                    ${1530 + index * 2} ${370 - index * 7}
                `}
              />
            ))}
          </g>

          {/* Additional broad middle strands */}
          <g
            stroke="#61599e"
            strokeWidth="0.9"
            strokeOpacity="0.24"
            strokeLinecap="round"
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <path
                key={`middle-flow-${index}`}
                d={`
                  M -100 ${125 + index * 16}

                  C 120 ${140 + index * 7},
                    290 ${180 + index * 8},
                    470 ${228 + index * 9}

                  C 650 ${280 + index * 7},
                    820 ${322 + index * 5},
                    1000 ${336 + index * 2}

                  C 1170 ${350 - index * 3},
                    1320 ${314 - index * 5},
                    1530 ${254 - index * 7}
                `}
              />
            ))}
          </g>
        </svg>

        <div className="relative z-10 flex flex-col gap-7 px-4 py-8 min-[390px]:px-5 min-[390px]:py-9 sm:px-8 sm:py-10 md:px-10 md:py-11 lg:px-12 lg:py-12 xl:grid xl:grid-cols-[1fr_auto] xl:items-center xl:gap-12 xl:px-16 xl:py-10">
          <div className="min-w-0 text-center xl:text-left">
            <div className="mb-3 flex items-center justify-center gap-2 xl:justify-start">
              <Image
                src="/images/rpl-simple-steps-icon.png"
                alt=""
                width={20}
                height={20}
                className="h-[17px] w-[17px] object-contain min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-5 sm:w-5"
              />

              <span className="text-[10px] font-semibold tracking-[0.14em] text-[#2c276f] min-[390px]:text-[11px] sm:text-[13px] sm:tracking-[0.18em]">
                IMPORTANT
              </span>
            </div>

            <h2 className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-[#2c276f] min-[390px]:text-[30px] sm:text-[36px] md:text-[42px] lg:text-[44px] xl:text-[46px]">
              Deadlines are fixed and short
            </h2>

            <p className="mx-auto mt-4 max-w-[760px] text-[14px] leading-6 text-white/95 min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[18px] md:leading-8 lg:text-[19px] xl:mx-0 xl:text-[20px]">
              Review deadlines are typically counted in days, not weeks, from
              the date on your refusal letter, and cannot be extended once
              missed. If you&apos;ve received a refusal or cancellation notice,
              contact us the same day so we can confirm your deadline before it
              passes.
            </p>
          </div>

          <div className="flex justify-center xl:justify-end">
            <Link
              href="#urgent-review"
              className="inline-flex min-h-[50px] w-full max-w-[270px] items-center justify-center rounded-full border border-white bg-[#302a72] px-5 text-center text-[14px] font-medium text-white shadow-[0_7px_15px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#272160] min-[390px]:min-h-[52px] min-[390px]:max-w-[290px] min-[390px]:text-[15px] sm:min-h-[56px] sm:max-w-[320px] sm:px-7 sm:text-[17px] xl:min-h-[58px] xl:min-w-[350px] xl:max-w-none xl:px-8 xl:text-[18px]"
            >
              Book urgent consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}