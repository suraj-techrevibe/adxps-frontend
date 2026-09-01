import React from "react";
import { IdCard } from "lucide-react";

interface WhyItMattersBannerProps {
  eyebrow?: string;
  title?: string;
  paragraphs?: string[];
}

export function WhyItMattersBanner({
  eyebrow = "WHY IT MATTERS",
  title = "What Is RPL and How Do We Use It To Help You",
  paragraphs = [
    "RPL stands for Recognition of Prior Learning, which is an assessment process that uses your already existing skills, knowledge and experience to achieve a formal qualification or units of competency in place of study.",
    "RPL is a method of assessment that makes formal qualifications more accessible to people already in the workforce, building their careers.",
  ],
}: WhyItMattersBannerProps) {
  return (
    <section className="w-full px-6 py-10 md:px-16">
      <div className="relative mx-auto max-w-[80rem] overflow-hidden rounded-[32px] bg-[#7d7d86]">
        {/* decorative wave lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full text-[#241a5e]/20"
          preserveAspectRatio="none"
          viewBox="0 0 1440 420"
          fill="none"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <path
              key={i}
              d={`M0 ${60 + i * 24} C 220 ${20 + i * 18}, 480 ${120 + i * 14}, 760 ${50 + i * 20} C 1040 ${-10 + i * 22}, 1220 ${140 + i * 10}, 1440 ${70 + i * 16}`}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}
        </svg>

        {/* content */}
        <div className="relative flex flex-col items-center px-8 py-16 text-center md:px-16">
          <div className="mb-4 flex items-center justify-center gap-2">
            <IdCard className="size-5 text-[#241a5e]" strokeWidth={2} />
            <span className="text-sm font-bold tracking-[0.18em] text-[#241a5e]">
              {eyebrow}
            </span>
          </div>

          <h2 className="max-w-4xl text-3xl font-extrabold leading-tight text-[#241a5e] md:text-[42px]">
            {title}
          </h2>

          <div className="mt-6 flex max-w-4xl flex-col gap-5">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-lg leading-relaxed text-white md:text-xl"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
