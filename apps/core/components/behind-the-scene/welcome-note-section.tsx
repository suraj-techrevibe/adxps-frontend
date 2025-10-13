import React from "react";
import { HeartIcon, TargetIcon, UsersIcon } from "lucide-react";

import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

const stats = [
  {
    title: "Dedicated Team",
    subtitle: "Passionate professionals working together",
    icon: UsersIcon,
  },
  {
    title: "Community First",
    subtitle: "Connecting people across Australia",
    icon: HeartIcon,
  },
  {
    title: "Excellence Driven",
    subtitle: "Delivering exceptional service daily",
    icon: TargetIcon,
  },
];

export function WelcomeNoteSection() {
  return (
    <section
      id="welcom-note"
      className="px-6 py-12 flex flex-col gap-6 md:gap-12 items-center border-b border-border"
    >
      <div className="text-center w-full max-w-2xl space-y-1">
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Behind the scene
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-muted-foreground">
            We&apos;re more than just a business — meet the passionate team
            behind AD Express Services working to connect communities every day.
          </p>
        </RevealWrapper>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <RevealWrapper
              key={index}
              className="border px-6 py-6 rounded-xl shadow-xs flex flex-col gap-3 justify-center items-center"
            >
              <Icon className="size-8 text-primary" />
              <div className="text-center">
                <h3 className="text-lg font-semibold">{stat.title}</h3>
                <p className="text-sm text-muted-foreground">{stat.subtitle}</p>
              </div>
            </RevealWrapper>
          );
        })}
      </div>
    </section>
  );
}
