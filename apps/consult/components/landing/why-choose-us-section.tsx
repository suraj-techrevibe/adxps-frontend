import React from "react";
import Image from "next/image";
import { CheckIcon } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const whyChooseUsItems = [
  {
    id: "proven-success",
    title: "Proven Success",
    points: ["Beyond Border Immigration", "Worldwide Visa Assistance"],
    imageUrl: "/images/proven-success.jpg",
    backgroundColor: "#F7941E",
    type: "side",
    imageFit: "contain",
    imagePosition: "50% 50%",
    imageScale: 1,
  },
  {
    id: "expert-guidance",
    title: "Proven Success",
    points: ["Beyond Border Immigration", "Worldwide Visa Assistance"],
    imageUrl: "/images/expert-guidance.jpg",
    backgroundColor: "#5E17EB",
    type: "middle",
    imageFit: "cover",
    imagePosition: "50% 67%",
    imageScale: 1,
  },
  {
    id: "trusted-support",
    title: "Proven Success",
    points: ["Beyond Border Immigration", "Worldwide Visa Assistance"],
    imageUrl: "/images/trusted-support.jpg",
    backgroundColor: "#2A2662",
    type: "side",
    imageFit: "cover",
    imagePosition: "50% 50%",
    imageScale: 1,
  },
];

type WhyChooseItem = (typeof whyChooseUsItems)[number];

function CardImage({
  item,
  size,
}: {
  item: WhyChooseItem;
  size: number;
}) {
  return (
    <Image
      src={item.imageUrl}
      alt={item.title}
      fill
      priority
      sizes={`${size}px`}
      className={
        item.imageFit === "contain" ? "object-contain" : "object-cover"
      }
      style={{
        objectPosition: item.imagePosition,
        transform: `scale(${item.imageScale})`,
      }}
    />
  );
}

