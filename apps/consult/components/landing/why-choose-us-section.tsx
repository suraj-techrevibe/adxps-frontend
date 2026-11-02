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

function MobileCard({
  item,
  index,
}: {
  item: WhyChooseItem;
  index: number;
}) {
  const imageFirst = index % 2 === 0;

  return (
    <article
      className="relative overflow-hidden rounded-[28px] px-4 py-4 text-white shadow-[0_12px_28px_rgba(42,38,98,0.10)]"
      style={{
        backgroundColor: item.backgroundColor,
      }}
    >
      <div
        className={`flex items-center gap-4 ${
          imageFirst ? "flex-row" : "flex-row-reverse"
        }`}
      >
        <div className="relative h-[108px] w-[108px] shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-white/30 min-[390px]:h-[118px] min-[390px]:w-[118px]">
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            sizes="118px"
            className={
              item.imageFit === "contain" ? "object-contain" : "object-cover"
            }
            style={{
              objectPosition: item.imagePosition,
              transform: `scale(${item.imageScale})`,
            }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-[20px] font-semibold leading-tight min-[390px]:text-[21px]">
            {item.title}
          </h3>

          <ul className="mt-3 space-y-2">
            {item.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-[13px] leading-[1.45] min-[390px]:text-[14px]"
              >
                <CheckIcon
                  strokeWidth={2}
                  className="mt-[2px] h-[16px] w-[16px] shrink-0"
                />

                <span className="min-w-0">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function TabletCard({ item }: { item: WhyChooseItem }) {
  return (
    <article
      className="group flex min-h-[390px] min-w-0 flex-col overflow-hidden rounded-[38px] text-white shadow-[0_14px_32px_rgba(42,38,98,0.10)] transition-transform duration-300 ease-out hover:-translate-y-1.5"
      style={{
        backgroundColor: item.backgroundColor,
      }}
    >
      <div className="px-4 pt-4">
        <div className="relative mx-auto aspect-square w-full max-w-[210px] overflow-hidden rounded-full bg-white ring-2 ring-white/25 lg:max-w-[235px]">
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            sizes="(max-width: 1024px) 28vw, 235px"
            className={
              item.imageFit === "contain" ? "object-contain" : "object-cover"
            }
            style={{
              objectPosition: item.imagePosition,
              transform: `scale(${item.imageScale})`,
            }}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-6 pt-5 text-center lg:px-5">
        <h3 className="text-[21px] font-semibold leading-tight lg:text-[24px]">
          {item.title}
        </h3>

        <ul className="mx-auto mt-4 w-full max-w-[220px] space-y-2 text-left">
          {item.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-[13px] leading-[1.45] lg:text-[14px]"
            >
              <CheckIcon
                strokeWidth={2}
                className="mt-[2px] h-[16px] w-[16px] shrink-0 lg:h-[17px] lg:w-[17px]"
              />

              <span className="min-w-0">{point}</span>
            </li>
          ))}
        </ul>
      </div>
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

      <div className="mx-auto w-full px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 md:px-8 md:pb-20 md:pt-20 xl:hidden">
        <RevealWrapper>
          <div className="mx-auto mb-8 w-full max-w-[520px] rounded-[18px] border border-[#2A2662] bg-[#FFF4E1]/40 px-4 py-5 text-center sm:mb-10 sm:px-6 sm:py-6 md:mb-12 md:max-w-[650px] md:px-8 md:py-7">
            <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.14em] text-[#2A2662] sm:text-sm sm:tracking-[0.16em]">
              Why Choose Us
            </p>

            <h2 className="text-[26px] font-semibold leading-[1.2] tracking-[-0.4px] text-[#2A2662] sm:text-[30px] md:text-[34px] md:leading-[1.15]">
              Find Out What Makes Us Different From Others
            </h2>

            <p className="mx-auto mt-3 max-w-[560px] text-[14px] leading-6 text-[#6F6F70] sm:mt-4 sm:text-[16px] sm:leading-7 md:text-[17px]">
              We provide personalised education and visa guidance with
              professional support throughout every stage of your journey.
            </p>
          </div>
        </RevealWrapper>

        <div className="mx-auto max-w-[520px] space-y-4 md:hidden">
          {whyChooseUsItems.map((item, index) => (
            <RevealWrapper key={item.id} delay={index * 0.12}>
              <MobileCard item={item} index={index} />
            </RevealWrapper>
          ))}
        </div>

        <div className="mx-auto hidden w-full max-w-[1050px] grid-cols-3 gap-4 md:grid lg:gap-6">
          {whyChooseUsItems.map((item, index) => (
            <RevealWrapper key={item.id} delay={index * 0.12}>
              <TabletCard item={item} />
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}