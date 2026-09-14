import React from "react";
import Image from "next/image";

import { visaCategoryItems } from "@/constants/visa-refusal";

const categoryIcons: Record<string, string> = {
  "Visa Refusal": "/images/visa-refusal-category-icon.svg",
  "Visa Cancellation": "/images/visa-cancellation-category-icon.svg",
  "ART Review": "/images/art-review-category-icon.svg",
  "Judicial Review And Court Appeals":
    "/images/judicial-review-category-icon.svg",
};

export function VisaCategoriesSection() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[80rem] px-6 pb-16 pt-6 md:pb-20 md:pt-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="size-5 object-contain"
            />

            <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
              VISA CATEGORIES
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#241a5e] md:text-5xl">
            Our Lawyers Are Experts in These Areas
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
          {visaCategoryItems.map((item) => {
            const iconSrc = categoryIcons[item.title];

            return (
              <div
                key={item.id}
                className="rounded-3xl bg-white p-8 shadow-[0_10px_35px_-10px_rgba(36,26,94,0.2)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-[0_18px_42px_-10px_rgba(36,26,94,0.25)]"
              >
                {iconSrc && (
                  <div className="mb-6">
                    <Image
                      src={iconSrc}
                      alt=""
                      width={80}
                      height={80}
                      className="h-20 w-20 object-contain"
                    />
                  </div>
                )}

                <h3 className="text-2xl font-extrabold leading-snug text-[#241a5e]">
                  {item.title}
                </h3>

                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}