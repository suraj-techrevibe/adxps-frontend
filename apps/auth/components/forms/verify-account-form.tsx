"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { Loader2Icon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@workspace/ui/components/input-otp";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { CountdownButton } from "@/components/shared/countdown-button";

import {
  useSendVerificationCodeMutation,
  useVerifyAccountMutation,
} from "@workspace/store/api/auth";
import {
  verifyAccountFormSchema,
  VerifyAccountFormValues,
} from "@/schemas/verify-account";
import { ApiErrorResponse } from "@workspace/types/response";

export function VerifyAccountForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [verifyAccount, { isLoading: isFormSubmitting }] =
    useVerifyAccountMutation();
  const [sendVerificationCode, { isLoading: isResendingCode }] =
    useSendVerificationCodeMutation();

  const form = useForm<VerifyAccountFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(verifyAccountFormSchema),
    defaultValues: {
      code: "",
    },
  });

  async function handleFormSubmit(formValues: VerifyAccountFormValues) {
    try {
      const email = searchParams.get("email");
      const referralCode = searchParams.get("referralCode");

      if (!email) {
        throw new Error("Email not found");
      }

      await verifyAccount({
        code: formValues.code,
        email,
        ...(referralCode && { referralCode: referralCode as string | undefined }),
      }).unwrap();
      toast.success("Account verified successfully");
      router.push("/login");
    } catch (error: unknown) {
      let errorMessage = "Failed to verify account";

      if (typeof error === "object" && error !== null && "data" in error) {
        errorMessage =
          (error.data as ApiErrorResponse["data"])?.message || errorMessage;
      }

      toast.error(errorMessage);
    }
  }

  async function handleResendCode(cb: () => void) {
    const email = searchParams.get("email");
    if (!email) {
      toast.error("Email not found");
      return;
    }

    toast.promise(sendVerificationCode({ email }), {
      loading: "Sending verification code",
      success: () => {
        cb();
        return "Verification code sent successfully";
      },
      error: (res) => res?.data?.message ?? "Failed to send verification code",
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="flex flex-col gap-4"
      >
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem className="flex flex-col items-center justify-center">
              <FormControl>
                <InputOTP maxLength={6} pattern="^[a-zA-Z0-9]+$" {...field}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isFormSubmitting}>
          {isFormSubmitting ? (
            <Loader2Icon className="size-4 animate-spin" />
          ) : (
            "Submit"
          )}
        </Button>

        <div className="flex justify-center items-center gap-1">
          <p className="text-center text-sm text-muted-foreground">
            Didn&apos;t receive the code?&nbsp;
          </p>
          <CountdownButton
            action={handleResendCode}
            disabled={isResendingCode || isFormSubmitting}
          >
            Resend code
          </CountdownButton>
        </div>
      </form>
    </Form>
  );
}
