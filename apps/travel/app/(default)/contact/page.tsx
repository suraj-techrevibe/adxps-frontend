import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import { PhoneIcon, MailIcon, MapPinIcon } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact - AD Travel",
  description:
    "Get in touch with AD Travel for inquiries, support, and travel assistance. We're here to help you plan your perfect trip.",
};

type ContactPageProps = {
  searchParams: Promise<{
    purpose?: string;
  }>;
};


interface ContactRowProps {
  icon: React.ReactNode;
  text: string;
}

function ContactRow({ icon, text }: ContactRowProps): React.ReactElement {
  return (
    <div className="flex items-center gap-4">
      {/* Amber circle icon */}
      <span
        className="flex items-center justify-center rounded-full flex-shrink-0"
        style={{
          width: "44px",
          height: "44px",
          background: "rgba(255,255,255,0.15)",
          border: "1.5px solid rgba(248,163,50,0.7)",
        }}
      >
        {icon}
      </span>
      <span
        className="font-semibold"
        style={{ color: "#F8A332", fontSize: "1rem", lineHeight: 1.4 }}
      >
        {text}
      </span>
    </div>
  );
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const searchOptions = await searchParams;

  const iconProps = { size: 20, color: "#F8A332", strokeWidth: 2 };

  return (
    <main className="w-full">
      <div
        className="relative w-full flex items-end"
        style={{ height: "320px" }}
      >
        {/* Background image */}
        <Image
          src="/images/contact.jpg"
          alt="Aerial road through forest"
          fill
          className="object-cover"
          priority
        />

        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.55) 100%)" }}
        />

        {/* Hero text — bottom left */}
        <div className="relative z-10 px-8 md:px-16 pb-10 max-w-[80rem] w-full mx-auto">
          <h1
            className="font-extrabold text-white mb-3"
            style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", lineHeight: 1.15 }}
          >
            Contact Us
          </h1>
          <p
            className="font-semibold text-white"
            style={{ fontSize: "clamp(0.85rem, 1.4vw, 1rem)", lineHeight: 1.7, maxWidth: "680px" }}
          >
            We're here to help you every step of the way. Whether you have questions, need assistance with
            our services, or want personalized guidance—feel free to get in touch with our team anytime.
          </p>
        </div>
      </div>

      <div className="w-full max-w-[80rem] mx-auto px-6 md:px-16 py-14 flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">

        {/* ── LEFT: heading + contact card ── */}
        <div className="flex flex-col gap-6 flex-shrink-0" style={{ width: "clamp(280px, 38%, 480px)" }}>
          <h2
            className="font-bold"
            style={{ color: "#1a1a4e", fontSize: "clamp(1.5rem, 2.5vw, 2rem)", lineHeight: 1.3 }}
          >
            Have a question or need expert advice?
          </h2>

          {/* Contact card — image BG + info overlay */}
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{ minHeight: "420px" }}
          >
            {/* Mountain sunset image */}
            <Image
              src="/images/dest-nepal.jpg"
              alt="Mountain sunset"
              fill
              className="object-cover object-center"
            />

            {/* Gradient overlay — dark at bottom so text is readable */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.72) 100%)",
              }}
            />

            {/* Contact rows — bottom of card */}
            <div className="absolute bottom-0 left-0 right-0 z-10 flex flex-col gap-5 p-7">
              <ContactRow
                icon={<PhoneIcon {...iconProps} />}
                text="(02) 9059 8258"
              />
              <ContactRow
                icon={<MailIcon {...iconProps} />}
                text="tax@adxps.com.au"
              />
              <ContactRow
                icon={<MapPinIcon {...iconProps} />}
                text={"Level 6/315–321 Pitt St,\nSydney NSW 2000"}
              />
            </div>
          </div>
        </div>

        {/* ── RIGHT: form subtitle + ContactForm ── */}
        <div className="flex-1 flex flex-col gap-6 pt-1">
          <p style={{ color: "#E8900A", fontSize: "0.95rem", lineHeight: 1.7 }}>
            Fill out the contact form with your enquiry, and our team will get back to you shortly with
            clear guidance and next steps or reach us now.
          </p>

          {/* ContactForm completely untouched */}
          <ContactForm searchOptions={searchOptions} />
        </div>
      </div>
    </main>
  );
}