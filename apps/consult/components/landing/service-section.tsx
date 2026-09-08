import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, FilesIcon } from "lucide-react";

import { landingServices } from "@/constants/services";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const unit = (value: number) => `${value / 18.03}cqw`;

const serviceOrder = [
  "education",
  "visa-services",
  "rpl-assessment",
  "insurance",
  "appeals",
  "financial-guidance",
];

const serviceContent: Record<
  string,
  {
    titleLines: string[];
    descriptionLines: string[];
    actionLabel: string;
  }
> = {
  education: {
    titleLines: ["Education & Admission"],
    descriptionLines: [
      "Course search and",
      "application support for",
      "bachelor’s, master’s, diploma",
      "and certificate programs,",
      "plus CoE processing.",
    ],
    actionLabel: "View course costs",
  },

  "visa-services": {
    titleLines: ["Visa Services"],
    descriptionLines: [
      "Eligibility checks, document",
      "preparation and lodgement",
      "for subclass 500, 600, 189, 190",
      "and 485 visas.",
    ],
    actionLabel: "View visa types & fees",
  },

  "rpl-assessment": {
    titleLines: ["RPL Assessment"],
    descriptionLines: [
      "Recognition of Prior Learning",
      "pathway to an RTO-issued,",
      "nationally recognised",
      "qualification based on your",
      "work experience.",
    ],
    actionLabel: "Check RPL eligibility",
  },

  insurance: {
    titleLines: ["Insurance Services"],
    descriptionLines: [
      "OSHC and OVHC health",
      "cover through Bupa and",
      "NIB, arranged alongside",
      "travel insurance for your",
      "visa application.",
    ],
    actionLabel: "Compare cover",
  },

  appeals: {
    titleLines: ["Visa Refusal &", "Appeals"],
    descriptionLines: [
      "Case review and",
      "Administrative Review",
      "Tribunal (ART) application",
      "support if a visa has been",
      "refused or cancelled.",
    ],
    actionLabel: "Get a case review",
  },

  "financial-guidance": {
    titleLines: ["Financial Guidance"],
    descriptionLines: [
      "Consultation on proof-",
      "of-funds evidence —",
      "savings, education",
      "loans and sponsor",
      "finances — to meet",
      "visa requirements.",
    ],
    actionLabel: "Understand fund requirements",
  },
};

const desktopLayouts = {
  education: {
    left: 206,
    top: 406,
    width: 194,
    height: 224,
    borderColor: "#2A2662",
    dotColor: "#F7941E",
    connector: 11,
    dotSize: 20,
    imageSize: 42,
    titleSize: 14,
    descriptionSize: 12.5,
    actionSize: 11.5,
  },

  "visa-services": {
    left: 518,
    top: 187,
    width: 194,
    height: 220,
    borderColor: "#F7941E",
    dotColor: "#F7941E",
    connector: 6,
    dotSize: 20,
    imageSize: 42,
    titleSize: 13,
    descriptionSize: 11.6,
    actionSize: 11.4,
  },

  "rpl-assessment": {
    left: 904,
    top: 503,
    width: 226,
    height: 284,
    borderColor: "#94724A",
    dotColor: "#94724A",
    connector: 18,
    dotSize: 32,
    imageSize: 49,
    titleSize: 16,
    descriptionSize: 14.2,
    actionSize: 12,
  },

  insurance: {
    left: 284,
    top: 790,
    width: 228,
    height: 285,
    borderColor: "#4E4A46",
    dotColor: "#4E4A46",
    connector: 18,
    dotSize: 32,
    imageSize: 49,
    titleSize: 16,
    descriptionSize: 14.2,
    actionSize: 12,
  },

  appeals: {
    left: 676,
    top: 827,
    width: 249,
    height: 288,
    borderColor: "#5E17EB",
    dotColor: "#5E17EB",
    connector: 32,
    dotSize: 34,
    imageSize: 50,
    titleSize: 17,
    descriptionSize: 14.8,
    actionSize: 12,
  },

  "financial-guidance": {
    left: 1396,
    top: 695,
    width: 276,
    height: 284,
    borderColor: "#4841A7",
    dotColor: "#4841A7",
    connector: 53,
    dotSize: 40,
    imageSize: 51,
    titleSize: 18,
    descriptionSize: 15.2,
    actionSize: 12,
  },
} as const;

type DesktopServiceId = keyof typeof desktopLayouts;

