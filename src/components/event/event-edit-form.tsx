"use client";

import {
  CalendarIcon,
  Clock2Icon,
  CloudAlertIcon,
  Loader2Icon,
  PlusIcon,
  TicketXIcon,
  TrashIcon,
} from "lucide-react";
import React from "react";
import { toast } from "sonner";
import { format } from "date-fns";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { cn } from "@/lib/utils";
import {
  TagsInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputList,
} from "@/components/ui/tags-input";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { EventCreatePayload } from "@/types/event";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { uploadAsset } from "@/services/asset-service";
import {
  useCreateEventMutation,
  useGetEventByIdQuery,
  useUpdateEventMutation,
} from "@/store/api/eventApi";
import { eventCategories } from "@/constants/event/event-categories";
import { eventFormSchema, EventFormValues } from "@/schemas/event-schema";
import { FileUploader, UploadedFileCard } from "@/components/ui/file-uploader";
import { useParams } from "next/navigation";

export function EventEditForm() {
  const params = useParams<{ eventId: string }>();
  const [isCoverUploading, setIsCoverUploading] =
    React.useState<boolean>(false);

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
      category: "",
      cover: {
        files: [],
        asset: undefined,
      },
      venue: {
        name: "",
        address: "",
        city: "",
        country: "",
        coordinates: {
          lat: "",
          lng: "",
        },
      },
      schedule: {
        start: {
          date: null,
          time: "",
        },
        end: {
          date: null,
          time: "",
        },
        entry: "",
        timezone: "",
      },
      tickets: [],
      organizer: {
        name: "",
        email: "",
      },
      refundPolicy: "",
      minimumAge: "",
      isTransferable: "",
      tags: [],
    },
  });

  const {
    fields: ticketFields,
    append: appendTicket,
    remove: removeTicket,
  } = useFieldArray({
    name: "tickets",
    control: form.control,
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

  function isValidCoord(v?: string) {
    return v !== undefined && v.trim() !== "" && !isNaN(parseFloat(v));
  }

  async function handleFormSubmit(formValues: EventFormValues) {
    try {
      const {
        cover,
        venue,
        schedule,
        tickets,
        minimumAge,
        isTransferable,
        ...others
      } = formValues;

      const payload: EventCreatePayload = {
        ...others,
        cover: cover.asset ?? "",
        venue: {
          ...venue,
          coordinates:
            isValidCoord(venue?.coordinates?.lat) &&
            isValidCoord(venue?.coordinates?.lng)
              ? {
                  lat: parseFloat(venue!.coordinates!.lat!),
                  lng: parseFloat(venue!.coordinates!.lng!),
                }
              : null,
        },
        schedule: {
          ...schedule,
          start: {
            date: format(schedule.start.date ?? new Date(), "EEE, dd MMM yyyy"),
            time: schedule.start.time,
          },
          end: {
            date: format(schedule.end.date ?? new Date(), "EEE, dd MMM yyyy"),
            time: schedule.end.time,
          },
        },
        tickets: [
          ...tickets.map((ticket) => ({
            ...ticket,
            price: parseFloat(ticket.price),
            quantity: parseInt(ticket.quantity),
          })),
        ],
        ...(!!minimumAge && {
          minimumAge: parseInt(minimumAge),
        }),
        isTransferable: isTransferable === "yes",
      };

      await updateEvent({
        id: params.eventId,
        body: payload,
      }).unwrap();
      form.reset();
      toast.success("Update event successfully");
    } catch {
      toast.error("Failed to update event");
    }
  }

  React.useEffect(() => {
    if (eventInfo) {
      form.setValue("title", eventInfo.title);
      form.setValue("description", eventInfo.description);
      form.setValue("category", eventInfo.category);
      form.setValue("cover.asset", eventInfo.cover);
      form.setValue("venue", {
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
      });
      form.setValue("schedule", {
        ...eventInfo.schedule,
        start: {
          ...eventInfo.schedule.start,
          date: new Date(eventInfo.schedule.start.date),
        },
        end: {
          ...eventInfo.schedule.end,
          date: new Date(eventInfo.schedule.end.date),
        },
      });
      form.setValue(
        "tickets",
        eventInfo.tickets.map((ticket) => ({
          ...ticket,
          price: ticket.price.toString(),
          quantity: ticket.quantity.toString(),
        }))
      );
      form.setValue("organizer", eventInfo.organizer);
      form.setValue("refundPolicy", eventInfo.refundPolicy);
      form.setValue("tags", eventInfo.tags);
      form.setValue(
        "minimumAge",
        eventInfo.minimumAge ? eventInfo.minimumAge.toString() : ""
      );
      form.setValue("isTransferable", eventInfo.isTransferable ? "yes" : "no");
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
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {eventCategories.map((category) => {
                    return (
                      <SelectItem key={category.value} value={category.value}>
                        {category.value}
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
          name="description"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter description"
                  rows={4}
                  className="resize-none"
                  {...field}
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
              name="venue.address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter address" {...field} />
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
              name="venue.coordinates.lat"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Latitude</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Enter latitude"
                      {...field}
                    />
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
                    <Input
                      type="number"
                      placeholder="Enter longitude"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
          <CardHeader className="px-4">
            <CardTitle>Schedule Information</CardTitle>
          </CardHeader>
          <CardContent className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <FormField
              control={form.control}
              name="schedule.start.date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start date</FormLabel>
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
                        disabled={[{ before: new Date() }]}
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
              name="schedule.start.time"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>Start time</FormLabel>
                  <FormControl>
                    <div className="relative flex w-full items-center gap-2">
                      <Input
                        type="time"
                        placeholder="Enter time"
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
              name="schedule.end.date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End date</FormLabel>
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
                        disabled={[{ before: new Date() }]}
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
              name="schedule.end.time"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>End time</FormLabel>
                  <FormControl>
                    <div className="relative flex w-full items-center gap-2">
                      <Input
                        type="time"
                        placeholder="Enter time"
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
              name="schedule.entry"
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormLabel>Entry time</FormLabel>
                  <FormControl>
                    <div className="relative flex w-full items-center gap-2">
                      <Input
                        type="time"
                        placeholder="Enter time"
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
              name="schedule.timezone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Timezone</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter timezone" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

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
                  onClick={() =>
                    appendTicket({
                      variant: "",
                      price: "",
                      currency: "",
                      quantity: "",
                    })
                  }
                >
                  <PlusIcon />
                  Add Ticket
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent className="px-4">
              {form.watch("tickets").length === 0 ? (
                <div className="flex flex-col gap-2 items-center justify-center py-12">
                  <TicketXIcon className="size-9" />

                  <div className="text-center">
                    <h3 className="font-bold text-lg">No Tickets Added Yet</h3>
                    <p className="text-sm text-muted-foreground max-w-md">
                      Click "Add Ticket" to create your first ticket and start
                      managing entries for your event.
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
                          <p className="text-sm font-medium">
                            Ticket {index + 1}
                          </p>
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
                                <FormControl>
                                  <Input
                                    type="number"
                                    placeholder="Enter price"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name={`tickets.${index}.currency`}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Input
                                    placeholder="Enter currency"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name={`tickets.${index}.quantity`}
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <Input
                                    type="number"
                                    placeholder="Enter quantity"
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

        <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
          <CardHeader className="px-4">
            <CardTitle>Additional Information</CardTitle>
          </CardHeader>
          <CardContent className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <FormField
              control={form.control}
              name="tags"
              render={({ field }) => (
                <FormItem className="w-full sm:col-span-2">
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
                  <Select value={field.value} onValueChange={field.onChange}>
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
              name="refundPolicy"
              render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>Refund policy</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter refund policy"
                      rows={4}
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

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
