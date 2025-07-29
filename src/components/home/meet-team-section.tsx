import React from "react";
import Link from "next/link";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Icons } from "@/components/shared/icons";
import { teamMembers } from "@/constants/home/team-members";
import { RevealWrapper } from "@/components/shared/reveal-wrapper";

export function MeetTeamSection() {
  return (
    <section
      id="meet-team"
      className="px-6 py-12 border-b border-border flex flex-col gap-6 md:gap-12 items-center"
    >
      <div className="text-center w-full max-w-2xl space-y-1">
        <RevealWrapper>
          <h2 className="scroll-m-20 text-3xl font-bold tracking-tight">
            Meet the Team
          </h2>
        </RevealWrapper>
        <RevealWrapper>
          <p className="text-muted-foreground">
            The amazing people who bring their best every day, turning ADXPS
            into the success story it is today.
          </p>
        </RevealWrapper>
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {teamMembers.map((member) => (
          <RevealWrapper key={member.name}>
            <Image
              alt={member.name}
              src={member.imageUrl}
              unoptimized={true}
              width={320}
              height={320}
              className="w-full aspect-square rounded-xl object-cover bg-secondary"
            />
            <h3 className="mt-4 text-lg font-semibold">{member.name}</h3>
            <p className="text-muted-foreground text-sm">{member.role}</p>
            <p className="mt-3">{member.bio}</p>
            <div className="mt-4 flex items-center gap-2.5">
              <Button
                asChild
                size="icon"
                variant="outline"
                className="shadow-none bg-zinc-100 hover:bg-muted"
              >
                <Link href="#" target="_blank">
                  <Icons.linkedin />
                </Link>
              </Button>
              <Button
                asChild
                size="icon"
                variant="outline"
                className="shadow-none bg-zinc-100 hover:bg-muted"
              >
                <Link href="#" target="_blank">
                  <Icons.instagram />
                </Link>
              </Button>
              <Button
                asChild
                size="icon"
                variant="outline"
                className="shadow-none bg-zinc-100 hover:bg-muted"
              >
                <Link href="#" target="_blank">
                  <Icons.facebook />
                </Link>
              </Button>
            </div>
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}
