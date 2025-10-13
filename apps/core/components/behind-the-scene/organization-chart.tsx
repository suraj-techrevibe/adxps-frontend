"use client";

import React from "react";

import { cn } from "@workspace/ui/lib/utils";
import { getInitials } from "@workspace/utils/get-initials";
import { OrganizationMember } from "@/types/organization-member";
import { organizationMembers } from "@/constants/organization-members";
import { excludeObjectField } from "@workspace/utils/exclude-object-field";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Separator } from "@workspace/ui/components/separator";
import { OrganizationMemberCard } from "@/components/behind-the-scene/organization-member-card";

export function OrganizationChart() {
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [selectedMember, setSelectedMember] =
    React.useState<OrganizationMember | null>(null);

  function handleMemberClick(member: OrganizationMember) {
    setSelectedMember(member);
    setIsDialogOpen(true);
  }

  function handleChangeDialog(value: boolean) {
    if (!value) {
      setSelectedMember(null);
    }
    setIsDialogOpen(value);
  }

  return (
    <>
      <div className="flex flex-col lg:items-center">
        {organizationMembers.executive.map((member, index) => {
          return (
            <OrganizationMemberCard
              key={index}
              member={member}
              handleClickCard={handleMemberClick}
              containerClassName={cn(
                "w-full min-w-auto lg:min-w-70 max-w-auto lg:max-w-70",
                index > 0 ? "pt-6" : "",
                index === organizationMembers.executive.length - 1
                  ? "pb-6"
                  : "pb-0"
              )}
              topLinkClassName={cn(
                index > 0 ? "block left-6 lg:left-1/2" : "hidden"
              )}
              bottomLinkClassName={cn(
                index === organizationMembers.executive.length - 1
                  ? "block left-6 lg:left-1/2"
                  : "hidden"
              )}
            />
          );
        })}

        <div className="relative">
          <div className="flex justify-center">
            <Separator className="hidden lg:block bg-primary max-w-[calc(100%-279px)]" />
          </div>

          <div className="flex flex-row">
            <Separator
              orientation="vertical"
              className="block lg:hidden bg-primary min-h-[253px] ml-6"
            />
            <div className="flex flex-col lg:flex-row gap-x-6 gap-y-6">
              {Object.entries(
                excludeObjectField(organizationMembers, "executive")
              ).map(([key, members]) => {
                return (
                  <div key={key}>
                    {members.map((member, index) => {
                      return (
                        <OrganizationMemberCard
                          key={index}
                          member={member}
                          handleClickCard={handleMemberClick}
                          containerClassName={cn(
                            index > 0
                              ? "pl-6 lg:pl-0 pt-6"
                              : "pl-6 lg:pl-0 pt-0 lg:pt-6"
                          )}
                          topLinkClassName={cn(
                            index > 0 ? "block" : "lg:block"
                          )}
                          leftLinkClassName={cn(
                            index === 0 ? "block lg:hidden" : "hidden"
                          )}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={handleChangeDialog}>
        <DialogContent className="p-0 border-none">
          <DialogHeader className="sr-only">
            <DialogTitle>Member Profile</DialogTitle>
          </DialogHeader>

          {selectedMember ? (
            <div className="border-lg">
              <div className="h-24 bg-gradient-to-r from-primary/80 to-primary rounded-t-lg" />

              <div className="relative px-6 pb-6 space-y-6">
                <div className="flex justify-center -mt-14">
                  <Avatar className="size-28 border-4 border-white shadow-lg">
                    <AvatarImage
                      src={selectedMember.imageUrl}
                      className="object-cover object-center w-full h-full"
                    />
                    <AvatarFallback className="text-3xl font-bold">
                      {getInitials(selectedMember.name)}
                    </AvatarFallback>
                  </Avatar>
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-bold">{selectedMember.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedMember.role}
                  </p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed text-center">
                  {selectedMember.bio}
                </p>
              </div>
            </div>
          ) : (
            <></>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
