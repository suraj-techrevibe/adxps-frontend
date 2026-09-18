import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRightIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";

import { footerLinks } from "@/constants/footer-links";

function ConsultSupportIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-[32px] w-[32px] sm:h-[38px] sm:w-[38px] md:h-[42px] md:w-[42px] xl:h-[45px] xl:w-[45px]"
    >
      <rect
        x="12"
        y="20"
        width="40"
        height="29"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M18 20V15C18 12.8 19.8 11 22 11H42C44.2 11 46 12.8 46 15V20"
        stroke="currentColor"
        strokeWidth="2"
      />

      <circle
        cx="21"
        cy="18"
        r="7"
        fill="#ff9418"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <circle
        cx="43"
        cy="18"
        r="7"
        fill="#ff9418"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <path
        d="M18.5 17H23.5M21 14.5V19.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      <path
        d="M40.5 17H45.5M43 14.5V19.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      <circle
        cx="32"
        cy="34.5"
        r="9"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M32 28.5V40.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      <path
        d="M35.5 31H30C28.5 31 27.5 31.9 27.5 33.1C27.5 34.4 28.5 35.2 30 35.2H34C35.5 35.2 36.5 36.1 36.5 37.4C36.5 38.6 35.5 39.5 34 39.5H28.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      <path
        d="M17 26H22M42 26H47"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      <path
        d="M17 44L11 50M47 44L53 50"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TravelSupportIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-[32px] w-[32px] sm:h-[38px] sm:w-[38px] md:h-[42px] md:w-[42px] xl:h-[45px] xl:w-[45px]"
    >
      <circle
        cx="29"
        cy="30"
        r="20"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M9 30H49"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M29 10C23.5 15.5 20 22.6 20 30C20 37.5 23.5 44.5 29 50"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M29 10C34.5 15.5 38 22.6 38 30"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M13 20.5C18 22.7 23.2 24 29 24C34.8 24 40 22.7 45 20.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <path
        d="M13 39.5C18 37.5 23 36.5 29 36.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <circle
        cx="45"
        cy="43"
        r="10"
        fill="#ff9418"
        stroke="currentColor"
        strokeWidth="2"
      />

      <path
        d="M41 43L44 46L49.5 40"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative -mt-[36px] w-full overflow-hidden bg-[#fff7e9] text-[#2b2768] sm:-mt-[44px] md:-mt-[60px] xl:-mt-[88px]">
      <div className="relative bg-[#fff7e9] pt-[18px] sm:pt-[20px] md:pt-[24px] xl:pt-[28px]">
        <svg
          className="pointer-events-none absolute inset-x-0 top-0 h-full w-full"
          viewBox="0 0 1600 230"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="
              M0 58
              C255 18 520 0 800 0
              C1080 0 1345 18 1600 58
              V230
              H0
              Z
            "
            fill="#ffe6bd"
          />
        </svg>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-0 z-[1] overflow-hidden">
          <div className="relative mx-auto h-full w-[96%] max-w-[1750px]">
            <Image
              unoptimized={true}
              src="/images/footer-world-map.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center opacity-[0.085] mix-blend-multiply"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="relative z-10 border-b border-[#2b2768]/25">
          <div className="mx-auto grid w-full max-w-[96rem] grid-cols-1 md:grid-cols-2">
            <Link
              prefetch={false}
              href="/contact"
              className="group flex min-h-[112px] items-center gap-4 px-4 py-6 transition-colors hover:bg-white/10 min-[390px]:min-h-[120px] sm:min-h-[138px] sm:gap-5 sm:px-6 sm:py-7 md:min-h-[150px] md:border-r md:border-[#2b2768]/25 md:px-8 lg:px-10 xl:min-h-[164px] xl:gap-[24px] xl:px-[92px] xl:py-8"
            >
              <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#ff9418] text-[#2b2768] min-[390px]:h-[64px] min-[390px]:w-[64px] sm:h-[72px] sm:w-[72px] md:h-[78px] md:w-[78px] xl:h-[88px] xl:w-[88px]">
                <ConsultSupportIcon />
              </span>

              <p className="min-w-0 max-w-[370px] text-[17px] font-normal leading-[1.35] min-[390px]:text-[18px] sm:text-[21px] md:text-[22px] lg:text-[24px] xl:text-[28px] xl:leading-[1.42]">
                Need Any Support For
                <br />
                Consult And Visa?
              </p>
            </Link>

            <Link
              prefetch={false}
              href="/contact"
              className="group flex min-h-[112px] items-center gap-4 border-t border-[#2b2768]/25 px-4 py-6 transition-colors hover:bg-white/10 min-[390px]:min-h-[120px] sm:min-h-[138px] sm:gap-5 sm:px-6 sm:py-7 md:min-h-[150px] md:border-l-0 md:border-t-0 md:px-8 lg:px-10 xl:min-h-[164px] xl:gap-[24px] xl:px-[92px] xl:py-8"
            >
              <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#ff9418] text-[#2b2768] min-[390px]:h-[64px] min-[390px]:w-[64px] sm:h-[72px] sm:w-[72px] md:h-[78px] md:w-[78px] xl:h-[88px] xl:w-[88px]">
                <TravelSupportIcon />
              </span>

              <p className="min-w-0 max-w-[390px] text-[17px] font-normal leading-[1.35] min-[390px]:text-[18px] sm:text-[21px] md:text-[22px] lg:text-[24px] xl:text-[28px] xl:leading-[1.42]">
                Are You Ready For Get
                <br />
                Started Travelling?
              </p>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden bg-[linear-gradient(180deg,#ffdca8_0%,#ffe4bb_100%)]">
        <div className="pointer-events-none absolute inset-x-0 bottom-[30px] top-[8px] z-0 sm:bottom-[35px] md:bottom-[40px] md:top-[10px]">
          <div className="relative mx-auto h-full w-[98%] max-w-[1750px]">
            <Image
              unoptimized={true}
              src="/images/footer-world-map.png"
              alt=""
              fill
              sizes="100vw"
              className="object-contain object-center opacity-[0.42] contrast-125 mix-blend-multiply sm:opacity-[0.48] xl:opacity-[0.52]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-[1] bg-[#ffe2b4]/[0.02]" />

        <div className="relative z-10 mx-auto grid w-full max-w-[96rem] grid-cols-1 gap-9 px-4 pb-24 pt-12 sm:px-6 sm:pb-28 sm:pt-14 md:grid-cols-2 md:gap-x-10 md:gap-y-12 md:px-8 md:pb-32 md:pt-16 lg:px-10 xl:grid-cols-[1.1fr_1.6fr_0.9fr] xl:gap-14 xl:px-14 xl:pb-32 xl:pt-20">
          <div className="min-w-0">
            <div className="relative inline-flex pt-[24px] sm:pt-[26px] xl:pt-[28px]">
              <MapPinIcon
                className="absolute left-[62px] top-[-5px] z-20 h-[34px] w-[34px] text-[#bda27c]/75 sm:left-[68px] sm:top-[-7px] sm:h-[37px] sm:w-[37px] xl:left-[73px] xl:top-[-9px] xl:h-[40px] xl:w-[40px]"
                fill="currentColor"
                strokeWidth={1.1}
              />

              <Link
                prefetch={false}
                href="/"
                className="inline-flex"
                aria-label="AD Consult Home"
              >
                <Image
                  unoptimized={true}
                  src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNhcQ68Cp3B2OFvNa4VC7UEWMchizoJmIApluR"
                  alt="AD Consult"
                  width={130}
                  height={100}
                  className="h-auto w-[102px] object-contain sm:w-[112px] xl:w-[120px]"
                />
              </Link>
            </div>

            <p className="mt-5 max-w-[390px] text-[14px] leading-6 text-[#2b2768]/85 sm:mt-6 sm:text-[15px] sm:leading-7 xl:max-w-[360px] xl:text-base">
              We offer consultation services to students and professionals who
              aspire to pursue higher education or career opportunities abroad.
            </p>

            <div className="mt-6 sm:mt-7 xl:mt-8">
              <h3 className="text-[18px] font-bold sm:text-[19px] xl:text-xl">
                Working Hour
              </h3>

              <p className="mt-3 text-[12px] font-medium uppercase leading-6 tracking-wide min-[390px]:text-[13px] sm:mt-4 sm:text-[14px] xl:text-base">
                Monday to Friday : 09 AM - 06 PM
              </p>

              <p className="mt-1 text-[12px] font-medium uppercase leading-6 tracking-wide min-[390px]:text-[13px] sm:mt-2 sm:text-[14px] xl:text-base">
                Closed on weekends
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8 md:gap-x-10 xl:gap-10">
            {footerLinks.map((item) => (
              <div key={item.title} className="min-w-0">
                <h3 className="text-[17px] font-bold min-[390px]:text-[18px] sm:text-[19px] xl:text-xl">
                  {item.title}
                </h3>

                <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
                  {item.items.map((subItem) => (
                    <li key={subItem.title}>
                      <Link
                        prefetch={false}
                        href={subItem.href}
                        target={item.target}
                        className="group flex items-start gap-1.5 text-[13px] leading-5 text-[#2b2768]/90 transition-colors hover:text-[#ff8f00] min-[390px]:text-[14px] sm:gap-2 sm:text-[15px] sm:leading-6 xl:text-base"
                      >
                        <ChevronRightIcon className="mt-[3px] h-3.5 w-3.5 shrink-0 text-[#ff8f00] sm:mt-1 sm:h-4 sm:w-4" />

                        <span className="min-w-0 break-words">
                          {subItem.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="min-w-0 md:col-span-2 xl:col-span-1">
            <div className="rounded-[22px] border border-[#2b2768]/10 bg-white/15 p-5 backdrop-blur-[1px] sm:rounded-[24px] sm:p-6 xl:border-0 xl:bg-transparent xl:p-0 xl:backdrop-blur-none">
              <h3 className="text-[18px] font-bold sm:text-[19px] xl:text-xl">
                Location
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:grid-cols-1 xl:space-y-0">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-1 h-[18px] w-[18px] shrink-0 text-[#ff8f00] sm:h-5 sm:w-5" />

                  <p className="min-w-0 text-[14px] leading-6 text-[#2b2768]/90 sm:text-[15px] sm:leading-7 xl:text-base">
                    Level 1, 154 Marsden street,
                    <br />
                    Parramatta 2150 NSW
                  </p>
                </div>

                <div className="flex min-w-0 items-start gap-3">
                  <MailIcon className="mt-1 h-[18px] w-[18px] shrink-0 text-[#ff8f00] sm:h-5 sm:w-5" />

                  <Link
                    prefetch={false}
                    href="mailto:consult@adxps.com.au"
                    className="min-w-0 break-words text-[14px] leading-6 text-[#2b2768]/90 transition-colors hover:text-[#ff8f00] sm:text-[15px] sm:leading-7 xl:text-base"
                  >
                    consult@adxps.com.au
                  </Link>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneIcon className="mt-1 h-[18px] w-[18px] shrink-0 text-[#ff8f00] sm:h-5 sm:w-5" />

                  <div className="flex min-w-0 flex-col gap-1 text-[14px] leading-6 text-[#2b2768]/90 sm:text-[15px] xl:text-base">
                    <Link
                      prefetch={false}
                      href="tel:+61290598258"
                      className="transition-colors hover:text-[#ff8f00]"
                    >
                      (02) 9059 8258
                    </Link>

                    <Link
                      prefetch={false}
                      href="tel:+61451618045"
                      className="transition-colors hover:text-[#ff8f00]"
                    >
                      +61 451 618 045
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-[72px] w-full sm:h-[90px] md:h-[105px] xl:h-[120px]">
          <svg
            viewBox="0 0 1600 120"
            preserveAspectRatio="none"
            className="h-full w-full"
            aria-hidden="true"
          >
            <rect
              x="0"
              y="0"
              width="1600"
              height="120"
              fill="#fff7e9"
            />

            <path
              d="
                M0 20
                C24 38 46 51 70 59
                C46 59 22 51 0 40
                Z
              "
              fill="#2b2768"
            />

            <path
              d="
                M340 58
                C430 14 610 14 700 58
                C610 102 430 102 340 58
                Z
              "
              fill="#2b2768"
            />

            <path
              d="
                M970 58
                C1060 14 1210 14 1300 58
                C1210 102 1060 102 970 58
                Z
              "
              fill="#2b2768"
            />

            <path
              d="
                M1530 59
                C1555 51 1577 38 1600 20
                L1600 40
                C1578 51 1554 59 1530 59
                Z
              "
              fill="#2b2768"
            />

            <path
              d="
                M0 0
                L1600 0
                L1600 20
                C1510 100 1400 105 1300 58
                C1210 14 1060 14 970 58
                C880 103 790 103 700 58
                C610 14 430 14 340 58
                C245 103 90 103 0 20
                Z
              "
              fill="#ffe4bb"
            />
          </svg>
        </div>
      </div>

      <div className="relative bg-[#fff7e9]">
        <div className="mx-auto flex w-full max-w-[96rem] flex-col items-center justify-between gap-4 px-4 py-5 sm:px-6 sm:py-6 md:gap-5 md:px-8 lg:flex-row lg:px-10 xl:px-14">
          <div className="flex items-center gap-5">
            <span
              className="text-lg font-bold"
              aria-label="Facebook"
            >
              f
            </span>

            <span
              className="text-lg font-bold"
              aria-label="Instagram"
            >
              ◎
            </span>

            <span
              className="text-lg font-medium"
              aria-label="X"
            >
              X
            </span>

            <span
              className="text-sm font-bold"
              aria-label="LinkedIn"
            >
              in
            </span>
          </div>

          <p className="text-center text-[13px] text-[#2b2768]/80 sm:text-sm md:text-[15px] xl:text-base">
            © AD Consult {new Date().getFullYear()} | All Rights Reserved
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] sm:gap-x-6 sm:text-sm md:text-[15px] xl:text-base">
            <Link
              prefetch={false}
              href="/terms-of-service"
              className="transition-colors hover:text-[#ff8f00]"
            >
              Terms &amp; Condition
            </Link>

            <Link
              prefetch={false}
              href="/privacy-policy"
              className="transition-colors hover:text-[#ff8f00]"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}