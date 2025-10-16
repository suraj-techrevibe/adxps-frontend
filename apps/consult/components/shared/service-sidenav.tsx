"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@workspace/ui/components/button";
import { Card, CardContent } from "@workspace/ui/components/card";

import { services } from "@/constants/services";

export function ServiceSidenav() {
  const pathname = usePathname();

  return (
    <Card className="shadow-none py-4 dark:bg-background">
      <CardContent className="px-4">
        <ul className="flex flex-col gap-1">
          {services.map((service) => {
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
