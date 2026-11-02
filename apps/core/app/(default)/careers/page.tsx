import React from "react";

import { Badge } from "@workspace/ui/components/badge";
import { CareerList } from "@/components/career/career-list";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { CareerDepartmentFilter } from "@/components/career/career-department-filter";

import { getPublicCareers } from "@/services/get-public-careers";
import { parseSearchParam } from "@workspace/utils/parse-search-params";

type CareersPageProps = {
  searchParams: Promise<{
    department?: string | string[];
    limit?: string | string[];
    page?: string | string[];
  }>;
};

function extractParams(params: Awaited<CareersPageProps["searchParams"]>) {
  const department = parseSearchParam(params.department, "string");

  const page = parseInt(parseSearchParam(params.page, "string", "1"), 10);
  const limit = parseInt(parseSearchParam(params.limit, "string", "6"), 10);

  return { department, page, limit };
}

export default async function CareersPage({ searchParams }: CareersPageProps) {
  const resolvedSearchParams = await searchParams;
  const extractedSearchParams = extractParams(resolvedSearchParams);

  const queryParams = new URLSearchParams(
    Object.entries({
      page: extractedSearchParams.page.toString(),
      limit: extractedSearchParams.limit.toString(),
      ...(extractedSearchParams.department.length && {
        department: extractedSearchParams.department,
      }),
    })
  );

  const careerResult = await getPublicCareers(queryParams.toString());

  return (
    <main>
      <section className="px-6 py-12 max-w-[80rem] mx-auto space-y-12">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex flex-col gap-2 items-center text-center">
            <RevealWrapper>
              <Badge variant="outline">We&apos;re hiring!</Badge>
            </RevealWrapper>

            <RevealWrapper>
              <h3 className="font-display text-3xl font-bold">
                Join us in shaping the future
              </h3>
            </RevealWrapper>

            <RevealWrapper>
              <p className="text-base text-muted-foreground">
                We welcome people with a relentless passion, an agile mindset,
                and a fast-learning culture. Be part of a passionate team where
                ideas grow, innovation thrives, and your work creates real
                impact
              </p>
            </RevealWrapper>
          </div>

          <RevealWrapper>
            <CareerDepartmentFilter
              filters={{ department: extractedSearchParams.department }}
            />
          </RevealWrapper>
        </div>

        <CareerList
          careerResult={careerResult}
          searchParams={resolvedSearchParams}
        />
      </section>
    </main>
  );
}
