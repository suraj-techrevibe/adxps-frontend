"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@workspace/ui/components/button";
import { Card, CardContent } from "@workspace/ui/components/card";

import { visas } from "@/constants/visas";

export function VisaSidenav() {
  const pathname = usePathname();

  return (
    <Card className="shadow-none py-4 dark:bg-background">
      <CardContent className="px-4">
        <ul className="flex flex-col gap-1">
          {visas.map((item) => {
            return (
              <Link prefetch={false} key={item.id} href={item.href}>
                <li>
                  <Button
                    variant={item.href === pathname ? "secondary" : "ghost"}
                    size="lg"
                    className="w-full justify-start"
                  >
                    <item.icon />
                    {item.title}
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
