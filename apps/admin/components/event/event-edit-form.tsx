"use client";

import {
  CalendarIcon,
  CalendarXIcon,
  CheckIcon,
  ChevronsUpDownIcon,
  Clock2Icon,
  CloudAlertIcon,
  Loader2Icon,
  PlusIcon,
  TicketXIcon,
  TrashIcon,
  UploadIcon,
  UserX2Icon,
  XIcon,
} from "lucide-react";
import React from "react";
import Image from "next/image";
import { format } from "date-fns";
import { useParams } from "next/navigation";
import { formatInTimeZone } from "date-fns-tz";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm, useFormContext } from "react-hook-form";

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
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@workspace/ui/components/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import {
  TagsInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputList,
} from "@workspace/ui/components/tags-input";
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
import { RichTextEditor } from "@/rich-text-editor";
import { Input } from "@workspace/ui/components/input";
import { PhoneInput } from "@workspace/ui/components/phone-input";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Calendar } from "@workspace/ui/components/calendar";
import { CoverCropDialog } from "@workspace/ui/components/event-cover-cropper";

import {
  useGetEventByIdQuery,
  useUpdateEventMutation,
} from "@/store/api/event-api";
import { cn } from "@workspace/ui/lib/utils";
import { timezones } from "@/constants/shared/timezones";
import { currencies } from "@/constants/shared/currencies";
import { EventCreatePayload } from "@workspace/types/event";
import {
  useUploadAssetMutation,
  useUploadMultipleAssetsMutation,
  useDeleteAssetMutation,
} from "@/store/api/asset-api";
import { getIsoStringByTz } from "@/helpers/get-iso-string-by-tz";
import { eventFormSchema, EventFormValues } from "@/schemas/event";
import { eventCategories } from "@/constants/event/event-categories";
import { isValidCoordinate } from "@workspace/utils/is-valid-coordinate";

