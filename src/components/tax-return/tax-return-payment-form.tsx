"use client";

import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import { FileUploader } from "@/components/ui/file-uploader";
import { TaxReturnFormValues } from "@/schemas/tax-return-schema";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function TaxReturnPaymentForm() {
  const form = useFormContext<TaxReturnFormValues>();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Payment Confirmation</CardTitle>
        <CardDescription>
          Please make an initial payment of $50* to the account listed below and
          upload a screenshot of the bank transaction as proof of payment.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid grid-cols-1 gap-4">
        <Alert>
          <AlertTitle>Account Details</AlertTitle>
          <AlertDescription>
            Account Name: GLOBAL TAXATION AND FIN <br /> BSB: 062692 <br />
            Account Number: 77901516
          </AlertDescription>
        </Alert>

        <FormField
          control={form.control}
          name="paymentDocs.files"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Document</FormLabel>
              <FormControl>
                <FileUploader
                  multiple={false}
                  maxFileCount={1}
                  maxSize={2 * 1024 * 1024}
                  accept={{
                    ["image/*"]: [".png", ".jpg", ".jpeg"],
                  }}
                  value={field.value}
                  onValueChange={field.onChange}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
