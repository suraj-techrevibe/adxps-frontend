"use client";

import React from "react";
import Image from "next/image";
import { ClipboardListIcon, CreditCardIcon, TicketIcon } from "lucide-react";

const steps = [
  {
    id: "1",
    title: "Submit Request",
    description:
      "Share your destination, dates, preferences, and special needs so we can plan your perfect trip.",
    icon: ClipboardListIcon,
    iconBg: "bg-amber-100 text-amber-600",
    cardBg: "bg-[#FEE8E8]",
    border: "border border-[#F9CECE]",
  },
  {
    id: "2",
    title: "Book a Ticket",
    description:
      "Our travel experts will review your request and send you a tailored itinerary with stays and activities.",
    icon: TicketIcon,
    iconBg: "bg-orange-100 text-orange-500",
    cardBg: "bg-[#E4F4FD]",
    border: "border border-[#C0E3F5]",
  },
  {
    id: "3",
    title: "Confirm & Pay",
    description:
      "After you approve the plan, make a payment, and we'll handle everything and send your documents.",
    icon: CreditCardIcon,
    iconBg: "bg-blue-100 text-blue-500",
    cardBg: "bg-[#E8ECFE]",
    border: "border border-[#C8D0FB]",
  },
];

const collageImages = [
  { src: "/images/book1.png", alt: "Beach destination", className: "col-span-2 h-56" },
  { src: "/images/book2.png", alt: "Nepal destination", className: "h-44" },
  { src: "/images/book3.png", alt: "Bali destination", className: "h-44" },
];

export function HowToBookSection() {
  return (
    <section
      id="how-to-book"
      className="relative w-full bg-white py-16 md:py-20 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "url('/images/how-to-bg.png')", backgroundRepeat: "no-repeat", backgroundSize: "100% auto", backgroundPosition: "center 72%" }}
        />
      </div>

      <div className="relative z-10 max-w-[80rem] mx-auto px-6 md:px-12">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[#2A2662]">
          How to Book?
        </h2>
        <p className="text-gray-500 mt-2 max-w-xl">
          Ready to explore the world? With just three easy steps, you can turn
          your travel dreams into reality.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 items-center">
          <div className="grid grid-cols-2 gap-3">
            {collageImages.map((img) => (
              <div
                key={img.src}
                className={`relative rounded-2xl overflow-hidden ${img.className}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`flex items-start gap-4 p-5 rounded-2xl ${step.cardBg} ${step.border}`}
              >
                <div
                  className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${step.iconBg}`}
                >
                  <step.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#2A2662] text-base">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
