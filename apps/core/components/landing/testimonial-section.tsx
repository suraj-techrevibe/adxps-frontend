import React from "react";
import { StarIcon } from "lucide-react";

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

import { testimonials } from "@/constants/testimonials";
import { getInitials } from "@workspace/utils/get-initials";

export function TestimonialSection() {
  return (
    <section
      id="service-section"
      className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
        <Badge variant="outline">What people say?</Badge>

        <h3 className="font-display text-3xl font-bold">Our Testimonials</h3>

        <p className="text-base text-muted-foreground">
          Discover how we&apos;ve helped clients in travel, career, finance, and
          digital services thrive and reach goals.
        </p>
      </div>

      <Carousel className="w-full">
        <CarouselContent className="-ml-6">
          {testimonials.map((testimonial) => (
            <CarouselItem
              key={testimonial.id}
              className="sm:basis-1/2 lg:basis-1/3 pl-6"
            >
              <div className="px-6 py-6 bg-[#FDEBCE] rounded-2xl space-y-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <StarIcon
                      key={index}
                      fill={index < testimonial.rating ? "#2a2662" : "none"}
                      className="size-4"
                    />
                  ))}
                </div>

                <p className="text-sm line-clamp-4">
                  &quot;{testimonial.quote}&quot;
                </p>

                <div className="flex items-center gap-2">
                  <Avatar className="size-10 border shadow-xs">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="pointer-events-none"
                    />
                    <AvatarFallback className="font-semibold text-sm bg-background">
                      {getInitials(testimonial.name)}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <p className="text-sm font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="w-full flex gap-4 items-center justify-center mt-6">
          <CarouselPrevious className="relative top-0 left-0 translate-0 rounded-md" />
          <CarouselNext className="relative top-0 right-0 translate-0 rounded-md" />
        </div>
      </Carousel>
    </section>
  );
}
