import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRightIcon } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { visas } from "@/constants/visas";

const visaCardImages = [
  "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNNFVUoeGGuRJ2F1rPgak79hdq8CYnljmcbx3p",
  "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNedUuKBJZXQDdt2ifGUyj0MgY3OKR5PxaTS9b",
  "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN9rTRlHyW2CoNT5yhv0gxuf4bJkHSnsVOAdpt",
] as const;

const defaultVisaCardImage =
  "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNNFVUoeGGuRJ2F1rPgak79hdq8CYnljmcbx3p";

const featureImage =
  "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNUhvtpp39o8nODisd7qVCEgPp4SNQFMheZ6Rw";

export function VisaSection() {
  return (
    <section
      id="visas"
      className="relative w-full overflow-hidden bg-[#fff7e9]"
    >
      {/* Main Visa Feature */}
      <div className="relative mx-auto w-full max-w-[96rem] px-6 pb-0 pt-16 md:px-10 md:pt-20 xl:px-14">
        <div className="relative mx-auto w-full max-w-[1320px] lg:min-h-[700px]">
          {/* Information Panel */}
          <RevealWrapper>
            <div className="relative ml-auto min-h-[430px] w-full rounded-[42px] bg-[#ffe4c2] px-7 py-10 md:px-10 lg:w-[74%] lg:px-0 lg:py-14 xl:w-[76%]">
              <div className="w-full lg:pl-[290px] lg:pr-10 xl:pl-[350px] xl:pr-14 2xl:pl-[390px]">
                <p className="text-sm font-medium uppercase tracking-[0.17em] text-[#2b2768] md:text-base">
                  Visa Types At A Glance
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#2b2768] sm:text-4xl md:text-5xl">
                  Get our best offers quickly
                </h2>

                <p className="mt-5 max-w-[650px] text-base leading-7 text-[#74716d] sm:text-lg md:text-xl md:leading-8">
                  Explore visa options with professional guidance from our
                  experienced consultants. We help you understand the
                  requirements, prepare your documents and choose the pathway
                  that best suits your goals.
                </p>

                <Link
                  prefetch={false}
                  href="/contact"
                  className="mt-8 inline-flex min-h-[58px] min-w-[250px] items-center justify-center rounded-xl bg-[#ff9418] px-8 py-4 text-lg font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#eb8508] hover:shadow-lg"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </RevealWrapper>

          {/* Large Feature Image */}
          <RevealWrapper
            delay={0.2}
            className="relative z-10 mx-auto -mt-6 w-full max-w-[560px] lg:absolute lg:left-0 lg:top-[70px] lg:mt-0 lg:w-[48%] lg:max-w-[620px]"
          >
            <div className="relative aspect-[4/4.15] overflow-hidden border-[14px] border-[#34306d] bg-[#d9d9d9] shadow-xl">
              <Image
                src={featureImage}
                alt="Education and visa consultation"
                fill
                sizes="(max-width: 1024px) 90vw, 620px"
                className="object-cover object-center"
              />
            </div>
          </RevealWrapper>
        </div>
      </div>

      {/* Visa Cards Area */}
      <div className="relative overflow-hidden bg-[#17115e] pb-24 pt-28 md:pb-28 md:pt-32 lg:pt-36">
        {/* Cream curved top */}
        <svg
          className="pointer-events-none absolute left-0 top-0 h-[120px] w-full"
          viewBox="0 0 1600 120"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="
              M0 0
              H1600
              V72
              C1410 35 1240 20 1040 28
              C820 38 650 48 455 42
              C275 36 125 55 0 92
              Z
            "
            fill="#fff7e9"
          />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-[96rem] px-6 md:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {visas.map((option, index) => {
              const Icon = option.icon;

              const imageIndex = index % visaCardImages.length;

              const imageUrl =
                visaCardImages[imageIndex] ?? defaultVisaCardImage;

              const isLastCard = index === visas.length - 1;

              return (
                <RevealWrapper
                  key={option.id}
                  delay={(index % 3) * 0.12}
                  className={
                    isLastCard
                      ? "w-full md:col-span-2 md:justify-self-center lg:col-span-1 lg:col-start-2"
                      : "w-full"
                  }
                >
                  <Link
                    prefetch={false}
                    href={option.href}
                    className="group mx-auto block w-full max-w-[390px]"
                  >
                    <article className="relative flex h-full w-full flex-col">
                      {/* Image */}
                      <div className="relative aspect-[1.35/1] overflow-hidden rounded-[26px] bg-[#ececec]">
                        <Image
                          src={imageUrl}
                          alt={option.title}
                          fill
                          sizes="(max-width: 768px) 90vw, 390px"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Information Card */}
                      <div className="relative z-10 mx-7 -mt-20 flex min-h-[300px] flex-col items-center rounded-[24px] bg-white px-6 pb-7 pt-8 text-center shadow-xl sm:px-8">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff0db] text-[#2b2768]">
                          <Icon className="h-5 w-5" />
                        </div>

                        <h3 className="mt-5 min-h-[48px] text-xl font-semibold leading-tight text-[#2b2768]">
                          {option.title}
                        </h3>

                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#74716d] sm:text-base">
                          {option.description}
                        </p>

                        <div className="mt-auto pt-5">
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ff9418] text-[#ff9418] transition-all duration-300 group-hover:bg-[#ff9418] group-hover:text-white">
                            <ArrowUpRightIcon className="h-5 w-5" />
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </RevealWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}