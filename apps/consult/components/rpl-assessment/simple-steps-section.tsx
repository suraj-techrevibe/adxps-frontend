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
    <section className="w-full">
      <div className="mx-auto max-w-[80rem] px-6 pb-16 pt-8 md:pb-20 md:pt-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[0.95fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Image
                src="/images/rpl-simple-steps-icon.png"
                alt=""
                width={20}
                height={20}
                className="size-5 object-contain"
              />

              <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
                SIMPLE STEPS
              </span>
            </div>

            <h2 className="text-4xl font-extrabold text-[#241a5e] md:text-[42px]">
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
                <h3 className="text-2xl font-extrabold leading-tight text-[#241a5e] md:text-[28px]">
                  You&apos;re Just 60 Seconds Away from Transforming Your Life
                </h3>

                <div className="relative mt-6 aspect-square w-full overflow-hidden rounded-xl">
                  <Image
                    src={promoImageSrc}
                    alt="Assessment paperwork"
                    fill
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
                  className={`relative grid grid-cols-[70px_minmax(0,1fr)] items-start gap-x-10 ${
                    index === rplSteps.length - 1
                      ? "pb-0"
                      : "pb-16 md:pb-20"
                  }`}
                >
                  <div className="relative z-10 flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,_#3d3391,_#221a5e_70%)] text-3xl font-bold leading-none text-white shadow-md">
                    {step.number}
                  </div>

                  <div className="min-w-0 self-start text-left">
                    <h3 className="text-xl font-bold leading-[1.2] text-[#241a5e]">
                      {step.title}
                    </h3>

                    <p className="mt-3 max-w-[520px] text-base leading-7 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}