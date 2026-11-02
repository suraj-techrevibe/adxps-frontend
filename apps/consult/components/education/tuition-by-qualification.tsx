import React from "react";
import { IdCard } from "lucide-react";

import { tuitionByQualification } from "@/constants/tuition-by-qualification";

export function TuitionByQualification() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto w-full max-w-[80rem] px-3 pb-8 pt-10 min-[390px]:px-4 sm:px-6 sm:pb-10 sm:pt-14 md:px-8 md:pb-12 md:pt-16 lg:px-6 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard
              className="size-4 shrink-0 text-[#2c1f6b] sm:size-5"
              strokeWidth={2}
            />

            <span className="text-[11px] font-bold tracking-[0.14em] text-[#2c1f6b] min-[390px]:text-[12px] sm:text-sm sm:tracking-[0.18em]">
              BUDGETING
            </span>
          </div>

          <h2 className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-[#241a5e] min-[390px]:text-[30px] sm:text-[36px] md:text-[42px] lg:text-5xl">
            Typical annual tuition by qualification level
          </h2>

          <p className="mx-auto mt-4 max-w-[720px] text-[14px] leading-6 text-muted-foreground min-[390px]:text-[15px] sm:mt-5 sm:text-[16px] sm:leading-7 md:text-[17px] lg:text-lg lg:leading-relaxed">
            These are indicative ranges for international students across
            Australian providers — actual fees vary by institution, city and
            course. We confirm the exact figure for your shortlisted course
            before you apply.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 md:hidden">
          {tuitionByQualification.map((row, index) => (
            <article
              key={row.id}
              className="relative overflow-hidden rounded-[18px] border border-[#f3d7ad] bg-gradient-to-br from-[#f8eeda] to-[#efdfc0] p-5 shadow-[0_8px_24px_rgba(36,26,94,0.07)] min-[390px]:rounded-[20px] min-[390px]:p-6"
            >
              <div className="absolute left-0 top-0 h-[4px] w-full bg-gradient-to-r from-[#f5a53f] to-[#ee8a26]" />

              <div className="flex items-start justify-between gap-3">
                <h3 className="min-w-0 text-[17px] font-extrabold leading-[1.25] text-[#241a5e] min-[390px]:text-[18px]">
                  {row.qualification}
                </h3>

                <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#241a5e]/25">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#241a5e]/55 min-[390px]:text-[11px]">
                    Typical Duration
                  </p>

                  <p className="mt-1 text-[14px] font-medium leading-6 text-[#241a5e] min-[390px]:text-[15px]">
                    {row.duration}
                  </p>
                </div>

                <div className="h-px w-full bg-white/70" />

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#241a5e]/55 min-[390px]:text-[11px]">
                    Indicative Annual Tuition
                  </p>

                  <p className="mt-1 text-[17px] font-extrabold leading-6 text-[#241a5e] min-[390px]:text-[18px]">
                    {row.tuition}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 hidden overflow-hidden rounded-[20px] shadow-[0_14px_34px_rgba(36,26,94,0.10)] md:block">
          <div className="w-full overflow-hidden">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-gradient-to-r from-[#f5a53f] to-[#ee8a26]">
                  <th className="px-5 py-4 text-[12px] font-extrabold uppercase tracking-wide text-white md:px-6 md:py-5 lg:px-8 lg:text-sm">
                    Qualification
                  </th>

                  <th className="px-5 py-4 text-[12px] font-extrabold uppercase tracking-wide text-white md:px-6 md:py-5 lg:px-8 lg:text-sm">
                    Typical Duration
                  </th>

                  <th className="px-5 py-4 text-[12px] font-extrabold uppercase tracking-wide text-white md:px-6 md:py-5 lg:px-8 lg:text-sm">
                    Indicative Annual Tuition
                  </th>
                </tr>
              </thead>

              <tbody className="bg-gradient-to-br from-[#f8eeda] to-[#efdfc0]">
                {tuitionByQualification.map((row, index) => (
                  <tr
                    key={row.id}
                    className={
                      index !== tuitionByQualification.length - 1
                        ? "border-b border-white/60"
                        : ""
                    }
                  >
                    <td className="px-5 py-5 text-[14px] uppercase tracking-wide text-[#241a5e] md:px-6 md:py-6 md:text-[15px] lg:px-8 lg:text-lg">
                      {row.qualification}
                    </td>

                    <td className="px-5 py-5 text-[14px] text-[#241a5e] md:px-6 md:py-6 md:text-[15px] lg:px-8 lg:text-lg">
                      {row.duration}
                    </td>

                    <td className="px-5 py-5 text-[14px] font-extrabold text-[#241a5e] md:px-6 md:py-6 md:text-[15px] lg:px-8 lg:text-lg">
                      {row.tuition}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 text-[12.5px] leading-6 text-[#241a5e] min-[390px]:text-[13px] sm:mt-7 sm:text-[14px] sm:leading-7 md:text-[15px] lg:text-base lg:leading-relaxed">
          On top of tuition, the current student visa financial requirement is
          approximately $29,710 AUD/year for living costs, plus OSHC and return
          airfare — see{" "}
          <a
            href="#"
            className="font-medium underline underline-offset-2 transition-colors hover:text-[#ee8a26]"
          >
            Financial Guidance
          </a>
          . Figures should be confirmed against the specific institution&apos;s
          published fee schedule and studyaustralia.gov.au.
        </p>
      </div>
    </section>
  );
}