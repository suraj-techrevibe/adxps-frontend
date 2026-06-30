import React from "react";
import Image from "next/image";
import { Metadata } from "next";

import { PackageBookingForm } from "@/components/package/package-booking-form";

export const metadata: Metadata = {
  title: "Book Package - AD Travel",
  description:
    "Book your perfect travel package with AD Travel — all-inclusive deals, personalized options, and hassle-free planning.",
};

type BookPackagePageProps = {
  searchParams: Promise<{
    packageName?: string;
    duration?: string;
    destinationLocation?: string;
    custom?: string;
  }>;
};

export default async function BookPackagePage({
  searchParams,
}: BookPackagePageProps) {
  const searchOptions = await searchParams;

  return (
    <main
      className="relative w-full min-h-screen flex overflow-hidden"
    >
      <div
        className="relative hidden lg:block flex-shrink-0"
        style={{ width: "50%", minHeight: "100vh" }}
      >
        <div
          className="absolute inset-0"
        >
          <Image
            src="/images/gloabe2.png"
            alt="Globe"
            fill
            className="object-cover"
            style={{ mixBlendMode: "multiply" }}
            priority
          />
        </div>

        <div
          className="absolute z-10"
          style={{
            top: "49%",
            right: "-60px",
            transform: "translateY(-50%) rotate(-5deg)",
            width: "340px",
          }}
        >
          <Image
            src="/images/airplane-3d.png"
            alt="Airplane"
            width={340}
            height={210}
            className="object-contain drop-shadow-2xl"
            priority
          />
        </div>

      </div>
      <div
        className="flex-1 flex flex-col justify-center px-8 lg:px-16 py-12"
      >
        <PackageBookingForm searchOptions={searchOptions} />
      </div>
    </main>
  );
}