import {
  ArrowUpRightIcon,
  BriefcaseBusinessIcon,
  CloudAlertIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty";
import { Button } from "@workspace/ui/components/button";

import { workSettingOptions } from "@/constants/work-setting-options";
import { employmentTypeOptions } from "@/constants/employment-type-options";
import { experienceLevelOptions } from "@/constants/experience-level-options";
import { PaginatedResponse } from "@workspace/types/response";
import { Career } from "@workspace/types/career";
import { CareerPagination } from "@/components/career/career-list-pagination";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";
import { cn } from "@workspace/ui/lib/utils";

type CareerListProps = {
  careerResult: PaginatedResponse<Career> | null;
  searchParams: {
    department?: string | string[];
    page?: string | string[];
    limit?: string | string[];
  };
};

export async function CareerList({
  careerResult,
  searchParams,
}: CareerListProps) {
  if (!careerResult) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CloudAlertIcon />
          </EmptyMedia>
          <EmptyTitle>Unable to show job openings</EmptyTitle>
          <EmptyDescription>
            Job openings are unavailable at the moment. Please try again
            shortly.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  if (careerResult.results.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <BriefcaseBusinessIcon />
          </EmptyMedia>
          <EmptyTitle>No openings found</EmptyTitle>
          <EmptyDescription>
            Try changing or removing filters to explore other career
            opportunities.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col">
        {careerResult.results.map((careerInfo, index) => {
          return (
            <CareerItemCard
              key={careerInfo.slug}
              careerInfo={careerInfo}
              className={index === 0 ? "border-t" : "border-t-0"}
            />
          );
        })}
      </div>

      {careerResult.totalPages > 1 && (
        <RevealWrapper>
          <CareerPagination
            page={careerResult.page}
            totalPages={careerResult.totalPages}
            searchParams={searchParams}
          />
        </RevealWrapper>
      )}
    </div>
  );
}

function CareerItemCard({
  careerInfo,
  className,
}: {
  careerInfo: Career;
  className: string;
}) {
  return (
    <RevealWrapper
      className={cn(
        "py-6 px-4 grid grid-cols-1 sm:grid-cols-3 gap-6 border-b",
        className
      )}
    >
      <div className="flex-1 space-y-4 col-span-1 sm:col-span-2">
        <div>
          <h4 className="text-xl font-bold">{careerInfo.title}</h4>
          <p className="text-base text-muted-foreground">
            {careerInfo.summary}
          </p>
        </div>

        <div className="flex flex-row flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            className="rounded-full pointer-events-none"
          >
            {
              employmentTypeOptions.find(
                (i) => i.value === careerInfo.employmentType
              )?.label
            }
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="rounded-full pointer-events-none"
          >
            {
              experienceLevelOptions.find(
                (i) => i.value === careerInfo.experienceLevel
              )?.label
            }
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="rounded-full pointer-events-none"
          >
            {
              workSettingOptions.find((i) => i.value === careerInfo.workSetting)
                ?.label
            }
          </Button>
        </div>
      </div>

      <div className="place-items-start sm:place-items-end">
        <Link
          href={`/careers/${careerInfo.slug}`}
          prefetch={false}
          className="flex gap-2 items-center"
        >
          <p className="text-lg font-bold">Apply Now</p>
          <ArrowUpRightIcon />
        </Link>
      </div>
    </RevealWrapper>
  );
}
