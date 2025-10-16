import React from "react";
import Link from "next/link";
import { ClockIcon, MapPinIcon } from "lucide-react";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Button } from "@workspace/ui/components/button";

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
    <Card className="pt-0 gap-4">
      <Avatar className="w-full h-48 rounded-none rounded-t-xl">
        <AvatarImage
          src={packageInfo.cover}
          className="object-cover object-center w-full h-full"
        />
        <AvatarFallback className="rounded-none text-3xl font-bold bg-accent">
          {getInitials(packageInfo.title)}
        </AvatarFallback>
      </Avatar>

      <CardHeader>
        <CardTitle className="line-clamp-2">{packageInfo.title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {packageInfo.subtitle}
        </CardDescription>

        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1">
            <MapPinIcon className="size-3.5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {packageInfo.location}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <ClockIcon className="size-3.5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {packageInfo.duration} days
            </p>
          </div>
        </div>
      </CardHeader>

      <CardFooter className="flex gap-2">
        <Link
          prefetch={false}
          href={`/book-package?${searchParams.toString()}`}
          className="flex-1"
        >
          <Button className="w-full">Book now</Button>
        </Link>
        <Link
          prefetch={false}
          href={`/packages/${packageInfo.slug}`}
          className="flex-1"
        >
          <Button variant="outline" className="w-full">
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
