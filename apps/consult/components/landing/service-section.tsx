import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, FilesIcon } from "lucide-react";

import { landingServices } from "@/constants/services";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const unit = (value: number) => `${value / 18.03}cqw`;

const ROAD_PATH = `
  M518 423
  C568 448 610 484 614 522
  C620 576 570 614 484 634
  C389 655 268 669 171 690
  C126 700 132 722 192 725
  C345 731 536 720 682 738
  C788 751 856 775 893 810
  C925 841 917 875 887 901
  C848 936 768 947 673 970
  C570 994 467 1018 387 1050
  C315 1078 276 1112 282 1150
  C290 1202 351 1227 431 1225
  C516 1222 609 1185 706 1139
  C845 1074 991 1018 1119 1015
  C1249 1013 1366 1039 1451 1084
`;

const CARD_WIDTH = 236;
const CARD_HEIGHT = 272;
const IMAGE_SIZE = 46;
const TITLE_SIZE = 15;
const DESCRIPTION_SIZE = 13;
const ACTION_SIZE = 12;

const serviceOrder = [
  "education",
  "visa-services",
  "rpl-assessment",
  "insurance",
  "appeals",
  "financial-guidance",
];

const desktopOrder = [
  "visa-services",
  "education",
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
  "visa-services": {
    anchorX: 518,
    anchorY: 423,
    connector: 20,
    dotSize: 18,
    connectorColor: "#F59E0B",
  },

  education: {
    anchorX: 206.1,
    anchorY: 682.9,
    connector: 55,
    dotSize: 22,
    connectorColor: "#4F46E5",
  },

  "rpl-assessment": {
    anchorX: 692,
    anchorY: 739.3,
    connector: 40,
    dotSize: 26,
    connectorColor: "#14B8A6",
  },

  insurance: {
    anchorX: 281.4,
    anchorY: 1142.1,
    connector: 125,
    dotSize: 30,
    connectorColor: "#10B981",
  },

  appeals: {
    anchorX: 682.1,
    anchorY: 1150.2,
    connector: 95,
    dotSize: 34,
    connectorColor: "#8B5CF6",
  },

  "financial-guidance": {
    anchorX: 1425.9,
    anchorY: 1071.7,
    connector: 195,
    dotSize: 38,
    connectorColor: "#EC4899",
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

  return (
    <div
      id={id}
      className="absolute"
      style={{
        left: unit(layout.anchorX),
        top: unit(layout.anchorY - CARD_HEIGHT - layout.connector),
        width: unit(CARD_WIDTH),
        height: unit(CARD_HEIGHT),
      }}
    >
      <div className="group relative h-full">
        <RevealWrapper delay={index * 0.09} className="h-full">
          <Link
            href={option.href}
            prefetch={false}
            className="relative block h-full"
          >
            <div
              className="relative z-10 flex h-full overflow-hidden bg-[rgba(255,250,241,0.91)] shadow-[0_2px_10px_rgba(42,38,98,0.06)] backdrop-blur-[2px] transition-[background-color,box-shadow] duration-300 ease-out group-hover:bg-[#FFFAF1] group-hover:shadow-[0_18px_42px_-14px_rgba(42,38,98,0.35)]"
              style={{
                borderTop: `2px solid ${layout.connectorColor}`,
                borderRadius: unit(19),
                padding: `${unit(10)} ${unit(10)} ${unit(12)}`,
              }}
            >
              <div className="flex h-full w-full min-w-0 flex-col items-center text-center">
                <div
                  className="relative shrink-0 overflow-hidden rounded-full ring-1 ring-black/5 transition-shadow duration-300 ease-out group-hover:shadow-[0_6px_16px_rgba(42,38,98,0.22)]"
                  style={{
                    width: unit(IMAGE_SIZE),
                    height: unit(IMAGE_SIZE),
                  }}
                >
                  <Image
                    src="/images/service-consultant.jpg"
                    alt="AD Consult consultant"
                    fill
                    priority={index < 3}
                    sizes={`${IMAGE_SIZE}px`}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                    style={{
                      objectPosition: "50% 22%",
                    }}
                  />
                </div>

                <h3
                  className="font-medium text-[#2A2662]"
                  style={{
                    marginTop: unit(7),
                    fontSize: unit(TITLE_SIZE),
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
                    fontSize: unit(DESCRIPTION_SIZE),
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
                    fontSize: unit(ACTION_SIZE),
                    lineHeight: 1,
                  }}
                >
                  <span>{content.actionLabel}</span>

                  <span
                    className="flex shrink-0 items-center justify-center rounded-full border border-[#F7941E] transition-colors duration-300 ease-out group-hover:bg-[#F7941E] group-hover:text-white"
                    style={{
                      width: unit(19),
                      height: unit(19),
                    }}
                  >
                    <ArrowUpRightIcon
                      strokeWidth={1.6}
                      className="transition-transform duration-300 ease-out group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                      style={{
                        width: unit(10),
                        height: unit(10),
                      }}
                    />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </RevealWrapper>

        <span
          className="pointer-events-none absolute z-30 block origin-left transition-transform duration-300 ease-out group-hover:scale-x-[1.7]"
          style={{
            left: 0,
            top: unit(19),
            width: "2px",
            height: `calc(
              100% - ${unit(19)} + ${unit(layout.connector)}
            )`,
            backgroundColor: layout.connectorColor,
          }}
        />

        <span
          className="pointer-events-none absolute z-40 block"
          style={{
            left: "1px",
            top: `calc(100% + ${unit(layout.connector)})`,
            width: unit(layout.dotSize),
            height: unit(layout.dotSize),
            transform: "translate(-50%, -50%)",
          }}
        >
          <span className="relative block h-full w-full">
            <span
              className="absolute inset-0 rounded-full opacity-0 transition-all duration-300 ease-out group-hover:scale-[1.85] group-hover:opacity-25"
              style={{
                backgroundColor: layout.connectorColor,
              }}
            />

            <span
              className="relative block h-full w-full rounded-full shadow-[0_0_0_2px_rgba(255,255,255,0.7)] transition-transform duration-300 ease-out group-hover:scale-[1.14]"
              style={{
                backgroundColor: layout.connectorColor,
              }}
            />
          </span>
        </span>
      </div>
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
  const layout = desktopLayouts[id];

  if (!option || !content) {
    return null;
  }

  return (
    <RevealWrapper delay={index * 0.05}>
      <div id={id} className="relative pl-14">
        <span
          className="absolute left-[25px] top-0 h-[calc(100%+40px)] w-[2px]"
          style={{
            backgroundColor: layout.connectorColor,
          }}
        />

        <span
          className="absolute left-[25px] top-[72px] z-20 h-[19px] w-[19px] -translate-x-1/2 rounded-full shadow-[0_0_0_2px_rgba(255,255,255,0.7)]"
          style={{
            backgroundColor: layout.connectorColor,
          }}
        />

        <Link
          href={option.href}
          prefetch={false}
          className="group block"
        >
          <div
            className="relative min-h-[235px] rounded-[20px] bg-[rgba(255,250,241,0.94)] px-5 pb-5 pt-4 text-center transition-[background-color,box-shadow] duration-300 ease-out group-hover:bg-[#FFFAF1] group-hover:shadow-[0_16px_34px_-14px_rgba(42,38,98,0.32)]"
            style={{
              borderTop: `2px solid ${layout.connectorColor}`,
              borderLeft: `2px solid ${layout.connectorColor}`,
            }}
          >
            <div className="relative mx-auto h-[50px] w-[50px] overflow-hidden rounded-full ring-1 ring-black/5">
              <Image
                src="/images/service-consultant.jpg"
                alt="AD Consult consultant"
                fill
                sizes="50px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"
                style={{
                  objectPosition: "50% 22%",
                }}
              />
            </div>

            <h3 className="mt-3 text-[17px] font-medium leading-tight text-[#2A2662]">
              {content.titleLines.join(" ")}
            </h3>

            <p className="mx-auto mt-2 max-w-[340px] text-[14px] leading-[1.45] text-[#6F6D70]">
              {content.descriptionLines.join(" ")}
            </p>

            <div className="mt-4 flex items-center justify-center gap-2 text-[13px] text-[#F27A00]">
              <span>{content.actionLabel}</span>

              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full border border-[#F7941E] transition-colors duration-300 ease-out group-hover:bg-[#F7941E] group-hover:text-white">
                <ArrowUpRightIcon className="h-3 w-3 transition-transform duration-300 ease-out group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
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
            aspectRatio: "1803 / 1240",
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
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            viewBox="0 0 1803 1240"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="serviceRoadGradient"
                x1="150"
                y1="670"
                x2="1540"
                y2="1070"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#2A2662" />
                <stop offset="68%" stopColor="#2A2662" />
                <stop offset="100%" stopColor="#5148C8" />
              </linearGradient>
            </defs>

            <path
              d={ROAD_PATH}
              stroke="url(#serviceRoadGradient)"
              strokeWidth="34"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d={ROAD_PATH}
              stroke="rgba(255,255,255,0.52)"
              strokeWidth="1.35"
              strokeDasharray="7 8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {desktopOrder.map((id, index) => (
            <DesktopServiceCard
              key={id}
              id={id as DesktopServiceId}
              index={index}
            />
          ))}
        </div>

        <div
          aria-hidden="true"
          style={{
            height: unit(110),
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-[760px] px-5 pb-24 pt-14 xl:hidden">
        <RevealWrapper>
          <div className="flex items-start gap-3 text-[#2A2662]">
            <FilesIcon
              strokeWidth={1.4}
              className="mt-[2px] h-[22px] w-[22px] shrink-0"
            />

            <p className="text-[12px] font-medium uppercase leading-5 tracking-[0.13em]">
              Registered Education &amp; Visa Consultants — Sydney
            </p>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={0.15}>
          <h2 className="mt-5 text-[34px] font-bold leading-[1.08] tracking-[-0.8px] text-[#2A2662] sm:text-[40px]">
            One consultant. Every step from enrolment to permanent residency.
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={0.3}>
          <p className="mt-4 text-[16px] leading-7 text-[#737174]">
            AD Consult handles student and skilled visa applications, course
            admissions, RPL qualifications, health cover, visa refusal appeals
            and proof-of-funds guidance — under one roof, so you&apos;re not
            repeating your story to five different providers.
          </p>
        </RevealWrapper>

        <div className="relative mt-12 space-y-10">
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