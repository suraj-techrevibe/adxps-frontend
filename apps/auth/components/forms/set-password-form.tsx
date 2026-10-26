"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { Loader2Icon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import { PasswordInput } from "@workspace/ui/components/password-input";
import { Button } from "@workspace/ui/components/button";
import { toast } from "@workspace/ui/components/sonner";

import { useResetPasswordMutation } from "@/store/api/auth-api";
import { passwordSchema } from "@/schemas/password";
import { ApiErrorResponse } from "@workspace/types/response";

const schema = z
  .object({
    password: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

export function SetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const code = searchParams.get("code");
  const isAgentInvite = searchParams.get("invite") === "agent";

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  if (!email || !code) {
    return (
      <p className="text-sm text-center text-muted-foreground">
        Invalid or expired link. Please use the{" "}
        <a href="/forgot-password" className="underline underline-offset-4 hover:text-foreground">
          Forgot Password
        </a>{" "}
        page to request a new one.
      </p>
    );
  }

  async function onSubmit(values: FormValues) {
    try {
      await resetPassword({ email: email!, code: code!, password: values.password }).unwrap();
      toast.success("Password set successfully. You can now log in.");
      router.push("/login");
    } catch (error: unknown) {
      let message = "Failed to set password. The link may have expired.";
      if (typeof error === "object" && error !== null && "data" in error) {
        message = (error.data as ApiErrorResponse["data"])?.message ?? message;
      }
      toast.error(message);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{isAgentInvite ? "Create your agent password" : "New Password"}</FormLabel>
              <FormControl>
                <PasswordInput placeholder="Enter new password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <PasswordInput placeholder="Confirm new password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {isAgentInvite && (
          <p className="text-sm text-muted-foreground">
            Use 8–20 characters with uppercase, lowercase, a number, and a special character.
          </p>
        )}
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? <Loader2Icon className="size-4 animate-spin" /> : isAgentInvite ? "Accept Invitation" : "Set Password & Activate Account"}
        </Button>
      </form>
    </Form>
  );
}
