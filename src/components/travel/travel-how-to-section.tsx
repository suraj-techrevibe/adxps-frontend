import React from "react";
import Image from "next/image";

import { travelHowTos } from "@/constants/travel/travel-how-tos";

export function TravelHowToBookSection() {
  return (
    <section
      id="how-to-book"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full md:w-1/2 space-y-1">
        <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
          How to Book?
        </h2>
        <p className="text-muted-foreground">
          Ready to explore the world? With just three easy steps, you can turn
          your travel dreams into reality.
        </p>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {travelHowTos.map((item) => {
          return (
            <li
              key={item.id}
              className="flex flex-col gap-2 items-center text-center"
            >
              <Image
                src={item.imageUrl}
                alt="illustration"
                width={128}
                height={128}
                className="w-32 h-auto dark:invert"
              />
              <h4 className="text-xl font-semibold">{item.title}</h4>
              <p className="text-base">{item.description}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
