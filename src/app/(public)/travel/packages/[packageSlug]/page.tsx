import React from "react";
import Link from "next/link";
import { Metadata } from "next";

import { Button } from "@/components/ui/button";
import travelPackages from "@/data/travel-packages.json";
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
  const { packageSlug } = await params;

  const travelPackageInfo = travelPackages.find(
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
}

export default async function PackageDetailPage({
  params,
}: PackageDetailPageProps) {
  const { packageSlug } = await params;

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

  const relatedTravelPackages = travelPackages
    .filter((pkg) => travelPackageInfo.relatedPackages.includes(pkg.slug))
    .sort(
      (a, b) =>
        travelPackageInfo.relatedPackages.indexOf(a.slug) -
        travelPackageInfo.relatedPackages.indexOf(b.slug)
    );

  return (
    <main className="w-full max-w-[80rem] mx-auto px-6">
      <TravelPackageDetailSection travelPackageInfo={travelPackageInfo} />
      <TravelPackageMightLikeSection
        relatedTravelPackages={relatedTravelPackages}
      />
    </main>
  );
}
