import React from "react";

import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { eventCategories } from "@/constants/event/event-categories";
import Link from "next/link";

export function EventCategorySection() {
  return (
    <section
      id="categories"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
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
        {eventCategories.map((category) => {
          const IconComponent = category.icon;

          return (
            <RevealWrapper
              key={category.value}
              className="rounded-xl p-4 sm:p-6 cursor-pointer border"
            >
              <Link
                prefetch={false}
                href={`/events/search?category=${category.value}`}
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
