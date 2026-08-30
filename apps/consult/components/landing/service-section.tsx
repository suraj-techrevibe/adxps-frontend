import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { landingServices } from "@/constants/services";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

/*
 * Images prepared specifically for the very wide,
 * shallow image frames used by the Figma service cards.
 *
 * Each file is 1600 × 550.
 */
const serviceImages: Record<
  string,
  {
    src: string;
    alt: string;
  }
> = {
  education: {
    src: "/images/landing-service-education-admission-fit.jpg",
    alt: "Students discussing university study and admission",
  },

  "visa-services": {
    src: "/images/landing-service-visa-services-fit.jpg",
    alt: "International student preparing for travel and visa services",
  },

  "rpl-assessment": {
    src: "/images/landing-service-rpl-assessment-fit.jpg",
    alt: "Professional representing work experience and skills assessment",
  },

  insurance: {
    src: "/images/landing-service-insurance-fit.jpg",
    alt: "Couple reviewing insurance and important documents",
  },

  appeals: {
    src: "/images/landing-service-visa-refusal-fit.jpg",
    alt: "Professional visa refusal and appeals consultation",
  },

  "financial-guidance": {
    src: "/images/landing-service-financial-guidance-fit.jpg",
    alt: "Financial adviser discussing documents with a client",
  },
};

const desktopPositions = [
  "left-[6%] top-[17%]",
  "left-[30%] top-[4%]",
  "left-[53%] top-[23%]",
  "left-[14%] top-[52%]",
  "left-[44%] top-[57%]",
  "right-[4%] top-[38%]",
];

const borderColors = [
  "border-[#282269]",
  "border-[#ff9418]",
  "border-[#a47b32]",
  "border-[#56504a]",
  "border-[#6520f4]",
  "border-[#5148c8]",
];

const dotColors = [
  "bg-[#ff9418]",
  "bg-[#ff9418]",
  "bg-[#a47b32]",
  "bg-[#56504a]",
  "bg-[#6520f4]",
  "bg-[#5148c8]",
];

const connectorHeights = [
  "h-16",
  "h-16",
  "h-16",
  "h-16",
  "h-12",
  "h-16",
];

const connectorDotPositions = [
  "top-[calc(100%+56px)]",
  "top-[calc(100%+56px)]",
  "top-[calc(100%+56px)]",
  "top-[calc(100%+56px)]",
  "top-[calc(100%+40px)]",
  "top-[calc(100%+56px)]",
];

