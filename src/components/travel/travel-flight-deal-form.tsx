"use client";

import React from "react";
import { toast } from "sonner";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, Loader2Icon } from "lucide-react";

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
  useCreateTravelFlightDealMutation,
  useLazyGetTravelFlightDealByIdQuery,
  useUpdateTravelFlightDealMutation,
} from "@/store/api/travelApi";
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
import { TravelTypeEnum } from "@/types/travel";
import { Calendar } from "@/components/ui/calendar";
import { uploadAsset } from "@/services/asset-service";
import { travelTypeOptions } from "@/constants/travel/travel-type-options";
import { FileUploader, UploadedFileCard } from "@/components/ui/file-uploader";
import { ticketCategoryOptions } from "@/constants/travel/ticket-category-options";
import { travelFlightDealStatuses } from "@/constants/travel/travel-flight-deal-statuses";

type TravelFlightDealFormProps = {
  isEditing?: boolean;
};

export function TravelFlightDealForm({
  isEditing = false,
}: TravelFlightDealFormProps) {
  const params = useParams<{ flightDealId?: string }>();
  const [isCoverUploading, setIsCoverUploading] =
    React.useState<boolean>(false);

  const [createTravelFlightDeal, { isLoading: isFlightDealCreating }] =
    useCreateTravelFlightDealMutation();
  const [updateTravelFlightDeal, { isLoading: isFlightDealUpdating }] =
    useUpdateTravelFlightDealMutation();
  const [getTravelFlightDealById] = useLazyGetTravelFlightDealByIdQuery();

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

  async function handleUploadCover(files: File[]) {
    try {
      if (files[0]) {
        const formData = new FormData();
        formData.append("file", files[0]);

        setIsCoverUploading(true);
        const asset = await uploadAsset(formData);
        form.setValue("cover.asset", asset.url);
      }
    } catch {
      toast.error("Failed to upload cover.");
    } finally {
      setIsCoverUploading(false);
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

      if (isEditing && params.flightDealId) {
        await updateTravelFlightDeal({
          id: params.flightDealId,
          body: payload,
        }).unwrap();
        toast.success("Update flight deal successfully");
      } else {
        await createTravelFlightDeal(payload).unwrap();
        form.reset();
        toast.success("Create flight deal successfully");
      }
    } catch {
      toast.error(
        isEditing
          ? "Failed to update flight deal"
          : "Failed to create flight deal"
      );
    }
  }

  async function handleGetTravelFlightDealById() {
    try {
      if (!params.flightDealId) {
        throw new Error("Flight deal id is required");
      }

      const response = await getTravelFlightDealById(
        params.flightDealId
      ).unwrap();
      form.setValue("airlines", response.airlines);
      form.setValue("travelType", response.travelType);
      form.setValue("ticketCategory", response.ticketCategory);
      form.setValue("departureLocation", response.departureLocation);
      form.setValue("destinationLocation", response.destinationLocation);
      form.setValue("departureDate", new Date(response.departureDate));
      form.setValue("returnDate", new Date(response.returnDate));
      form.setValue("price", response.price.toString());
      form.setValue("cover.asset", response.cover);
      form.setValue("status", response.status);
      form.setValue("order", response.order.toString());
    } catch {
      toast.error("Failed to fetch flight deal");
    }
  }

  React.useEffect(() => {
    if (isEditing) {
      handleGetTravelFlightDealById();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
              <div className="flex flex-col gap-4">
                <FormControl>
                  <FileUploader
                    multiple={false}
                    maxFileCount={1}
                    maxSize={200 * 1024}
                    accept={{
                      ["image/jpg"]: [],
                      ["image/jpeg"]: [],
                    }}
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isCoverUploading || !!form.watch("cover.asset")}
                    onUpload={handleUploadCover}
                  />
                </FormControl>

                {!!form.watch("cover.asset") && (
                  <UploadedFileCard
                    url={form.watch("cover.asset") ?? ""}
                    onRemove={() => {
                      form.setValue("cover.asset", undefined);
                      form.setValue("cover.files", []);
                    }}
                  />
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
          <Button
            type="submit"
            className="min-w-24"
            disabled={isFlightDealCreating || isFlightDealUpdating}
          >
            {isFlightDealCreating || isFlightDealUpdating ? (
              <Loader2Icon className="size-5 animate-spin" />
            ) : isEditing ? (
              "Update"
            ) : (
              "Submit"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
