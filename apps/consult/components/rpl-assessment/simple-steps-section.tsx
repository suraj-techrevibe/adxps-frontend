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
          {/* Left column */}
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

            {/* Promo card */}
            <div className="relative mt-10 max-w-md">
              {/* stacked shadow card behind */}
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

          {/* Right column — vertical timeline */}
          <div className="relative grid grid-cols-[auto_1fr] gap-x-8">
            {/* connecting line */}
            <div className="absolute left-[35px] top-[35px] bottom-[35px] w-px bg-[#c9c6da]" />

            {rplSteps.map((step) => (
              <React.Fragment key={step.id}>
                <div className="relative z-10 flex h-[70px] w-[70px] items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_30%,_#3d3391,_#221a5e_70%)] text-3xl font-bold text-white shadow-md">
                  {step.number}
                </div>
                <div className="flex flex-col justify-center py-10 text-center">
                  <h3 className="text-xl font-bold text-[#241a5e]">
                    {step.title}
                  </h3>
                  <p className="mx-auto mt-1 max-w-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}