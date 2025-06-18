import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TravelStarterForm } from "@/components/travel/travel-starter-form";

export function TravelHeroSection() {
  return (
    <section
      id="home"
      className="px-6 py-12 border-b border-border flex flex-col gap-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12">
        <div className="flex flex-col items-center md:items-start text-center md:text-start gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl sm:text-5xl font-black scroll-m-20 tracking-tight">
              Unlock deals, Explore more, Spend less.
            </h1>

            <p className="text-xl font-medium">
              Planning your perfect getaway has never been easier. We’ll handle
              the details—flights, stays, and more. All you have to do is pack
              and enjoy the adventure.
            </p>
          </div>

          <Link href="/travel#top-destinations">
            <Button size="lg">Discover now</Button>
          </Link>
        </div>

        <Image
          src="/images/travel/hero/cover.png"
          alt="cover"
          width={480}
          height={480}
          className="rounded-2xl object-cover object-center place-self-center md:place-self-end"
        />
      </div>

      <Card className="w-full">
        <CardContent>
          <TravelStarterForm />
        </CardContent>
      </Card>
    </section>
  );
}
