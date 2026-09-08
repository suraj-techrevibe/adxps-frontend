import React from "react";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { faqs } from "@/constants/faqs";

function SpiralIcon() {
  return (
    <svg
      viewBox="0 0 82 82"
      fill="none"
      aria-hidden="true"
      className="h-[46px] w-[46px] shrink-0 sm:h-[52px] sm:w-[52px] xl:h-[58px] xl:w-[58px]"
    >
      <path
        d="M66 10C47 3 24 9 14 26C4 43 9 64 25 72C40 80 59 74 67 61C74 49 71 33 61 26C52 19 40 21 34 29C28 37 30 48 37 53C44 58 53 55 56 48C59 42 56 35 51 33C46 31 41 34 40 39C39 43 42 46 46 46"
        stroke="#08C6D7"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="h-[54px] w-[54px] sm:h-[60px] sm:w-[60px] xl:h-[66px] xl:w-[66px]"
    >
      <path
        d="M17 17H83V67H36L17 83V17Z"
        fill="#000000"
      />
    </svg>
  );
}

function OrangeDecoration() {
  return (
    <svg
      viewBox="0 0 310 220"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <path
        d="M71 30C94 21 120 29 145 34C169 39 187 43 202 40C215 36 221 27 232 28C248 30 250 44 246 58C242 70 246 78 260 76C276 74 291 61 301 64C313 69 316 86 308 100C299 115 280 124 268 133C258 140 258 151 268 162C279 174 274 189 259 193C240 198 221 184 203 175C183 165 164 162 150 176C137 189 133 208 117 213C102 218 89 207 89 189C89 173 101 154 94 139C88 126 69 122 55 113C39 103 25 91 28 73C30 55 48 39 71 30Z"
        fill="#FDBB5D"
      />
    </svg>
  );
}

export function FaqSection() {
  const firstFaqValue = faqs[0]?.id;

  return (
    <section
      id="faqs"
      className="relative w-full overflow-hidden bg-[#fef5e6]"
    >
      <div className="mx-auto w-full px-4 pb-20 pt-10 sm:px-6 sm:pb-[90px] sm:pt-[38px] md:px-8 md:pt-[44px] lg:pb-[105px] lg:pt-[48px] xl:pt-[52px]">
        <div className="mx-auto w-full max-w-[1300px]">
          <div className="grid grid-cols-1 gap-10 sm:gap-12 xl:grid-cols-[815px_418px] xl:gap-[67px]">
            <div className="min-w-0">
              <RevealWrapper>
                <div className="flex items-center gap-3 text-[#29256d]">
                  <SpiralIcon />

                  <h2 className="min-w-0 text-[26px] font-bold leading-[1.1] tracking-[-0.4px] sm:text-[30px] sm:leading-none sm:tracking-[-0.5px] xl:text-[35px]">
                    Frequently Asked Questions
                  </h2>
                </div>
              </RevealWrapper>

              <RevealWrapper delay={0.12}>
                <div className="mt-8 sm:mt-[38px]">
                  <Accordion
                    type="single"
                    collapsible
                    defaultValue={firstFaqValue}
                    className="flex w-full flex-col gap-4 sm:gap-5 md:gap-[24px] xl:gap-[32px]"
                  >
                    {faqs.map((faq) => (
                      <AccordionItem
                        key={faq.id}
                        value={faq.id}
                        className="overflow-hidden rounded-[14px] border-0 bg-white sm:rounded-[16px]"
                      >
                        <AccordionTrigger className="group min-h-[68px] w-full px-4 py-4 text-left text-[16px] font-normal leading-[1.35] text-[#111111] hover:no-underline sm:min-h-[72px] sm:px-6 sm:text-[18px] md:min-h-[74px] md:px-[32px] md:py-[18px] md:text-[20px] xl:text-[22px] [&>svg]:hidden">
                          <span className="min-w-0 pr-4 sm:pr-6 md:pr-8">
                            {faq.question}
                          </span>

                          <span className="ml-auto flex h-[25px] w-[25px] shrink-0 items-center justify-center sm:h-[27px] sm:w-[27px]">
                            <span className="relative block h-[22px] w-[22px] sm:h-[24px] sm:w-[24px]">
                              <span className="absolute left-1/2 top-1/2 h-[1.5px] w-[18px] -translate-x-1/2 -translate-y-1/2 bg-[#353535] sm:w-[20px]" />

                              <span className="absolute left-1/2 top-1/2 h-[18px] w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-[#353535] transition-opacity duration-200 group-data-[state=open]:opacity-0 sm:h-[20px]" />
                            </span>
                          </span>
                        </AccordionTrigger>

                        <AccordionContent className="px-4 pb-5 pt-0 text-[14px] font-normal leading-[1.75] text-[#151515] sm:px-6 sm:pb-5 sm:text-[15px] sm:leading-[1.85] md:px-[32px] md:pb-[22px] md:leading-[1.9] xl:text-[16px]">
                          <p className="max-w-[660px]">
                            {faq.answer}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </RevealWrapper>
            </div>

            <div className="relative xl:min-h-[640px]">
              <div className="pointer-events-none absolute left-[-2px] top-[8px] hidden h-[175px] w-[235px] xl:block">
                <OrangeDecoration />
              </div>

              <RevealWrapper
                delay={0.18}
                className="relative z-10 xl:pt-[238px]"
              >
                <aside className="relative mx-auto flex min-h-[390px] w-full max-w-[418px] flex-col items-center rounded-[24px] bg-white px-5 pb-5 pt-10 text-center text-[#111111] sm:min-h-[420px] sm:rounded-[28px] sm:px-7 sm:pb-7 sm:pt-12 xl:min-h-[450px] xl:rounded-[32px] xl:px-[30px] xl:pb-[30px] xl:pt-[55px]">
                  <MessageIcon />

                  <h3 className="mt-5 text-[20px] font-normal leading-[1.2] sm:mt-[23px] sm:text-[22px] xl:text-[23px]">
                    Do you have more questions?
                  </h3>

                  <p className="mx-auto mt-4 max-w-[355px] text-[13px] font-normal leading-[1.75] text-[#171717] sm:mt-[20px] sm:text-[14px] sm:leading-[1.85] xl:text-[15px]">
                    Have questions? Find quick answers to the most common
                    inquiries about our features, services, and how everything
                    works.
                  </p>

                  <Link
                    prefetch={false}
                    href="/contact"
                    className="mt-8 flex h-[60px] w-full items-center justify-center bg-[#ff9418] px-5 text-[15px] font-normal text-white transition-colors duration-300 hover:bg-[#eb8508] sm:mt-auto sm:h-[68px] sm:text-[16px] xl:h-[76px]"
                  >
                    Send Direct Mail
                  </Link>
                </aside>
              </RevealWrapper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}