"use client";

import Link from "next/link";
import { toast } from "sonner";
import Image from "next/image";
import { XIcon } from "lucide-react";
import React, { useState } from "react";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { formatBytes } from "@/helpers/format-bytes";
import { uploadAsset } from "@/services/asset-service";
import { FileUploader } from "@/components/ui/file-uploader";
import { TaxFilingFormValues } from "@/schemas/taxation-schema";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function TaxFilingThirdForm() {
  const [isIdentificationDocUploading, setIsIdentificationDocUploading] =
    useState<boolean>(false);
  const [isPaymentDocUploading, setIsPaymentDocUploading] =
    useState<boolean>(false);
  const form = useFormContext<TaxFilingFormValues>();

  async function handleUploadIdentificationDoc(files: File[]) {
    try {
      if (files[0]) {
        const formData = new FormData();
        formData.append("file", files[0]);

        setIsIdentificationDocUploading(true);
        const asset = await uploadAsset(formData);
        form.setValue("identificationDoc.asset", asset);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to upload identification document.");
    } finally {
      setIsIdentificationDocUploading(false);
    }
  }

  async function handleUploadPaymentDoc(files: File[]) {
    try {
      if (files[0]) {
        const formData = new FormData();
        formData.append("file", files[0]);

        setIsPaymentDocUploading(true);
        const asset = await uploadAsset(formData);
        form.setValue("paymentDoc.asset", asset);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to upload payment document.");
    } finally {
      setIsPaymentDocUploading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Bank Information</p>
          <p className="text-muted-foreground text-sm">
            Please provide the bank account details below and ensure they are
            accurate, as your tax refund will be deposited into this account.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="bank.accountHolderName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Account holder name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter holder name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bank.bsbNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>BSB number</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="Enter bsb number"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bank.accountNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Account number</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="Enter account number"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bank.bankName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bank name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter bank name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Proof of Identity</p>
          <p className="text-muted-foreground text-sm">
            Please upload a valid identification document, such as a driver’s
            license or passport, to verify your identity. Ensure the document is
            clear and legible.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <FormField
            control={form.control}
            name="identificationDoc.files"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Identity Document</FormLabel>
                <FormControl>
                  <div className="flex flex-col gap-6">
                    <FileUploader
                      multiple={false}
                      maxFileCount={1}
                      maxSize={2 * 1024 * 1024}
                      accept={{
                        ["image/*"]: [".png", ".jpg", ".jpeg"],
                      }}
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={
                        isIdentificationDocUploading ||
                        !!form.watch("identificationDoc.asset")
                      }
                      onUpload={handleUploadIdentificationDoc}
                    />
                    {!!form.watch("identificationDoc.asset") && (
                      <div className="relative flex items-center gap-2.5 px-3">
                        <div className="flex flex-1 gap-2.5">
                          <Image
                            src={form.watch("identificationDoc.asset.url")}
                            alt={form.watch(
                              "identificationDoc.asset.originalFilename"
                            )}
                            width={48}
                            height={48}
                            loading="lazy"
                            className="aspect-square shrink-0 rounded-md object-cover"
                          />
                          <div className="flex flex-col gap-px">
                            <p className="line-clamp-1 text-sm font-medium text-foreground/80">
                              {form.watch(
                                "identificationDoc.asset.originalFilename"
                              )}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatBytes(
                                form.watch("identificationDoc.asset.bytes")
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="size-7"
                            onClick={() => {
                              form.setValue(
                                "identificationDoc.asset",
                                undefined
                              );
                              form.setValue("identificationDoc.files", []);
                            }}
                          >
                            <XIcon className="size-4" aria-hidden="true" />
                            <span className="sr-only">Remove file</span>
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </FormControl>
                <FormDescription>
                  Please note that only image files in PNG, JPG, or JPEG format
                  are supported.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Payment Confirmation</p>
          <p className="text-muted-foreground text-sm">
            Please check the pricing for your service{" "}
            <Link
              prefetch={false}
              href="/taxation/pricing"
              target="_blank"
              className="underline"
            >
              here
            </Link>
            , make the payment based on the service you want, and upload a
            screenshot of the bank transaction as proof of payment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <Alert>
            <AlertTitle>Account Details</AlertTitle>
            <AlertDescription>
              Account Name: Expert Business and Tax Advisory
              <br />
              BSB: 062000
              <br />
              Account Number: 16265667
              <br />
              Reference: Your Name_Tax
            </AlertDescription>
          </Alert>

          <FormField
            control={form.control}
            name="paymentDoc.files"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bank Payment Receipt</FormLabel>
                <FormControl>
                  <div className="flex flex-col gap-6">
                    <FileUploader
                      multiple={false}
                      maxFileCount={1}
                      maxSize={2 * 1024 * 1024}
                      accept={{
                        ["image/*"]: [".png", ".jpg", ".jpeg"],
                      }}
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={
                        isPaymentDocUploading ||
                        !!form.watch("paymentDoc.asset")
                      }
                      onUpload={handleUploadPaymentDoc}
                    />
                    {!!form.watch("paymentDoc.asset") && (
                      <div className="relative flex items-center gap-2.5 px-3">
                        <div className="flex flex-1 gap-2.5">
                          <Image
                            src={form.watch("paymentDoc.asset.url")}
                            alt={form.watch(
                              "paymentDoc.asset.originalFilename"
                            )}
                            width={48}
                            height={48}
                            loading="lazy"
                            className="aspect-square shrink-0 rounded-md object-cover"
                          />
                          <div className="flex flex-col gap-px">
                            <p className="line-clamp-1 text-sm font-medium text-foreground/80">
                              {form.watch("paymentDoc.asset.originalFilename")}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatBytes(
                                form.watch("paymentDoc.asset.bytes")
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="size-7"
                            onClick={() => {
                              form.setValue("paymentDoc.asset", undefined);
                              form.setValue("paymentDoc.files", []);
                            }}
                          >
                            <XIcon className="size-4" aria-hidden="true" />
                            <span className="sr-only">Remove file</span>
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </FormControl>
                <FormDescription>
                  Please note that only image files in PNG, JPG, or JPEG format
                  are supported.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">
            Declaration and Additional Information
          </p>
          <p className="text-muted-foreground text-sm">
            Please provide any additional notes if applicable, and confirm your
            consent to proceed with the information submitted.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <FormField
            name="notes"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Do you have any additional notes or comments regarding your
                  income taxes for us?
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Enter notes"
                    className="resize-none"
                    rows={5}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="hasAgreed"
            control={form.control}
            render={({ field }) => (
              <FormItem className="flex items-start gap-4 my-2">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <FormLabel>
                  I declare that all information provided in this submission is
                  complete and accurate. I also declare that I have supporting
                  documents and receipts as required by ATO and that it is MY
                  responsibility to keep these documents in case of ATO review
                  for a minimum of 6 years from the date of this filing. I
                  understand that Manjeet Ghimire is completing my return based
                  on the information provided by myself.
                </FormLabel>
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
}
