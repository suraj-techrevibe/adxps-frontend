"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { consultServices } from "@/constants/consult/consult-services";

export function ConsultServiceSidenav() {
  const pathname = usePathname();

  return (
    <Card className="shadow-none py-4 dark:bg-background">
      <CardContent className="px-4">
        <ul className="flex flex-col gap-1">
          {consultServices.map((service) => {
            return (
              <Link prefetch={false} key={service.id} href={service.href}>
                <li>
                  <Button
                    variant={service.href === pathname ? "secondary" : "ghost"}
                    size="lg"
                    className="w-full justify-start"
                  >
                    <service.icon />
                    {service.title}
                  </Button>
                </li>
              </Link>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
