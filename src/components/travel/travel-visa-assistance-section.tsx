import {
  BadgePercentIcon,
  MessageCircleMoreIcon,
  RefreshCwIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function TravelVisaAssitanceSection() {
  const searchParams = new URLSearchParams({
    purpose: "Update on my travel visa",
  });

  return (
    <section
      id="visa-assistance"
      className="px-6 py-12 border-b border-border grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12"
    >
      <Image
        src="/images/travel/visa-assistance/cover.jpg"
        alt="cover"
        width={640}
        height={640}
        className="w-full h-auto rounded-2xl aspect-square object-cover object-center border border-border"
      />

      <div className="space-y-4">
        <div className="flex flex-col gap-1">
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Visa Assistance
          </h2>
          <p className="text-muted-foreground">
            Worried About Your Travel Visa? We&apos;re Here to Help! Our Visa
            Assistance Program is designed to make your travel experience smooth
            and stress-free. Whether you&apos;re traveling for leisure,
            business, or adventure — we&apos;ve got you covered.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex gap-3 items-center">
            <div className="bg-primary size-10 flex items-center justify-center rounded-xl">
              <BadgePercentIcon className="size-6 text-background" />
            </div>
            <p className="text-lg font-semibold">Affordable Visa Fees</p>
          </div>

          <div className="flex gap-3 items-center">
            <div className="bg-primary size-10 flex items-center justify-center rounded-xl">
              <MessageCircleMoreIcon className="size-6 text-background" />
            </div>
            <p className="text-lg font-semibold">Personalized Consultation</p>
          </div>

          <div className="flex gap-3 items-center">
            <div className="bg-primary size-10 flex items-center justify-center rounded-xl">
              <RefreshCwIcon className="size-6 text-background" />
            </div>
            <p className="text-lg font-semibold">Hassle-Free Process</p>
          </div>
        </div>

        <Alert>
          <AlertTitle>Note</AlertTitle>
          <AlertDescription>
            Book any of our travel packages, and if a visa is required for your
            destination, we&apos;ll assist you every step of the way — for an
            additional cost.
          </AlertDescription>
        </Alert>

        <Link href={`/travel/contact?${searchParams.toString()}`}>
          <Button>Contact now</Button>
        </Link>
      </div>
    </section>
  );
}
