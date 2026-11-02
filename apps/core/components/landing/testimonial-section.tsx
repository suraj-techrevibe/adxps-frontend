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
      id="testimonial-section"
      className="relative overflow-hidden bg-transparent px-6 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[80rem] space-y-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
          <RevealWrapper>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f9a11b]/20 bg-[#fff7eb] px-5 py-2 text-sm font-semibold text-[#fb9700]">
              What people say?
            </span>
          </RevealWrapper>

          <RevealWrapper>
            <h3 className="font-display text-4xl font-extrabold leading-[0.96] tracking-normal text-[#19145d] sm:text-5xl lg:text-6xl">
              Our Testimonials
            </h3>
          </RevealWrapper>

          <RevealWrapper>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-xl">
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
      </div>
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
                "w-full h-60 rounded-[2rem]",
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
      <CloudAlertIcon className="size-10 text-[#19145d]/60" />

      <div className="text-center">
        <h3 className="font-display text-xl font-bold text-[#19145d]">
          Unable to display testimonials
        </h3>
        <p className="max-w-md text-sm text-muted-foreground">
          There are currently no testimonials available. Please check back
          later!
        </p>
      </div>
    </RevealWrapper>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="h-full rounded-[2rem] border border-[#f9a11b]/20 bg-white/70 p-[3px] shadow-[0_18px_40px_rgba(25,20,93,0.06)]">
      <div className="flex h-full flex-col justify-between gap-4 rounded-[calc(2rem-3px)] bg-[#faf8ef] px-6 py-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <StarIcon
                  key={index}
                  fill={index < testimonial.rating ? "#fb9700" : "none"}
                  className={cn(
                    "size-4",
                    index < testimonial.rating
                      ? "text-[#fb9700]"
                      : "text-[#19145d]/20"
                  )}
                />
              ))}
            </div>

            <p className="text-sm text-[#19145d]/50">
              {intlFormatDistance(new Date(testimonial.createdAt), new Date(), {
                numeric: "always",
              })}
            </p>
          </div>

          <p className="text-sm leading-6 text-[#19145d]/80">
            &quot;{testimonial.quote}&quot;
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Avatar className="size-10 border-2 border-[#fb9700]/20 shadow-xs">
            <AvatarImage
              src={testimonial.user.avatar}
              alt={testimonial.user.name}
              className="pointer-events-none object-cover"
            />
            <AvatarFallback className="bg-[#fff7eb] text-sm font-semibold text-[#19145d]">
              {getInitials(testimonial.user.name)}
            </AvatarFallback>
          </Avatar>

          <div>
            <p className="text-sm font-semibold text-[#19145d]">
              {testimonial.user.name}
            </p>
            <p className="text-sm text-[#19145d]/60">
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
        <MessageSquareXIcon className="size-10 text-[#19145d]/60" />

        <div className="text-center">
          <h3 className="font-display text-xl font-bold text-[#19145d]">
            No testimonials found
          </h3>
          <p className="max-w-md text-sm text-muted-foreground">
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

        <div className="flex w-full items-center justify-center gap-4 mt-6">
          <CarouselPrevious className="relative top-0 left-0 translate-0 rounded-lg border-[#f9a11b]/20 bg-[#fff7eb] text-[#19145d] hover:bg-[#fb9700] hover:text-white" />
          <CarouselNext className="relative top-0 right-0 translate-0 rounded-lg border-[#f9a11b]/20 bg-[#fff7eb] text-[#19145d] hover:bg-[#fb9700] hover:text-white" />
        </div>
      </Carousel>
    </RevealWrapper>
  );
}
