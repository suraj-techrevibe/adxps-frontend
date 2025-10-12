import React from "react";
import Link from "next/link";
import { TicketIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { EventSearchForm } from "@/components/event/event-search-form";

const popularSearches = [
  "Concerts",
  "Food Festivals",
  "Art Shows",
  "Tech Conferences",
];

// const stats = [
//   { value: "10+", label: "Event Listed" },
//   { value: "1k+", label: "Happy Customers" },
//   { value: "5+", label: "Cities Covered" },
// ];

export function EventHeroSection() {
  return (
    <section
      id="home"
      className="px-6 py-12 border-b border-border flex flex-col gap-12 justify-center items-center min-h-[85vh]"
    >
      <div className="flex flex-col items-center text-center gap-6 max-w-2xl">
        <div className="flex flex-col gap-4">
          <RevealWrapper>
            <Badge variant="outline">
              <TicketIcon /> Trusted by 1K+ event-goers
            </Badge>
          </RevealWrapper>

          <RevealWrapper>
            <h1 className="text-4xl sm:text-5xl font-black scroll-m-20 tracking-tight">
              Discover. Reserve. Experience.
            </h1>
          </RevealWrapper>

          <RevealWrapper delay={0.5}>
            <p className="text-xl font-medium">
              Discover what&apos;s happening near you and book with confidence
              knowing your next unforgettable experience is just a click away.
            </p>
          </RevealWrapper>
        </div>
      </div>

      <RevealWrapper delay={0.75} className="w-full max-w-4xl">
        <Card className="w-full">
          <CardContent>
            <EventSearchForm />
          </CardContent>
          <CardFooter className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">Popular searches:</p>
            <div className="flex justify-center flex-wrap gap-2">
              {popularSearches.map((text) => {
                return (
                  <Link
                    key={text}
                    prefetch={false}
                    href={`/events/search?keywords=${text}`}
                  >
                    <p key={text} className="text-sm text-primary">
                      {text}
                    </p>
                  </Link>
                );
              })}
            </div>
          </CardFooter>
        </Card>
      </RevealWrapper>

      {/* <RevealWrapper delay={1} className="flex gap-4 sm:gap-12 items-center">
        {stats.map((stat) => {
          return (
            <div key={stat.label} className="text-center">
              <h3 className="text-2xl sm:text-3xl font-bold">{stat.value}</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                {stat.label}
              </p>
            </div>
          );
        })}
      </RevealWrapper> */}
    </section>
  );
}