export function EventEditForm() {
  const params = useParams<{ eventId: string }>();

  const {
    data: eventInfo,
    isLoading,
    isError,
  } = useGetEventByIdQuery(params.eventId);

  const [updateEvent, { isLoading: isFormUpdating }] = useUpdateEventMutation();

  const form = useForm<EventFormValues>({
    mode: "onBlur",
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: "",
      description: "",
      categories: [],
      cover: {
        files: [],
        asset: undefined,
      },
      images: {
        files: [],
        assets: [],
      },
      venue: {
        name: "",
        streetAddress: "",
        city: "",
        state: "",
        country: "",
        postalCode: "",
        coordinates: {
          lat: "",
          lng: "",
        },
      },
      schedule: {
        timezone: "",
        occurrences: [
          {
            date: null,
            startTime: "",
            endTime: "",
            entryTime: "",
          },
        ],
      },
      isFree: "",
      currency: "",
      tickets: [],
      partnersAndCommunities: [],
      organizer: {
        name: "",
        email: "",
      },
      policy: "",
      minimumAge: "",
      isTransferable: "",
      tags: [],
      isExternalEvent: "",
      redirectLink: "",
      hightlightText: "",
      allowCustomPrice: "",
      customPriceAmount1: "",
      customPriceAmount2: "",
      customPriceAmount3: "",
      customPriceNote: "",
    },
  });

  async function handleFormSubmit(formValues: EventFormValues) {
    try {
      const {
        cover,
        images,
        venue,
        schedule,
        currency,
        isFree,
        tickets,
        minimumAge,
        isTransferable,
        isExternalEvent,
        redirectLink,
        allowCustomPrice,
        customPriceAmount1,
        customPriceAmount2,
        customPriceAmount3,
        customPriceNote,
        ...others
      } = formValues;

      console.log("[EventEditForm] submit payload values:", formValues);

      const payload: EventCreatePayload = {
        ...others,
        cover: cover.asset ?? "",
        images: cover.asset ? [cover.asset, ...images.assets] : images.assets,
        venue: {
          ...venue,
          coordinates:
            isValidCoordinate(venue?.coordinates?.lat) &&
            isValidCoordinate(venue?.coordinates?.lng)
              ? {
                  lat: parseFloat(venue!.coordinates!.lat!),
                  lng: parseFloat(venue!.coordinates!.lng!),
                }
              : null,
        },
        schedule: {
          timezone: schedule.timezone,
          occurrences: schedule.occurrences.map((occurence) => ({
            start: getIsoStringByTz(
              occurence.date!,
              occurence.startTime,
              schedule.timezone,
            ),
            end: getIsoStringByTz(
              occurence.date!,
              occurence.endTime,
              schedule.timezone,
            ),
            entry: getIsoStringByTz(
              occurence.date!,
              occurence.entryTime,
              schedule.timezone,
            ),
          })),
        },
        isFree: isFree === "yes",
        currency: isFree === "yes" ? null : currency!,
        tickets: tickets.map((ticket) => ({
          variant: ticket.variant,
          price:
            isFree === "yes" ? 0 : ticket.price ? parseFloat(ticket.price) : 0,
          bookingFee:
            isFree === "yes"
              ? 0
              : ticket.bookingFee
                ? parseFloat(ticket.bookingFee)
                : 0,
          isLimited: ticket.isLimited === "yes",
          total:
            ticket.isLimited === "yes"
              ? ticket.total
                ? parseInt(ticket.total)
                : 0
              : 0,
        })),
        minimumAge: minimumAge ? parseInt(minimumAge) : null,
        policy: formValues.policy ?? null,
        isTransferable: isTransferable === "yes",
        isExternalEvent: isExternalEvent === "yes",
        redirectLink: isExternalEvent === "yes" ? redirectLink : null,
        allowCustomPrice: allowCustomPrice === "yes",
        customPriceAmounts: [
          customPriceAmount1,
          customPriceAmount2,
          customPriceAmount3,
        ]
          .map((s) => (s ? Number(s.trim()) : NaN))
          .filter((n) => !isNaN(n)),
        customPriceNote: customPriceNote || "",
      };

      await updateEvent({
        id: params.eventId,
        body: payload,
      }).unwrap();
      toast.success("Update event successfully");
    } catch (error: unknown) {
      const message =
        typeof error === "object" && error !== null && "data" in error
          ? (error as { data: { message: string } }).data?.message
          : "Failed to update event";
      toast.error(message);
    }
  }

  React.useEffect(() => {
    if (eventInfo) {
      form.reset({
        title: eventInfo.title,
        description: eventInfo.description,
        categories: eventInfo.categories,
        cover: {
          files: [],
          asset: eventInfo.cover,
        },
        images: {
          files: [],
          assets: (eventInfo.images ?? []).slice(1),
        },
        venue: {
          ...eventInfo.venue,
          coordinates: eventInfo.venue.coordinates
            ? {
                lat: eventInfo.venue.coordinates.lat.toString(),
                lng: eventInfo.venue.coordinates.lng.toString(),
              }
            : {
                lat: "",
                lng: "",
              },
        },
        schedule: {
          timezone: eventInfo.schedule.timezone,
          occurrences: eventInfo.schedule.occurrences.map((occurence) => ({
            date: new Date(
              formatInTimeZone(
                occurence.start,
                eventInfo.schedule.timezone,
                "yyyy-MM-dd",
              ),
            ),
            startTime: formatInTimeZone(
              occurence.start,
              eventInfo.schedule.timezone,
              "kk:mm",
            ),
            endTime: formatInTimeZone(
              occurence.end,
              eventInfo.schedule.timezone,
              "kk:mm",
            ),
            entryTime: formatInTimeZone(
              occurence.entry,
              eventInfo.schedule.timezone,
              "kk:mm",
            ),
          })),
        },
        isFree: eventInfo.isFree ? "yes" : "no",
        currency: eventInfo.isFree ? "" : (eventInfo.currency ?? ""),
        tickets: eventInfo.tickets.map((ticket) => ({
          variant: ticket.variant,
          price: ticket.price.toString(),
          bookingFee: ticket.bookingFee.toString(),
          isLimited: ticket.isLimited ? "yes" : "no",
          total: ticket.total.toString(),
          sold: ticket.sold.toString(),
        })),
        partnersAndCommunities: eventInfo.partnersAndCommunities ?? [],
        organizer: eventInfo.organizer,
        policy: eventInfo.policy ?? "",
        tags: eventInfo.tags,
        minimumAge: eventInfo.minimumAge ? eventInfo.minimumAge.toString() : "",
        isTransferable: eventInfo.isTransferable ? "yes" : "no",
        isExternalEvent: eventInfo.isExternalEvent ? "yes" : "no",
        redirectLink:
          eventInfo.isExternalEvent && eventInfo.redirectLink
            ? eventInfo.redirectLink
            : "",
        hightlightText: eventInfo.hightlightText ?? "",
        allowCustomPrice: eventInfo.allowCustomPrice ? "yes" : "no",
        customPriceAmount1: eventInfo.customPriceAmounts?.[0]?.toString() ?? "",
        customPriceAmount2: eventInfo.customPriceAmounts?.[1]?.toString() ?? "",
        customPriceAmount3: eventInfo.customPriceAmounts?.[2]?.toString() ?? "",
        customPriceNote: eventInfo.customPriceNote ?? "",
      });
    }
  }, [eventInfo, form]);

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
          <h3 className="font-bold text-xl">Unable to load event</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified event could not be found. Please verify that the event
            ID is correct and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit, (errors) => {
          console.log("[EventEditForm] validation errors:", errors);
        })}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start"
      >
        <EventBasicInfoFormCard />
        <EventVenueFormCard />
        <EventScheduleFormCard />
        <EventTicketsFormCard />
        <EventPartnersAndCommunitiesFormCard />
        <EventOrganizerFormCard />
        <EventCustomPriceSettingsFormCard />
        <EventAdditionalInfoFormCard />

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

