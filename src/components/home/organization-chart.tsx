"use client";

import React from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getInitials } from "@/lib/get-initials";
import { Separator } from "@/components/ui/separator";
import { OrganizationMember } from "@/types/organization-member";
import { organizationCharts } from "@/constants/home/organization-charts";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { OrganizationMemberCard } from "@/components/home/organization-member-card";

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
      <div className="flex flex-col items-center">
        <OrganizationMemberCard
          member={organizationCharts}
          showBottomLink={
            organizationCharts.children &&
            organizationCharts.children.length > 1
          }
          handleClickCard={handleMemberClick}
        />

        {organizationCharts.children && (
          <div className="relative">
            <div className="flex justify-center">
              <Separator className="bg-primary max-w-[calc(100%-279px)]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-0">
              {organizationCharts.children.map((child, index) => {
                return (
                  <OrganizationMemberCard
                    key={index}
                    member={child}
                    handleClickCard={handleMemberClick}
                  />
                );
              })}
            </div>
          </div>
        )}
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
