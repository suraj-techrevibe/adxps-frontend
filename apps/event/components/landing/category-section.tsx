import React from "react";
import Link from "next/link";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { categories } from "@/constants/categories";

export function CategorySection() {
  return (
    <section
      id="categories"
      className="py-12 max-w-[80rem] mx-auto border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-4">
        <div className="space-y-1">
          <RevealWrapper>
            <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
              Explore by Category
            </h2>
          </RevealWrapper>
          <RevealWrapper>
            <p className="text-muted-foreground">
              Looking for something exciting to do? Find events that match your
              interests and discover new experiences.
            </p>
          </RevealWrapper>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
        {categories.map((category) => {
          const IconComponent = category.icon;

          return (
            <RevealWrapper
              key={category.value}
              className="rounded-xl p-4 sm:p-6 cursor-pointer border"
            >
              <Link
                prefetch={false}
                href={`/search?category=${category.value}`}
              >
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4 bg-primary">
                  <IconComponent className="h-6 w-6 text-white" />
                </div>

                <h3 className="text-lg font-semibold mb-2">{category.label}</h3>
              </Link>
            </RevealWrapper>
          );
        })}
      </div>
    </section>
  );
}
