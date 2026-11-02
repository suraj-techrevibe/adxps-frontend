import Image from "next/image";

export default function InsuranceInclusions() {
  return (
    <section className="relative -mt-[16px] w-full overflow-hidden bg-[#fff7e9] min-[390px]:-mt-[20px] sm:-mt-[26px] md:-mt-[34px] lg:-mt-[42px] xl:-mt-[72px]">
      <div className="relative xl:hidden">
        <div className="mx-auto w-full max-w-[1720px] px-3 py-9 min-[390px]:px-4 min-[390px]:py-10 sm:px-6 sm:py-12 md:px-8 md:py-14 lg:px-10">
          <div className="mx-auto grid w-full max-w-[1050px] grid-cols-1 gap-6 md:grid-cols-[1fr_0.9fr] md:items-stretch md:gap-7 lg:gap-8">
            <div className="rounded-[20px] bg-[#2a2662] px-5 py-7 min-[390px]:rounded-[22px] min-[390px]:px-6 min-[390px]:py-8 sm:px-8 sm:py-10 md:flex md:flex-col md:justify-center md:px-7 lg:px-9">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/insurance-inclusions-label-icon.png"
                  alt=""
                  width={24}
                  height={24}
                  className="h-[18px] w-[18px] object-contain sm:h-[20px] sm:w-[20px]"
                />

                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#ff9817] min-[390px]:text-[12px] sm:text-[13px]">
                  What&apos;s Included
                </span>
              </div>

              <h2 className="font-display mt-4 text-[28px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#ff9817] min-[390px]:text-[30px] sm:mt-5 sm:text-[35px] md:text-[34px] lg:text-[39px]">
                What the $440 consultation fee covers.
              </h2>

              <p className="mt-5 text-[14px] leading-6 text-[#aaa994] min-[390px]:text-[15px] sm:mt-6 sm:text-[16px] sm:leading-7 md:text-[15px] lg:text-[18px] lg:leading-[1.6]">
                We compare policies from our partnered providers against your
                course length and budget, and handle the paperwork so the policy
                is active before you lodge your visa application.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 min-[390px]:gap-4 sm:mt-8">
                <button
                  type="button"
                  aria-label="Select Bupa"
                  className="group relative h-[52px] w-full cursor-pointer border-0 bg-transparent p-0 transition-all duration-300 ease-out hover:-translate-y-1 hover:drop-shadow-[0_8px_12px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9817] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2a2662] min-[390px]:h-[56px] sm:h-[62px]"
                >
                  <svg
                    viewBox="0 0 180 72"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <path
                      d="M72 1
                         H179
                         C178 24 171 42 156 55
                         C142 67 124 71 103 71
                         H1
                         C1 32 32 1 72 1
                         Z"
                      className="fill-[#ff9817] transition-colors duration-300 group-hover:fill-[#e77f00]"
                    />
                  </svg>

                  <span className="absolute inset-0 flex items-center justify-center text-[18px] font-medium text-white transition-transform duration-300 group-hover:scale-[1.04] min-[390px]:text-[20px] sm:text-[23px]">
                    Bupa
                  </span>
                </button>

                <button
                  type="button"
                  aria-label="Select NIB"
                  className="group relative h-[52px] w-full cursor-pointer border-0 bg-transparent p-0 transition-all duration-300 ease-out hover:-translate-y-1 hover:drop-shadow-[0_8px_12px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9817] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2a2662] min-[390px]:h-[56px] sm:h-[62px]"
                >
                  <svg
                    viewBox="0 0 180 72"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 1
                         H108
                         C147 1 179 32 179 71
                         H76
                         C34 71 1 41 1 1
                         Z"
                      className="fill-white stroke-[#ff9817] transition-colors duration-300 group-hover:fill-[#ff9817] group-hover:stroke-[#ff9817]"
                      strokeWidth="1.5"
                    />
                  </svg>

                  <span className="absolute inset-0 flex items-center justify-center text-[18px] font-medium text-[#2a2662] transition-all duration-300 group-hover:scale-[1.04] group-hover:text-white min-[390px]:text-[20px] sm:text-[23px]">
                    NIB
                  </span>
                </button>
              </div>
            </div>

            <div className="relative mx-auto aspect-[1.25/1] w-full overflow-hidden rounded-[18px] sm:aspect-[1.45/1] md:aspect-auto md:min-h-[370px] md:rounded-[22px]">
              <Image
                src="/images/insurance-policy-comparison.jpg"
                alt="Insurance policy comparison"
                fill
                sizes="(max-width: 767px) 94vw, (max-width: 1279px) 45vw, 620px"
                className="object-cover object-[center_52%]"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a2662]/18 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative hidden xl:block">
        <svg
          width="0"
          height="0"
          className="absolute"
          aria-hidden="true"
        >
          <defs>
            <clipPath
              id="insuranceRoundedImageClip"
              clipPathUnits="objectBoundingBox"
            >
              <path
                d="
                  M 0.487 0.010

                  L 0.973 0.156
                  Q 1 0.164 0.995 0.206

                  L 0.901 0.958
                  Q 0.896 1 0.851 0.990

                  L 0.045 0.803
                  Q 0 0.793 0.023 0.753

                  L 0.427 0.048
                  Q 0.454 0 0.487 0.010

                  Z
                "
              />
            </clipPath>
          </defs>
        </svg>

        <svg
          viewBox="0 0 1807 907"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M-75 180
               C45 290 150 355 242 365
               C350 376 446 309 469 211
               C484 146 471 91 463 39"
            fill="none"
            stroke="#2a2662"
            strokeWidth="98"
            strokeLinecap="butt"
          />

          <path
            d="M646 936
               C650 794 707 688 796 656
               C885 624 966 646 1046 694
               C1130 744 1206 784 1326 778
               C1506 768 1656 650 1845 458"
            fill="none"
            stroke="#2a2662"
            strokeWidth="94"
            strokeLinecap="butt"
          />
        </svg>

        <div className="mx-auto w-full max-w-[1720px] px-[96px]">
          <div className="relative mx-auto aspect-[1260/907] w-full max-w-[1260px]">
            <div className="absolute left-0 top-[11.25%] h-[59.65%] w-[72.78%]">
              <svg
                viewBox="0 0 917 541"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                <path
                  d="M20 0
                     H897
                     C914 0 922 15 912 30
                     L579 521
                     C572 532 562 541 547 539
                     L20 487
                     C8 486 0 478 0 465
                     V20
                     C0 8 8 0 20 0
                     Z"
                  fill="#2a2662"
                />
              </svg>

              <div className="absolute left-[5.7%] top-[5.8%] z-10 w-[68%]">
                <div className="flex items-center gap-[9px]">
                  <Image
                    src="/images/insurance-inclusions-label-icon.png"
                    alt=""
                    width={24}
                    height={24}
                    className="h-[19px] w-[19px] object-contain"
                  />

                  <span className="text-[13px] font-medium uppercase tracking-[0.17em] text-[#ff9817] 2xl:text-[14px]">
                    What&apos;s Included
                  </span>
                </div>

                <h2 className="font-display mt-[27px] text-[clamp(36px,2.35vw,44px)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#ff9817]">
                  What the $440 consultation
                  <br />
                  fee covers.
                </h2>

                <p className="mt-[29px] max-w-[620px] text-[clamp(18px,1.16vw,22px)] font-normal leading-[1.52] text-[#858470]">
                  We compare policies from our partnered providers against your
                  course length and budget, and handle the paperwork so the
                  policy is active before you lodge your visa application.
                </p>

                <div className="ml-[19.5%] mt-[37px] flex items-center gap-[19px]">
                  <button
                    type="button"
                    aria-label="Select Bupa"
                    className="group relative h-[70px] w-[180px] cursor-pointer border-0 bg-transparent p-0 transition-all duration-300 ease-out hover:-translate-y-[5px] hover:drop-shadow-[0_10px_14px_rgba(0,0,0,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9817] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2a2662]"
                  >
                    <svg
                      viewBox="0 0 180 72"
                      preserveAspectRatio="none"
                      className="absolute inset-0 h-full w-full"
                      aria-hidden="true"
                    >
                      <path
                        d="M72 1
                           H179
                           C178 24 171 42 156 55
                           C142 67 124 71 103 71
                           H1
                           C1 32 32 1 72 1
                           Z"
                        className="fill-[#ff9817] transition-colors duration-300 group-hover:fill-[#e77f00]"
                      />
                    </svg>

                    <span className="absolute inset-0 flex items-center justify-center text-[25px] font-medium text-white transition-transform duration-300 group-hover:scale-[1.04]">
                      Bupa
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-label="Select NIB"
                    className="group relative h-[70px] w-[180px] cursor-pointer border-0 bg-transparent p-0 transition-all duration-300 ease-out hover:-translate-y-[5px] hover:drop-shadow-[0_10px_14px_rgba(0,0,0,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9817] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2a2662]"
                  >
                    <svg
                      viewBox="0 0 180 72"
                      preserveAspectRatio="none"
                      className="absolute inset-0 h-full w-full"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 1
                           H108
                           C147 1 179 32 179 71
                           H76
                           C34 71 1 41 1 1
                           Z"
                        className="fill-white stroke-[#ff9817] transition-colors duration-300 group-hover:fill-[#ff9817] group-hover:stroke-[#ff9817]"
                        strokeWidth="1.5"
                      />
                    </svg>

                    <span className="absolute inset-0 flex items-center justify-center text-[25px] font-medium text-[#2a2662] transition-all duration-300 group-hover:scale-[1.04] group-hover:text-white">
                      NIB
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div
              className="absolute left-[42.3%] top-[28.7%] z-20 h-[67%] w-[57.5%] overflow-hidden"
              style={{
                clipPath: "url(#insuranceRoundedImageClip)",
              }}
            >
              <div className="absolute -inset-[12%] rotate-[10deg]">
                <Image
                  src="/images/insurance-policy-comparison.jpg"
                  alt="Insurance policy comparison"
                  fill
                  sizes="725px"
                  className="object-cover object-[center_52%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden h-[82px] w-full bg-[#fff7e9] xl:block 2xl:h-[92px]" />
    </section>
  );
}