import React from "react";
import Image from "next/image";
import { CheckIcon } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const whyChooseUsItems = [
  {
    id: "proven-success",
    title: "Proven Success",
    points: [
      "Beyond Border Immigration",
      "Worldwide Visa Assistance",
    ],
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
    points: [
      "Beyond Border Immigration",
      "Worldwide Visa Assistance",
    ],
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
    points: [
      "Beyond Border Immigration",
      "Worldwide Visa Assistance",
    ],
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
      className="mx-auto w-full max-w-[330px] overflow-hidden rounded-[165px] text-white"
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
            sizes="(max-width: 640px) 92vw, 330px"
            className={
              item.imageFit === "contain"
                ? "object-contain"
                : "object-cover"
            }
            style={{
              objectPosition: item.imagePosition,
            }}
          />
        </div>
      )}

      <div
        className={`px-5 text-center ${isMiddle ? "pb-16 pt-5" : "pb-8 pt-16"
          }`}
      >
        <h3 className="text-[28px] font-semibold leading-tight">
          {item.title}
        </h3>

        <ul className="mx-auto mt-3 w-fit space-y-1 text-left">
          {item.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2 text-[17px] leading-7"
            >
              <CheckIcon
                strokeWidth={2}
                className="mt-1 h-[19px] w-[19px] shrink-0"
              />

              <span>{point}</span>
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
            sizes="(max-width: 640px) 92vw, 330px"
            className={
              item.imageFit === "contain"
                ? "object-contain"
                : "object-cover"
            }
            style={{
              objectPosition: item.imagePosition,
            }}
          />
        </div>
      )}
    </article>
  );
}

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#FFF4E1_0%,#FFEBC9_100%)]"
    >
      <div className="relative mx-auto hidden h-[900px] w-[1130px] xl:block">
        <RevealWrapper className="absolute left-[355px] top-[52px] z-30 w-[420px]">
          <div className="rounded-[16px] border border-[#2A2662] px-7 py-5 text-center">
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

        <div className="pointer-events-none absolute left-[-107px] top-[295px] z-0 h-[390px] w-[1270px]">
          <Image
            src="/images/why-choose-arrow.svg"
            alt=""
            fill
            sizes="1270px"
            className="object-fill"
          />
        </div>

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

      <div className="mx-auto w-full max-w-[700px] px-5 pb-16 pt-16 xl:hidden">
        <RevealWrapper>
          <div className="mx-auto mb-12 max-w-[500px] rounded-[18px] border border-[#2A2662] px-6 py-6 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.16em] text-[#2A2662]">
              Why Choose Us
            </p>

            <h2 className="text-[30px] font-semibold leading-tight text-[#2A2662]">
              Find Out What Makes Us Different From Others
            </h2>

            <p className="mt-4 text-[16px] leading-7 text-[#6F6F70]">
              We provide personalised education and visa guidance with
              professional support throughout every stage of your journey.
            </p>
          </div>
        </RevealWrapper>

        <div className="space-y-10">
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