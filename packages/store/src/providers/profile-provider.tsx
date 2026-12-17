"use client";

import { type ReactNode, useEffect } from "react";

import { useGetProfileQuery } from "../api/user-api.js";
import { useAppDispatch } from "../index.js";
import { setProfileInfo } from "../slices/profile-slice.js";

export function ProfileProvider({ children }: { children: ReactNode }) {
  const { data, isLoading } = useGetProfileQuery();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isLoading) {
      dispatch(setProfileInfo(data ?? null));
    }
  }, [data, isLoading, dispatch]);

  return children;
}
