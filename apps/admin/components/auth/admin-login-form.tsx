"use client";

import React from "react";
import Link from "next/link";
import { Loader2Icon } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@workspace/ui/components/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { PasswordInput } from "@workspace/ui/components/password-input";
import { toast } from "@workspace/ui/components/sonner";
import { ApiErrorResponse } from "@workspace/types/response";
import { hasAdminPortalAccess, User } from "@workspace/types/user";

import { useAppDispatch } from "@workspace/store";
import { firstAccessibleAdminPath } from "@/lib/access";
import { useLoginUserMutation, useLogoutUserMutation } from "@workspace/store/api/auth";
import { useLazyGetProfileQuery } from "@/store/api/user-api";
import { apiSlice } from "@workspace/store/api-slice";
import { resetProfile, setProfileInfo } from "@workspace/store/slices/profile";

type LoginValues = { email: string; password: string };

export function AdminLoginForm({ existingProfile }: { existingProfile?: User | null }) {
  const dispatch = useAppDispatch();
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const [logoutUser] = useLogoutUserMutation();
  const [getProfile] = useLazyGetProfileQuery();
  const form = useForm<LoginValues>({ defaultValues: { email: "", password: "" } });

  React.useEffect(() => {
    if (existingProfile && hasAdminPortalAccess(existingProfile)) {
      window.location.replace(firstAccessibleAdminPath(existingProfile));
    }
  }, [existingProfile]);

  async function handleSubmit(values: LoginValues) {
    try {
      await loginUser(values).unwrap();
      const profile = await getProfile().unwrap();
      if (!hasAdminPortalAccess(profile)) {
        await logoutUser().unwrap().catch(() => undefined);
        dispatch(resetProfile());
        dispatch(apiSlice.util.resetApiState());
        toast.error("Your account is not authorized to access the admin portal.");
        return;
      }
      dispatch(setProfileInfo(profile));
      window.location.replace(firstAccessibleAdminPath(profile));
    } catch (error: unknown) {
      let message = "Failed to login";
      if (typeof error === "object" && error !== null && "data" in error) {
        message = (error.data as ApiErrorResponse["data"])?.message ?? message;
      }
      toast.error(message);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col gap-5">
        <FormField control={form.control} name="email" rules={{ required: "Email is required" }} render={({ field }) => (
          <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="Enter your email" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <FormField control={form.control} name="password" rules={{ required: "Password is required" }} render={({ field }) => (
          <FormItem><FormLabel>Password</FormLabel><FormControl><PasswordInput placeholder="Enter your password" {...field} /></FormControl><FormMessage /></FormItem>
        )} />
        <div className="flex justify-end">
          <Link
            href={`${process.env.NEXT_PUBLIC_DOMAIN_AUTH ?? "http://localhost:3001"}/forgot-password`}
            className="text-sm hover:underline underline-offset-4"
          >
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? <Loader2Icon className="size-4 animate-spin" /> : "Login"}
        </Button>
      </form>
    </Form>
  );
}
