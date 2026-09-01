import React from "react";
import { IdCard } from "lucide-react";

import { visaCategoryItems } from "@/constants/visa-refusal";

export function VisaCategoriesSection() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[80rem] px-6 py-16 md:py-20">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard className="size-5 text-[#2c1f6b]" strokeWidth={2} />
            <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
              VISA CATEGORIES
            </span>
          </div>

          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-[#241a5e] md:text-5xl">
            Our Lawyers Are Experts in These Areas
          </h2>
        </div>

        {/* Grid */}
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
          {visaCategoryItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-3xl bg-white p-8 shadow-[0_10px_35px_-10px_rgba(36,26,94,0.2)]"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${item.iconGradient} shadow-sm`}
                >
                  <Icon className="size-8 text-white" strokeWidth={2} />
                </div>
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
