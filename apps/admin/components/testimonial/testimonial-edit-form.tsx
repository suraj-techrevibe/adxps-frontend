"use client";

import {
  CheckIcon,
  ChevronsUpDownIcon,
  CloudAlertIcon,
  Loader2Icon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";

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
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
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
import { Rating, RatingButton } from "@workspace/ui/components/rating";

import {
  testimonialFormSchema,
  TestimonialFormValues,
} from "@/schemas/testimonial";
import {
  useGetTestimonialByIdQuery,
  useUpdateTestimonialMutation,
} from "@/store/api/testimonial-api";
import { cn } from "@workspace/ui/lib/utils";
import { siteScopes } from "@/constants/shared/site-scopes";
import { useUploadAssetMutation } from "@/store/api/asset-api";

export function TestimonialEditForm() {
  const params = useParams<{ testimonialId: string }>();

  const {
    data: testimonialInfo,
    isLoading,
    isError,
  } = useGetTestimonialByIdQuery(params.testimonialId);

  const [uploadAsset, { isLoading: isCoverUploading }] =
    useUploadAssetMutation();
  const [updateTestimonial, { isLoading: isFormSubmitting }] =
    useUpdateTestimonialMutation();

  const form = useForm<TestimonialFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(testimonialFormSchema),
    defaultValues: {
      quote: "",
      rating: 0,
      user: {
        name: "",
        tagline: "",
        avatar: {
          files: [],
          asset: undefined,
        },
      },
      siteScopes: [],
      order: "",
    },
  });

  const onFileReject = React.useCallback(
    (_file: File, message: string) => {
      form.setError("user.avatar.files", {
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
        form.setValue("user.avatar.asset", asset.url);
        form.setValue("user.avatar.files", []);
      }
    } catch {
      toast.error("Failed to upload avatar.");
      form.setValue("user.avatar.files", []);
    }
  }

  async function handleFormSubmit(formValues: TestimonialFormValues) {
    try {
      const payload = {
        quote: formValues.quote,
        rating: formValues.rating,
        user: {
          name: formValues.user.name,
          tagline: formValues.user.tagline,
          avatar: formValues.user.avatar.asset ?? "",
        },
        siteScopes: formValues.siteScopes,
        order: parseInt(formValues.order),
      };

      await updateTestimonial({
        id: params.testimonialId,
        body: payload,
      }).unwrap();
      form.reset();
      toast.success("Update testimonial successfully");
    } catch {
      toast.error("Failed to update testimonial");
    }
  }

  React.useEffect(() => {
    if (testimonialInfo) {
      form.reset({
        rating: testimonialInfo.rating,
        quote: testimonialInfo.quote,
        user: {
          name: testimonialInfo.user.name,
          tagline: testimonialInfo.user.tagline,
          avatar: {
            files: [],
            asset: testimonialInfo.user.avatar,
          },
        },
        siteScopes: testimonialInfo.siteScopes,
        order: testimonialInfo.order.toString(),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [testimonialInfo]);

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
          <h3 className="font-bold text-xl">Unable to load testimonial</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified testimonial could not be found. Please verify that the
            testimonial ID is correct and try again.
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
          name="rating"
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <FormLabel>Rating</FormLabel>
              <FormControl>
                <Rating value={field.value} onValueChange={field.onChange}>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <RatingButton
                      key={index}
                      size={24}
                      className="text-primary"
                    />
                  ))}
                </Rating>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="quote"
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <FormLabel>Quote</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter quote" {...field} />
              </FormControl>
              <FormDescription>
                A short statement or feedback shared by the user.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
          <CardHeader className="px-4">
            <CardTitle>User details</CardTitle>
          </CardHeader>
          <CardContent className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <FormField
              control={form.control}
              name="user.name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter name" {...field} />
                  </FormControl>
                  <FormDescription>
                    The full name of the person giving the testimonial.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="user.tagline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tagline</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter tagline" {...field} />
                  </FormControl>
                  <FormDescription>
                    A brief line describing the person, such as their role,
                    location, or affiliation.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="user.avatar.files"
              render={({ field }) => (
                <FormItem className="col-span-1 sm:col-span-2">
                  <FormLabel>Avatar</FormLabel>
                  <FormControl>
                    <FileUpload
                      maxFiles={1}
                      multiple={false}
                      maxSize={0.05 * 1024 * 1024}
                      accept="image/png, image/jpg, image/jpeg"
                      className="w-full"
                      value={field.value}
                      onValueChange={field.onChange}
                      onUpload={handleUploadCover}
                      onFileReject={onFileReject}
                      disabled={
                        isCoverUploading || !!form.watch("user.avatar.asset")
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
                            Or click to browse (max 1 files, up to 50KB each)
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
                                    field.value.filter(
                                      (_item, i) => i !== index
                                    )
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

                  {form.watch("user.avatar.asset") && (
                    <div className="flex flex-col gap-2">
                      <div className="relative flex items-center justify-between gap-2.5 rounded-md border p-3">
                        <Image
                          src={form.watch("user.avatar.asset") ?? ""}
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
                          onClick={() =>
                            form.setValue("user.avatar.asset", undefined)
                          }
                        >
                          <XIcon />
                        </Button>
                      </div>
                    </div>
                  )}
                  <FormDescription>
                    Upload a profile photo to visually identify the person
                    giving the testimonial.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <FormField
          control={form.control}
          name="siteScopes"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Site scopes</FormLabel>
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
                      <CommandEmpty>No site found.</CommandEmpty>
                      <CommandGroup>
                        {siteScopes.map((option) => {
                          const isSelected = field.value.includes(option.value);
                          return (
                            <CommandItem
                              value={option.label}
                              key={option.value}
                              onSelect={() => {
                                if (isSelected) {
                                  field.onChange(
                                    field.value.filter(
                                      (c) => c !== option.value
                                    )
                                  );
                                } else {
                                  field.onChange([
                                    ...field.value,
                                    option.value,
                                  ]);
                                }
                              }}
                            >
                              {option.value}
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
              <FormDescription>
                The specific sites where this testimonial should be displayed.
                Use this to control visibility across sites.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="order"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Order</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter order" {...field} />
              </FormControl>
              <FormDescription>
                A number that determines this testimonial&apos;s position when
                displayed. Lower numbers appear first.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="col-span-1 sm:col-span-2 flex justify-end">
          <Button
            type="submit"
            className="min-w-24"
            disabled={isFormSubmitting}
          >
            {isFormSubmitting ? (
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
