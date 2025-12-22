import {
  BanknoteIcon,
  CalendarIcon,
  ChartNoAxesColumnIncreasingIcon,
  CloudAlertIcon,
  LucideIcon,
  MapPinIcon,
  SettingsIcon,
  UserCheckIcon,
} from "lucide-react";
import React from "react";
import { format } from "date-fns";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty";
import { Button } from "@workspace/ui/components/button";

import { Badge } from "@workspace/ui/components/badge";
import { careerDepartments } from "@/constants/career-departments";
import { workSettingOptions } from "@/constants/work-setting-options";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { employmentTypeOptions } from "@/constants/employment-type-options";
import { getPublicCareerBySlug } from "@/services/get-public-career-by-slug";
import { experienceLevelOptions } from "@/constants/experience-level-options";

type CareerDetailPageProps = {
  params: Promise<{
    careerSlug: string;
  }>;
};

export default async function CareerDetailPage({
  params,
}: CareerDetailPageProps) {
  const resolvedParams = await params;

  const careerInfo = await getPublicCareerBySlug(resolvedParams.careerSlug);

  if (!careerInfo) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CloudAlertIcon />
          </EmptyMedia>
          <EmptyTitle>Unable to display career opening</EmptyTitle>
          <EmptyDescription>
            The requested career openings are currently unavailable. Please
            check again later or contact support if you believe this is an
            error.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  const currencySymbol = careerInfo.salary.isNegotiable
    ? ""
    : getCurrencySymbol(careerInfo.salary.currency ?? "AUD");

  return (
    <main>
      <section className="px-6 py-12 mx-auto max-w-[80rem] grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-1 md:col-span-2 space-y-6">
          <div className="space-y-2">
            <Badge>
              {
                careerDepartments.find((i) => i.value === careerInfo.department)
                  ?.label
              }
            </Badge>
            <h1 className="text-3xl font-bold">{careerInfo.title}</h1>
            <p className="text-lg font-medium text-muted-foreground">
              {careerInfo.summary}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-xl">Description</h4>
            <div
              dangerouslySetInnerHTML={{
                __html: careerInfo.description,
              }}
            />
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-xl">Qualifications</h4>
            <div
              dangerouslySetInnerHTML={{
                __html: careerInfo.qualifications,
              }}
            />
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-xl">Responsibilities</h4>
            <div
              dangerouslySetInnerHTML={{
                __html: careerInfo.responsibilities,
              }}
            />
          </div>
        </div>

        <Card className="h-min">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <OverviewItem
                icon={UserCheckIcon}
                label="Job Type"
                value={
                  employmentTypeOptions.find(
                    (i) => i.value === careerInfo.employmentType
                  )?.label ?? ""
                }
              />

              <OverviewItem
                icon={ChartNoAxesColumnIncreasingIcon}
                label="Experience Level"
                value={
                  experienceLevelOptions.find(
                    (i) => i.value === careerInfo.experienceLevel
                  )?.label ?? ""
                }
              />

              <OverviewItem
                icon={SettingsIcon}
                label="Work Setting"
                value={
                  workSettingOptions.find(
                    (i) => i.value === careerInfo.workSetting
                  )?.label ?? ""
                }
              />

              <OverviewItem
                icon={MapPinIcon}
                label="Location"
                value={careerInfo.location ?? "-"}
              />

              <OverviewItem
                icon={BanknoteIcon}
                label="Salary"
                value={
                  careerInfo.salary.isNegotiable
                    ? "Negotiable"
                    : `${currencySymbol}${careerInfo.salary.min} - ${currencySymbol}${careerInfo.salary.max}`
                }
              />

              <OverviewItem
                icon={CalendarIcon}
                label="Deadline"
                value={format(careerInfo.deadline, "PP")}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Apply now</Button>
          </CardFooter>
        </Card>
      </section>
    </main>
  );
}

type OverviewItemProps = {
  icon: LucideIcon;
  label: string;
  value: string;
};

function OverviewItem(props: OverviewItemProps) {
  return (
    <div className="flex flex-row gap-3 items-center">
      <div className="border size-10 flex justify-center items-center shrink-0 rounded-lg">
        <props.icon className="size-5" />
      </div>

      <div>
        <p className="text-sm text-muted-foreground">{props.label}</p>
        <p className="text-sm font-medium">{props.value}</p>
      </div>
    </div>
  );
}
