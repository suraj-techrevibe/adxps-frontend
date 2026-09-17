import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { rplPathways } from "@/constants/rpl";

export function RplPathwaysSection() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[80rem] px-6 pb-0 pt-8 md:pt-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="size-5 object-contain"
            />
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

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {rplPathways.map((item) => (
            <div key={item.id}>
              <div className="mb-4 flex items-center gap-3">
                <Image
                  src="/images/rpl-pathway-arrow-icon.png"
                  alt=""
                  width={28}
                  height={28}
                  className="size-7 shrink-0 object-contain"
                />
                <h3 className="text-xl font-extrabold text-[#241a5e]">
                  {item.title}
                </h3>
              </div>

              <div className="group rounded-2xl bg-[#f2f1ec] p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_18px_40px_rgba(36,26,94,0.12)]">
                <p className="leading-relaxed text-[#5b5a63]">
                  {item.description}
                </p>

                <Link
                  href={item.ctaHref}
                  className="mt-4 inline-flex items-center gap-1.5 font-bold text-[#ee8a26] transition-all duration-300 hover:underline"
                >
                  {item.ctaLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={2.5}
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="-mb-5 mt-2 flex justify-center md:-mb-7 md:mt-3 lg:-mt-5">
          <Image
            src="/images/rpl-pathways-down-arrow.png"
            alt=""
            width={494}
            height={1342}
            className="h-[190px] w-auto object-contain md:h-[210px] lg:h-[236px]"
          />
        </div>
      </div>
    </section>
  );
}