function EventBasicInfoFormCard() {
  const [uploadAsset, { isLoading: isCoverUploading }] =
    useUploadAssetMutation();
  const [uploadMultipleAssets, { isLoading: isGalleryUploading }] =
    useUploadMultipleAssetsMutation();

  const form = useFormContext<EventFormValues>();

  const [coverCrop, setCoverCrop] = React.useState<{
    src: string;
    fileName: string;
    sourceType: string;
  } | null>(null);

  function closeCoverCrop() {
    setCoverCrop((current) => {
      if (current) URL.revokeObjectURL(current.src);
      return null;
    });
  }

  const onCoverReject = React.useCallback(
    (_file: File, message: string) => {
      form.setError("cover.files", { type: "validate", message });
    },
    [form],
  );

  const onGalleryReject = React.useCallback(
    (_file: File, message: string) => {
      form.setError("images.files", { type: "validate", message });
    },
    [form],
  );

  async function handleUploadCover(files: File[]) {
    const file = files[0];
    if (!file) return;
    const src = URL.createObjectURL(file);
    setCoverCrop({ src, fileName: file.name, sourceType: file.type });
  }

  async function handleCropSave(file: File) {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const asset = await uploadAsset(formData).unwrap();
      form.setValue("cover.asset", asset.url);
      form.setValue("cover.files", []);
      closeCoverCrop();
    } catch {
      toast.error("Failed to upload cover image.");
      // Keep the dialog open so the user can retry or cancel.
      throw new Error("Failed to upload cover image.");
    }
  }

  function handleCropCancel() {
    if (isCoverUploading) return;
    form.setValue("cover.files", []);
    closeCoverCrop();
  }

  async function handleUploadGallery(files: File[]) {
    try {
      const formData = new FormData();
      files.forEach((f) => formData.append("files", f));
      const assets = await uploadMultipleAssets(formData).unwrap();
      const newUrls = assets.map((a) => a.url);
      const existing = form.getValues("images.assets");
      form.setValue("images.assets", [...existing, ...newUrls].slice(0, 3));
      form.setValue("images.files", []);
    } catch {
      toast.error("Failed to upload gallery images.");
      form.setValue("images.files", []);
    }
  }

  return (
    <div className="col-span-1 sm:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
      <FormField
        control={form.control}
        name="title"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Title</FormLabel>
            <FormControl>
              <Input placeholder="Enter title" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="categories"
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel>Category</FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant="outline"
                    role="combobox"
                    className={cn(
                      "w-full justify-between hover:bg-transparent hover:text-foreground",
                      !field.value.length &&
                        "text-muted-foreground hover:text-muted-foreground",
                    )}
                  >
                    {field.value.length > 0 ? (
                      <p className="truncate">{field.value.join(", ")}</p>
                    ) : (
                      "Select category"
                    )}
                    <ChevronsUpDownIcon className="opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent align="start" className="p-0">
                <Command>
                  <CommandInput
                    placeholder="Search category..."
                    className="h-9"
                  />
                  <CommandList>
                    <CommandEmpty>No category found.</CommandEmpty>
                    <CommandGroup>
                      {eventCategories.map((option) => {
                        const isSelected = field.value.includes(option.value);
                        return (
                          <CommandItem
                            value={option.label}
                            key={option.value}
                            onSelect={() => {
                              if (isSelected) {
                                field.onChange(
                                  field.value.filter((c) => c !== option.value),
                                );
                              } else {
                                field.onChange([...field.value, option.value]);
                              }
                            }}
                          >
                            {option.value}
                            <CheckIcon
                              className={cn(
                                "ml-auto",
                                field.value.includes(option.value)
                                  ? "opacity-100"
                                  : "opacity-0",
                              )}
                            />
                          </CommandItem>
                        );
                      })}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="isFree"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Is the event free of charge?</FormLabel>
            <Select
              key={field.value}
              value={field.value}
              onValueChange={field.onChange}
            >
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="isExternalEvent"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Is the event from external source?</FormLabel>
            <Select
              key={field.value}
              value={field.value}
              onValueChange={field.onChange}
            >
              <FormControl>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      {form.watch("isFree") === "no" && (
        <FormField
          control={form.control}
          name="currency"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Currency</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between hover:bg-transparent hover:text-foreground",
                        !field.value &&
                          "text-muted-foreground hover:text-muted-foreground",
                      )}
                    >
                      {field.value ? (
                        <p className="truncate">{field.value}</p>
                      ) : (
                        "Select currency"
                      )}
                      <ChevronsUpDownIcon className="opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent align="start" className="p-0">
                  <Command>
                    <CommandInput
                      placeholder="Search currency..."
                      className="h-9"
                    />
                    <CommandList>
                      <CommandEmpty>No currency found.</CommandEmpty>
                      <CommandGroup>
                        {currencies.map((option) => {
                          const isSelected = field.value === option.code;

                          return (
                            <CommandItem
                              key={option.code}
                              value={option.code}
                              keywords={[option.name]}
                              onSelect={field.onChange}
                            >
                              <span className="text-muted-foreground w-8">
                                {option.code}
                              </span>
                              {option.name}
                              <CheckIcon
                                className={cn(
                                  "ml-auto",
                                  isSelected ? "opacity-100" : "opacity-0",
                                )}
                              />
                            </CommandItem>
                          );
                        })}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      {form.watch("isExternalEvent") === "yes" && (
        <FormField
          control={form.control}
          name="redirectLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Redirect link</FormLabel>
              <FormControl>
                <Input placeholder="Enter redirect link" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      )}

      <FormField
        control={form.control}
        name="description"
        render={({ field }) => (
          <FormItem className="sm:col-span-2">
            <FormLabel>Description</FormLabel>
            <FormControl>
              <RichTextEditor
                {...field}
                throttleDelay={100}
                className={cn("h-full min-h-56 w-full min-w-0 rounded-lg", {
                  "border-destructive focus-within:border-destructive":
                    form.formState.errors.description,
                })}
                editorContentClassName="overflow-auto h-full flex grow"
                output="html"
                placeholder="Enter description"
                editable={true}
                editorClassName="focus:outline-hidden px-3 py-3 h-full grow"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      {/* ── Cover Image ── */}
      <FormField
        control={form.control}
        name="cover.files"
        render={({ field }) => (
          <FormItem className="col-span-1 sm:col-span-2">
            <FormLabel>
              Cover Image{" "}
              <span className="text-muted-foreground font-normal">
                (thumbnail — 1 image)
              </span>
            </FormLabel>
            <FormControl>
              <FileUpload
                maxFiles={1}
                multiple={false}
                maxSize={2 * 1024 * 1024}
                accept="image/png, image/jpg, image/jpeg"
                className="w-full"
                value={field.value}
                onValueChange={field.onChange}
                onUpload={handleUploadCover}
                onFileReject={onCoverReject}
                disabled={isCoverUploading || !!coverCrop || !!form.watch("cover.asset")}
              >
                <FileUploadDropzone>
                  <div className="flex flex-col items-center gap-1 text-center">
                    <div className="flex items-center justify-center rounded-full border p-2.5">
                      <UploadIcon className="size-6 text-muted-foreground" />
                    </div>
                    <p className="font-medium text-sm">
                      Drag & drop cover image here
                    </p>
                    <p className="text-muted-foreground text-xs">
                      Or click to browse (1 image, up to 2MB)
                    </p>
                  </div>
                  <FileUploadTrigger asChild>
                    <Button variant="outline" size="sm" className="mt-2 w-fit">
                      Browse file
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
                              field.value.filter((_item, i) => i !== index),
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
              <div className="relative flex items-center justify-between gap-2.5 rounded-md border p-3 mt-1">
                <div className="flex items-center gap-3">
                  <Image
                    src={form.watch("cover.asset") ?? ""}
                    alt="cover"
                    width={100}
                    height={100}
                    unoptimized={true}
                    className="size-10 rounded border object-cover"
                  />
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                    Thumbnail
                  </span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-7"
                  onClick={() => form.setValue("cover.asset", undefined)}
                  disabled={isCoverUploading}
                >
                  <XIcon />
                </Button>
              </div>
            )}

            <CoverCropDialog
              src={coverCrop?.src ?? null}
              fileName={coverCrop?.fileName}
              sourceType={coverCrop?.sourceType}
              onSave={handleCropSave}
              onCancel={handleCropCancel}
              isSaving={isCoverUploading}
            />
            <FormMessage />
          </FormItem>
        )}
      />

      {/* ── Gallery Images ── */}
      <FormField
        control={form.control}
        name="images.files"
        render={({ field }) => {
          const galleryAssets = form.watch("images.assets");
          const remaining = 3 - galleryAssets.length;
          return (
            <FormItem className="col-span-1 sm:col-span-2">
              <FormLabel>
                Gallery Images{" "}
                <span className="text-muted-foreground font-normal">
                  (optional — up to 3)
                </span>
              </FormLabel>
              <FormControl>
                <FileUpload
                  maxFiles={remaining > 0 ? remaining : 1}
                  multiple={true}
                  maxSize={2 * 1024 * 1024}
                  accept="image/png, image/jpg, image/jpeg"
                  className="w-full"
                  value={field.value}
                  onValueChange={field.onChange}
                  onUpload={handleUploadGallery}
                  onFileReject={onGalleryReject}
                  disabled={isGalleryUploading || galleryAssets.length >= 3}
                >
                  <FileUploadDropzone>
                    <div className="flex flex-col items-center gap-1 text-center">
                      <div className="flex items-center justify-center rounded-full border p-2.5">
                        <UploadIcon className="size-6 text-muted-foreground" />
                      </div>
                      <p className="font-medium text-sm">
                        Drag & drop gallery images here
                      </p>
                      <p className="text-muted-foreground text-xs">
                        Or click to browse (up to 3 images, 2MB each)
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
                                field.value.filter((_item, i) => i !== index),
                              )
                            }
                            disabled={isGalleryUploading}
                          >
                            {isGalleryUploading ? <Spinner /> : <XIcon />}
                          </Button>
                        </FileUploadItemDelete>
                      </FileUploadItem>
                    ))}
                  </FileUploadList>
                </FileUpload>
              </FormControl>

              {galleryAssets.length > 0 && (
                <div className="flex flex-col gap-2 mt-1">
                  {galleryAssets.map((url, index) => (
                    <div
                      key={url}
                      className="relative flex items-center justify-between gap-2.5 rounded-md border p-3"
                    >
                      <div className="flex items-center gap-3">
                        <Image
                          src={url}
                          alt={`gallery-image-${index + 1}`}
                          width={100}
                          height={100}
                          unoptimized={true}
                          className="size-10 rounded border object-cover"
                        />
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                          #{index + 1}
                        </span>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-7"
                        onClick={() =>
                          form.setValue(
                            "images.assets",
                            galleryAssets.filter((_, i) => i !== index),
                          )
                        }
                      >
                        <XIcon />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
              <FormMessage />
            </FormItem>
          );
        }}
      />
    </div>
  );
}

