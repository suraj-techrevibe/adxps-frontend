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

async function getFaqs() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_DOMAIN_API}/faqs/public/CONSULT`,
      { next: { revalidate: 60 } },
    );
    if (!response.ok) return faqs;
    const result = await response.json();
    return Array.isArray(result) && result.length ? result : faqs;
  } catch {
    return faqs;
  }
}

function SpiralIcon() {
  return (
    <svg
      viewBox="0 0 82 82"
      fill="none"
      aria-hidden="true"
      className="h-[40px] w-[40px] shrink-0 sm:h-[46px] sm:w-[46px] md:h-[50px] md:w-[50px] xl:h-[58px] xl:w-[58px]"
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
      className="h-[46px] w-[46px] shrink-0 sm:h-[52px] sm:w-[52px] md:h-[56px] md:w-[56px] xl:h-[66px] xl:w-[66px]"
    >
      <path d="M17 17H83V67H36L17 83V17Z" fill="#000000" />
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

export async function FaqSection() {
  const visibleFaqs = await getFaqs();
  const firstFaqValue = faqs[0]?.id;

  return (
    <section id="faqs" className="relative w-full overflow-hidden bg-[#fef5e6]">
      <div className="mx-auto w-full px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-12 md:px-8 md:pb-24 md:pt-14 lg:px-10 lg:pb-24 lg:pt-16 xl:pb-[105px] xl:pt-[52px]">
        <div className="mx-auto w-full max-w-[1300px]">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8 xl:grid-cols-[815px_418px] xl:gap-[67px]">
            <div className="min-w-0">
              <RevealWrapper>
                <div className="flex items-center gap-3 text-[#29256d] sm:gap-4">
                  <SpiralIcon />

                  <h2 className="min-w-0 text-[24px] font-bold leading-[1.12] tracking-[-0.4px] min-[390px]:text-[26px] sm:text-[30px] sm:leading-none sm:tracking-[-0.5px] md:text-[32px] xl:text-[35px]">
                    Frequently Asked Questions
                  </h2>
                </div>
              </RevealWrapper>

              <RevealWrapper delay={0.12}>
                <div className="mt-7 sm:mt-8 md:mt-9 xl:mt-[38px]">
                  <Accordion
                    type="single"
                    collapsible
                    defaultValue={firstFaqValue}
                    className="flex w-full flex-col gap-3 sm:gap-4 md:gap-5 xl:gap-[32px]"
                  >
                    {visibleFaqs.map((faq) => (
                      <AccordionItem
                        key={faq.id}
                        value={faq.id}
                        className="overflow-hidden rounded-[14px] border-0 bg-white shadow-[0_6px_20px_rgba(42,38,98,0.04)] sm:rounded-[16px]"
                      >
                        <AccordionTrigger className="group min-h-[62px] w-full px-4 py-4 text-left text-[14px] font-normal leading-[1.4] text-[#111111] hover:no-underline min-[390px]:text-[15px] sm:min-h-[68px] sm:px-5 sm:text-[17px] md:min-h-[72px] md:px-6 md:text-[18px] lg:text-[17px] xl:min-h-[74px] xl:px-[32px] xl:py-[18px] xl:text-[22px] [&>svg]:hidden">
                          <span className="min-w-0 pr-3 sm:pr-5 md:pr-6 xl:pr-8">
                            {faq.question}
                          </span>

                          <span className="ml-auto flex h-[24px] w-[24px] shrink-0 items-center justify-center sm:h-[26px] sm:w-[26px]">
                            <span className="relative block h-[20px] w-[20px] sm:h-[22px] sm:w-[22px]">
                              <span className="absolute left-1/2 top-1/2 h-[1.5px] w-[16px] -translate-x-1/2 -translate-y-1/2 bg-[#353535] sm:w-[18px]" />

                              <span className="absolute left-1/2 top-1/2 h-[16px] w-[1.5px] -translate-x-1/2 -translate-y-1/2 bg-[#353535] transition-opacity duration-200 group-data-[state=open]:opacity-0 sm:h-[18px]" />
                            </span>
                          </span>
                        </AccordionTrigger>

                        <AccordionContent className="px-4 pb-5 pt-0 text-[13px] font-normal leading-[1.7] text-[#151515] min-[390px]:text-[14px] sm:px-5 sm:pb-5 sm:text-[15px] sm:leading-[1.8] md:px-6 xl:px-[32px] xl:pb-[22px] xl:text-[16px] xl:leading-[1.9]">
                          <p className="max-w-[660px]">{faq.answer}</p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </RevealWrapper>
            </div>

            <div className="relative lg:min-h-[520px] xl:min-h-[640px]">
              <div className="pointer-events-none absolute left-[-2px] top-[8px] hidden h-[175px] w-[235px] xl:block">
                <OrangeDecoration />
              </div>

              <RevealWrapper
                delay={0.18}
                className="relative z-10 xl:pt-[238px]"
              >
                <aside className="relative mx-auto w-full max-w-[620px] rounded-[22px] bg-white p-5 text-[#111111] shadow-[0_8px_26px_rgba(42,38,98,0.05)] sm:rounded-[26px] sm:p-6 lg:flex lg:min-h-[420px] lg:max-w-none lg:flex-col lg:items-center lg:px-5 lg:pb-5 lg:pt-9 lg:text-center xl:min-h-[450px] xl:max-w-[418px] xl:rounded-[32px] xl:px-[30px] xl:pb-[30px] xl:pt-[55px]">
                  <div className="flex items-start gap-4 sm:gap-5 lg:flex-col lg:items-center lg:gap-0">
                    <MessageIcon />

                    <div className="min-w-0 flex-1 lg:flex lg:flex-col lg:items-center">
                      <h3 className="text-[18px] font-normal leading-[1.2] sm:text-[20px] lg:mt-5 lg:text-[21px] xl:mt-[23px] xl:text-[23px]">
                        Do you have more questions?
                      </h3>

                      <p className="mt-2 max-w-[430px] text-[13px] font-normal leading-[1.65] text-[#171717] sm:mt-3 sm:text-[14px] sm:leading-[1.75] lg:mt-4 lg:max-w-[270px] lg:leading-[1.8] xl:mt-[20px] xl:max-w-[355px] xl:text-[15px] xl:leading-[1.85]">
                        Have questions? Find quick answers to the most common
                        inquiries about our features, services, and how
                        everything works.
                      </p>
                    </div>
                  </div>

                  <Link
                    prefetch={false}
                    href="/contact"
                    className="mt-5 flex h-[52px] w-full items-center justify-center rounded-[12px] bg-[#ff9418] px-5 text-[14px] font-normal text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eb8508] sm:mt-6 sm:h-[56px] sm:text-[15px] lg:mt-auto lg:h-[58px] xl:h-[76px] xl:rounded-none xl:text-[16px]"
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
