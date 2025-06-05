import React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { TravelHeroForm } from "@/components/travel/travel-hero-form";

export function TravelHeroSection() {
  return (
    <section id="home" className="px-6 py-12">
      {/* <div className="bg-[url(/images/travel/hero/hero.jpg)] bg-cover bg-center rounded-2xl md:rounded-4xl w-full h-[480px] flex flex-col gap-6 items-center justify-center px-6 relative">
        <div className="flex flex-col gap-4 items-center w-full md:w-2/3 text-white">
          <h1 className="text-4xl sm:text-5xl font-black text-center scroll-m-20 tracking-tight">
            Smart Travel, <br /> Easy Booking.
          </h1>
          <p className="text-center text-xl font-medium">
            Planning your perfect getaway has never been easier. Let us handle
            the details while you focus on the adventure.
          </p>
        </div>

        <Card className="absolute -bottom-18 left-6 right-6">
          <CardContent>
            <TravelHeroForm />
          </CardContent>
        </Card>
      </div> */}

      <div className="w-full flex flex-col gap-8 items-center justify-center">
        <div className="flex flex-col gap-4 items-center w-full md:w-2/3">
          <h1 className="text-4xl sm:text-5xl font-black text-center scroll-m-20 tracking-tight">
            Smart Travel, <br /> Easy Booking.
          </h1>
          <p className="text-center text-xl font-medium">
            Planning your perfect getaway has never been easier. Let us handle
            the details while you focus on the adventure.
          </p>
        </div>

        <Card className="w-full">
          <CardContent>
            <TravelHeroForm />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
