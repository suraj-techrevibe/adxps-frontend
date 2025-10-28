"use client";

import React from "react";
import Image from "next/image";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarIcon,
  CloudAlertIcon,
  Loader2Icon,
  UploadIcon,
  XIcon,
} from "lucide-react";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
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
import { Calendar } from "@workspace/ui/components/calendar";

import {
  travelFlightDealFormSchema,
  TravelFlightDealFormValues,
} from "@/schemas/travel";
import {
  useGetTravelFlightDealByIdQuery,
  useUpdateTravelFlightDealMutation,
} from "@/store/api/travel-api";
import { cn } from "@workspace/ui/lib/utils";
import { TravelTypeEnum } from "@workspace/types/travel";
import { useUploadAssetMutation } from "@/store/api/asset-api";
import { travelTypeOptions } from "@/constants/travel/travel-type-options";
import { ticketCategoryOptions } from "@/constants/travel/ticket-category-options";
import { travelFlightDealStatuses } from "@/constants/travel/travel-flight-deal-statuses";

export function TravelFlightDealEditForm() {
  const params = useParams<{ flightDealId: string }>();

  const {
    data: flightDealInfo,
    isLoading,
    isError,
  } = useGetTravelFlightDealByIdQuery(params.flightDealId);

  const [uploadAsset, { isLoading: isCoverUploading }] =
    useUploadAssetMutation();
  const [updateTravelFlightDeal, { isLoading: isFormUpdating }] =
    useUpdateTravelFlightDealMutation();

  const form = useForm<TravelFlightDealFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(travelFlightDealFormSchema),
    defaultValues: {
      airlines: "",
      travelType: "",
      ticketCategory: "",
      departureLocation: "",
      destinationLocation: "",
      departureDate: null,
      returnDate: null,
      price: "",
      cover: {
        files: [],
        asset: undefined,
      },
      status: "",
      order: "0",
    },
  });

  const onFileReject = React.useCallback(
    (_file: File, message: string) => {
      form.setError("cover.files", {
        type: "validate",
        message,
      });
    },
    [form]
  );

  async function handleUploadCover(files: File[]) {
    try {
      if (files[0]) {
        const formData = new FormData();
        formData.append("file", files[0]);

        const asset = await uploadAsset(formData).unwrap();
        form.setValue("cover.asset", asset.url);
        form.setValue("cover.files", []);
      }
    } catch {
      toast.error("Failed to upload cover.");
      form.setValue("cover.files", []);
    }
  }

  async function handleFormSubmit(formValues: TravelFlightDealFormValues) {
    try {
      const payload = {
        airlines: formValues.airlines,
        travelType: formValues.travelType,
        ticketCategory: formValues.ticketCategory,
        price: Number(formValues.price),
        departureLocation: formValues.departureLocation,
        destinationLocation: formValues.destinationLocation,
        departureDate: format(formValues.departureDate!, "dd MMM, yyyy"),
        ...(formValues.travelType === TravelTypeEnum.RETURN &&
          formValues.returnDate && {
            returnDate: format(formValues.returnDate, "dd MMM, yyyy"),
          }),
        cover: formValues.cover.asset ?? "",
        status: formValues.status,
        order: Number(formValues.order),
      };

      await updateTravelFlightDeal({
        id: params.flightDealId,
        body: payload,
      }).unwrap();
      toast.success("Update flight deal successfully");
    } catch {
      toast.error("Failed to update flight deal");
    }
  }

  React.useEffect(() => {
    if (flightDealInfo) {
      form.reset({
        airlines: flightDealInfo.airlines,
        travelType: flightDealInfo.travelType,
        ticketCategory: flightDealInfo.ticketCategory,
        departureLocation: flightDealInfo.departureLocation,
        destinationLocation: flightDealInfo.destinationLocation,
        departureDate: new Date(flightDealInfo.departureDate),
        returnDate: new Date(flightDealInfo.returnDate),
        price: flightDealInfo.price.toString(),
        cover: {
          files: [],
          asset: flightDealInfo.cover,
        },
        status: flightDealInfo.status,
        order: flightDealInfo.order.toString(),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flightDealInfo]);

  if (isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Loader2Icon className="size-5 animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />

        <div className="text-center">
          <h3 className="font-bold text-xl">Unable to load flight deal</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified flight deal could not be found. Please verify that the
            flight deal ID is correct and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start"
      >
        <FormField
          control={form.control}
          name="airlines"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Airlines</FormLabel>
              <FormControl>
                <Input placeholder="Enter airlines" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="travelType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Travel type</FormLabel>
              <Select
                key={field.value}
                onValueChange={field.onChange}
                value={field.value}
              >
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
              <Select
                key={field.value}
                onValueChange={field.onChange}
                value={field.value}
              >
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
          name="departureLocation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Departure location</FormLabel>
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
              <FormLabel>Destination location</FormLabel>
              <FormControl>
                <Input placeholder="Enter location" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="departureDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Departure date</FormLabel>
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

        {form.watch("travelType") === TravelTypeEnum.RETURN && (
          <FormField
            control={form.control}
            name="returnDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Return date</FormLabel>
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
        )}

        <FormField
          control={form.control}
          name="cover.files"
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <FormLabel>Cover</FormLabel>
              <FormControl>
                <FileUpload
                  maxFiles={1}
                  multiple={false}
                  maxSize={1 * 1024 * 1024}
                  accept="image/png, image/jpg, image/jpeg"
                  className="w-full"
                  value={field.value}
                  onValueChange={field.onChange}
                  onUpload={handleUploadCover}
                  onFileReject={onFileReject}
                  disabled={isCoverUploading || !!form.watch("cover.asset")}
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
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="size-7"
                            onClick={() =>
                              field.onChange(
                                field.value.filter((_item, i) => i !== index)
                              )
                            }
                            disabled={isCoverUploading}
                          >
                            {isCoverUploading ? <Spinner /> : <XIcon />}
                          </Button>
                        </FileUploadItemDelete>
                      </FileUploadItem>
                    ))}
                  </FileUploadList>
                </FileUpload>
              </FormControl>

              {form.watch("cover.asset") && (
                <div className="flex flex-col gap-2">
                  <div className="relative flex items-center justify-between gap-2.5 rounded-md border p-3">
                    <Image
                      src={form.watch("cover.asset") ?? ""}
                      alt="cover"
                      width={100}
                      height={100}
                      unoptimized={true}
                      className="size-10 rounded border object-cover"
                    />

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-7"
                      onClick={() => form.setValue("cover.asset", undefined)}
                    >
                      <XIcon />
                    </Button>
                  </div>
                </div>
              )}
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
              <Select
                key={field.value}
                onValueChange={field.onChange}
                value={field.value}
              >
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
              <FormLabel>Display order</FormLabel>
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
          <Button type="submit" className="min-w-24" disabled={isFormUpdating}>
            {isFormUpdating ? (
              <Loader2Icon className="size-5 animate-spin" />
            ) : (
              "Update"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