function DesktopServiceCard({
  id,
  index,
}: {
  id: DesktopServiceId;
  index: number;
}) {
  const option = landingServices.find((service) => service.id === id);
  const content = serviceContent[id];
  const layout = desktopLayouts[id];

  if (!option || !content) {
    return null;
  }

  const radius = 19;
  const borderHeight = layout.height + layout.connector;

  return (
    <div
      id={id}
      className="absolute z-20"
      style={{
        left: unit(layout.left),
        top: unit(layout.top),
        width: unit(layout.width),
        height: unit(layout.height),
      }}
    >
      <RevealWrapper delay={index * 0.07} className="h-full">
        <Link
          href={option.href}
          prefetch={false}
          className="group relative block h-full overflow-visible"
        >
          <div
            className="relative z-20 flex h-full overflow-hidden"
            style={{
              borderRadius: unit(radius),
              backgroundColor: "rgba(255, 250, 241, 0.91)",
              backdropFilter: "blur(2px)",
              padding: `${unit(10)} ${unit(10)} ${unit(12)}`,
            }}
          >
            <div className="flex h-full w-full min-w-0 flex-col items-center text-center">
              <div
                className="relative shrink-0 overflow-hidden rounded-full"
                style={{
                  width: unit(layout.imageSize),
                  height: unit(layout.imageSize),
                }}
              >
                <Image
                  src="/images/service-consultant.jpg"
                  alt="AD Consult consultant"
                  fill
                  priority={index < 3}
                  sizes={`${layout.imageSize}px`}
                  className="object-cover"
                  style={{
                    objectPosition: "50% 22%",
                  }}
                />
              </div>

              <h3
                className="font-medium text-[#2A2662]"
                style={{
                  marginTop: unit(7),
                  fontSize: unit(layout.titleSize),
                  lineHeight: 1.08,
                }}
              >
                {content.titleLines.map((line) => (
                  <span key={line} className="block whitespace-nowrap">
                    {line}
                  </span>
                ))}
              </h3>

              <div
                className="font-normal text-[#6F6D70]"
                style={{
                  marginTop: unit(7),
                  fontSize: unit(layout.descriptionSize),
                  lineHeight: 1.2,
                }}
              >
                {content.descriptionLines.map((line) => (
                  <span key={line} className="block whitespace-nowrap">
                    {line}
                  </span>
                ))}
              </div>

              <div
                className="mt-auto flex items-center justify-center whitespace-nowrap font-normal text-[#F27A00]"
                style={{
                  gap: unit(7),
                  paddingTop: unit(9),
                  fontSize: unit(layout.actionSize),
                  lineHeight: 1,
                }}
              >
                <span>{content.actionLabel}</span>

                <span
                  className="flex shrink-0 items-center justify-center rounded-full border border-[#F7941E]"
                  style={{
                    width: unit(19),
                    height: unit(19),
                  }}
                >
                  <ArrowUpRightIcon
                    strokeWidth={1.6}
                    style={{
                      width: unit(10),
                      height: unit(10),
                    }}
                  />
                </span>
              </div>
            </div>
          </div>

          <svg
            className="pointer-events-none absolute left-0 top-0 z-30 overflow-visible"
            style={{
              width: "100%",
              height: `calc(100% + ${unit(layout.connector)})`,
            }}
            viewBox={`0 0 ${layout.width} ${borderHeight}`}
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d={`
                M ${layout.width} ${radius}
                Q ${layout.width} 0 ${layout.width - radius} 0
                H ${radius}
                Q 0 0 0 ${radius}
                V ${borderHeight}
              `}
              stroke={layout.borderColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <span
            className="pointer-events-none absolute z-40 block rounded-full"
            style={{
              left: 0,
              top: `calc(100% + ${unit(layout.connector)})`,
              width: unit(layout.dotSize),
              height: unit(layout.dotSize),
              backgroundColor: layout.dotColor,
              transform: "translate(-50%, -50%)",
            }}
          />
        </Link>
      </RevealWrapper>
    </div>
  );
}

function MobileServiceCard({
  id,
  index,
}: {
  id: DesktopServiceId;
  index: number;
}) {
  const option = landingServices.find((service) => service.id === id);
  const content = serviceContent[id];

  if (!option || !content) {
    return null;
  }

  return (
    <RevealWrapper delay={index * 0.05}>
      <div
        id={id}
        className="relative mx-auto w-full max-w-[560px] sm:pl-8 md:pl-14"
      >
        <Link href={option.href} prefetch={false} className="block w-full">
          <div
            className="relative flex min-h-[220px] w-full flex-col rounded-[18px] px-4 pb-5 pt-4 text-center sm:min-h-[235px] sm:rounded-[20px] sm:px-5"
            style={{
              backgroundColor: "rgba(255,250,241,0.94)",
            }}
          >
            <div className="relative mx-auto h-[46px] w-[46px] shrink-0 overflow-hidden rounded-full sm:h-[50px] sm:w-[50px]">
              <Image
                src="/images/service-consultant.jpg"
                alt="AD Consult consultant"
                fill
                sizes="50px"
                className="object-cover"
                style={{
                  objectPosition: "50% 22%",
                }}
              />
            </div>

            <h3 className="mt-3 text-[16px] font-medium leading-tight text-[#2A2662] sm:text-[17px]">
              {content.titleLines.join(" ")}
            </h3>

            <p className="mx-auto mt-2 max-w-[340px] text-[13px] leading-[1.5] text-[#6F6D70] sm:text-[14px] sm:leading-[1.45]">
              {content.descriptionLines.join(" ")}
            </p>

            <div className="mt-auto flex flex-wrap items-center justify-center gap-2 pt-4 text-[12px] text-[#F27A00] sm:text-[13px]">
              <span className="max-w-full text-center">
                {content.actionLabel}
              </span>

              <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border border-[#F7941E]">
                <ArrowUpRightIcon className="h-3 w-3" />
              </span>
            </div>
          </div>
        </Link>
      </div>
    </RevealWrapper>
  );
}

export function ServiceSection() {
  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-[linear-gradient(90deg,#FFFFFF_0%,#FFFDF8_26%,#FFF7E7_52%,#FFEDCB_75%,#FFDB9D_100%)]"
    >
      <div
        className="mx-auto hidden w-full max-w-[1803px] xl:block"
        style={{
          containerType: "inline-size",
        }}
      >
        <div
          className="relative w-full"
          style={{
            aspectRatio: "1803 / 1325",
          }}
        >
          <div
            className="absolute left-0 top-0 w-full"
            style={{
              height: unit(1240),
            }}
          >
            <div
              className="absolute z-30"
              style={{
                left: unit(804),
                top: unit(43),
                width: unit(830),
              }}
            >
              <RevealWrapper>
                <div
                  className="flex items-center text-[#2A2662]"
                  style={{
                    gap: unit(10),
                  }}
                >
                  <FilesIcon
                    strokeWidth={1.4}
                    style={{
                      width: unit(22),
                      height: unit(22),
                    }}
                  />

                  <p
                    className="font-medium uppercase"
                    style={{
                      fontSize: unit(15),
                      letterSpacing: unit(2.55),
                    }}
                  >
                    Registered Education &amp; Visa Consultants — Sydney
                  </p>
                </div>
              </RevealWrapper>

              <RevealWrapper delay={0.15}>
                <h2
                  className="font-bold text-[#2A2662]"
                  style={{
                    marginTop: unit(19),
                    fontSize: unit(44),
                    lineHeight: 1.04,
                    letterSpacing: unit(-1),
                  }}
                >
                  <span className="block whitespace-nowrap">
                    One consultant. Every step from
                  </span>

                  <span className="block whitespace-nowrap">
                    enrolment to permanent residency.
                  </span>
                </h2>
              </RevealWrapper>

              <RevealWrapper delay={0.3}>
                <div
                  className="font-normal text-[#737174]"
                  style={{
                    marginTop: unit(13),
                    fontSize: unit(20),
                    lineHeight: 1.48,
                  }}
                >
                  <span className="block whitespace-nowrap">
                    AD Consult handles student and skilled visa applications,
                    course admissions,
                  </span>

                  <span className="block whitespace-nowrap">
                    RPL qualifications, health cover, visa refusal appeals and
                    proof-of-funds
                  </span>

                  <span className="block whitespace-nowrap">
                    guidance — under one roof, so you&apos;re not repeating your
                    story to five
                  </span>

                  <span className="block whitespace-nowrap">
                    different providers.
                  </span>
                </div>
              </RevealWrapper>
            </div>

            <svg
              className="pointer-events-none absolute left-0 top-0 z-0 w-full"
              style={{
                height: unit(1240),
              }}
              viewBox="0 0 1803 1240"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="serviceRoadGradient"
                  x1="510"
                  y1="405"
                  x2="1530"
                  y2="1080"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#2A2662" />
                  <stop offset="70%" stopColor="#2A2662" />
                  <stop offset="100%" stopColor="#5148C8" />
                </linearGradient>
              </defs>

              <path
                d="
                  M 518 423

                  C 566 445,
                    603 478,
                    611 510

                  C 622 551,
                    596 582,
                    547 600

                  C 503 616,
                    424 630,
                    342 644

                  C 271 656,
                    208 667,
                    170 680

                  C 142 690,
                    132 702,
                    143 712

                  C 153 722,
                    182 726,
                    229 726

                  C 375 726,
                    516 723,
                    624 733

                  C 735 743,
                    812 762,
                    858 789

                  C 894 810,
                    911 838,
                    903 864

                  C 894 894,
                    864 914,
                    814 928

                  C 752 946,
                    667 959,
                    581 978

                  C 492 998,
                    415 1024,
                    361 1055

                  C 313 1083,
                    289 1114,
                    294 1148

                  C 299 1182,
                    320 1207,
                    354 1219

                  C 390 1233,
                    434 1229,
                    481 1215

                  C 545 1196,
                    612 1165,
                    688 1129

                  C 814 1069,
                    947 1028,
                    1067 1015

                  C 1158 1005,
                    1245 1009,
                    1323 1025

                  C 1401 1041,
                    1465 1065,
                    1520 1091
                "
                stroke="url(#serviceRoadGradient)"
                strokeWidth="34"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="
                  M 518 423

                  C 566 445,
                    603 478,
                    611 510

                  C 622 551,
                    596 582,
                    547 600

                  C 503 616,
                    424 630,
                    342 644

                  C 271 656,
                    208 667,
                    170 680

                  C 142 690,
                    132 702,
                    143 712

                  C 153 722,
                    182 726,
                    229 726

                  C 375 726,
                    516 723,
                    624 733

                  C 735 743,
                    812 762,
                    858 789

                  C 894 810,
                    911 838,
                    903 864

                  C 894 894,
                    864 914,
                    814 928

                  C 752 946,
                    667 959,
                    581 978

                  C 492 998,
                    415 1024,
                    361 1055

                  C 313 1083,
                    289 1114,
                    294 1148

                  C 299 1182,
                    320 1207,
                    354 1219

                  C 390 1233,
                    434 1229,
                    481 1215

                  C 545 1196,
                    612 1165,
                    688 1129

                  C 814 1069,
                    947 1028,
                    1067 1015

                  C 1158 1005,
                    1245 1009,
                    1323 1025

                  C 1401 1041,
                    1465 1065,
                    1520 1091
                "
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="1.35"
                strokeDasharray="7 8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {serviceOrder.map((id, index) => (
              <DesktopServiceCard
                key={id}
                id={id as DesktopServiceId}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[800px] px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-14 md:px-8 md:pb-28 xl:hidden">
        <RevealWrapper>
          <div className="flex items-start gap-2.5 text-[#2A2662] sm:gap-3">
            <FilesIcon
              strokeWidth={1.4}
              className="mt-[2px] h-[20px] w-[20px] shrink-0 sm:h-[22px] sm:w-[22px]"
            />

            <p className="text-[11px] font-medium uppercase leading-5 tracking-[0.11em] sm:text-[12px] sm:tracking-[0.13em]">
              Registered Education &amp; Visa Consultants — Sydney
            </p>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={0.15}>
          <h2 className="mt-4 text-[28px] font-bold leading-[1.1] tracking-[-0.6px] text-[#2A2662] sm:mt-5 sm:text-[34px] sm:tracking-[-0.8px] md:text-[40px] md:leading-[1.08]">
            One consultant. Every step from enrolment to permanent residency.
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={0.3}>
          <p className="mt-4 text-[14px] leading-6 text-[#737174] sm:text-[15px] sm:leading-7 md:text-[16px]">
            AD Consult handles student and skilled visa applications, course
            admissions, RPL qualifications, health cover, visa refusal appeals
            and proof-of-funds guidance — under one roof, so you&apos;re not
            repeating your story to five different providers.
          </p>
        </RevealWrapper>

        <div className="relative mt-9 space-y-7 sm:mt-12 sm:space-y-9 md:space-y-10">
          {serviceOrder.map((id, index) => (
            <MobileServiceCard
              key={id}
              id={id as DesktopServiceId}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}