import React from "react";
import Image from "next/image";
import { Metadata } from "next";

import { PackageBookingForm } from "@/components/travel/package-booking-form";

export const metadata: Metadata = {
  title: "Book Package - AD Travel",
  description:
    "Book your perfect travel package with AD Travel — all-inclusive deals, personalized options, and hassle-free planning.",
};

type BookPackageFormPageProps = {
  searchParams: Promise<{
    packageName?: string;
    duration?: string;
    destinationLocation?: string;
    custom?: string;
  }>;
};

export default async function BookPackageFormPage({
  searchParams,
}: BookPackageFormPageProps) {
  const searchOptions = await searchParams;

  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <Image
        src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRNbgjMKqO8lOBJy5IwL3PA9mHuE1NGcTfC6dpV"
        alt="cover"
        unoptimized={true}
        width={500}
        height={500}
        className="w-full h-auto rounded-3xl hidden lg:inline border border-border shadow aspect-[3/4] object-cover"
      />
      <PackageBookingForm searchOptions={searchOptions} />
    </main>
  );
}
