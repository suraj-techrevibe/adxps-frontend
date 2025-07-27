"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  resetPasswordFormSchema,
  ResetPasswordFormValues,
} from "@/schemas/auth-schema";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { PasswordInput } from "@/components/ui/password-input";

type ResetPasswordFormTab = "code" | "password";

export function ResetPasswordForm() {
  const [activeTab, setActiveTab] = useState<ResetPasswordFormTab>("code");

  const form = useForm<ResetPasswordFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: {
      code: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function handleFormSubmit() {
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
    console.log("Resetting password...");
  }

  async function handleResendCode() {
    console.log("Sending code...");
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
                        pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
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

        <Button type="button" className="w-full" onClick={handleFormSubmit}>
          {activeTab === "code" ? "Continue" : "Submit"}
        </Button>

        {activeTab === "code" && (
          <p className="px-8 text-center text-sm text-muted-foreground">
            Didn&apos;t receive the code?&nbsp;
            <Button
              type="button"
              variant="link"
              className="text-primary hover:text-primary hover:underline underline-offset-4 px-0"
              onClick={handleResendCode}
            >
              Resend code
            </Button>
          </p>
        )}
      </form>
    </Form>
  );
}
