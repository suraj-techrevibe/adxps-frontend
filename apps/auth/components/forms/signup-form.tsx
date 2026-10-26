"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { Loader2Icon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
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

import { useSignupUserMutation } from "@/store/api/auth-api";
import { ApiErrorResponse } from "@workspace/types/response";
import { signupFormSchema, SignupFormValues } from "@/schemas/signup";
import { PhoneInput } from "@workspace/ui/components/phone-input";

export function SignupForm() {
  const router = useRouter();
  const [signupUser, { isLoading }] = useSignupUserMutation();
  const searchParams = useSearchParams();
  const referralCode = searchParams.get("referralCode");
  const agentReferralId = searchParams.get("referralId");
  const agentReferralToken = searchParams.get("referralToken");

  const form = useForm<SignupFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(signupFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function handleFormSubmit(formValues: SignupFormValues) {
    try {
      await signupUser({ ...formValues, agentReferralId: agentReferralId ?? undefined, agentReferralToken: agentReferralToken ?? undefined }).unwrap();
      toast.success("Verification email sent. Please check your email.");
      router.push(
        `/verify-account?email=${encodeURIComponent(formValues.email)}&referralCode=${encodeURIComponent(referralCode ?? "")}`
      );
    } catch (error: unknown) {
      let errorMessage = "Failed to signup";

      if (typeof error === "object" && error !== null && "data" in error) {
        errorMessage =
          (error.data as ApiErrorResponse["data"])?.message || errorMessage;
      }

      toast.error(errorMessage);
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
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <PhoneInput
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Enter phone number"
                  defaultCountry="AU"
                  className="w-full"
                />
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

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <PasswordInput
                  placeholder="Enter confirm password"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <Loader2Icon className="size-4 animate-spin" />
          ) : (
            "Signup"
          )}
        </Button>
      </form>
    </Form>
  );
}
