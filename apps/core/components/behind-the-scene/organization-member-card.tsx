import React from "react";

import { cn } from "@workspace/ui/lib/utils";
import { getInitials } from "@workspace/utils/get-initials";
import { OrganizationMember } from "@/types/organization-member";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import { Separator } from "@workspace/ui/components/separator";
import { Card, CardContent } from "@workspace/ui/components/card";

type OrganizationMemberCardProps = {
  member: OrganizationMember;
  containerClassName?: string;
  topLinkClassName?: string;
  bottomLinkClassName?: string;
  leftLinkClassName?: string;
  handleClickCard: (value: OrganizationMember) => void;
};

export function OrganizationMemberCard({
  member,
  containerClassName = "",
  topLinkClassName = "",
  bottomLinkClassName = "",
  leftLinkClassName = "",
  handleClickCard,
}: OrganizationMemberCardProps) {
  return (
    <div className={cn("relative min-w-70 max-w-70", containerClassName)}>
      <Separator
        orientation="vertical"
        className={cn(
          "hidden bg-primary min-h-6 max-h-6 absolute top-0 left-1/2 -translate-x-1/2",
          topLinkClassName
        )}
      />

      <Separator
        orientation="vertical"
        className={cn(
          "hidden bg-primary min-h-6 max-h-6 absolute bottom-0 left-1/2 -translate-x-1/2",
          bottomLinkClassName
        )}
      />

      <Separator
        orientation="horizontal"
        className={cn(
          "hidden bg-primary min-w-6 max-w-6 absolute top-1/2 left-0 -translate-y-1/2",
          leftLinkClassName
        )}
      />

      <Card
        className="shadow-xs py-4 cursor-pointer transition-all duration-300 hover:border-primary hover:scale-102 hover:transform hover:-translate-y-1"
        onClick={() => handleClickCard(member)}
      >
        <CardContent className="flex items-center gap-3">
          <Avatar className="size-12 shadow-xs border">
            <AvatarImage
              src={member.imageUrl}
              className="object-cover object-center w-full h-full"
            />
            <AvatarFallback className="text-lg font-bold">
              {getInitials(member.name)}
            </AvatarFallback>
          </Avatar>

          <div>
            <p className="text-base font-semibold truncate">{member.name}</p>
            <p className="text-xs text-muted-foreground truncate">
              {member.role}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
