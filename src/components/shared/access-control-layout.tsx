"use client";

import React from "react";
import Link from "next/link";

import { UserRoleEnum } from "@/types/user";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/hooks/use-app-selector";
import { Loader2Icon } from "lucide-react";

type AccessControlLayout = {
  allowedRoles?: UserRoleEnum[];
  children: React.ReactNode;
};

export function AccessControlLayout({
  allowedRoles = [],
  children,
}: AccessControlLayout) {
  const profile = useAppSelector((state) => state.profile.info);
  const isLoading = useAppSelector((state) => state.profile.isLoading);

  if (isLoading) {
    return (
      <section className="w-full min-h-dvh flex justify-center items-center">
        <Loader2Icon className="size-5 animate-spin" />
      </section>
    );
  }

  if (!profile) {
    return (
      <section className="w-full min-h-dvh flex flex-col justify-center items-center gap-6 px-6">
        <div className="text-center">
          <h1 className="text-8xl font-bold text-foreground">401</h1>
          <h2 className="text-lg font-normal text-muted-foreground">
            You must be logged in to access this content.
          </h2>
        </div>

        <Link href="/login">
          <Button variant="outline" className="cursor-pointer">
            Login
          </Button>
        </Link>
      </section>
    );
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(profile.role)) {
    return (
      <section className="w-full min-h-dvh flex flex-col justify-center items-center gap-6 px-6">
        <div className="text-center">
          <h1 className="text-8xl font-bold text-foreground">403</h1>
          <h2 className="text-lg font-normal text-muted-foreground">
            You are not authorized to access this content.
          </h2>
        </div>

        <Link href="/">
          <Button variant="outline" className="cursor-pointer">
            Back to home
          </Button>
        </Link>
      </section>
    );
  }

  return <>{children}</>;
}