function DesktopCard({ item }: { item: WhyChooseItem }) {
  const isMiddle = item.type === "middle";

  return (
    <article
      className="relative h-[540px] w-[330px] overflow-hidden rounded-[165px] text-white"
      style={{
        backgroundColor: item.backgroundColor,
      }}
    >
      {isMiddle ? (
        <>
          <div className="relative mx-[4px] mt-[4px] h-[322px] w-[322px] overflow-hidden rounded-full bg-white">
            <CardImage item={item} size={322} />
          </div>

          <div className="px-[15px] pt-[12px] text-center">
            <h3 className="text-[30px] font-semibold leading-[38px] tracking-[-0.5px]">
              {item.title}
            </h3>

            <ul className="mt-[7px] space-y-[3px] text-left">
              {item.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-[8px] whitespace-nowrap text-[20px] font-normal leading-[28px]"
                >
                  <CheckIcon
                    strokeWidth={2}
                    className="mt-[3px] h-[20px] w-[20px] shrink-0"
                  />

                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <>
          <div className="h-[217px] px-[15px] pt-[65px] text-center">
            <h3 className="text-[30px] font-semibold leading-[38px] tracking-[-0.5px]">
              {item.title}
            </h3>

            <ul className="mt-[4px] space-y-[3px] text-left">
              {item.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-[8px] whitespace-nowrap text-[20px] font-normal leading-[28px]"
                >
                  <CheckIcon
                    strokeWidth={2}
                    className="mt-[3px] h-[20px] w-[20px] shrink-0"
                  />

                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-[4px] h-[322px] w-[322px] overflow-hidden rounded-full bg-white">
            <CardImage item={item} size={322} />
          </div>
        </>
      )}
    </article>
  );
}

function MobileCard({ item }: { item: WhyChooseItem }) {
  const isMiddle = item.type === "middle";

  return (
    <article
      className="mx-auto w-full max-w-[330px] overflow-hidden rounded-[999px] text-white"
      style={{
        backgroundColor: item.backgroundColor,
      }}
    >
      {isMiddle && (
        <div className="relative mx-[4px] mt-[4px] aspect-square overflow-hidden rounded-full bg-white">
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            sizes="(max-width: 640px) calc(100vw - 40px), 330px"
            className={
              item.imageFit === "contain"
                ? "object-contain"
                : "object-cover"
            }
            style={{
              objectPosition: item.imagePosition,
              transform: `scale(${item.imageScale})`,
            }}
          />
        </div>
      )}

      <div
        className={`px-4 text-center sm:px-5 ${
          isMiddle
            ? "pb-12 pt-5 sm:pb-16"
            : "pb-7 pt-12 sm:pb-8 sm:pt-16"
        }`}
      >
        <h3 className="text-[24px] font-semibold leading-tight sm:text-[28px]">
          {item.title}
        </h3>

        <ul className="mx-auto mt-3 w-fit max-w-full space-y-1 text-left">
          {item.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-[15px] leading-6 sm:text-[17px] sm:leading-7"
            >
              <CheckIcon
                strokeWidth={2}
                className="mt-1 h-[18px] w-[18px] shrink-0 sm:h-[19px] sm:w-[19px]"
              />

              <span className="min-w-0">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {!isMiddle && (
        <div className="relative mx-[4px] mb-[4px] aspect-square overflow-hidden rounded-full bg-white">
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            sizes="(max-width: 640px) calc(100vw - 40px), 330px"
            className={
              item.imageFit === "contain"
                ? "object-contain"
                : "object-cover"
            }
            style={{
              objectPosition: item.imagePosition,
              transform: `scale(${item.imageScale})`,
            }}
          />
        </div>
      )}
    </article>
  );
}

function DesktopConnector() {
  return (
    <svg
      viewBox="-70 0 1280 900"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-[-70px] top-0 z-0 h-[900px] w-[1280px]"
    >
      <defs>
        <linearGradient
          id="whyChooseUsConnector"
          gradientUnits="userSpaceOnUse"
          x1="-20"
          y1="0"
          x2="1160"
          y2="0"
        >
          <stop offset="0" stopColor="#F7941E" />
          <stop offset="0.35" stopColor="#E8527C" />
          <stop offset="0.7" stopColor="#5E17EB" />
          <stop offset="1" stopColor="#2A2662" />
        </linearGradient>

        <marker
          id="whyChooseUsArrow"
          viewBox="0 0 10 10"
          refX="7"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M0 0 L10 5 L0 10 L2.6 5 Z" fill="#2A2662" />
        </marker>
      </defs>

      <circle cx="-13.5" cy="365" r="5" fill="#F7941E" />

      <path
        d="M -13.5 365
           A 190 190 0 0 0 326.1 530.7
           L 403.9 406.3
           A 190 190 0 0 1 726.1 406.3
           L 803.9 530.7
           A 190 190 0 0 0 1153.2 403.6"
        stroke="url(#whyChooseUsConnector)"
        strokeWidth="3"
        strokeLinecap="round"
        markerEnd="url(#whyChooseUsArrow)"
      />
    </svg>
  );
}

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#FFF4E1_0%,#FFEBC9_100%)]"
    >
      <div className="relative mx-auto hidden h-[900px] w-[1130px] xl:block">
        <DesktopConnector />

        <RevealWrapper className="absolute left-[355px] top-[52px] z-30 w-[420px]">
          <div className="rounded-[16px] border border-[#2A2662] bg-[#FFF4E1] px-7 py-5 text-center">
            <p className="mb-2 text-[14px] font-medium uppercase tracking-[0.18em] text-[#2A2662]">
              Why Choose Us
            </p>

            <h2 className="text-[31px] font-semibold leading-[38px] tracking-[-0.7px] text-[#2A2662]">
              Find Out What Makes Us Different From Others
            </h2>

            <p className="mx-auto mt-3 max-w-[370px] text-[17px] leading-[25px] text-[#6F6F70]">
              We provide personalised education and visa guidance with
              professional support throughout every stage of your journey.
            </p>
          </div>
        </RevealWrapper>

        <RevealWrapper
          delay={0}
          className="absolute left-0 top-[52px] z-10"
        >
          <DesktopCard item={whyChooseUsItems[0]!} />
        </RevealWrapper>

        <RevealWrapper
          delay={0.15}
          className="absolute left-[400px] top-[342px] z-10"
        >
          <DesktopCard item={whyChooseUsItems[1]!} />
        </RevealWrapper>

        <RevealWrapper
          delay={0.3}
          className="absolute left-[800px] top-[52px] z-10"
        >
          <DesktopCard item={whyChooseUsItems[2]!} />
        </RevealWrapper>
      </div>

      <div className="mx-auto w-full max-w-[760px] px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 md:px-8 xl:hidden">
        <RevealWrapper>
          <div className="mx-auto mb-10 w-full max-w-[500px] rounded-[18px] border border-[#2A2662] px-4 py-5 text-center sm:mb-12 sm:px-6 sm:py-6">
            <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[#2A2662] sm:text-sm sm:tracking-[0.16em]">
              Why Choose Us
            </p>

            <h2 className="text-[26px] font-semibold leading-[1.2] text-[#2A2662] sm:text-[30px] sm:leading-tight">
              Find Out What Makes Us Different From Others
            </h2>

            <p className="mt-3 text-[14px] leading-6 text-[#6F6F70] sm:mt-4 sm:text-[16px] sm:leading-7">
              We provide personalised education and visa guidance with
              professional support throughout every stage of your journey.
            </p>
          </div>
        </RevealWrapper>

        <div className="space-y-8 sm:space-y-10">
          {whyChooseUsItems.map((item, index) => (
            <RevealWrapper key={item.id} delay={index * 0.15}>
              <MobileCard item={item} />
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}