"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  verifyAccountFormSchema,
  VerifyAccountFormValues,
} from "@/schemas/auth-schema";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";

export function VerifyAccountForm() {
  const form = useForm<VerifyAccountFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(verifyAccountFormSchema),
    defaultValues: {
      code: "",
    },
  });

  async function handleFormSubmit(values: VerifyAccountFormValues) {
    console.log(values);
  }

  async function handleResendCode() {
    console.log("Sending code...");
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

        <Button type="submit">Submit</Button>

        <p className="px-8 text-center text-sm text-muted-foreground">
          Didn&apos;t receive the code?&nbsp;
          <Button
            type="button"
            variant="link"
            className="text-primary hover:text-primary hover:underline underline-offset-4 px-0 cursor-pointer"
            onClick={handleResendCode}
          >
            Resend code
          </Button>
        </p>
      </form>
    </Form>
  );
}
