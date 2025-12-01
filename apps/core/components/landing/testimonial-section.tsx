"use client";

import React from "react";
import { CloudAlertIcon, MessageSquareXIcon, StarIcon } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Badge } from "@workspace/ui/components/badge";
import { Skeleton } from "@workspace/ui/components/skeleton";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { cn } from "@workspace/ui/lib/utils";
import { Masonry } from "@workspace/ui/components/masonry";
import { Testimonial } from "@workspace/types/testimonial";
import { getInitials } from "@workspace/utils/get-initials";
import { useGetPublicTestimonialsQuery } from "@/store/api/testimonial-api";

export function TestimonialSection() {
  const {
    data: testimonialResult,
    isLoading,
    isSuccess,
  } = useGetPublicTestimonialsQuery(
    "limit=6&page=1&siteScopes=adxps.com.au&sortBy=order:asc"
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

function TestimonialCard({ data }: { data: Testimonial }) {
  return (
    <RevealWrapper className="px-6 py-6 bg-background text-card-foreground shadow-sm border rounded-xl space-y-4">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, index) => (
          <StarIcon
            key={index}
            fill={index < data.rating ? "#2a2662" : "none"}
            className="size-4"
          />
        ))}
      </div>

      <p className="text-sm">&quot;{data.quote}&quot;</p>

      <div className="flex items-center gap-2">
        <Avatar className="size-10 border shadow-xs">
          <AvatarImage
            src={data.user.avatar}
            alt={data.user.name}
            className="pointer-events-none object-cover"
          />
          <AvatarFallback className="font-semibold text-sm">
            {getInitials(data.user.name)}
          </AvatarFallback>
        </Avatar>

        <div>
          <p className="text-sm font-semibold">{data.user.name}</p>
          <p className="text-sm text-muted-foreground">{data.user.tagline}</p>
        </div>
      </div>
    </RevealWrapper>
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
    <Masonry
      items={testimonials}
      render={TestimonialCard}
      columnGutter={16}
      columnWidth={300}
    />
  );
}
