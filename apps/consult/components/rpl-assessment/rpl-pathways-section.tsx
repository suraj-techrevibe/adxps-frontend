import React from "react";
import Link from "next/link";
import { IdCard, CornerLeftDown, ArrowRight } from "lucide-react";

import { rplPathways } from "@/constants/rpl";

export function RplPathwaysSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[80rem] px-6 py-16 md:py-20">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard className="size-5 text-[#2c1f6b]" strokeWidth={2} />
            <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
              COMMON PATHWAYS
            </span>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#241a5e] md:text-5xl">
            We Provide RPL Service For a Range of Industries
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We give you the best opportunities to take your experiences and
            prior learning and turn them into a nationally-recognised
            qualification through the Recognition of Prior Learning (RPL).
          </p>
        </div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {rplPathways.map((item) => (
            <div key={item.id}>
              <div className="mb-4 flex items-center gap-3">
                <CornerLeftDown
                  className="size-7 shrink-0 text-[#241a5e]"
                  strokeWidth={2}
                />
                <h3 className="text-xl font-extrabold text-[#241a5e]">
                  {item.title}
                </h3>
              </div>

              <div className="rounded-2xl bg-[#f2f1ec] p-6 shadow-sm">
                <p className="leading-relaxed text-[#5b5a63]">
                  {item.description}
                </p>
                <Link
                  href={item.ctaHref}
                  className="mt-4 inline-flex items-center gap-1.5 font-bold text-[#ee8a26] hover:underline"
                >
                  {item.ctaLabel}
                  <ArrowRight className="size-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
