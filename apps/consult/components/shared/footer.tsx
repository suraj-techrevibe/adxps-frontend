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

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#fff7e9] text-[#2b2768]">
      {/* Support Strip */}
      <div className="relative border-y border-[#2b2768]/20 bg-[#ffe6bd]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
          <div className="absolute left-[8%] top-1/2 h-32 w-32 -translate-y-1/2 rounded-full border-[28px] border-[#2b2768]" />
          <div className="absolute right-[12%] top-1/2 h-40 w-40 -translate-y-1/2 rounded-full border-[32px] border-[#2b2768]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-[96rem] grid-cols-1 md:grid-cols-2">
          <Link
            prefetch={false}
            href="/contact"
            className="group flex min-h-[150px] items-center gap-5 px-6 py-8 transition-colors hover:bg-white/20 md:border-r md:border-[#2b2768]/20 md:px-10 xl:px-14"
          >
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#ff9418] text-3xl font-semibold text-[#2b2768]">
              ?
            </span>

            <p className="max-w-[360px] text-2xl font-medium leading-snug sm:text-3xl">
              Need Any Support For Consult And Visa?
            </p>
          </Link>

          <Link
            prefetch={false}
            href="/contact"
            className="group flex min-h-[150px] items-center gap-5 border-t border-[#2b2768]/20 px-6 py-8 transition-colors hover:bg-white/20 md:border-t-0 md:px-10 xl:px-14"
          >
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#ff9418] text-3xl text-[#2b2768]">
              ✈
            </span>

            <p className="max-w-[380px] text-2xl font-medium leading-snug sm:text-3xl">
              Are You Ready For Get Started Travelling?
            </p>
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="relative overflow-hidden bg-[linear-gradient(180deg,#ffdca8_0%,#ffe4bb_100%)]">
        {/* Real world map background */}
        <div className="pointer-events-none absolute inset-x-0 top-8 bottom-10 opacity-[0.11]">
          <div className="relative h-full w-full">
            <Image
              unoptimized={true}
              src="/footer-world-map.png"
              alt=""
              fill
              sizes="100vw"
              className="object-contain object-center"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="relative mx-auto grid w-full max-w-[96rem] grid-cols-1 gap-12 px-6 pb-28 pt-16 md:grid-cols-2 md:px-10 lg:grid-cols-[1.1fr_1.6fr_0.9fr] lg:gap-14 lg:pb-32 lg:pt-20 xl:px-14">
          {/* Logo / About / Hours */}
          <div>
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
                className="h-auto w-[120px] object-contain"
              />
            </Link>

            <p className="mt-6 max-w-[360px] text-base leading-7 text-[#2b2768]/85">
              We offer consultation services to students and professionals who
              aspire to pursue higher education or career opportunities abroad.
            </p>

            <div className="mt-8">
              <h3 className="text-xl font-bold">Working Hour</h3>

              <p className="mt-4 text-sm font-medium uppercase tracking-wide sm:text-base">
                Monday to Friday : 09 AM - 06 PM
              </p>

              <p className="mt-2 text-sm font-medium uppercase tracking-wide sm:text-base">
                Closed on weekends
              </p>
            </div>
          </div>

          {/* Existing Footer Link Groups */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            {footerLinks.map((item) => (
              <div key={item.title}>
                <h3 className="text-xl font-bold">{item.title}</h3>

                <ul className="mt-5 space-y-4">
                  {item.items.map((subItem) => (
                    <li key={subItem.title}>
                      <Link
                        prefetch={false}
                        href={subItem.href}
                        target={item.target}
                        className="group flex items-start gap-2 text-base leading-6 text-[#2b2768]/90 transition-colors hover:text-[#ff8f00]"
                      >
                        <ChevronRightIcon className="mt-1 h-4 w-4 shrink-0 text-[#ff8f00]" />
                        <span>{subItem.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Location */}
          <div>
            <h3 className="text-xl font-bold">Location</h3>

            <div className="mt-5 space-y-5">
              <div className="flex items-start gap-3">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-[#ff8f00]" />

                <p className="text-base leading-7 text-[#2b2768]/90">
                  Level 1, 154 Marsden street,
                  <br />
                  Parramatta 2150 NSW
                </p>
              </div>

              <div className="flex items-start gap-3">
                <MailIcon className="mt-1 h-5 w-5 shrink-0 text-[#ff8f00]" />

                <Link
                  prefetch={false}
                  href="mailto:consult@adxps.com.au"
                  className="text-base leading-7 text-[#2b2768]/90 transition-colors hover:text-[#ff8f00]"
                >
                  consult@adxps.com.au
                </Link>
              </div>

              <div className="flex items-start gap-3">
                <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-[#ff8f00]" />

                <div className="flex flex-col gap-1 text-base text-[#2b2768]/90">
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

        {/* Scalloped bottom decoration */}
        <div className="pointer-events-none absolute bottom-0 left-0 h-[120px] w-full">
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

      {/* Bottom Bar */}
      <div className="relative bg-[#fff7e9]">
        <div className="mx-auto flex w-full max-w-[96rem] flex-col items-center justify-between gap-5 px-6 py-6 md:flex-row md:px-10 xl:px-14">
          {/* Social placeholders */}
          <div className="flex items-center gap-5">
            <span className="text-lg font-bold" aria-label="Facebook">
              f
            </span>

            <span className="text-lg font-bold" aria-label="Instagram">
              ◎
            </span>

            <span className="text-lg font-medium" aria-label="X">
              X
            </span>

            <span className="text-sm font-bold" aria-label="LinkedIn">
              in
            </span>
          </div>

          <p className="text-center text-sm text-[#2b2768]/80 sm:text-base">
            © AD Consult {new Date().getFullYear()} | All Rights Reserved
          </p>

          <div className="flex items-center gap-6 text-sm sm:text-base">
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