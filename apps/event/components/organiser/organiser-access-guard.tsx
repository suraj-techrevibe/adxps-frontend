"use client";

import { Loader2Icon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAppSelector } from "@/hooks/use-app-selector";
import { UserRoleEnum } from "@workspace/types/user";
import { useGetMyEventsQuery } from "@/store/api/eventApi";

export function OrganiserAccessGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { info, isLoading } = useAppSelector((state) => state.profile);
  const hasGlobalEventAccess = [
    UserRoleEnum.ORGANISER,
    UserRoleEnum.EVENT_ADMIN,
    UserRoleEnum.ADMIN,
    UserRoleEnum.SUPER_ADMIN,
  ].includes(info?.role as UserRoleEnum);
  const { data: managedEvents, isLoading: eventsLoading, isError: eventsError } = useGetMyEventsQuery(
    "limit=1&page=1",
    { skip: !info || hasGlobalEventAccess },
  );
  const isAuthorised = hasGlobalEventAccess || Boolean(managedEvents?.totalResults);

  useEffect(() => {
    if (!isLoading && !info)
      router.replace(
        `/organiser/login?returnTo=${encodeURIComponent(pathname)}`,
      );
    else if (!isLoading && !eventsLoading && info && (eventsError || !isAuthorised)) router.replace("/");
  }, [eventsError, eventsLoading, info, isAuthorised, isLoading, pathname, router]);

  if (isLoading || eventsLoading || !info || (!isAuthorised && !eventsError))
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <Loader2Icon className="size-5 animate-spin" />
      </div>
    );
  return <>{children}</>;
}
