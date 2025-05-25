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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import { TaxReturnFormValues } from "@/schemas/tax-return-schema";
import { FileUploader } from "../ui/file-uploader";

export function TaxReturnIdentificationForm() {
  const form = useFormContext<TaxReturnFormValues>();

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Proof of Identity</CardTitle>
        <CardDescription>
          Please upload a valid identification document, such as a driver’s
          license or passport, to verify your identity. Ensure the document is
          clear and legible.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid grid-cols-1 gap-4">
        <FormField
          control={form.control}
          name="identificationDocs.files"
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
