"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useFormContext } from "react-hook-form";
import { UploadIcon, XIcon } from "lucide-react";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@workspace/ui/components/form";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert";
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
  FileUploadTrigger,
} from "@workspace/ui/components/file-upload";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Textarea } from "@workspace/ui/components/textarea";
import { Checkbox } from "@workspace/ui/components/checkbox";

import { useUploadAssetMutation } from "@/store/api/asset-api";
import { TaxFilingFormValues } from "@/schemas/tax-filing-form";
import { FieldBox } from "@/components/tax-filing/field-box";

export function TaxFilingThirdForm() {
  const [uploadIdentificationDoc, { isLoading: isIdentificationDocUploading }] =
    useUploadAssetMutation();
  const [uploadPaymentDoc, { isLoading: isPaymentDocUploading }] =
    useUploadAssetMutation();

  const form = useFormContext<TaxFilingFormValues>();

  const onFileReject = React.useCallback(
    (_file: File, message: string) => {
      form.setError("identificationDoc.files", {
        type: "validate",
        message,
      });
    },
    [form]
  );

  async function handleUploadIdentificationDoc(files: File[]) {
    try {
      if (files[0]) {
        const formData = new FormData();
        formData.append("file", files[0]);

        const asset = await uploadIdentificationDoc(formData).unwrap();
        form.setValue("identificationDoc", { asset: asset.url, files: [] });
        form.clearErrors("identificationDoc.files");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "An unknown error occurred while uploading."
      );
      form.setValue("identificationDoc.files", []);
    }
  }

  async function handleUploadPaymentDoc(files: File[]) {
    try {
      if (files[0]) {
        const formData = new FormData();
        formData.append("file", files[0]);

        const asset = await uploadPaymentDoc(formData).unwrap();
        form.setValue("paymentDoc", { asset: asset.url, files: [] });
        form.clearErrors("paymentDoc.files");
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "An unknown error occurred while uploading."
      );
      form.setValue("paymentDoc.files", []);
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
                <FieldBox label="Account holder name">
                  <FormControl>
                    <Input placeholder="Enter holder name" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                  </FormControl>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bank.bsbNumber"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="BSB number">
                  <FormControl>
                    <Input type="number" placeholder="Enter bsb number" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                  </FormControl>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bank.accountNumber"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Account number">
                  <FormControl>
                    <Input type="number" placeholder="Enter account number" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                  </FormControl>
                </FieldBox>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bank.bankName"
            render={({ field }) => (
              <FormItem>
                <FieldBox label="Bank name">
                  <FormControl>
                    <Input placeholder="Enter bank name" {...field} className="border-0 shadow-none p-0 h-auto focus-visible:ring-0 bg-transparent" />
                  </FormControl>
                </FieldBox>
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

        <FormField
          control={form.control}
          name="identificationDoc.files"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Identity Document</FormLabel>
              <FormControl>
                <FileUpload
                  maxFiles={1}
                  multiple={false}
                  maxSize={1 * 1024 * 1024}
                  accept="image/png, image/jpg, image/jpeg"
                  className="w-full"
                  value={field.value}
                  onValueChange={field.onChange}
                  onUpload={handleUploadIdentificationDoc}
                  onFileReject={onFileReject}
                  disabled={
                    isIdentificationDocUploading ||
                    !!form.watch("identificationDoc.asset")
                  }
                >
                  <FileUploadDropzone>
                    <div className="flex flex-col items-center gap-1 text-center">
                      <div className="flex items-center justify-center rounded-full border p-2.5">
                        <UploadIcon className="size-6 text-muted-foreground" />
                      </div>
                      <p className="font-medium text-sm">
                        Drag & drop files here
                      </p>
                      <p className="text-muted-foreground text-xs">
                        Or click to browse (max 1 files, up to 1MB each)
                      </p>
                    </div>
                    <FileUploadTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2 w-fit"
                      >
                        Browse files
                      </Button>
                    </FileUploadTrigger>
                  </FileUploadDropzone>

                  <FileUploadList>
                    {field.value.map((file, index) => (
                      <FileUploadItem key={index} value={file}>
                        <FileUploadItemPreview />
                        <FileUploadItemMetadata />
                        <FileUploadItemDelete asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-7"
                            onClick={() => {
                              form.setValue(
                                "identificationDoc.asset",
                                undefined
                              );
                              form.setValue("identificationDoc.files", []);
                            }}
                            disabled={isIdentificationDocUploading}
                          >
                            {isIdentificationDocUploading ? (
                              <Spinner />
                            ) : (
                              <XIcon />
                            )}
                          </Button>
                        </FileUploadItemDelete>
                      </FileUploadItem>
                    ))}
                  </FileUploadList>
                </FileUpload>
              </FormControl>

              {form.watch("identificationDoc.asset") && (
                <div className="flex flex-col gap-2">
                  <div className="relative flex items-center justify-between gap-2.5 rounded-md border p-3">
                    <Image
                      src={form.watch("identificationDoc.asset") ?? ""}
                      alt="identification-doc"
                      width={40}
                      height={40}
                      unoptimized={true}
                      className="size-10 rounded border object-cover"
                    />

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-7"
                      onClick={() =>
                        form.setValue("identificationDoc.asset", undefined)
                      }
                    >
                      <XIcon />
                    </Button>
                  </div>
                </div>
              )}

              <FormDescription>
                Please note that only image files in PNG, JPG, or JPEG format
                are supported.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Payment Confirmation</p>
          <p className="text-muted-foreground text-sm">
            Please check the pricing for your service{" "}
            <Link
              prefetch={false}
              href="/pricing"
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
              Account Name: Enfinite Advisory PTY LTD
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
                  <FileUpload
                    maxFiles={1}
                    multiple={false}
                    maxSize={1 * 1024 * 1024}
                    accept="image/png, image/jpg, image/jpeg"
                    className="w-full"
                    value={field.value}
                    onValueChange={field.onChange}
                    onUpload={handleUploadPaymentDoc}
                    onFileReject={onFileReject}
                    disabled={
                      isPaymentDocUploading || !!form.watch("paymentDoc.asset")
                    }
                  >
                    <FileUploadDropzone>
                      <div className="flex flex-col items-center gap-1 text-center">
                        <div className="flex items-center justify-center rounded-full border p-2.5">
                          <UploadIcon className="size-6 text-muted-foreground" />
                        </div>
                        <p className="font-medium text-sm">
                          Drag & drop files here
                        </p>
                        <p className="text-muted-foreground text-xs">
                          Or click to browse (max 1 files, up to 1MB each)
                        </p>
                      </div>
                      <FileUploadTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2 w-fit"
                        >
                          Browse files
                        </Button>
                      </FileUploadTrigger>
                    </FileUploadDropzone>

                    <FileUploadList>
                      {field.value.map((file, index) => (
                        <FileUploadItem key={index} value={file}>
                          <FileUploadItemPreview />
                          <FileUploadItemMetadata />
                          <FileUploadItemDelete asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-7"
                              onClick={() => {
                                form.setValue("paymentDoc.asset", undefined);
                                form.setValue("paymentDoc.files", []);
                              }}
                              disabled={isPaymentDocUploading}
                            >
                              {isPaymentDocUploading ? <Spinner /> : <XIcon />}
                            </Button>
                          </FileUploadItemDelete>
                        </FileUploadItem>
                      ))}
                    </FileUploadList>
                  </FileUpload>
                </FormControl>

                {form.watch("paymentDoc.asset") && (
                  <div className="flex flex-col gap-2">
                    <div className="relative flex items-center justify-between gap-2.5 rounded-md border p-3">
                      <Image
                        src={form.watch("paymentDoc.asset") ?? ""}
                        alt="payment-doc"
                        width={40}
                        height={40}
                        unoptimized={true}
                        className="size-10 rounded border object-cover"
                      />

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-7"
                        onClick={() =>
                          form.setValue("paymentDoc.asset", undefined)
                        }
                      >
                        <XIcon />
                      </Button>
                    </div>
                  </div>
                )}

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
                <FieldBox label="Do you have any additional notes or comments regarding your income taxes for us?">
                  <FormControl>
                    <Textarea placeholder="Enter notes" className="border-0 shadow-none p-0 focus-visible:ring-0 bg-transparent resize-none" rows={5} {...field} />
                  </FormControl>
                </FieldBox>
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
