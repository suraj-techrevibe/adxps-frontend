"use client";

import React from "react";

import { useGetProfileQuery } from "@/store/api/userApi";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { setProfileInfo } from "@/store/slices/profileSlice";

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const { data, isSuccess, isError } = useGetProfileQuery();

  React.useEffect(() => {
    if (data && isSuccess) {
      dispatch(setProfileInfo(data));
    }

    if (isError) {
      dispatch(setProfileInfo(null));
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, isSuccess, isError]);

  return <>{children}</>;
}
