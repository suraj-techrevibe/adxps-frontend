import Image from "next/image";
import Link from "next/link";

export function ImportantBanner() {
  return (
    <section className="w-full px-3 pb-8 pt-2 min-[390px]:px-4 sm:px-6 sm:pb-10 sm:pt-3 md:px-8 lg:px-10 lg:pb-12 lg:pt-4 xl:px-6">
      <div className="relative mx-auto w-full max-w-[80rem] overflow-hidden rounded-[22px] bg-[#969696] min-[390px]:rounded-[26px] sm:rounded-[30px] md:rounded-[34px]">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1280 360"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="mainRibbonStroke"
              x1="0"
              y1="0"
              x2="1280"
              y2="360"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4e4690" stopOpacity="0.58" />
              <stop offset="45%" stopColor="#7067b2" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#453d83" stopOpacity="0.6" />
            </linearGradient>

            <linearGradient
              id="secondaryRibbonStroke"
              x1="1280"
              y1="40"
              x2="0"
              y2="320"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#5b53a4" stopOpacity="0.48" />
              <stop offset="45%" stopColor="#8b82c5" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#4b438b" stopOpacity="0.48" />
            </linearGradient>

            <linearGradient
              id="softRibbonFillOne"
              x1="0"
              y1="0"
              x2="1280"
              y2="360"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#746cc0" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#9a91d7" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#6158a6" stopOpacity="0.06" />
            </linearGradient>

            <linearGradient
              id="softRibbonFillTwo"
              x1="1280"
              y1="0"
              x2="0"
              y2="360"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#7068ba" stopOpacity="0.05" />
              <stop offset="50%" stopColor="#958cd3" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#5b529d" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          <path
            d="
              M -90 74
              C 120 34, 280 78, 460 150
              C 630 218, 790 248, 1000 170
              C 1130 122, 1220 82, 1370 55
            "
            stroke="url(#softRibbonFillOne)"
            strokeWidth="34"
            strokeLinecap="round"
          />

          <path
            d="
              M -80 332
              C 150 240, 320 194, 500 206
              C 680 218, 850 318, 1040 288
              C 1160 270, 1245 208, 1370 178
            "
            stroke="url(#softRibbonFillTwo)"
            strokeWidth="30"
            strokeLinecap="round"
          />

          <g
            stroke="url(#mainRibbonStroke)"
            strokeWidth="1.15"
            strokeLinecap="round"
          >
            {Array.from({ length: 16 }).map((_, index) => {
              const startY = 26 + index * 8;
              const midLift = index * 7;
              const rightEndY = 24 + index * 15;

              return (
                <path
                  key={`upper-${index}`}
                  d={`
                    M -60 ${startY}
                    C 150 ${startY - 5},
                      300 ${80 + index * 2},
                      470 ${138 + midLift}
                    C 630 ${194 + midLift},
                      810 ${238 - index * 4},
                      980 ${188 - index * 6}
                    C 1100 ${140 - index * 2},
                      1210 ${52 + index * 7},
                      1340 ${rightEndY}
                  `}
                />
              );
            })}
          </g>

          <g
            stroke="url(#secondaryRibbonStroke)"
            strokeWidth="1.05"
            strokeLinecap="round"
          >
            {Array.from({ length: 13 }).map((_, index) => {
              const startY = 346 - index * 10;
              const midDrop = index * 6;
              const rightEndY = 172 + index * 12;

              return (
                <path
                  key={`lower-${index}`}
                  d={`
                    M -55 ${startY}
                    C 160 ${270 - index * 5},
                      320 ${205 - index * 2},
                      500 ${190 - midDrop}
                    C 660 ${176 - midDrop},
                      835 ${300 + index * 3},
                      1020 ${286 - index * 5}
                    C 1140 ${260 - index * 2},
                      1235 ${220 - index * 1.5},
                      1340 ${rightEndY}
                  `}
                />
              );
            })}
          </g>

          <g
            stroke="#a79fdd"
            strokeWidth="0.9"
            strokeOpacity="0.26"
            strokeLinecap="round"
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <path
                key={`mid-${index}`}
                d={`
                  M -40 ${132 + index * 12}
                  C 160 ${100 + index * 4},
                    320 ${118 + index * 3},
                    500 ${155 + index * 8}
                  C 650 ${190 + index * 9},
                    820 ${250 - index * 7},
                    1010 ${210 - index * 8}
                  C 1140 ${182 - index * 5},
                    1235 ${150 - index * 3},
                    1340 ${138 + index * 7}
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