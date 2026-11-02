import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { categories } from "@/constants/categories";

const TINTS = [
  "bg-orange-100 text-orange-500",
  "bg-rose-100 text-rose-500",
  "bg-indigo-100 text-indigo-500",
  "bg-sky-100 text-sky-600",
  "bg-amber-100 text-amber-600",
];

export function CategorySection() {
  return (
    <section id="categories" className="w-full bg-muted/60">
      <div className="mx-auto grid w-full max-w-[80rem] gap-8 px-6 py-14 lg:grid-cols-[220px_1fr] lg:gap-10">
        <RevealWrapper className="flex flex-col gap-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
            Explore by Category
          </p>
          <h2 className="font-serif text-4xl font-medium leading-tight text-foreground">
            Find Your Perfect Event
          </h2>
          <ArrowRight className="size-5 text-primary" />
        </RevealWrapper>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category, i) => {
            const IconComponent = category.icon;

            return (
              <RevealWrapper key={category.value} className="h-full">
                <Link
                  prefetch={false}
                  href={`/search?category=${category.value}`}
                  className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border/60 bg-white p-5 text-center shadow-[0_2px_12px_rgba(20,22,43,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(20,22,43,0.10)]"
                >
                  <span
                    className={`flex size-12 items-center justify-center rounded-full ${TINTS[i % TINTS.length]}`}
                  >
                    <IconComponent className="size-5" />
                  </span>
                  <h3 className="text-sm font-semibold text-foreground">
                    {category.label}
                  </h3>
                </Link>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}