import React from "react";
import { IdCard } from "lucide-react";

import { tuitionByQualification } from "@/constants/tuition-by-qualification";

export function TuitionByQualification() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-[80rem] px-6 py-16 md:py-20">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <IdCard className="size-5 text-[#2c1f6b]" strokeWidth={2} />
            <span className="text-sm font-bold tracking-[0.18em] text-[#2c1f6b]">
              BUDGETING
            </span>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#241a5e] md:text-5xl">
            Typical annual tuition by qualification level
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            These are indicative ranges for international students across
            Australian providers — actual fees vary by institution, city and
            course. We confirm the exact figure for your shortlisted course
            before you apply.
          </p>
        </div>

        {/* Table */}
        <div className="mt-12 overflow-hidden rounded-2xl shadow-lg">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-gradient-to-r from-[#f5a53f] to-[#ee8a26]">
                <th className="px-8 py-5 text-sm font-extrabold uppercase tracking-wide text-white">
                  Qualification
                </th>
                <th className="px-8 py-5 text-sm font-extrabold uppercase tracking-wide text-white">
                  Typical Duration
                </th>
                <th className="px-8 py-5 text-sm font-extrabold uppercase tracking-wide text-white">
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
                  <td className="px-8 py-6 text-lg uppercase tracking-wide text-[#241a5e]">
                    {row.qualification}
                  </td>
                  <td className="px-8 py-6 text-lg text-[#241a5e]">
                    {row.duration}
                  </td>
                  <td className="px-8 py-6 text-lg font-extrabold text-[#241a5e]">
                    {row.tuition}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footnote */}
        <p className="mt-6 text-base leading-relaxed text-[#241a5e]">
          On top of tuition, the current student visa financial requirement
          is approximately $29,710 AUD/year for living costs, plus OSHC and
          return airfare — see{" "}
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
