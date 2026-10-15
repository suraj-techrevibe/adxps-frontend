"use client";

import React from "react";

import { useGetProfileQuery } from "@/store/api/user-api";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { setProfileInfo } from "@/store/slices/profile-slice";

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { data, isSuccess, isError, isLoading } = useGetProfileQuery();

  React.useEffect(() => {
    if (data && isSuccess) {
      dispatch(setProfileInfo(data));
    }

    if (isError && !isLoading) {
      dispatch(setProfileInfo(null));
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, isSuccess, isError, isLoading, dispatch]);

  return <>{children}</>;
}
