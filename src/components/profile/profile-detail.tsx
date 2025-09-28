"use client";

import React from "react";
import { WrenchIcon } from "lucide-react";

import { getInitials } from "@/helpers/get-initials";
import { useAppSelector } from "@/hooks/use-app-selector";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function ProfileDetail() {
  const profile = useAppSelector((state) => state.profile.info);

  return (
    <section className="w-full flex flex-col gap-4 items-center justify-center py-12 px-6">
      <Avatar className="border shadow-sm size-20 cursor-pointer">
        <AvatarImage
          src={profile?.avatar}
          alt="avatar"
          className="rounded-lg"
        />
        <AvatarFallback className="text-xl font-semibold">
          {getInitials(profile?.name ?? "")}
        </AvatarFallback>
      </Avatar>

      <div className="text-center">
        <p className="text-xl font-semibold">{profile?.name}</p>
        <p className="text-sm text-muted-foreground">{profile?.email}</p>
      </div>

      <Alert variant="default" className="max-w-xl">
        <WrenchIcon />
        <AlertTitle>Under Construction</AlertTitle>
        <AlertDescription>
          We&apos;re still working on this site to bring you the best
          experience. Hang tight and come back soon!
        </AlertDescription>
      </Alert>
    </section>
  );
}
