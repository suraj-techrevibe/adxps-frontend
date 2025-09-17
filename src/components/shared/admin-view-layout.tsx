"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ChevronLeftIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type AdminViewLayoutProps = {
  title: string;
  subtitle: string;
  fallbackRoute: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};

export function AdminViewLayout({
  title,
  subtitle,
  fallbackRoute,
  action,
  children,
}: AdminViewLayoutProps) {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackRoute);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            size="icon"
            variant="outline"
            className="cursor-pointer"
            onClick={goBack}
          >
            <ChevronLeftIcon className="size-4" />
          </Button>

          <div className="flex flex-col justify-center">
            <h2 className="text-xl font-bold tracking-tight">{title}</h2>
            <p className="hidden sm:block text-sm text-muted-foreground">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center">{action}</div>
      </div>

      {children}
    </div>
  );
}
