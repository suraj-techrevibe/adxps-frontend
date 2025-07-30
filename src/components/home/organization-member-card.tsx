import React from "react";

import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/get-initials";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { OrganizationMember } from "@/types/organization-member";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type OrganizationMemberCardProps = {
  member: OrganizationMember;
  showBottomLink?: boolean;
  handleClickCard: (value: OrganizationMember) => void;
};

export function OrganizationMemberCard({
  member,
  showBottomLink = false,
  handleClickCard,
}: OrganizationMemberCardProps) {
  return (
    <div
      className={cn(
        "relative min-w-70 max-w-70",
        !member.isTopLevel && "pt-6",
        showBottomLink && "pb-0 sm:pb-6"
      )}
    >
      {!member.isTopLevel && (
        <Separator
          orientation="vertical"
          className="bg-primary min-h-6 max-h-6 absolute top-0 left-1/2 -translate-x-1/2"
        />
      )}

      {showBottomLink && (
        <Separator
          orientation="vertical"
          className="hidden sm:block bg-primary min-h-6 max-h-6 absolute bottom-0 left-1/2 -translate-x-1/2"
        />
      )}

      <Card
        className="shadow-xs py-4 cursor-pointer transition-all duration-300 hover:border-primary hover:scale-102 hover:transform hover:-translate-y-1"
        onClick={() => handleClickCard(member)}
      >
        <CardContent className="flex items-center gap-3">
          <Avatar className="size-14">
            <AvatarImage
              src={member.imageUrl}
              className="object-cover object-center w-full h-full"
            />
            <AvatarFallback className="text-3xl font-bold">
              {getInitials(member.name)}
            </AvatarFallback>
          </Avatar>

          <div>
            <p className="text-lg font-semibold">{member.name}</p>
            <p className="text-sm text-muted-foreground">{member.role}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
