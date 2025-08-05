"use client";

import React from "react";
import { toast } from "sonner";
import Image from "next/image";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { CalendarIcon, XIcon } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  travelFlightDealFormSchema,
  TravelFlightDealFormValues,
} from "@/schemas/travel-schema";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/format-bytes";
import { Calendar } from "@/components/ui/calendar";
import { uploadAsset } from "@/services/asset-service";
import { FileUploader } from "@/components/ui/file-uploader";
import { travelTypeOptions } from "@/constants/travel/travel-type-options";
import { ticketCategoryOptions } from "@/constants/travel/ticket-category-options";
import { travelFlightDealStatuses } from "@/constants/travel/travel-flight-deal-statuses";

export function TravelFlightDealForm() {
  const [isCoverUploading, setIsCoverUploading] =
    React.useState<boolean>(false);

  const form = useForm<TravelFlightDealFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(travelFlightDealFormSchema),
    defaultValues: {
      travelType: "",
      ticketCategory: "",
      departureLocation: "",
      destinationLocation: "",
      validFrom: null,
      validUntil: null,
      price: "",
      cover: {
        files: [],
        asset: undefined,
      },
      status: "",
      order: "0",
    },
  });

  async function handleUploadCover(files: File[]) {
    try {
      if (files[0]) {
        const formData = new FormData();
        formData.append("file", files[0]);

        setIsCoverUploading(true);
        const asset = await uploadAsset(formData);
        form.setValue("cover.asset", asset);
      }
    } catch {
      toast.error("Failed to upload identification document.");
    } finally {
      setIsCoverUploading(false);
    }
  }

  function handleFormSubmit(formValues: TravelFlightDealFormValues) {}

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start"
      >
        <FormField
          control={form.control}
          name="travelType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Travel type</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {travelTypeOptions.map((option) => {
                    return (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="ticketCategory"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ticket category</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {ticketCategoryOptions.map((option) => {
                    return (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="departureLocation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Departure Location</FormLabel>
              <FormControl>
                <Input placeholder="Enter location" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="destinationLocation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Destination Location</FormLabel>
              <FormControl>
                <Input placeholder="Enter location" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="validFrom"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Valid From</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full pl-3 text-left font-normal hover:bg-background text-foreground hover:text-foreground",
                        !field.value &&
                          "text-muted-foreground hover:text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Select a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value ?? undefined}
                    onSelect={field.onChange}
                    autoFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="validUntil"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Valid Until</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full pl-3 text-left font-normal hover:bg-background text-foreground hover:text-foreground",
                        !field.value &&
                          "text-muted-foreground hover:text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Select a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value ?? undefined}
                    onSelect={field.onChange}
                    autoFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Price</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter amount" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="cover.files"
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <FormLabel>Cover</FormLabel>
              <div className="flex flex-col gap-6">
                <FormControl>
                  <FileUploader
                    multiple={false}
                    maxFileCount={1}
                    maxSize={200 * 1024}
                    accept={{
                      ["image/*"]: [".png", ".jpg", ".jpeg"],
                    }}
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isCoverUploading || !!form.watch("cover.asset")}
                    onUpload={handleUploadCover}
                  />
                </FormControl>

                {!!form.watch("cover.asset") && (
                  <div className="relative flex items-center gap-2.5 px-3">
                    <div className="flex flex-1 gap-2.5">
                      <Image
                        src={form.watch("cover.asset.url")}
                        alt={form.watch("cover.asset.originalFilename")}
                        width={48}
                        height={48}
                        loading="lazy"
                        className="aspect-square shrink-0 rounded-md object-cover"
                      />
                      <div className="flex flex-col gap-px">
                        <p className="line-clamp-1 text-sm font-medium text-foreground/80">
                          {form.watch("cover.asset.originalFilename")}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatBytes(form.watch("cover.asset.bytes"))}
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
                          form.setValue("cover.asset", undefined);
                          form.setValue("cover.files", []);
                        }}
                      >
                        <XIcon className="size-4" aria-hidden="true" />
                        <span className="sr-only">Remove file</span>
                      </Button>
                    </div>
                  </div>
                )}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {travelFlightDealStatuses.map((option) => {
                    return (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="order"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Display Order</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter amount" {...field} />
              </FormControl>
              <FormDescription>
                Lower numbers appear first. Defaults to 0.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="col-span-1 sm:col-span-2 flex justify-end">
          <Button type="submit" className="min-w-24">
            Submit
          </Button>
        </div>
      </form>
    </Form>
  );
}