export function ServiceSection() {
  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#ffffff_0%,#f5f4f8_36%,#aaa8bc_68%,#2c2768_100%)]"
    >
      <div className="relative mx-auto w-full max-w-[96rem] px-6 py-16 md:px-10 md:py-20 lg:min-h-[920px] xl:px-14">
        {/* Section Heading */}
        <div className="relative z-20 ml-auto max-w-[760px]">
          <RevealWrapper>
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.16em] text-[#2b2768] md:text-base">
              Registered Education &amp; Visa Consultants — Sydney
            </p>
          </RevealWrapper>

          <RevealWrapper delay={0.15}>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#2b2768] sm:text-4xl md:text-5xl">
              One consultant. Every step from enrolment to permanent residency.
            </h2>
          </RevealWrapper>

          <RevealWrapper delay={0.3}>
            <p className="mt-4 max-w-[760px] text-base leading-7 text-[#6f6d73] sm:text-lg md:text-xl md:leading-8">
              AD Consult handles student and skilled visa applications, course
              admissions, RPL qualifications, health cover, visa refusal
              appeals and proof-of-funds guidance — under one roof, so
              you&apos;re not repeating your story to five different providers.
            </p>
          </RevealWrapper>
        </div>

        {/* Desktop Journey */}
        <div className="relative mt-10 hidden h-[800px] lg:block">
          {/* Main Road */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1400 800"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M345 58
                 C520 135 390 222 185 252
                 C48 272 78 342 284 337
                 C620 329 862 332 795 468
                 C736 585 382 538 295 625
                 C222 700 337 718 515 660
                 C760 580 962 485 1248 603"
              stroke="#2d286f"
              strokeWidth="34"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M345 58
                 C520 135 390 222 185 252
                 C48 272 78 342 284 337
                 C620 329 862 332 795 468
                 C736 585 382 538 295 625
                 C222 700 337 718 515 660
                 C760 580 962 485 1248 603"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.5"
              strokeDasharray="7 8"
              strokeLinecap="round"
            />
          </svg>

          {/* Service Cards */}
          {landingServices.map((option, index) => {
            const preparedImage = serviceImages[option.id];

            const imageSrc = preparedImage?.src ?? option.imageUrl;

            const imageAlt = preparedImage?.alt ?? option.title;

            return (
              <div
                id={option.id}
                key={option.id}
                className={`absolute z-10 w-[250px] ${
                  desktopPositions[index] ?? ""
                }`}
              >
                <RevealWrapper delay={index * 0.08}>
                  <Link
                    prefetch={false}
                    href={option.href}
                    className={`group relative block overflow-visible rounded-[22px] border-2 bg-white/90 text-left shadow-[0_8px_22px_rgba(25,22,60,0.10)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_28px_rgba(25,22,60,0.16)] ${
                      borderColors[index] ?? "border-[#2b2768]"
                    }`}
                  >
                    {/* Visible Card */}
                    <div className="overflow-hidden rounded-[19px]">
                      {/* Image */}
                      <div className="relative aspect-[32/11] w-full overflow-hidden bg-[#ebe9ef]">
                        <Image
                          src={imageSrc}
                          alt={imageAlt}
                          fill
                          quality={100}
                          sizes="250px"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                      </div>

                      {/* Text Content */}
                      <div className="px-5 pb-[18px] pt-[14px]">
                        <h3 className="text-[16px] font-semibold leading-[1.2] text-[#2b2768]">
                          {option.title}
                        </h3>

                        <p className="mt-[7px] text-[12px] leading-[1.5] text-[#6d6a70]">
                          {option.description}
                        </p>

                        <div className="mt-[12px] inline-flex items-center gap-[7px] text-[12px] font-semibold text-[#ff9418]">
                          <span>{option.actionLabel}</span>

                          <span className="flex h-[19px] w-[19px] items-center justify-center rounded-full border border-[#ff9418] transition-transform duration-300 group-hover:translate-x-1">
                            <ArrowUpRightIcon className="h-[11px] w-[11px]" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Connector Line */}
                    <div
                      className={`pointer-events-none absolute left-1/2 top-full w-[2px] -translate-x-1/2 ${
                        connectorHeights[index] ?? "h-16"
                      } ${dotColors[index] ?? "bg-[#2b2768]"}`}
                    />

                    {/* Connector Dot */}
                    <div
                      className={`pointer-events-none absolute left-1/2 h-5 w-5 -translate-x-1/2 rounded-full ${
                        connectorDotPositions[index] ??
                        "top-[calc(100%+56px)]"
                      } ${dotColors[index] ?? "bg-[#2b2768]"}`}
                    />
                  </Link>
                </RevealWrapper>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Journey */}
        <div className="relative mt-12 lg:hidden">
          {/* Vertical Road */}
          <div className="absolute bottom-0 left-6 top-0 w-[18px] rounded-full bg-[#2d286f] sm:left-8">
            <div className="absolute bottom-3 left-1/2 top-3 -translate-x-1/2 border-l border-dashed border-white/60" />
          </div>

          <div className="relative flex flex-col gap-8 pl-16 sm:pl-20">
            {landingServices.map((option, index) => {
              const preparedImage = serviceImages[option.id];

              const imageSrc = preparedImage?.src ?? option.imageUrl;

              const imageAlt = preparedImage?.alt ?? option.title;

              return (
                <RevealWrapper key={option.id} delay={index * 0.05}>
                  <div id={option.id} className="relative">
                    {/* Road Dot */}
                    <div
                      className={`absolute -left-[52px] top-[52px] h-5 w-5 rounded-full sm:-left-[60px] ${
                        dotColors[index] ?? "bg-[#ff9418]"
                      }`}
                    />

                    <Link
                      prefetch={false}
                      href={option.href}
                      className={`group block overflow-hidden rounded-[22px] border-2 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg ${
                        borderColors[index] ?? "border-[#2b2768]"
                      }`}
                    >
                      {/* Mobile Image */}
                      <div className="relative aspect-[32/11] w-full overflow-hidden bg-[#ebe9ef]">
                        <Image
                          src={imageSrc}
                          alt={imageAlt}
                          fill
                          quality={100}
                          sizes="(max-width: 1024px) 85vw, 500px"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                      </div>

                      {/* Mobile Content */}
                      <div className="p-5">
                        <h3 className="text-lg font-semibold text-[#2b2768]">
                          {option.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-[#6d6a70]">
                          {option.description}
                        </p>

                        <div className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#ff9418]">
                          <span>{option.actionLabel}</span>

                          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#ff9418]">
                            <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </RevealWrapper>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}