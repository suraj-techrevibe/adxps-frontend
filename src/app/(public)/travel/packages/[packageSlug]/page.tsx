import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/helpers/getInitials";
import { Separator } from "@/components/ui/separator";
import { travelPackages } from "@/constants/travel/travel-packages";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

type PackageDetailPageProps = {
  params: Promise<{
    packageSlug: string;
  }>;
};

export async function generateMetadata({
  params,
}: PackageDetailPageProps): Promise<Metadata> {
  const { packageSlug } = await params;
  const packageInfo = travelPackages.find(
    (option) => option.slug === packageSlug
  );

  if (!packageInfo) {
    return {
      title: "Not Found | AD Travel",
    };
  }

  return {
    title: `${packageInfo.title} | AD Travel`,
    description: packageInfo.subtitle,
  };
}

export default async function PackageDetailPage({
  params,
}: PackageDetailPageProps) {
  const { packageSlug } = await params;
  const packageInfo = travelPackages.find(
    (option) => option.slug === packageSlug
  );

  if (!packageInfo) {
    return (
      <div className="w-full flex flex-col justify-center items-center gap-8 px-6 py-12">
        <div className="text-center">
          <h1 className="text-8xl font-bold text-foreground">404</h1>
          <h2 className="text-base font-normal text-foreground/60 mt-2">
            Regrettably, the requested package appears
            <br /> to be unavailable at this time.
          </h2>
        </div>
        <Link prefetch={false} href="/travel">
          <Button variant="outline">Go to Home</Button>
        </Link>
      </div>
    );
  }

  const packageTabs = [
    "overview",
    "outline",
    "included",
    "excluded",
    "gallery",
  ];

  const searchParams = new URLSearchParams({
    packageName: packageInfo.title,
    duration: packageInfo.duration.toString(),
    destinationLocation: packageInfo.location,
  });

  return (
    <main className="w-full max-w-[80rem] mx-auto px-6 py-12 grid grid-cols-1 gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Avatar className="w-full h-72 sm:h-96 rounded-xl">
          <AvatarImage src={packageInfo.cover} className="object-cover" />
          <AvatarFallback className="rounded-none text-3xl font-bold bg-accent">
            {getInitials(packageInfo.title)}
          </AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-3 w-full items-start">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              {packageInfo.title}
            </h1>

            <p>{packageInfo.subtitle}</p>
          </div>

          <Separator />

          <div className="w-full space-y-0.5">
            <div className="grid grid-cols-2 gap-2">
              <p className="font-semibold">Location:</p>
              <p>{packageInfo.location}</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <p className="font-semibold">Price:</p>
              <p>${packageInfo.price} onwards</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <p className="font-semibold">Duration:</p>
              <p>{packageInfo.duration} days</p>
            </div>
          </div>

          <Separator />

          <div className="flex gap-2">
            <Link
              prefetch={false}
              href={`/travel/book-package?${searchParams.toString()}`}
            >
              <Button>Book now</Button>
            </Link>
            <Link prefetch={false} href="/travel/contact">
              <Button variant="outline">Contact us</Button>
            </Link>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full overflow-x-auto hide-scrollbar justify-start rounded-none border-b bg-transparent p-0">
          {packageTabs.map((item) => {
            return (
              <TabsTrigger
                key={item}
                value={item}
                className="relative h-9 rounded-none border-b-2 border-b-transparent bg-transparent px-12 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none dark:data-[state=active]:border-transparent data-[state=active]:bg-transparent dark:data-[state=active]:bg-transparent data-[state=active]:border-b-primary dark:data-[state=active]:border-b-primary data-[state=active]:text-foreground dark:data-[state=active]:text-foreground data-[state=active]:shadow-none dark:data-[state=active]:shadow-none capitalize"
              >
                {item}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value="overview">
          <p>{packageInfo.overview}</p>
        </TabsContent>

        <TabsContent value="outline">
          <Accordion
            type="single"
            collapsible
            className="border-b border-border"
          >
            {packageInfo.itineraries.map((itinerary) => {
              return (
                <AccordionItem key={itinerary.title} value={itinerary.title}>
                  <AccordionTrigger>
                    <div className="flex gap-1">
                      <p>Day {itinerary.day.toString().padStart(2, "0")} :</p>
                      <p>{itinerary.title}</p>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>{itinerary.desription}</AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </TabsContent>

        <TabsContent value="included">
          <div className="flex flex-col gap-2">
            <p>
              This section outlines all the services provided as part of your
              booked package. Review the list below to see everything included
              in your package—ensuring a seamless and enjoyable journey from
              start to finish.
            </p>
            <ul className="list-disc grid grid-cols-1">
              {packageInfo.includedServices.map((service, index) => {
                return <li key={index}>{service}</li>;
              })}
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="excluded">
          <div className="flex flex-col gap-2">
            <p>
              The following services are not included in your booked package.
              These may require additional payment or personal arrangements.
              Please review this section carefully to ensure you’re aware of any
              responsibilities or optional extras not covered in the package,
              such as personal expenses, travel insurance, or activities outside
              the itinerary.
            </p>
            <ul className="list-disc grid grid-cols-1">
              {packageInfo.excludedServices.map((service, index) => {
                return <li key={index}>{service}</li>;
              })}
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="gallery">
          {packageInfo.galleryImages.length > 0 ? (
            <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {packageInfo.galleryImages.map((galleryImage, index) => {
                return (
                  <Image
                    key={index}
                    alt="gallery"
                    unoptimized={true}
                    src={galleryImage}
                    width={480}
                    height={480}
                    className={cn(
                      "w-full h-full object-cover object-center rounded-xl border shadow-sm",
                      index === 0 && "lg:col-span-2 lg:row-span-2"
                    )}
                  />
                );
              })}
            </div>
          ) : (
            <div className="py-6 text-center">
              <p className="text-sm text-muted-foreground">
                No images available in the gallery at the moment.
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </main>
  );
}
