"use client";

import React from "react";
import { intlFormatDistance } from "date-fns";
import { CloudAlertIcon, MessageSquareXIcon, StarIcon } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@workspace/ui/components/carousel";
import { Badge } from "@workspace/ui/components/badge";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { cn } from "@workspace/ui/lib/utils";
import { Testimonial } from "@workspace/types/testimonial";
import { getInitials } from "@workspace/utils/get-initials";
import { useGetPublicTestimonialsQuery } from "@/store/api/testimonial-api";

export function TestimonialSection() {
  const {
    data: testimonialResult,
    isLoading,
    isSuccess,
  } = useGetPublicTestimonialsQuery(
    "limit=12&page=1&siteScopes=adxps.com.au&sortBy=order:asc"
  );

  return (
    <section
      id="service-section"
      className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
        <RevealWrapper>
          <Badge variant="outline">What people say?</Badge>
        </RevealWrapper>

        <RevealWrapper>
          <h3 className="font-display text-3xl font-bold">Our Testimonials</h3>
        </RevealWrapper>

        <RevealWrapper>
          <p className="text-base text-muted-foreground">
            Discover how we&apos;ve helped clients in travel, career, finance,
            and digital services thrive and reach goals.
          </p>
        </RevealWrapper>
      </div>

      {isLoading ? (
        <LoadingState />
      ) : !isSuccess ? (
        <ErrorState />
      ) : (
        <SuccessState testimonials={testimonialResult.results} />
      )}
    </section>
  );
}

function LoadingState() {
  return (
    <RevealWrapper className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, index) => {
          return (
            <Skeleton
              key={index}
              className={cn(
                "w-full h-60 rounded-xl",
                index === 2 && "hidden lg:block",
                index === 1 && "hidden sm:block"
              )}
            />
          );
        })}
      </div>
    </RevealWrapper>
  );
}

function ErrorState() {
  return (
    <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
      <CloudAlertIcon className="size-10" />

      <div className="text-center">
        <h3 className="font-bold text-xl">Unable to display testimonials</h3>
        <p className="text-sm text-muted-foreground max-w-md">
          There are currently no testimonials available. Please check back
          later!
        </p>
      </div>
    </RevealWrapper>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="w-full h-full p-2 bg-accent rounded-2xl border shadow-sm">
      <div className="px-6 py-6 w-full h-full bg-background text-card-foreground border rounded-xl flex flex-col gap-4 justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon
                  key={index}
                  fill={index < testimonial.rating ? "#2a2662" : "none"}
                  className="size-4"
                />
              ))}
            </div>

            <p className="text-sm text-muted-foreground">
              {intlFormatDistance(new Date(testimonial.createdAt), new Date(), {
                numeric: "always",
              })}
            </p>
          </div>

          <p className="text-sm">&quot;{testimonial.quote}&quot;</p>
        </div>

        <div className="flex items-center gap-2">
          <Avatar className="size-10 border shadow-xs">
            <AvatarImage
              src={testimonial.user.avatar}
              alt={testimonial.user.name}
              className="pointer-events-none object-cover"
            />
            <AvatarFallback className="font-semibold text-sm">
              {getInitials(testimonial.user.name)}
            </AvatarFallback>
          </Avatar>

          <div>
            <p className="text-sm font-semibold">{testimonial.user.name}</p>
            <p className="text-sm text-muted-foreground">
              {testimonial.user.tagline}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SuccessState({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) {
    return (
      <RevealWrapper className="flex flex-col gap-2 items-center justify-center py-8">
        <MessageSquareXIcon className="size-10" />

        <div className="text-center">
          <h3 className="font-bold text-xl">No testimonials found</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            Looks like there are no testimonials available right now. Check back
            soon!
          </p>
        </div>
      </RevealWrapper>
    );
  }

  return (
    <RevealWrapper>
      <Carousel className="w-full">
        <CarouselContent className="-ml-4">
          {testimonials.map((testimonial) => {
            return (
              <CarouselItem
                key={testimonial.id}
                className="sm:basis-1/2 lg:basis-1/3 pl-4"
              >
                <TestimonialCard testimonial={testimonial} />
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <div className="w-full flex gap-4 items-center justify-center mt-6">
          <CarouselPrevious className="relative top-0 left-0 translate-0 rounded-md" />
          <CarouselNext className="relative top-0 right-0 translate-0 rounded-md" />
        </div>
      </Carousel>
    </RevealWrapper>
  );
}
