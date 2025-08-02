"use client";

import React from "react";
import Link from "next/link";
import { toast } from "sonner";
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
} from "@/components/ui/form";
import { UserRoleEnum } from "@/types/user";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/hooks/use-app-dispatch";
import { useLoginUserMutation } from "@/store/api/authApi";
import { setProfileInfo } from "@/store/slices/profileSlice";
import { PasswordInput } from "@/components/ui/password-input";
import { loginFormSchema, LoginFormValues } from "@/schemas/auth-schema";

export function LoginForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [loginUser, { isLoading }] = useLoginUserMutation();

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
      const res = await loginUser(formValues).unwrap();
      localStorage.setItem("accessToken", res.tokens.access.token);
      localStorage.setItem("refreshToken", res.tokens.refresh.token);

      dispatch(setProfileInfo(res.account));

      if (
        [UserRoleEnum.ADMIN, UserRoleEnum.SUPER_ADMIN].includes(
          res.account.role
        )
      ) {
        router.push("/admin/dashboard");
      } else {
        router.push("/profile");
      }
    } catch (error: any) {
      toast.error(error?.data?.message ?? "Failed to login");

      if ("status" in error && error.status === 403) {
        // TODO: send verification code when email isnot verified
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