function EventVenueFormCard() {
  const form = useFormContext<EventFormValues>();

  return (
    <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
      <CardHeader className="px-4">
        <CardTitle>Venue Information</CardTitle>
      </CardHeader>
      <CardContent className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <FormField
          control={form.control}
          name="venue.name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="venue.streetAddress"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Street Address</FormLabel>
              <FormControl>
                <Input placeholder="Enter street address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="venue.city"
          render={({ field }) => (
            <FormItem>
              <FormLabel>City</FormLabel>
              <FormControl>
                <Input placeholder="Enter city" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="venue.state"
          render={({ field }) => (
            <FormItem>
              <FormLabel>State</FormLabel>
              <FormControl>
                <Input placeholder="Enter state" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="venue.country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country</FormLabel>
              <FormControl>
                <Input placeholder="Enter country" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="venue.postalCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Postal code</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Enter postal code"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="venue.coordinates.lat"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Latitude</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter latitude" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="venue.coordinates.lng"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Longitude</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter longitude" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}

function EventScheduleFormCard() {
  const form = useFormContext<EventFormValues>();

  const {
    fields: occurrenceFields,
    append: appendOccurrence,
    remove: removeOccurrence,
  } = useFieldArray({
    name: "schedule.occurrences",
    control: form.control,
  });

  return (
    <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
      <CardHeader className="px-4">
        <CardTitle>Schedule Information</CardTitle>
        <CardAction>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() =>
              appendOccurrence({
                date: null,
                startTime: "",
                endTime: "",
                entryTime: "",
              })
            }
          >
            <PlusIcon />
            Add Day
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="px-4 grid grid-cols-1 gap-4 items-start">
        <FormField
          control={form.control}
          name="schedule.timezone"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Timezone</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      className={cn(
                        "w-full justify-between hover:bg-transparent hover:text-foreground",
                        !field.value &&
                          "text-muted-foreground hover:text-muted-foreground",
                      )}
                    >
                      {field.value ? (
                        <p className="truncate">{field.value}</p>
                      ) : (
                        "Select timezone"
                      )}
                      <ChevronsUpDownIcon className="opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent align="start" className="p-0">
                  <Command>
                    <CommandInput
                      placeholder="Search timezone..."
                      className="h-9"
                    />
                    <CommandList>
                      <CommandEmpty>No timezone found.</CommandEmpty>
                      <CommandGroup>
                        {timezones.map((option) => {
                          const isSelected = field.value === option.tzCode;

                          return (
                            <CommandItem
                              key={option.tzCode}
                              value={option.tzCode}
                              keywords={[option.city]}
                              onSelect={field.onChange}
                            >
                              {option.tzCode}
                              <CheckIcon
                                className={cn(
                                  "ml-auto",
                                  isSelected ? "opacity-100" : "opacity-0",
                                )}
                              />
                            </CommandItem>
                          );
                        })}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        {occurrenceFields.length === 0 ? (
          <div>
            <div className="flex flex-col gap-2 items-center justify-center py-12">
              <CalendarXIcon className="size-9" />

              <div className="text-center">
                <h3 className="font-bold text-lg">No Day Added Yet</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Click &quot;Add Dayt&quot; to include a new occurrence in the
                  event.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {occurrenceFields.map((occurrenceField, index) => {
              return (
                <div
                  key={occurrenceField.id}
                  className="p-4 border rounded-lg space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium">Day {index + 1}</p>
                    {index > 0 && (
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        onClick={() => removeOccurrence(index)}
                      >
                        <TrashIcon />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                    <FormField
                      control={form.control}
                      name={`schedule.occurrences.${index}.date`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full pl-3 text-left font-normal hover:bg-background text-foreground hover:text-foreground",
                                    !field.value &&
                                      "text-muted-foreground hover:text-muted-foreground",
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
                            <PopoverContent
                              className="w-auto p-0"
                              align="start"
                            >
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
                      name={`schedule.occurrences.${index}.entryTime`}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormLabel>Entry time</FormLabel>
                          <FormControl>
                            <div className="relative flex w-full items-center gap-2">
                              <Input
                                type="time"
                                placeholder="Enter entry time"
                                step="0"
                                className="appearance-none pr-8 [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                                aria-invalid={!!fieldState.error}
                                {...field}
                              />
                              <Clock2Icon className="text-muted-foreground pointer-events-none absolute right-2.5 size-4 select-none" />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`schedule.occurrences.${index}.startTime`}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormLabel>Start time</FormLabel>
                          <FormControl>
                            <div className="relative flex w-full items-center gap-2">
                              <Input
                                type="time"
                                placeholder="Enter start time"
                                step="0"
                                className="appearance-none pr-8 [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                                aria-invalid={!!fieldState.error}
                                {...field}
                              />
                              <Clock2Icon className="text-muted-foreground pointer-events-none absolute right-2.5 size-4 select-none" />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`schedule.occurrences.${index}.endTime`}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormLabel>End time</FormLabel>
                          <FormControl>
                            <div className="relative flex w-full items-center gap-2">
                              <Input
                                type="time"
                                placeholder="Enter end time"
                                step="0"
                                className="appearance-none pr-8 [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                                aria-invalid={!!fieldState.error}
                                {...field}
                              />
                              <Clock2Icon className="text-muted-foreground pointer-events-none absolute right-2.5 size-4 select-none" />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function EventTicketsFormCard() {
  const form = useFormContext<EventFormValues>();

  const {
    fields: ticketFields,
    append: appendTicket,
    remove: removeTicket,
  } = useFieldArray({
    name: "tickets",
    control: form.control,
  });

  return (
    <div className="flex flex-col gap-2 col-span-1 sm:col-span-2">
      <Card
        className={cn(
          "py-4 gap-2 shadow-xs",
          !!form.formState.errors.tickets && "border-destructive",
        )}
      >
        <CardHeader className="px-4">
          <CardTitle>Tickets</CardTitle>
          <CardAction>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() =>
                appendTicket({
                  variant: "",
                  price: "",
                  bookingFee: "",
                  isLimited: "",
                  total: "",
                })
              }
            >
              <PlusIcon />
              Add Ticket
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="px-4">
          {ticketFields.length === 0 ? (
            <div className="flex flex-col gap-2 items-center justify-center py-12">
              <TicketXIcon className="size-9" />

              <div className="text-center">
                <h3 className="font-bold text-lg">No Tickets Added Yet</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Click &quot;Add Ticket&quot; to create your first ticket and
                  start managing entries for your event.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {ticketFields.map((ticketField, index) => {
                return (
                  <div
                    key={ticketField.id}
                    className="border rounded-lg p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">Ticket {index + 1}</p>
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        onClick={() => removeTicket(index)}
                      >
                        <TrashIcon />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name={`tickets.${index}.variant`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ticket type</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter ticket type"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`tickets.${index}.price`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ticket price</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter ticket price"
                                disabled={form.watch("isFree") === "yes"}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`tickets.${index}.bookingFee`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Booking fee</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Enter booking fee per ticket"
                                disabled={form.watch("isFree") === "yes"}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`tickets.${index}.isLimited`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Is seat limited?</FormLabel>
                            <Select
                              key={field.value}
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <FormControl>
                                <SelectTrigger className="w-full">
                                  <SelectValue placeholder="Select an option" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="yes">Yes</SelectItem>
                                <SelectItem value="no">No</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {form.watch(`tickets.${index}.isLimited`) === "yes" && (
                        <>
                          <FormField
                            control={form.control}
                            name={`tickets.${index}.sold`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Sold tickets</FormLabel>
                                <FormControl>
                                  <Input type="number" disabled {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name={`tickets.${index}.total`}
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Total tickets</FormLabel>
                                <FormControl>
                                  <Input
                                    type="number"
                                    placeholder="Enter total number of tickets"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {!!form.formState.errors.tickets && (
        <p className="text-destructive text-sm">
          {form.formState.errors.tickets.message}
        </p>
      )}
    </div>
  );
}

function PartnerCommunityAvatarField({ index }: { index: number }) {
  const form = useFormContext<EventFormValues>();
  const [uploadAsset] = useUploadAssetMutation();
  const [deleteAsset] = useDeleteAssetMutation();
  const [files, setFiles] = React.useState<File[]>([]);
  const [isUploading, setIsUploading] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const existingAvatar = form.watch(`partnersAndCommunities.${index}.avatar`);

  async function handleUpload(avatarFiles: File[]) {
    try {
      setIsUploading(true);
      if (avatarFiles[0]) {
        const formData = new FormData();
        formData.append("file", avatarFiles[0]);
        const asset = await uploadAsset(formData).unwrap();
        form.setValue(`partnersAndCommunities.${index}.avatar`, asset.url);
        setFiles([]);
      }
    } catch {
      toast.error("Failed to upload avatar.");
      setFiles([]);
    } finally {
      setIsUploading(false);
    }
  }

  async function handleDelete() {
    setIsDeleting(true);
    try {
      await deleteAsset({ url: existingAvatar! }).unwrap();
      form.setValue(`partnersAndCommunities.${index}.avatar`, "");
    } catch {
      toast.error("Failed to delete avatar.");
    } finally {
      setIsDeleting(false);
    }
  }

  if (existingAvatar) {
    return (
      <div className="flex items-center gap-2">
        <Image
          src={existingAvatar}
          alt="avatar"
          width={40}
          height={40}
          unoptimized
          className="size-10 rounded-full border object-cover shrink-0"
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          disabled={isDeleting}
        >
          {isDeleting ? (
            <Loader2Icon className="size-4 animate-spin" />
          ) : (
            <TrashIcon className="size-4" />
          )}
        </Button>
      </div>
    );
  }

  return (
    <FileUpload
      maxFiles={1}
      multiple={false}
      maxSize={2 * 1024 * 1024}
      accept="image/png, image/jpg, image/jpeg"
      value={files}
      onValueChange={setFiles}
      onUpload={handleUpload}
      disabled={isUploading}
      className="min-w-0"
    >
      <FileUploadDropzone
        className={cn(isUploading && "opacity-50 pointer-events-none")}
      >
        <div className="flex flex-col items-center gap-1 text-center">
          {isUploading ? (
            <Loader2Icon className="size-5 animate-spin text-muted-foreground" />
          ) : (
            <>
              <UploadIcon className="size-5 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Upload avatar</p>
            </>
          )}
        </div>
        <FileUploadTrigger asChild>
          <Button variant="outline" size="sm" className="mt-1 w-fit">
            Browse
          </Button>
        </FileUploadTrigger>
      </FileUploadDropzone>
      <FileUploadList>
        {files.map((file, fi) => (
          <FileUploadItem
            key={fi}
            value={file}
            className="min-w-0 overflow-hidden"
          >
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
            <FileUploadItemDelete asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-7 shrink-0"
                onClick={() => setFiles([])}
                disabled={isUploading}
              >
                <XIcon />
              </Button>
            </FileUploadItemDelete>
          </FileUploadItem>
        ))}
      </FileUploadList>
    </FileUpload>
  );
}

function EventPartnersAndCommunitiesFormCard() {
  const form = useFormContext<EventFormValues>();

  const {
    fields: partnerCommunityFields,
    append: appendPartnerCommunity,
    remove: removePartnerCommunity,
  } = useFieldArray({
    name: "partnersAndCommunities",
    control: form.control,
  });

  return (
    <div className="flex flex-col gap-2 col-span-1 sm:col-span-2">
      <Card
        className={cn(
          "py-4 gap-2 shadow-xs",
          !!form.formState.errors.partnersAndCommunities &&
            "border-destructive",
        )}
      >
        <CardHeader className="px-4">
          <CardTitle>Partners and Communities</CardTitle>
          <CardAction>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() =>
                appendPartnerCommunity({
                  name: "",
                  role: "",
                  phone: "",
                  avatar: "",
                })
              }
            >
              <PlusIcon />
              Add Partner or Community
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="px-4">
          {partnerCommunityFields.length === 0 ? (
            <div className="flex flex-col gap-2 items-center justify-center py-12">
              <UserX2Icon className="size-9" />

              <div className="text-center">
                <h3 className="font-bold text-lg">
                  No Partners and Communities Added Yet
                </h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Click &quot;Add Partner or Community&quot; to add a public
                  partner or community to the event.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {partnerCommunityFields.map((field, index) => {
                return (
                  <div
                    key={field.id}
                    className="border rounded-lg p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">
                        Partner or Community {index + 1}
                      </p>
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        onClick={() => removePartnerCommunity(index)}
                      >
                        <TrashIcon />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                      <FormField
                        control={form.control}
                        name={`partnersAndCommunities.${index}.name`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`partnersAndCommunities.${index}.role`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Role/Category</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter role or category (e.g. speaker, performer, host)"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`partnersAndCommunities.${index}.phone`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <PhoneInput
                                value={field.value || undefined}
                                onChange={(v) => field.onChange(v || "")}
                                placeholder="Enter phone"
                                defaultCountry="AU"
                                className="w-full"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`partnersAndCommunities.${index}.avatar`}
                        render={() => (
                          <FormItem>
                            <FormLabel>Avatar</FormLabel>
                            <FormControl>
                              <PartnerCommunityAvatarField index={index} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {!!form.formState.errors.partnersAndCommunities && (
        <p className="text-destructive text-sm">
          {form.formState.errors.partnersAndCommunities.message}
        </p>
      )}
    </div>
  );
}

function EventOrganizerFormCard() {
  const form = useFormContext<EventFormValues>();
  const [uploadAsset] = useUploadAssetMutation();
  const [deleteAsset] = useDeleteAssetMutation();
  const [orgAvatarFiles, setOrgAvatarFiles] = React.useState<File[]>([]);
  const [isOrgAvatarUploading, setIsOrgAvatarUploading] = React.useState(false);
  const [isOrgAvatarDeleting, setIsOrgAvatarDeleting] = React.useState(false);
  const existingAvatar = form.watch("organizer.avatar");

  async function handleUploadOrganizerAvatar(files: File[]) {
    try {
      setIsOrgAvatarUploading(true);
      if (files[0]) {
        const formData = new FormData();
        formData.append("file", files[0]);
        const asset = await uploadAsset(formData).unwrap();
        form.setValue("organizer.avatar", asset.url);
        setOrgAvatarFiles([]);
      }
    } catch {
      toast.error("Failed to upload avatar.");
      setOrgAvatarFiles([]);
    } finally {
      setIsOrgAvatarUploading(false);
    }
  }

  return (
    <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
      <CardHeader className="px-4">
        <CardTitle>Organizer Information</CardTitle>
      </CardHeader>
      <CardContent className="px-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        <FormField
          control={form.control}
          name="organizer.name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="organizer.email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Enter email address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="organizer.avatar"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Avatar</FormLabel>
              <FormControl>
                {existingAvatar ? (
                  <div className="flex items-center gap-3">
                    <Image
                      src={existingAvatar}
                      alt="avatar"
                      width={40}
                      height={40}
                      unoptimized
                      className="size-10 rounded-full border object-cover shrink-0"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      disabled={isOrgAvatarDeleting}
                      onClick={async () => {
                        setIsOrgAvatarDeleting(true);
                        try {
                          await deleteAsset({ url: existingAvatar! }).unwrap();
                          form.setValue("organizer.avatar", "");
                        } catch {
                          toast.error("Failed to delete avatar.");
                        } finally {
                          setIsOrgAvatarDeleting(false);
                        }
                      }}
                    >
                      {isOrgAvatarDeleting ? (
                        <Loader2Icon className="size-4 animate-spin" />
                      ) : (
                        <TrashIcon className="size-4" />
                      )}
                    </Button>
                  </div>
                ) : (
                  <FileUpload
                    maxFiles={1}
                    multiple={false}
                    maxSize={2 * 1024 * 1024}
                    accept="image/png, image/jpg, image/jpeg"
                    value={orgAvatarFiles}
                    onValueChange={setOrgAvatarFiles}
                    onUpload={handleUploadOrganizerAvatar}
                    disabled={isOrgAvatarUploading}
                    className="min-w-0"
                  >
                    <FileUploadDropzone
                      className={cn(
                        isOrgAvatarUploading &&
                          "opacity-50 pointer-events-none",
                      )}
                    >
                      <div className="flex flex-col items-center gap-1 text-center">
                        {isOrgAvatarUploading ? (
                          <Loader2Icon className="size-5 animate-spin text-muted-foreground" />
                        ) : (
                          <>
                            <UploadIcon className="size-5 text-muted-foreground" />
                            <p className="text-xs text-muted-foreground">
                              Upload avatar
                            </p>
                          </>
                        )}
                      </div>
                      <FileUploadTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-1 w-fit"
                        >
                          Browse
                        </Button>
                      </FileUploadTrigger>
                    </FileUploadDropzone>
                    <FileUploadList>
                      {orgAvatarFiles.map((file, fi) => (
                        <FileUploadItem
                          key={fi}
                          value={file}
                          className="min-w-0 overflow-hidden"
                        >
                          <FileUploadItemPreview />
                          <FileUploadItemMetadata />
                          <FileUploadItemDelete asChild>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="size-7 shrink-0"
                              onClick={() => setOrgAvatarFiles([])}
                              disabled={isOrgAvatarUploading}
                            >
                              <XIcon />
                            </Button>
                          </FileUploadItemDelete>
                        </FileUploadItem>
                      ))}
                    </FileUploadList>
                  </FileUpload>
                )}
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}

function EventCustomPriceSettingsFormCard() {
  const form = useFormContext<EventFormValues>();
  const watchAllowCustomPrice = form.watch("allowCustomPrice");

  return (
    <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
      <CardHeader className="px-4">
        <CardTitle>Custom Price Settings</CardTitle>
      </CardHeader>
      <CardContent className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <FormField
          control={form.control}
          name="allowCustomPrice"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Allow Custom Price / Registration</FormLabel>
              <Select
                key={field.value}
                value={field.value}
                onValueChange={field.onChange}
              >
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {watchAllowCustomPrice === "yes" && (
          <>
            <div className="col-span-1 sm:col-span-2 flex gap-3">
              <FormField
                control={form.control}
                name="customPriceAmount1"
                render={({ field }) => (
                  <FormItem className="w-28">
                    <FormLabel>Amount 1</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        placeholder="15"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="customPriceAmount2"
                render={({ field }) => (
                  <FormItem className="w-28">
                    <FormLabel>Amount 2</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        placeholder="20"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="customPriceAmount3"
                render={({ field }) => (
                  <FormItem className="w-28">
                    <FormLabel>Amount 3</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={0}
                        placeholder="25"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="col-span-1 sm:col-span-2">
              <FormField
                control={form.control}
                name="customPriceNote"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Note (displays below reserve button)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Thank you for your support!"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function EventAdditionalInfoFormCard() {
  const form = useFormContext<EventFormValues>();

  return (
    <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
      <CardHeader className="px-4">
        <CardTitle>Additional Information</CardTitle>
      </CardHeader>
      <CardContent className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <FormField
          control={form.control}
          name="tags"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tags</FormLabel>
              <TagsInput
                value={field.value}
                onValueChange={field.onChange}
                addOnPaste
                delimiter="Enter"
                className="w-full"
              >
                <FormControl>
                  <TagsInputList>
                    {field.value.map((tag) => (
                      <TagsInputItem key={tag} value={tag}>
                        {tag}
                      </TagsInputItem>
                    ))}
                    <TagsInputInput placeholder="Enter tags" />
                  </TagsInputList>
                </FormControl>
              </TagsInput>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="hightlightText"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hightlight Text</FormLabel>
              <FormControl>
                <Input placeholder="Enter hightlight text" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="minimumAge"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Minimum Age</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Enter minimum age"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isTransferable"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Is the ticket transferable?</FormLabel>
              <Select
                key={field.value}
                value={field.value}
                onValueChange={field.onChange}
              >
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="policy"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Policy</FormLabel>
              <FormControl>
                <RichTextEditor
                  {...field}
                  throttleDelay={100}
                  className={cn("h-full min-h-56 w-full min-w-0 rounded-lg", {
                    "border-destructive focus-within:border-destructive":
                      form.formState.errors.policy,
                  })}
                  editorContentClassName="overflow-auto h-full flex grow"
                  output="html"
                  placeholder="Enter refund policy"
                  editable={true}
                  editorClassName="focus:outline-hidden px-3 py-3 h-full grow"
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
