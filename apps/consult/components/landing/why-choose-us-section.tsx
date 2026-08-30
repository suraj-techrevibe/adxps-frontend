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
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNNFVUoeGGuRJ2F1rPgak79hdq8CYnljmcbx3p",
    backgroundColor: "bg-[#ff9418]",
    desktopOffset: "lg:mt-12",
    imageFirst: false,

    // Normal centre position for the left image
    imagePosition: "50% 50%",
  },
  {
    id: "expert-guidance",
    title: "Proven Success",
    points: [
      "Beyond Border Immigration",
      "Worldwide Visa Assistance",
    ],
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNedUuKBJZXQDdt2ifGUyj0MgY3OKR5PxaTS9b",
    backgroundColor: "bg-[#6418f3]",
    desktopOffset: "lg:mt-56",
    imageFirst: true,

    // Important:
    // keeps the person's full head visible in the circular frame
    imagePosition: "50% 15%",
  },
  {
    id: "trusted-support",
    title: "Proven Success",
    points: [
      "Beyond Border Immigration",
      "Worldwide Visa Assistance",
    ],
    imageUrl:
      "https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN9rTRlHyW2CoNT5yhv0gxuf4bJkHSnsVOAdpt",
    backgroundColor: "bg-[#2b2768]",
    desktopOffset: "lg:mt-12",
    imageFirst: false,

    // Normal centre position for the right image
    imagePosition: "50% 50%",
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#8377ee_0%,#aca4ed_48%,#fff7e9_100%)]"
    >
      <div className="relative mx-auto w-full max-w-[96rem] px-6 pb-20 pt-16 md:px-10 md:pb-24 md:pt-20 xl:px-14">
        {/* Section Heading */}
        <RevealWrapper>
          <div className="relative z-20 mx-auto max-w-[540px] rounded-[22px] border border-[#2b2768]/70 bg-white/5 px-6 py-6 text-center backdrop-blur-[2px] md:px-10 md:py-7">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-[#2b2768] md:text-base">
              Why Choose Us
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#2b2768] sm:text-4xl md:text-[42px]">
              Find Out What Makes Us Different From Others
            </h2>

            <p className="mx-auto mt-4 max-w-[470px] text-base leading-7 text-[#74716d] md:text-lg">
              We provide personalised education and visa guidance with
              professional support throughout every stage of your journey.
            </p>
          </div>
        </RevealWrapper>

        {/* Desktop Decorative Curves */}
        <svg
          className="pointer-events-none absolute left-[7%] top-[43%] hidden h-[430px] w-[86%] lg:block"
          viewBox="0 0 1300 430"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 210 C10 340, 150 380, 285 330 C370 300, 420 170, 525 170 C645 170, 670 340, 805 350 C930 360, 970 180, 1085 190 C1170 195, 1220 290, 1300 315"
            stroke="#2b2768"
            strokeWidth="2"
          />

          <path
            d="M0 210 C10 340, 150 380, 285 330"
            stroke="#ff9418"
            strokeWidth="2"
          />

          <path
            d="M520 170 C645 170, 670 340, 805 350"
            stroke="#6418f3"
            strokeWidth="2"
          />

          <path
            d="M1085 190 C1170 195, 1220 290, 1300 315"
            stroke="#2b2768"
            strokeWidth="2"
          />

          <circle cx="0" cy="210" r="5" fill="#ff9418" />
          <circle cx="1300" cy="315" r="5" fill="#2b2768" />
        </svg>

        {/* Feature Cards */}
        <div className="relative z-10 mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-3 lg:-mt-4 lg:gap-12">
          {whyChooseUsItems.map((item, index) => (
            <RevealWrapper
              key={item.id}
              delay={index * 0.15}
              className={item.desktopOffset}
            >
              <article
                className={`mx-auto flex w-full max-w-[350px] flex-col overflow-hidden rounded-[170px] text-white shadow-xl ${item.backgroundColor}`}
              >
                {item.imageFirst ? (
                  <>
                    {/* Middle Card Image */}
                    <div className="relative mx-2 mt-2 aspect-square overflow-hidden rounded-full bg-white">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        quality={100}
                        sizes="(max-width: 768px) 90vw, 350px"
                        className="object-cover"
                        style={{
                          objectPosition: item.imagePosition,
                        }}
                      />
                    </div>

                    {/* Middle Card Text */}
                    <div className="px-8 pb-14 pt-7 text-center sm:px-10">
                      <h3 className="text-2xl font-bold md:text-3xl">
                        {item.title}
                      </h3>

                      <ul className="mt-4 space-y-2 text-left">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-base leading-6 md:text-lg"
                          >
                            <CheckIcon className="mt-1 h-5 w-5 shrink-0" />

                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Side Card Text */}
                    <div className="px-8 pb-6 pt-16 text-center sm:px-10">
                      <h3 className="text-2xl font-bold md:text-3xl">
                        {item.title}
                      </h3>

                      <ul className="mt-4 space-y-2 text-left">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-base leading-6 md:text-lg"
                          >
                            <CheckIcon className="mt-1 h-5 w-5 shrink-0" />

                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Side Card Image */}
                    <div className="relative mx-2 mb-2 aspect-square overflow-hidden rounded-full bg-white">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        quality={100}
                        sizes="(max-width: 768px) 90vw, 350px"
                        className="object-cover"
                        style={{
                          objectPosition: item.imagePosition,
                        }}
                      />
                    </div>
                  </>
                )}
              </article>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}