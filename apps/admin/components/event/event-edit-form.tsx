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
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Calendar } from "@workspace/ui/components/calendar";

import {
  useGetEventByIdQuery,
  useUpdateEventMutation,
} from "@/store/api/event-api";
import { cn } from "@workspace/ui/lib/utils";
import { timezones } from "@/constants/shared/timezones";
import { currencies } from "@/constants/shared/currencies";
import { EventCreatePayload } from "@workspace/types/event";
import { useUploadAssetMutation } from "@/store/api/asset-api";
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
    mode: "onSubmit",
    resolver: zodResolver(eventFormSchema),
    defaultValues: {
      title: "",
      description: "",
      categories: [],
      cover: {
        files: [],
        asset: undefined,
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
      guests: [],
      organizer: {
        name: "",
        email: "",
      },
      refundPolicy: {
        deadline: null,
        description: "",
      },
      minimumAge: "",
      isTransferable: "",
      tags: [],
      isExternalEvent: "",
      redirectLink: "",
      hightlightText: "",
    },
  });

  async function handleFormSubmit(formValues: EventFormValues) {
    try {
      const {
        cover,
        venue,
        schedule,
        currency,
        isFree,
        tickets,
        minimumAge,
        isTransferable,
        refundPolicy,
        isExternalEvent,
        redirectLink,
        ...others
      } = formValues;

      const payload: EventCreatePayload = {
        ...others,
        cover: cover.asset ?? "",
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
              schedule.timezone
            ),
            end: getIsoStringByTz(
              occurence.date!,
              occurence.endTime,
              schedule.timezone
            ),
            entry: getIsoStringByTz(
              occurence.date!,
              occurence.entryTime,
              schedule.timezone
            ),
          })),
        },
        isFree: isFree === "yes",
        currency: isFree === "yes" ? null : currency!,
        tickets:
          isFree === "yes"
            ? []
            : [
                ...tickets.map((ticket) => ({
                  ...ticket,
                  price: parseFloat(ticket.price),
                  total: ticket.total ? parseInt(ticket.total) : 0,
                  bookingFee: ticket.bookingFee
                    ? parseFloat(ticket.bookingFee)
                    : 0,
                })),
              ],
        ...(minimumAge && {
          minimumAge: parseInt(minimumAge),
        }),
        refundPolicy:
          isFree === "yes"
            ? null
            : {
                deadline: getIsoStringByTz(
                  refundPolicy.deadline!,
                  "00:00",
                  schedule.timezone
                ),
                description: refundPolicy.description!,
              },
        isTransferable: isFree === "yes" ? null : isTransferable === "yes",
        isExternalEvent: isExternalEvent === "yes",
        redirectLink: isExternalEvent === "yes" ? redirectLink : null,
      };

      await updateEvent({
        id: params.eventId,
        body: payload,
      }).unwrap();
      toast.success("Update event successfully");
    } catch {
      toast.error("Failed to update event");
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
                "yyyy-MM-dd"
              )
            ),
            startTime: formatInTimeZone(
              occurence.start,
              eventInfo.schedule.timezone,
              "kk:mm"
            ),
            endTime: formatInTimeZone(
              occurence.end,
              eventInfo.schedule.timezone,
              "kk:mm"
            ),
            entryTime: formatInTimeZone(
              occurence.entry,
              eventInfo.schedule.timezone,
              "kk:mm"
            ),
          })),
        },
        isFree: eventInfo.isFree ? "yes" : "no",
        currency: eventInfo.isFree ? "" : (eventInfo.currency ?? ""),
        tickets: eventInfo.tickets.map((ticket) => ({
          ...ticket,
          price: ticket.price.toString(),
          total: ticket.total.toString(),
          bookingFee: ticket.bookingFee.toString(),
        })),
        guests: eventInfo.guests,
        organizer: eventInfo.organizer,
        refundPolicy: {
          deadline: eventInfo.isFree
            ? null
            : new Date(
                formatInTimeZone(
                  eventInfo.refundPolicy?.deadline ?? "",
                  eventInfo.schedule.timezone,
                  "yyyy-MM-dd"
                )
              ),
          description: eventInfo.isFree
            ? ""
            : (eventInfo.refundPolicy?.description ?? ""),
        },
        tags: eventInfo.tags,
        minimumAge: eventInfo.minimumAge ? eventInfo.minimumAge.toString() : "",
        isTransferable: eventInfo.isFree
          ? ""
          : eventInfo.isTransferable
            ? "yes"
            : "no",
        isExternalEvent: eventInfo.isExternalEvent ? "yes" : "no",
        redirectLink:
          eventInfo.isExternalEvent && eventInfo.redirectLink
            ? eventInfo.redirectLink
            : "",
        hightlightText: eventInfo.hightlightText ?? "",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventInfo]);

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
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start"
      >
        <EventBasicInfoFormCard />
        <EventVenueFormCard />
        <EventScheduleFormCard />
        {form.watch("isFree") === "no" && <EventTicketsFormCard />}
        <EventGuestsFormCard />
        <EventOrganizerFormCard />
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

  const form = useFormContext<EventFormValues>();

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
                        "text-muted-foreground hover:text-muted-foreground"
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
                                  field.value.filter((c) => c !== option.value)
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
                                  : "opacity-0"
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
                          "text-muted-foreground hover:text-muted-foreground"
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
                                  isSelected ? "opacity-100" : "opacity-0"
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
                maxSize={0.2 * 1024 * 1024}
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
                      Or click to browse (max 1 files, up to 200KB each)
                    </p>
                  </div>
                  <FileUploadTrigger asChild>
                    <Button variant="outline" size="sm" className="mt-2 w-fit">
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
                          "text-muted-foreground hover:text-muted-foreground"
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
                                  isSelected ? "opacity-100" : "opacity-0"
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
          !!form.formState.errors.tickets && "border-destructive"
        )}
      >
        <CardHeader className="px-4">
          <CardTitle>Tickets</CardTitle>
          <CardAction>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={form.watch("isFree") === "yes"}
              onClick={() =>
                appendTicket({
                  variant: "",
                  price: "",
                  total: "",
                  bookingFee: "",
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
              {ticketFields.map((field, index) => {
                return (
                  <div
                    key={field.id}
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
                                {...field}
                              />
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
                                {...field}
                              />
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

      {!!form.formState.errors.tickets && (
        <p className="text-destructive text-sm">
          {form.formState.errors.tickets.message}
        </p>
      )}
    </div>
  );
}

function EventGuestsFormCard() {
  const form = useFormContext<EventFormValues>();

  const {
    fields: guestFields,
    append: appendGuest,
    remove: removeGuest,
  } = useFieldArray({
    name: "guests",
    control: form.control,
  });

  return (
    <div className="flex flex-col gap-2 col-span-1 sm:col-span-2">
      <Card
        className={cn(
          "py-4 gap-2 shadow-xs",
          !!form.formState.errors.guests && "border-destructive"
        )}
      >
        <CardHeader className="px-4">
          <CardTitle>Guests</CardTitle>
          <CardAction>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() =>
                appendGuest({
                  name: "",
                  title: "",
                })
              }
            >
              <PlusIcon />
              Add Guest
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="px-4">
          {guestFields.length === 0 ? (
            <div className="flex flex-col gap-2 items-center justify-center py-12">
              <UserX2Icon className="size-9" />

              <div className="text-center">
                <h3 className="font-bold text-lg">No Guests Added Yet</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Click &quot;Add Guest&quot; to include a new participant in
                  the event.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {guestFields.map((field, index) => {
                return (
                  <div
                    key={field.id}
                    className="border rounded-lg p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">Guest {index + 1}</p>
                      <Button
                        type="button"
                        size="icon"
                        variant="outline"
                        onClick={() => removeGuest(index)}
                      >
                        <TrashIcon />
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name={`guests.${index}.name`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Guest name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter guest name"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`guests.${index}.title`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Guest title</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter guest title"
                                {...field}
                              />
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

      {!!form.formState.errors.guests && (
        <p className="text-destructive text-sm">
          {form.formState.errors.guests.message}
        </p>
      )}
    </div>
  );
}

function EventOrganizerFormCard() {
  const form = useFormContext<EventFormValues>();

  return (
    <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
      <CardHeader className="px-4">
        <CardTitle>Organizer Information</CardTitle>
      </CardHeader>
      <CardContent className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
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
            <FormItem className="w-full col-span-1 sm:col-span-2">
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

        {form.watch("isFree") === "no" && (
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
        )}

        {form.watch("isFree") === "no" && (
          <FormField
            control={form.control}
            name="refundPolicy.deadline"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Refund dealine</FormLabel>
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

        {form.watch("isFree") === "no" && (
          <FormField
            control={form.control}
            name="refundPolicy.description"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel>Refund policy</FormLabel>
                <FormControl>
                  <RichTextEditor
                    {...field}
                    throttleDelay={100}
                    className={cn("h-full min-h-56 w-full min-w-0 rounded-lg", {
                      "border-destructive focus-within:border-destructive":
                        form.formState.errors.refundPolicy?.description,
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
        )}
      </CardContent>
    </Card>
  );
}
