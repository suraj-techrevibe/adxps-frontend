import React from "react";
import Link from "next/link";
import { PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type AdminListLayoutProps = {
  title: string;
  subtitle: string;
  createPagePathname?: string;
  children: React.ReactNode;
};

export function AdminListLayout({
  title,
  subtitle,
  createPagePathname,
  children,
}: AdminListLayoutProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight">{title}</h2>
          <p className="text-sm text-muted-foreground hidden sm:inline-block">
            {subtitle}
          </p>
        </div>

        {createPagePathname && (
          <Link prefetch={false} href={createPagePathname}>
            <Button variant="outline" size="default" className="cursor-pointer">
              <PlusIcon className="size-4" />
              Create
            </Button>
          </Link>
        )}
      </div>

      {children}
    </div>
  );
}
