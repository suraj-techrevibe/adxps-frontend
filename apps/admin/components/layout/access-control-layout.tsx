"use client";

import React from "react";
import Link from "next/link";
import { Loader2Icon } from "lucide-react";

import { Button } from "@workspace/ui/components/button";

import { UserRoleEnum } from "@workspace/types/user";
import { useAppSelector } from "@/hooks/use-app-selector";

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
  const modules = ["EVENTS", "TRAVEL", "CONSULT", "INQUIRY", "ASSETS", "TAXATION", "REMIT", "TESTIMONIAL", "CAREER", "LOYALTY", "VOUCHERS", "ANALYTICS", "AGENTS", "ROLES", "USERS"];
  if (isLoading) {
    return (
      <section className="w-full min-h-dvh flex justify-center items-center">
        <Loader2Icon className="size-5 animate-spin" />
      </section>
    );
  }

  console.log("allowedRoles", allowedRoles);
  console.log("profile", profile);
  console.log("UserRoleEnum", UserRoleEnum);

  if (!profile) {
    return (
      <section className="w-full min-h-dvh flex flex-col justify-center items-center gap-6 px-6">
        <div className="text-center">
          <h1 className="text-8xl font-bold text-foreground">401</h1>
          <h2 className="text-lg font-normal text-muted-foreground">
            You must be logged in to access this content.
          </h2>
        </div>

        <Link href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH}/login`}>
          <Button variant="outline" className="cursor-pointer">
            Login
          </Button>
        </Link>
      </section>
    );
  }

  if (
    modules.length > 0 && profile.role !== UserRoleEnum.SUPER_ADMIN &&
    !profile.authorizedModules?.some((module) =>
      modules.includes(module as UserRoleEnum)
    )
  ) {
    return (
      <section className="w-full min-h-dvh flex flex-col justify-center items-center gap-6 px-6">
        <div className="text-center">
          <h1 className="text-8xl font-bold text-foreground">403</h1>
          <h2 className="text-lg font-normal text-muted-foreground">
            You are not authorized to access this content.
          </h2>
        </div>

        <Link href="/dashboard">
          <Button variant="outline" className="cursor-pointer">
            Back to Dashboard
          </Button>
        </Link>
      </section>
    );
  }

  return <>{children}</>;
}
