"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Loader2Icon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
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
import { Tabs, TabsContent } from "@workspace/ui/components/tabs";
import { CountdownButton } from "@/components/shared/countdown-button";
import { PasswordInput } from "@workspace/ui/components/password-input";

import {
  useForgotPasswordMutation,
  useResetPasswordMutation,
} from "@workspace/store/api/auth";
import {
  resetPasswordFormSchema,
  ResetPasswordFormValues,
} from "@/schemas/reset-password";
import { cn } from "@workspace/ui/lib/utils";
import { ApiErrorResponse } from "@workspace/types/response";

type ResetPasswordFormTab = "code" | "password";

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<ResetPasswordFormTab>("code");

  const [resetPassword, { isLoading: isFormSubmitting }] =
    useResetPasswordMutation();
  const [forgotPassword, { isLoading: isResendingCode }] =
    useForgotPasswordMutation();

  const form = useForm<ResetPasswordFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: {
      code: "",
      password: "",
      confirmPassword: "",
    },
  });

  function handleBackButton() {
    if (activeTab === "password") {
      setActiveTab("code");
    }
  }

  async function handleSubmitButton() {
    let isValid = false;

    if (activeTab === "code") {
      isValid = await form.trigger(["code"]);
    } else if (activeTab === "password") {
      isValid = await form.trigger(["password", "confirmPassword"]);
    }

    if (isValid) {
      if (activeTab === "code") {
        setActiveTab("password");
      } else if (activeTab === "password") {
        handleResetPassword();
      }
    }
  }

  async function handleResetPassword() {
    try {
      const formValues = form.getValues();
      const email = searchParams.get("email");

      if (!email) {
        throw new Error("Email not found.");
      }

      await resetPassword({
        email: email,
        code: formValues.code,
        password: formValues.password,
      }).unwrap();
      toast.success("Password reset successfully.");
      router.push("/login");
    } catch (error: unknown) {
      let errorMessage = "Failed to reset password";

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

    toast.promise(forgotPassword({ email }), {
      loading: "Sending reset password code",
      success: () => {
        cb();
        return "Reset Password code sent successfully";
      },
      error: (res) =>
        res?.data?.message ?? "Failed to send reset password code",
    });
  }

  return (
    <Form {...form}>
      <form className="flex flex-col gap-4">
        <Tabs value={activeTab}>
          <TabsContent value="code" className="mt-0">
            <div className="flex flex-col gap-4">
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem className="flex flex-col items-center justify-center">
                    <FormControl>
                      <InputOTP
                        maxLength={6}
                        pattern="^[a-zA-Z0-9]+$"
                        {...field}
                      >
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
            </div>
          </TabsContent>

          <TabsContent value="password" className="mt-0">
            <div className="flex flex-col gap-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <PasswordInput placeholder="Password" {...field} />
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
                        placeholder="Confirm password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            disabled={activeTab === "code" || isFormSubmitting}
            onClick={handleBackButton}
            className={cn("flex-1", activeTab === "code" && "sr-only")}
          >
            Back
          </Button>
          <Button
            type="button"
            onClick={handleSubmitButton}
            className="flex-1"
            disabled={isFormSubmitting}
          >
            {isFormSubmitting ? (
              <Loader2Icon className="size-4 animate-spin" />
            ) : activeTab === "code" ? (
              "Continue"
            ) : (
              "Submit"
            )}
          </Button>
        </div>

        <div
          className={cn(
            "flex justify-center items-center gap-1",
            activeTab === "password" && "sr-only"
          )}
        >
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
