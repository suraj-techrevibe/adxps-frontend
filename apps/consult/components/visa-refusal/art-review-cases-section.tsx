import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { artReviewCases } from "@/constants/visa-refusal";

const cardAccents = [
  {
    border: "#F28C28",
    text: "#A84D00",
    gradient: "#F4A24A",
  },
  {
    border: "#2FAE5B",
    text: "#166534",
    gradient: "#58CD7C",
  },
  {
    border: "#B33445",
    text: "#8F2430",
    gradient: "#E56A78",
  },
  {
    border: "#3778D6",
    text: "#2455A4",
    gradient: "#6BA4EF",
  },
  {
    border: "#7257D9",
    text: "#4935A4",
    gradient: "#9682F1",
  },
  {
    border: "#159A91",
    text: "#0F6F68",
    gradient: "#52CFC5",
  },
];

export function ArtReviewCasesSection() {
  return (
    <section className="w-full bg-[#fff7e9]">
      <div className="mx-auto w-full max-w-[80rem] px-3 pb-10 pt-2 min-[390px]:px-4 sm:px-6 sm:pb-12 md:px-8 md:pb-14 lg:px-10 xl:px-6 xl:pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image
              src="/images/rpl-simple-steps-icon.png"
              alt=""
              width={20}
              height={20}
              className="h-[17px] w-[17px] object-contain min-[390px]:h-[18px] min-[390px]:w-[18px] sm:h-5 sm:w-5"
            />

            <span className="text-[10px] font-bold tracking-[0.14em] text-[#2c1f6b] min-[390px]:text-[11px] sm:text-[13px] sm:tracking-[0.18em]">
              CASES WE HANDLE
            </span>
          </div>

          <h2 className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-[#241a5e] min-[390px]:text-[30px] sm:text-[36px] md:text-[42px] xl:text-5xl">
            Every Type of ART Review
          </h2>

          <p className="mx-auto mt-4 max-w-[720px] text-[14px] leading-6 text-muted-foreground min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[17px] xl:text-lg xl:leading-relaxed">
            We handle ART reviews for all visa types — partner visa refusals,
            character cancellations, student visa cancellations, and more. If
            there is a review pathway, we pursue it.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 min-[390px]:gap-4 sm:mt-10 sm:gap-5 md:gap-6 xl:grid-cols-3 xl:gap-8">
          {artReviewCases.map((item, index) => {
            const Icon = item.icon;

            const accent =
              cardAccents[index % cardAccents.length] ?? cardAccents[0]!;

            return (
              <article
                key={item.id}
                className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[14px] border-[1.5px] bg-[#e9e9ea] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.28)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_40px_-16px_rgba(0,0,0,0.28)] min-[390px]:rounded-[16px] sm:rounded-2xl sm:border-2 xl:shadow-[0_18px_40px_-15px_rgba(0,0,0,0.25)]"
                style={{
                  borderColor: accent.border,
                }}
              >
                <div className="relative h-[118px] w-full shrink-0 overflow-hidden bg-[#e9e9ea] min-[390px]:h-[125px] sm:h-[160px] md:h-[185px] lg:h-[200px] xl:h-[230px]">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1279px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />

                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `linear-gradient(
                        100deg,
                        ${accent.gradient} 0%,
                        ${accent.gradient} 22%,
                        ${accent.gradient}88 38%,
                        ${accent.gradient}00 63%
                      )`,
                    }}
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[52px] bg-gradient-to-b from-transparent to-[#e9e9ea] sm:h-[70px] xl:h-24" />

                  <div className="absolute left-3 top-3 z-10 flex max-w-[80%] flex-col items-start gap-1.5 min-[390px]:left-3.5 min-[390px]:top-3.5 sm:left-5 sm:top-5 sm:gap-2 xl:left-6 xl:top-6">
                    <Icon
                      className="h-6 w-6 shrink-0 transition-transform duration-300 ease-out group-hover:scale-110 min-[390px]:h-7 min-[390px]:w-7 sm:h-8 sm:w-8 xl:h-9 xl:w-9"
                      style={{
                        color: accent.text,
                      }}
                      strokeWidth={2}
                    />

                    <span
                      className="max-w-full break-words text-[8px] font-bold leading-[1.2] tracking-[0.08em] min-[390px]:text-[8.5px] sm:text-[11px] sm:tracking-[0.11em] md:text-[12px] xl:whitespace-nowrap xl:text-sm xl:tracking-[0.14em]"
                      style={{
                        color: accent.text,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 -mt-px flex flex-1 flex-col bg-[#e9e9ea] px-3 pb-4 pt-1 min-[390px]:px-3.5 min-[390px]:pb-5 sm:px-5 sm:pb-6 sm:pt-2 xl:px-6 xl:pb-7">
                  <h3 className="break-words text-[14px] font-extrabold leading-[1.25] text-[#241a5e] min-[390px]:text-[15px] sm:text-[18px] md:text-[20px] xl:text-2xl xl:leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 break-words text-[10px] leading-[1.55] text-[#5b5a63] min-[390px]:text-[10.5px] sm:mt-2.5 sm:text-[12.5px] sm:leading-5 md:text-[13.5px] md:leading-6 lg:text-[14px] xl:mt-3 xl:text-base xl:leading-relaxed">
                    {item.description}
                  </p>

                  <Link
                    href={item.ctaHref}
                    className="mt-auto inline-flex w-fit items-center gap-1 pt-4 text-[10px] font-bold leading-4 text-[#ee8a26] transition-colors duration-300 hover:text-[#d97706] min-[390px]:text-[10.5px] sm:gap-1.5 sm:pt-5 sm:text-[13px] md:text-[14px] xl:text-base"
                  >
                    <span className="break-words">
                      {item.ctaLabel}
                    </span>

                    <ArrowRight
                      className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:h-3.5 sm:w-3.5 xl:h-4 xl:w-4"
                      strokeWidth={2.5}
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}