import React from "react";

export default function KirtanSaanjhLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="flex flex-col gap-6">{children}</div>;
}
