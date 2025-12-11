import React from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@workspace/ui/components/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion";
import { Button } from "@workspace/ui/components/button";
import { Separator } from "@workspace/ui/components/separator";

import { cn } from "@workspace/ui/lib/utils";
import { packageTabs } from "@/constants/package-tabs";
import { TravelPackage } from "@workspace/types/travel";
import { getInitials } from "@workspace/utils/get-initials";

type PackageDetailSectionProps = {
  packageInfo: TravelPackage;
};

export function PackageDetailSection({
  packageInfo,
}: PackageDetailSectionProps) {
  const searchParams = new URLSearchParams({
    packageName: packageInfo.title,
    duration: packageInfo.duration.toString(),
    destinationLocation: packageInfo.location,
  });

  const packagePriceTitles = Object.keys(packageInfo.pricing[0]?.prices ?? {});

  return (
    <section className="py-12 grid grid-cols-1 gap-6 border-b">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Avatar className="w-full h-72 sm:h-96 rounded-xl">
          <AvatarImage src={packageInfo.cover} className="object-cover" />
          <AvatarFallback className="rounded-none text-3xl font-bold bg-accent">
            {getInitials(packageInfo.title)}
          </AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-3 w-full items-start">
          <div className="space-y-1">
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
              <p className="font-semibold">Duration:</p>
              <p>{packageInfo.duration} days</p>
            </div>
          </div>

          <Separator />

          <div className="flex gap-2">
            <Link
              prefetch={false}
              href={`/book-package?${searchParams.toString()}`}
            >
              <Button>Book now</Button>
            </Link>
            <Link prefetch={false} href="/contact">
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
                className="relative h-9 rounded-none border-b-2 border-b-transparent bg-transparent px-12 pb-3 pt-2 font-semibold text-muted-foreground shadow-none transition-none dark:data-[state=active]:border-transparent data-[state=active]:bg-transparent dark:data-[state=active]:bg-transparent data-[state=active]:border-b-primary dark:data-[state=active]:border-b-primary data-[state=active]:text-foreground dark:data-[state=active]:text-foreground data-[state=active]:shadow-none dark:data-[state=active]:shadow-none capitalize text-sm"
              >
                {item}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value="overview">
          {packageInfo.overview.length > 0 ? (
            <div className="space-y-2">
              {packageInfo.overview.map((content, i) => {
                return (
                  <p key={i} className="text-base">
                    {content}
                  </p>
                );
              })}
            </div>
          ) : (
            <div className="py-6 text-center">
              <p className="text-base text-muted-foreground">
                No overview available at the moment.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="outline">
          {packageInfo.itineraries.length > 0 ? (
            <Accordion type="single" collapsible className="border-b">
              {packageInfo.itineraries.map((itinerary, idx) => {
                return (
                  <AccordionItem key={idx} value={itinerary.title}>
                    <AccordionTrigger>
                      <div className="flex gap-1 text-base">
                        <p>Day {itinerary.day.toString().padStart(2, "0")} :</p>
                        <p>{itinerary.title}</p>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="list-disc pl-4">
                        {itinerary.activities.map((activity, i) => {
                          return (
                            <li key={i} className="text-base">
                              {activity}
                            </li>
                          );
                        })}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          ) : (
            <div className="py-6 text-center">
              <p className="text-base text-muted-foreground">
                No outline available at the moment.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="included">
          {packageInfo.includedServices.length > 0 ? (
            <div className="flex flex-col gap-2">
              <p className="text-base">
                The following services are included as part of this
                comprehensive travel package, carefully curated to ensure a
                comfortable, enjoyable, and stress-free experience throughout
                your journey. Each element has been thoughtfully selected to
                provide exceptional value, convenience, and quality, allowing
                you to focus entirely on making the most of your travel
                experience.
              </p>
              <ul className="list-disc pl-4 text-base">
                {packageInfo.includedServices.map((service, index) => {
                  return <li key={index}>{service}</li>;
                })}
              </ul>
            </div>
          ) : (
            <div className="py-6 text-center">
              <p className="text-base text-muted-foreground">
                No included services specified at the moment.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="excluded">
          {packageInfo.excludedServices.length > 0 ? (
            <div className="flex flex-col gap-2">
              <p className="text-base">
                Please note that the following services are not included in this
                travel package. These items and arrangements are the
                responsibility of the traveler and may require separate booking
                or additional fees. We recommend reviewing these exclusions
                carefully to ensure your travel plans meet all your needs and
                expectations.
              </p>

              <ul className="list-disc pl-4 text-base">
                {packageInfo.excludedServices.map((service, index) => {
                  return <li key={index}>{service}</li>;
                })}
              </ul>
            </div>
          ) : (
            <div className="py-6 text-center">
              <p className="text-base text-muted-foreground">
                No excluded services specified at the moment.
              </p>
            </div>
          )}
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
              <p className="text-base text-muted-foreground">
                No images available in the gallery at the moment.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="pricing">
          {packageInfo.pricing.length > 0 ? (
            <div className="space-y-4">
              <p>
                Below is the detailed pricing for hotel room options included in
                this package. Prices are based on a minimum of&nbsp;
                {packageInfo.minimunPerson} persons and are listed per person in
                Australian Dollars (AUD).
              </p>

              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-bold">HOTEL OPTION</TableHead>
                      <TableHead className="font-bold">AREA</TableHead>
                      <TableHead className="font-bold">TYPE OF ROOM</TableHead>
                      <TableHead
                        colSpan={packagePriceTitles.length}
                        className="font-bold text-center"
                      >
                        PACKAGE PRICE PER PERSON IN AUS DOLLAR
                      </TableHead>
                    </TableRow>

                    <TableRow>
                      <TableHead className="font-bold"></TableHead>
                      <TableHead className="font-bold"></TableHead>
                      <TableHead className="font-bold"></TableHead>
                      {packagePriceTitles.map((title, i) => (
                        <TableHead key={i} className="font-bold">
                          {title}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {packageInfo.pricing.map((item, i) => {
                      return (
                        <TableRow key={i}>
                          <TableCell className="font-medium">
                            {item.hotelOption}
                          </TableCell>
                          <TableCell>{item.area}</TableCell>
                          <TableCell>{item.roomType}</TableCell>
                          {packagePriceTitles.map((title, idx) => (
                            <TableCell key={idx}>
                              {item.prices[title]}
                            </TableCell>
                          ))}
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>
          ) : (
            <div className="py-6 text-center">
              <p className="text-base text-muted-foreground">
                Pricing information is unavailable at the moment.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="guideline">
          {packageInfo.terms.length > 0 ||
          packageInfo.notes.length > 0 ||
          packageInfo.visaRequirements.length > 0 ? (
            <div className="space-y-4">
              <p>
                Please review the following terms and important information
                before booking your trip. These details outline the conditions
                of your travel package, visa requirements, and other essential
                notes to ensure a smooth and informed experience.
              </p>

              {packageInfo.terms.length > 0 && (
                <div>
                  <p>Terms & Conditions</p>
                  <ul className="list-disc pl-4">
                    {packageInfo.terms.map((item, i) => {
                      return <li key={i}>{item}</li>;
                    })}
                  </ul>
                </div>
              )}

              {packageInfo.notes.length > 0 && (
                <div>
                  <p>Notes</p>
                  <ul className="list-disc pl-4">
                    {packageInfo.notes.map((item, i) => {
                      return <li key={i}>{item}</li>;
                    })}
                  </ul>
                </div>
              )}

              {packageInfo.visaRequirements.length > 0 && (
                <div>
                  <p>Visa Requirements</p>
                  <ul className="list-disc pl-4">
                    {packageInfo.visaRequirements.map((item, i) => {
                      return <li key={i}>{item}</li>;
                    })}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="py-6 text-center">
              <p className="text-base text-muted-foreground">
                No information is available at the moment.
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
}
