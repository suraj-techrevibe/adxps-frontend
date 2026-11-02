"use client";

import { Loader2Icon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAppSelector } from "@/hooks/use-app-selector";

export function OrganiserAccessGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { info, isLoading } = useAppSelector((state) => state.profile);

  useEffect(() => {
    if (!isLoading && !info)
      router.replace(
        `/organiser/login?returnTo=${encodeURIComponent(pathname)}`,
      );
  }, [info, isLoading, pathname, router]);

  if (isLoading || !info)
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <Loader2Icon className="size-5 animate-spin" />
      </div>
    );
  return <>{children}</>;
}
