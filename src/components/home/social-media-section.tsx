import React from "react";

import { RevealWrapper } from "@/components/shared/reveal-wrapper";
import { Icons } from "../shared/icons";
import Link from "next/link";
import { Alert, AlertDescription } from "../ui/alert";

const socialLinks = [
  {
    icon: Icons.facebook,
    label: "Facebook",
    url: "#",
  },
  {
    icon: Icons.instagram,
    label: "Instagram",
    url: "#",
  },
  { icon: Icons.tiktok, label: "TikTok", url: "#" },
  {
    icon: Icons.linkedin,
    label: "LinkedIn",
    url: "#",
  },
];

export function SocialMediaSection() {
  return (
    <section
      id="day-at-office"
      className="px-6 py-12 flex flex-col gap-6 md:gap-12 items-center border-b"
    >
      <div className="text-center w-full max-w-2xl space-y-1">
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Follow Us on Socials
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-muted-foreground">
            Get an insider look — follow our journey!
          </p>
        </RevealWrapper>
      </div>

      <div className="max-w-3xl space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {socialLinks.map((social, index) => {
            const Icon = social.icon;

            return (
              <Link
                key={index}
                href={social.url}
                prefetch={false}
                className="flex flex-col gap-3 items-center justify-center p-8 rounded-xl border border-boder hover:border-primary shadow-xs hover:shadow transition-all duration-300"
              >
                <Icon className="size-12" />
                <p className="font-semibold">{social.label}</p>
              </Link>
            );
          })}
        </div>

        <div className="text-center border w-full px-6 py-4 rounded-xl shadow-xs">
          <p className="text-base font-medium">
            Join thousands of followers who get daily insights into our company
            culture and behind-the-scenes moments!
          </p>
        </div>
      </div>
    </section>
  );
}
