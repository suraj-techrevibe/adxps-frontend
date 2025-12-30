"use client";

import React from "react";
import { format } from "date-fns";

import { useAppSelector } from "@/hooks/use-app-selector";

export function ProfileOverview() {
  const profile = useAppSelector((state) => state.profile.info);

  return (
    <section className="w-full flex flex-col gap-4">
      {/* <Avatar className="border shadow-sm size-20 cursor-pointer">
        <AvatarImage
          src={profile?.avatar}
          alt="avatar"
          className="rounded-lg"
        />
        <AvatarFallback className="text-xl font-semibold">
          {getInitials(profile?.name ?? "")}
        </AvatarFallback>
      </Avatar> */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Name
          </p>
          <div className="text-xs border px-3 py-2 rounded-lg">
            <p>{profile?.name ?? "-"}</p>
          </div>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Email
          </p>
          <div className="text-xs border px-3 py-2 rounded-lg">
            <p>{profile?.email ?? "-"}</p>
          </div>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Phone
          </p>
          <div className="text-xs border px-3 py-2 rounded-lg">
            <p>{profile?.phone ?? "-"}</p>
          </div>
        </div>

        <div>
          <p className="block text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Joined At
          </p>
          <div className="text-xs border px-3 py-2 rounded-lg">
            <p>{profile?.createdAt ? format(profile.createdAt, "PP") : "-"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
