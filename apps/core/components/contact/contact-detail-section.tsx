import React from "react";
import Link from "next/link";

import { Badge } from "@workspace/ui/components/badge";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { contactChannels } from "@/constants/contact-channels";

export function ContactDetailSection() {
  return (
    <section
      id="contact-detail-section"
      className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
        <RevealWrapper>
          <Badge variant="outline">Need help?</Badge>
        </RevealWrapper>

        <RevealWrapper>
          <h3 className="font-display text-3xl font-bold">Contact us</h3>
        </RevealWrapper>

        <RevealWrapper>
          <p className="text-base text-muted-foreground">
            Have a question about our services or need assistance? Our team is
            always ready to guide you and provide the support you need.
          </p>
        </RevealWrapper>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {contactChannels.map((item) => {
          return (
            <RevealWrapper
              key={item.id}
              className="bg-[#FDEBCE] rounded-2xl px-6 py-6 space-y-4"
            >
              <div className="size-10 border rounded-lg flex justify-center items-center">
                <item.icon className="size-5" />
              </div>

              <div>
                <p className="font-display text-base font-semibold">
                  {item.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>

              <Link href={item.link.href} prefetch={false} target="_blank">
                <p className="underline text-sm">{item.link.title}</p>
              </Link>
            </RevealWrapper>
          );
        })}
      </div>
    </section>
  );
}
