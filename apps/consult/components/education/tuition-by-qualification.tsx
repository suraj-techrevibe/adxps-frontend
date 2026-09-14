import React from "react";
import { IdCard } from "lucide-react";

import { tuitionByQualification } from "@/constants/tuition-by-qualification";

export function TuitionByQualification() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto w-full max-w-[80rem] px-4 pb-6 pt-12 sm:px-6 sm:pb-7 sm:pt-16 md:px-8 md:pb-8 md:pt-20 lg:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard
              className="size-4 shrink-0 text-[#2c1f6b] sm:size-5"
              strokeWidth={2}
            />

            <span className="text-[12px] font-bold tracking-[0.15em] text-[#2c1f6b] sm:text-sm sm:tracking-[0.18em]">
              BUDGETING
            </span>
          </div>

          <h2 className="text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#241a5e] sm:text-4xl md:text-5xl">
            Typical annual tuition by qualification level
          </h2>

          <p className="mx-auto mt-4 max-w-[720px] text-[15px] leading-7 text-muted-foreground sm:mt-5 sm:text-[17px] md:text-lg md:leading-relaxed">
            These are indicative ranges for international students across
            Australian providers — actual fees vary by institution, city and
            course. We confirm the exact figure for your shortlisted course
            before you apply.
          </p>
        </div>

        <div className="mt-9 overflow-hidden rounded-xl shadow-lg sm:mt-10 sm:rounded-2xl md:mt-12">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="bg-gradient-to-r from-[#f5a53f] to-[#ee8a26]">
                  <th className="px-5 py-4 text-[12px] font-extrabold uppercase tracking-wide text-white sm:px-6 sm:py-5 sm:text-sm lg:px-8">
                    Qualification
                  </th>

                  <th className="px-5 py-4 text-[12px] font-extrabold uppercase tracking-wide text-white sm:px-6 sm:py-5 sm:text-sm lg:px-8">
                    Typical Duration
                  </th>

                  <th className="px-5 py-4 text-[12px] font-extrabold uppercase tracking-wide text-white sm:px-6 sm:py-5 sm:text-sm lg:px-8">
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
                    <td className="px-5 py-5 text-[15px] uppercase tracking-wide text-[#241a5e] sm:px-6 sm:py-6 sm:text-[17px] lg:px-8 lg:text-lg">
                      {row.qualification}
                    </td>

                    <td className="px-5 py-5 text-[15px] text-[#241a5e] sm:px-6 sm:py-6 sm:text-[17px] lg:px-8 lg:text-lg">
                      {row.duration}
                    </td>

                    <td className="px-5 py-5 text-[15px] font-extrabold text-[#241a5e] sm:px-6 sm:py-6 sm:text-[17px] lg:px-8 lg:text-lg">
                      {row.tuition}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-5 text-[14px] leading-6 text-[#241a5e] sm:mt-6 sm:text-[15px] sm:leading-7 md:text-base md:leading-relaxed">
          On top of tuition, the current student visa financial requirement is
          approximately $29,710 AUD/year for living costs, plus OSHC and return
          airfare — see{" "}
          <a href="#" className="underline underline-offset-2">
            Financial Guidance
          </a>
          . Figures should be confirmed against the specific institution&apos;s
          published fee schedule and studyaustralia.gov.au.
        </p>
      </div>
    </section>
  );
}