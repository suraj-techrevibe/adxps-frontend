import React from "react";
import Image from "next/image";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="bg-muted relative hidden lg:block">
        <Image
          alt="cover"
          src="https://yql40txm4p.ufs.sh/f/aZhp8BjcbDRN5pznpotShQ4L7GsX68zp2AEKbHBniPlVfxu1"
          width={600}
          height={600}
          className="fixed inset-0 w-1/2 h-full object-cover object-bottom dark:brightness-[0.2] dark:grayscale"
        />
      </div>

      <div className="bg-background flex min-h-dvh flex-col items-center justify-center gap-6 p-6 md:p-10">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
