import Image from "next/image";

export default function InsuranceInclusions() {
  return (
    <section className="relative -mt-[24px] w-full overflow-hidden bg-[#fff7e9] sm:-mt-[30px] md:-mt-[40px] lg:-mt-[58px] xl:-mt-[72px]">
      <div className="relative xl:hidden">
        <div className="mx-auto w-full max-w-[1720px] px-5 py-10 sm:px-7 sm:py-12 md:px-10 md:py-14">
          <div className="mx-auto max-w-[760px]">
            <div className="rounded-[22px] bg-[#2a2662] px-6 py-8 sm:px-8 sm:py-10 md:px-10">
              <div className="flex items-center gap-2">
                <Image
                  src="/images/insurance-inclusions-label-icon.png"
                  alt=""
                  width={24}
                  height={24}
                  className="h-[20px] w-[20px] object-contain"
                />

                <span className="text-[12px] font-medium uppercase tracking-[0.17em] text-[#ff9817] sm:text-[13px]">
                  What&apos;s Included
                </span>
              </div>

              <h2 className="font-display mt-5 text-[30px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#ff9817] sm:text-[35px] md:text-[39px]">
                What the $440 consultation fee covers.
              </h2>

              <p className="mt-6 text-[16px] leading-[1.6] text-[#858470] sm:text-[18px] md:text-[20px]">
                We compare policies from our partnered providers against your
                course length and budget, and handle the paperwork so the policy
                is active before you lodge your visa application.
              </p>

              <div className="mt-8 flex items-center justify-center gap-3 sm:gap-4">
                <button
                  type="button"
                  aria-label="Select Bupa"
                  className="group relative h-[58px] w-[145px] cursor-pointer border-0 bg-transparent p-0 transition-all duration-300 ease-out hover:-translate-y-1 hover:drop-shadow-[0_8px_12px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9817] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2a2662] sm:h-[64px] sm:w-[160px]"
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

                  <span className="absolute inset-0 flex items-center justify-center text-[20px] font-medium text-white transition-transform duration-300 group-hover:scale-[1.04] sm:text-[23px]">
                    Bupa
                  </span>
                </button>

                <button
                  type="button"
                  aria-label="Select NIB"
                  className="group relative h-[58px] w-[145px] cursor-pointer border-0 bg-transparent p-0 transition-all duration-300 ease-out hover:-translate-y-1 hover:drop-shadow-[0_8px_12px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff9817] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2a2662] sm:h-[64px] sm:w-[160px]"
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

                  <span className="absolute inset-0 flex items-center justify-center text-[20px] font-medium text-[#2a2662] transition-all duration-300 group-hover:scale-[1.04] group-hover:text-white sm:text-[23px]">
                    NIB
                  </span>
                </button>
              </div>
            </div>

            <div className="relative mx-auto mt-7 aspect-[1.3/1] w-full max-w-[620px] overflow-hidden rounded-[18px]">
              <Image
                src="/images/insurance-policy-comparison.jpg"
                alt="Insurance policy comparison"
                fill
                sizes="(max-width: 1279px) 90vw, 620px"
                className="object-cover object-[center_52%]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative hidden xl:block">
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
                clipPath:
                  "polygon(45.4% 0%, 100% 16.4%, 89.6% 100%, 0% 79.3%)",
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