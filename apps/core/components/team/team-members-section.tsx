import React from "react";
import Link from "next/link";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Badge } from "@workspace/ui/components/badge";
import { Icons } from "@workspace/ui/components/icons";
import { RevealWrapper } from "@workspace/ui/components/reveal-wrapper";

import { departments } from "@/constants/departments";
import { getInitials } from "@workspace/utils/get-initials";

export function TeamMembersSection() {
  return (
    <section
      id="meet-team-section"
      className="px-6 py-12 max-w-[80rem] mx-auto space-y-12"
    >
      <div className="max-w-2xl mx-auto flex flex-col gap-2 items-center text-center">
        <RevealWrapper>
          <Badge variant="outline">Who supports you?</Badge>
        </RevealWrapper>

        <RevealWrapper>
          <h3 className="font-display text-3xl font-bold">AD Express Services Team</h3>
        </RevealWrapper>

        <RevealWrapper>
          <p className="text-base text-muted-foreground">
            Explore the full roster of our team from customer support to
            specialized service experts and learn who&apos;s ready to help you.
          </p>
        </RevealWrapper>
      </div>

      <div className="space-y-12">
        {departments.map((department) => {
          return (
            <RevealWrapper
              key={department.name}
              className="flex flex-col gap-6 items-center"
            >
              <h4 className="font-bold text-xl font-display">
                {department.name}
              </h4>

              <div className="flex gap-6 sm:gap-8 items-center justify-center flex-wrap">
                {department.members.map((member) => {
                  return (
                    <div
                      key={member.name}
                      className="flex flex-col gap-3 items-center"
                    >
                      <Avatar className="size-32 border shadow-sm">
                        <AvatarImage
                          src={member.avatar}
                          alt={member.name}
                          className="object-cover object-center pointer-events-none"
                        />
                        <AvatarFallback className="font-bold text-3xl bg-background">
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="text-center">
                        <p className="font-bold text-base">{member.name}</p>
                        <p className="font-semibold text-primary text-sm">
                          {member.role}
                        </p>
                      </div>

                      <div className="flex gap-2 items-center">
                        {member.socials.facebook && (
                          <Link
                            href={member.socials.facebook}
                            prefetch={false}
                            target="_blank"
                          >
                            <Icons.facebook className="size-4" />
                          </Link>
                        )}

                        {member.socials.instagram && (
                          <Link
                            href={member.socials.instagram}
                            prefetch={false}
                            target="_blank"
                          >
                            <Icons.instagram className="size-4" />
                          </Link>
                        )}

                        {member.socials.linkedin && (
                          <Link
                            href={member.socials.linkedin}
                            prefetch={false}
                            target="_blank"
                          >
                            <Icons.linkedin className="size-4" />
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </RevealWrapper>
          );
        })}
      </div>
    </section>
  );
}
