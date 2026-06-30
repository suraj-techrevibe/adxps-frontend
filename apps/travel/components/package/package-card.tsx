import React from "react";
import Link from "next/link";
import Image from "next/image";

import { TravelPackage } from "@workspace/types/travel";
import { getInitials } from "@workspace/utils/get-initials";

type PackageCardProps = {
  packageInfo: TravelPackage;
};

export function PackageCard({ packageInfo }: PackageCardProps) {
  const searchParams = new URLSearchParams({
    packageName: packageInfo.title,
    duration: packageInfo.duration.toString(),
    destinationLocation: packageInfo.location,
  });

  return (
    <div
      className="flex flex-col bg-[#D9D9D9] w-[90%] mx-auto md:h-[400px] overflow-hidden pb-6 md:pb-12"
      style={{
        borderRadius: "60px",
        border: "5px solid #F59E0B33",
        gap: "8px",
      }}
    >
      {/* Cover image — padded, matching large radius */}
      <div className="px-4 pt-4 flex-shrink-0">
        <div
          className="relative w-full overflow-hidden"
          style={{ height: "140px", borderRadius: "50px" }}
        >
          {packageInfo.cover ? (
            <Image
              src={packageInfo.cover}
              alt={packageInfo.title}
              fill
              className="object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-amber-100 flex items-center justify-center text-3xl font-bold text-amber-400">
              {getInitials(packageInfo.title)}
            </div>
          )}
        </div>
      </div>

      {/* Content — centered, flex grow */}
      <div className="flex flex-col items-center gap-5 px-4 md:px-6 flex-1">
        <h3 className="font-display text-base font-bold text-[#2A2662] text-center line-clamp-2 leading-snug">
          {packageInfo.title}
        </h3>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="w-2 h-2 rounded-full bg-[#F97316] flex-shrink-0" />
            {packageInfo.location}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            <span className="w-2 h-2 rounded-full bg-[#F97316] flex-shrink-0" />
            {packageInfo.duration} days
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full mt-1">
          <Link
            prefetch={false}
            href={`/book-package?${searchParams.toString()}`}
            className="flex-1"
          >
            <button className="w-full bg-[#F97316] hover:bg-[#ea6c0a] text-white text-sm font-semibold py-2 px-3 rounded-lg transition-colors">
              Book Now
            </button>
          </Link>
          <Link
            prefetch={false}
            href={`/packages/${packageInfo.slug}`}
            className="flex-1"
          >
            <button className="w-full border border-black text-[#2A2662] text-sm font-semibold py-2 px-3 rounded-lg transition-colors hover:bg-black/5">
              View Details
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
