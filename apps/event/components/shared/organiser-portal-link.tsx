"use client";

import Link from "next/link";
import { UserRoleEnum } from "@workspace/types/user";
import { useAppSelector } from "@/hooks/use-app-selector";
import { useGetMyEventsQuery } from "@/store/api/eventApi";

export function OrganiserPortalLink({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const profile = useAppSelector((state) => state.profile.info);
  const hasGlobalEventAccess = [UserRoleEnum.ORGANISER, UserRoleEnum.EVENT_ADMIN, UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN].includes(profile?.role as UserRoleEnum);
  const { data: managedEvents } = useGetMyEventsQuery("limit=1&page=1", { skip: !profile || hasGlobalEventAccess });
  const href = hasGlobalEventAccess || Boolean(managedEvents?.totalResults) ? "/organiser/dashboard" : "/organiser/login";

  return <Link href={href} prefetch={false} className={className}>{children}</Link>;
}
