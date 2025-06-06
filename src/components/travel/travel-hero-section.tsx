import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TravelHeroForm } from "@/components/travel/travel-hero-form";

export function TravelHeroSection() {
  return (
    // <section id="home" className="px-6 py-12">
    //   <div className="w-full flex flex-col gap-8 items-center justify-center">
    //     <div className="flex flex-col gap-4 items-center w-full md:w-2/3">
    //       <h1 className="text-4xl sm:text-5xl font-black text-center scroll-m-20 tracking-tight">
    //         Smart Travel, <br /> Easy Booking.
    //       </h1>
    //       <p className="text-center text-xl font-medium">
    //         Planning your perfect getaway has never been easier. Let us handle
    //         the details while you focus on the adventure.
    //       </p>
    //     </div>
    //     <Card className="w-full">
    //       <CardContent>
    //         <TravelHeroForm />
    //       </CardContent>
    //     </Card>
    //   </div>
    // </section>

    <section
      id="home"
      className="px-6 py-12 border-b border-border flex flex-col gap-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-6 md:gap-12">
        <div className="flex flex-col items-center md:items-start text-center md:text-start gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl sm:text-5xl font-black scroll-m-20 tracking-tight">
              Smart Travel, <br /> Easy Booking.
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
          src="/images/travel/hero/hero.png"
          alt="cover"
          width={440}
          height={440}
          className="rounded-2xl object-cover object-center place-self-center"
        />
      </div>

      <Card className="w-full">
        <CardContent>
          <TravelHeroForm />
        </CardContent>
      </Card>
    </section>
  );
}
