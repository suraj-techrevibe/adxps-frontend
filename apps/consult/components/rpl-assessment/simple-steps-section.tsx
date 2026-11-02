import React from "react";
import Image from "next/image";

import { rplSteps } from "@/constants/rpl";

interface SimpleStepsSectionProps {
  promoImageSrc?: string;
}

export function SimpleStepsSection({
  promoImageSrc = "/images/rpl-assessment-photo.png",
}: SimpleStepsSectionProps) {
  return (
    <section className="relative z-20 w-full bg-background">
      <div className="relative z-20 mx-auto w-full max-w-[80rem] px-3 pb-12 pt-8 min-[390px]:px-4 sm:px-6 sm:pb-16 sm:pt-10 md:px-8 md:pb-20 lg:px-10 xl:-mt-[35px] xl:px-6 xl:pt-0">
        <div className="xl:hidden">
          <div className="mx-auto max-w-[900px]">
            <div className="mb-3 flex items-center gap-2 sm:mb-4">
              <Image
                src="/images/rpl-simple-steps-icon.png"
                alt=""
                width={20}
                height={20}
                className="h-[18px] w-[18px] object-contain sm:h-5 sm:w-5"
              />

              <span className="text-[11px] font-bold tracking-[0.15em] text-[#2c1f6b] min-[390px]:text-[12px] sm:text-sm sm:tracking-[0.18em]">
                SIMPLE STEPS
              </span>
            </div>

            <h2 className="text-[29px] font-extrabold leading-[1.12] tracking-tight text-[#241a5e] min-[390px]:text-[32px] sm:text-[36px] md:text-[40px] lg:text-[42px]">
              4 Simple Steps to Success
            </h2>

            <p className="mt-4 max-w-[820px] text-[14px] leading-6 text-muted-foreground min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[17px] lg:text-[18px] lg:leading-relaxed">
              Getting the recognition you deserve has never been easier.
              Through the Recognition of Prior Learning (RPL) process, your
              extensive skills, knowledge, and career experience can earn you
              the qualifications you rightfully deserve, without taking time
              off work.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-[0.82fr_1.18fr] md:items-start md:gap-6 lg:gap-8">
            <div className="relative mx-auto w-full max-w-[520px] md:max-w-none">
              <div className="absolute -bottom-2.5 -right-2.5 h-full w-full rounded-[18px] bg-[#241a5e]/20 min-[390px]:-bottom-3 min-[390px]:-right-3 sm:rounded-[20px]" />

              <div className="relative rounded-[18px] bg-[#faf1de] p-5 shadow-lg min-[390px]:p-6 sm:rounded-[20px] sm:p-7 md:p-6 lg:p-7">
                <h3 className="text-[21px] font-extrabold leading-[1.2] text-[#241a5e] min-[390px]:text-[23px] sm:text-[26px] md:text-[22px] lg:text-[26px]">
                  You&apos;re Just 60 Seconds Away from Transforming Your Life
                </h3>

                <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden rounded-[12px] sm:mt-6 md:aspect-square">
                  <Image
                    src={promoImageSrc}
                    alt="Assessment paperwork"
                    fill
                    sizes="(max-width: 767px) 90vw, (max-width: 1279px) 38vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:gap-5 md:gap-4 lg:gap-5">
              {rplSteps.map((step) => (
                <article
                  key={step.id}
                  className="group relative flex min-h-[205px] flex-col overflow-hidden rounded-[18px] border border-[#e7e3f3] bg-white p-4 shadow-[0_8px_24px_rgba(36,26,94,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#ff9418]/35 hover:shadow-[0_16px_34px_rgba(36,26,94,0.15)] min-[390px]:min-h-[215px] min-[390px]:p-5 sm:min-h-[230px] sm:rounded-[20px] sm:p-6 md:min-h-[225px] md:p-4 lg:min-h-[235px] lg:p-5"
                >
                  <div className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full bg-[#ff9418]/0 blur-2xl transition-all duration-300 group-hover:bg-[#ff9418]/10" />

                  <div className="flex items-start justify-between gap-3">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-[#ff9418]/0 transition-all duration-300 group-hover:scale-[1.35] group-hover:bg-[#ff9418]/15 group-hover:blur-[6px]" />

                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,_#3d3391,_#221a5e_70%)] text-[17px] font-bold leading-none text-white shadow-md ring-0 ring-[#ff9418]/20 transition-all duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110 group-hover:ring-4 group-hover:shadow-[0_10px_25px_rgba(255,148,24,0.3)] min-[390px]:h-12 min-[390px]:w-12 min-[390px]:text-[18px] sm:h-[54px] sm:w-[54px] sm:text-xl">
                        {step.number}
                      </div>
                    </div>

                    <span className="mt-2 block h-[4px] w-8 rounded-full bg-[#ff9418]/65 transition-all duration-300 group-hover:w-12 group-hover:bg-[#ff9418]" />
                  </div>

                  <h3 className="mt-4 text-[15px] font-bold leading-[1.25] text-[#241a5e] transition-colors duration-300 group-hover:text-[#d97808] min-[390px]:text-[16px] sm:mt-5 sm:text-[18px] md:text-[16px] lg:text-[18px]">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-[10.5px] leading-[1.6] text-muted-foreground transition-colors duration-300 group-hover:text-[#5f5a6e] min-[390px]:text-[11px] sm:mt-3 sm:text-[13px] sm:leading-6 md:text-[11.5px] lg:text-[13px]">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-30 hidden xl:block">
          <div className="mb-10 flex justify-center">
            <div className="flex items-center gap-2">
              <Image
                src="/images/rpl-simple-steps-icon.png"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />

              <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
                SIMPLE STEPS
              </span>
            </div>
          </div>

          <div className="grid grid-cols-[0.95fr_1fr] items-start gap-16">
            <div>
              <h2 className="text-[42px] font-extrabold leading-[1.08] text-[#241a5e]">
                4 Simple Steps to Success
              </h2>

              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Getting the recognition you deserve has never been easier.
                Through the Recognition of Prior Learning (RPL) process, your
                extensive skills, knowledge, and career experience can earn you
                the qualifications you rightfully deserve, without taking time
                off work.
              </p>

              <div className="relative mt-10 max-w-md">
                <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl bg-[#241a5e]/20" />

                <div className="relative rounded-2xl bg-[#faf1de] p-8 shadow-lg">
                  <h3 className="text-[28px] font-extrabold leading-tight text-[#241a5e]">
                    You&apos;re Just 60 Seconds Away from Transforming Your Life
                  </h3>

                  <div className="relative mt-6 aspect-square w-full overflow-hidden rounded-xl">
                    <Image
                      src={promoImageSrc}
                      alt="Assessment paperwork"
                      fill
                      sizes="420px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute bottom-[35px] left-[35px] top-[35px] w-px -translate-x-1/2 bg-[#c9c6da]" />

              <div className="relative">
                {rplSteps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`group relative grid cursor-default grid-cols-[70px_minmax(0,1fr)] items-start gap-x-10 ${
                      index === rplSteps.length - 1 ? "pb-0" : "pb-20"
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="absolute inset-0 rounded-full bg-[#ff9418]/0 transition-all duration-300 ease-out group-hover:scale-[1.45] group-hover:bg-[#ff9418]/15 group-hover:blur-[9px]" />

                      <div className="relative flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,_#3d3391,_#221a5e_70%)] text-3xl font-bold leading-none text-white shadow-md ring-0 ring-[#ff9418]/20 transition-all duration-300 ease-out group-hover:-rotate-3 group-hover:scale-110 group-hover:ring-[5px] group-hover:shadow-[0_12px_30px_rgba(255,148,24,0.32)]">
                        {step.number}
                      </div>
                    </div>

                    <div className="-m-4 min-w-0 self-start rounded-[18px] p-4 text-left transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:bg-white/45 group-hover:shadow-[0_10px_30px_rgba(36,26,94,0.06)]">
                      <h3 className="text-xl font-bold leading-[1.2] text-[#241a5e] transition-colors duration-300 group-hover:text-[#d97808]">
                        {step.title}
                      </h3>

                      <span className="mt-2 block h-[3px] w-0 rounded-full bg-[#ff9418] transition-all duration-300 group-hover:w-12" />

                      <p className="mt-3 max-w-[520px] text-base leading-7 text-muted-foreground transition-colors duration-300 group-hover:text-[#5f5a6e]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}