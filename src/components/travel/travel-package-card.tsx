import React from "react";
import Link from "next/link";
import { ClockIcon, MapPinIcon } from "lucide-react";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TravelPackage } from "@/types/travel";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/helpers/get-initials";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type TravelPackageCardProps = {
  travelPackageInfo: TravelPackage;
};

export function TravelPackageCard({
  travelPackageInfo,
}: TravelPackageCardProps) {
  const searchParams = new URLSearchParams({
    packageName: travelPackageInfo.title,
    duration: travelPackageInfo.duration.toString(),
    destinationLocation: travelPackageInfo.location,
  });

  return (
    <Card className="pt-0 gap-4">
      <Avatar className="w-full h-48 rounded-none rounded-t-xl">
        <AvatarImage
          src={travelPackageInfo.cover}
          className="object-cover object-center w-full h-full"
        />
        <AvatarFallback className="rounded-none text-3xl font-bold bg-accent">
          {getInitials(travelPackageInfo.title)}
        </AvatarFallback>
      </Avatar>

      <CardHeader>
        <CardTitle className="line-clamp-2">
          {travelPackageInfo.title}
        </CardTitle>
        <CardDescription className="line-clamp-2">
          {travelPackageInfo.subtitle}
        </CardDescription>

        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-1">
            <MapPinIcon className="size-3.5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {travelPackageInfo.location}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <ClockIcon className="size-3.5 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              {travelPackageInfo.duration} days
            </p>
          </div>
        </div>
      </CardHeader>

      <CardFooter className="flex gap-2">
        <Link
          prefetch={false}
          href={`/travel/book-package?${searchParams.toString()}`}
          className="flex-1"
        >
          <Button className="w-full">Book now</Button>
        </Link>
        <Link
          prefetch={false}
          href={`/travel/packages/${travelPackageInfo.slug}`}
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
