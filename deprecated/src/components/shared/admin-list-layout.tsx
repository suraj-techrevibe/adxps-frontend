import React from "react";

type AdminListLayoutProps = {
  title: string;
  subtitle: string;
  actionBar?: React.ReactNode;
  children: React.ReactNode;
};

export function AdminListLayout({
  title,
  subtitle,
  actionBar = null,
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

        {actionBar}
      </div>

      {children}
    </div>
  );
}
