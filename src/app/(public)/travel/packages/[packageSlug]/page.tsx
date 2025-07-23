import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { promises as fs } from "fs";

import { TravelPackage } from "@/types/travel";
import { Button } from "@/components/ui/button";
import { TravelPackageDetailSection } from "@/components/travel/travel-package-detail-section";
import { TravelPackageMightLikeSection } from "@/components/travel/travel-package-might-like-section";

type PackageDetailPageProps = {
  params: Promise<{
    packageSlug: string;
  }>;
};

export async function generateMetadata({
  params,
}: PackageDetailPageProps): Promise<Metadata> {
  try {
    const { packageSlug } = await params;

    const file = await fs.readFile(
      process.cwd() + "/src/data/travel-packages.json",
      "utf8"
    );
    const data: TravelPackage[] = JSON.parse(file);
    const travelPackageInfo = data.find(
      (option) => option.slug === packageSlug
    );

    if (!travelPackageInfo) {
      return {
        title: "Not Found | AD Travel",
      };
    }

    return {
      title: `${travelPackageInfo.title} | AD Travel`,
      description: travelPackageInfo.subtitle,
    };
  } catch {
    return {
      title: "Error | AD Travel",
    };
  }
}

export default async function PackageDetailPage({
  params,
}: PackageDetailPageProps) {
  const { packageSlug } = await params;

  let travelPackages: TravelPackage[] = [];
  let hasError = false;

  try {
    const file = await fs.readFile(
      process.cwd() + "/src/data/travel-packages.json",
      "utf8"
    );
    travelPackages = JSON.parse(file);
  } catch (error) {
    console.log(error);
    hasError = true;
  }

  if (hasError) {
    return (
      <div className="w-full flex flex-col justify-center items-center gap-4 px-6 py-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-foreground">Error</h1>
          <h2 className="text-base font-normal text-muted-foreground max-w-md">
            We encountered an issue loading this page. Please try again later.
          </h2>
        </div>
        <Link prefetch={false} href="/travel/packages">
          <Button variant="outline">Explore packages</Button>
        </Link>
      </div>
    );
  }

  const travelPackageInfo = travelPackages.find(
    (option) => option.slug === packageSlug
  );

  if (!travelPackageInfo) {
    return (
      <div className="w-full flex flex-col justify-center items-center gap-4 px-6 py-12">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-foreground">404</h1>
          <p className="text-base font-normal text-muted-foreground max-w-md">
            Regrettably, the requested package appears to be unavailable at this
            time.
          </p>
        </div>

        <Link prefetch={false} href="/travel/packages">
          <Button variant="outline">Explore packages</Button>
        </Link>
      </div>
    );
  }

  return (
    <main className="w-full max-w-[80rem] mx-auto px-6">
      <TravelPackageDetailSection travelPackageInfo={travelPackageInfo} />
      <TravelPackageMightLikeSection
        relatedPackageSlugs={travelPackageInfo.relatedPackages}
        travelPackages={travelPackages}
      />
    </main>
  );
}
