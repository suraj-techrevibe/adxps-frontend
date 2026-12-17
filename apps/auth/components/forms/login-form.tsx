"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Loader2Icon } from "lucide-react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { PasswordInput } from "@workspace/ui/components/password-input";

import { UserRoleEnum, hasAdminPortalAccess } from "@workspace/types/user";
import { useLoginUserMutation } from "@workspace/store/api/auth";
import {
  useGetProfileQuery,
  useLazyGetProfileQuery,
} from "@workspace/store/api/user";
import { ApiErrorResponse } from "@workspace/types/response";
import { loginFormSchema, LoginFormValues } from "@/schemas/login";

export function LoginForm() {
  const router = useRouter();
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const [getProfile] = useLazyGetProfileQuery();
  const { data: currentUser } = useGetProfileQuery();

  React.useEffect(() => {
    if (currentUser && hasAdminPortalAccess(currentUser)) {
      window.location.replace(
        `${process.env.NEXT_PUBLIC_DOMAIN_ADMIN ?? "http://localhost:3003"}/dashboard`
      );
    }
  }, [currentUser]);

  const form = useForm<LoginFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function handleFormSubmit(formValues: LoginFormValues) {
    try {
      await loginUser(formValues).unwrap();
      const user = await getProfile().unwrap();

      if (hasAdminPortalAccess(user)) {
        window.location.href = `${process.env.NEXT_PUBLIC_DOMAIN_ADMIN ?? "http://localhost:3003"}/dashboard`;
      } else if (user.role === UserRoleEnum.ORGANISER) {
        window.location.href = `${process.env.NEXT_PUBLIC_DOMAIN_EVENT ?? "http://localhost:3007"}/organiser/dashboard`;
      } else {
        window.location.href = process.env.NEXT_PUBLIC_DOMAIN_CORE ?? "http://localhost:3000";
      }
    } catch (error) {
      let errorMessage = "Failed to login";

      if (typeof error === "object" && error !== null && "data" in error) {
        errorMessage =
          (error.data as ApiErrorResponse["data"])?.message || errorMessage;
      }

      toast.error(errorMessage);

      if (
        typeof error === "object" &&
        error !== null &&
        "status" in error &&
        error.status === 403
      ) {
        router.push(
          `/verify-account?email=${encodeURIComponent(formValues.email)}`
        );
      }
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-4"
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Enter email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <PasswordInput placeholder="Enter password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Link
            prefetch={false}
            href="/forgot-password"
            className="text-sm hover:underline underline-offset-4"
          >
            Forgot Password?
          </Link>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <Loader2Icon className="size-4 animate-spin" />
          ) : (
            "Login"
          )}
        </Button>
      </form>
    </Form>
  );
}
