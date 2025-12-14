"use client";

import React from "react";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarIcon,
  CheckIcon,
  ChevronsUpDownIcon,
  CloudAlertIcon,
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
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Spinner } from "@workspace/ui/components/spinner";
import { Calendar } from "@workspace/ui/components/calendar";
import { Textarea } from "@workspace/ui/components/textarea";

import { cn } from "@workspace/ui/lib/utils";
import { CareerCreatePayload } from "@workspace/types/career";
import {
  useCreateCareerMutation,
  useGetCareerByIdQuery,
  useUpdateCareerMutation,
} from "@/store/api/career-api";
import { careerFormSchema, CareerFormValues } from "@/schemas/career";
import { careerDepartments } from "@/constants/career/career-departments";
import { workSettingOptions } from "@/constants/career/work-setting-options";
import { employmentTypeOptions } from "@/constants/career/employment-type-options";
import { experienceLevelOptions } from "@/constants/career/experience-level-options";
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
import { currencies } from "@/constants/shared/currencies";
import { Switch } from "@workspace/ui/components/switch";
import { RichTextEditor } from "@/rich-text-editor";
import { useParams } from "next/navigation";

export function CareerEditForm() {
  const params = useParams<{ careerId: string }>();

  const {
    data: careerInfo,
    isLoading,
    isError,
  } = useGetCareerByIdQuery(params.careerId);

  const [updateCareer, { isLoading: isFormSubmitting }] =
    useUpdateCareerMutation();

  const form = useForm<CareerFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(careerFormSchema),
    defaultValues: {
      title: "",
      summary: "",
      department: "",
      employmentType: "",
      experienceLevel: "",
      workSetting: "",
      location: "",
      numberOfCandidate: "",
      salary: {
        min: "",
        max: "",
        currency: "",
        isNegotiable: false,
      },
      deadline: null,
      description: "",
      qualifications: "",
      responsibilities: "",
    },
  });

  async function handleFormSubmit(formValues: CareerFormValues) {
    try {
      const payload = {
        title: formValues.title,
        summary: formValues.summary,
        department: formValues.department,
        employmentType: formValues.employmentType,
        experienceLevel: formValues.experienceLevel,
        workSetting: formValues.workSetting,
        numberOfCandidate: parseInt(formValues.numberOfCandidate),
        salary: {
          isNegotiable: formValues.salary.isNegotiable,
          currency: formValues.salary.isNegotiable
            ? null
            : formValues.salary.currency!,
          min: formValues.salary.isNegotiable
            ? null
            : parseInt(formValues.salary.min!),
          max: formValues.salary.isNegotiable
            ? null
            : parseInt(formValues.salary.max!),
        },
        description: formValues.description,
        qualifications: formValues.qualifications,
        responsibilities: formValues.responsibilities,
        location: formValues.location ?? "",
        deadline: formValues.deadline?.toISOString()!,
      };

      await updateCareer({
        id: params.careerId,
        body: payload,
      }).unwrap();
      form.reset();
      toast.success("Update career opening successfully");
    } catch {
      toast.error("Failed to update career opening");
    }
  }

  React.useEffect(() => {
    if (careerInfo) {
      form.reset({
        title: careerInfo.title,
        summary: careerInfo.summary,
        department: careerInfo.department,
        employmentType: careerInfo.employmentType,
        experienceLevel: careerInfo.experienceLevel,
        workSetting: careerInfo.workSetting,
        location: careerInfo.location ?? "",
        numberOfCandidate: careerInfo.numberOfCandidate.toString(),
        deadline: new Date(careerInfo.deadline),
        salary: {
          currency: careerInfo.salary.currency ?? "",
          min: careerInfo.salary.min ? careerInfo.salary.min.toString() : "",
          max: careerInfo.salary.max ? careerInfo.salary.max.toString() : "",
          isNegotiable: careerInfo.salary.isNegotiable,
        },
        description: careerInfo.description,
        responsibilities: careerInfo.responsibilities,
        qualifications: careerInfo.qualifications,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [careerInfo]);

  if (isLoading) {
    return (
      <div className="w-full py-12 flex justify-center items-center">
        <Spinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col gap-2 items-center justify-center py-12">
        <CloudAlertIcon className="size-10" />

        <div className="text-center">
          <h3 className="font-bold text-xl">Unable to load career opening</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            The specified career opening could not be found. Please verify that
            the career opening ID is correct and try again.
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
            <FormItem className="col-span-1 sm:col-span-2">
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
          name="summary"
          render={({ field }) => (
            <FormItem className="col-span-1 sm:col-span-2">
              <FormLabel>Summary</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter summary" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="department"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Department</FormLabel>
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
                  {careerDepartments.map((option) => {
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
          name="employmentType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Employment type</FormLabel>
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
                  {employmentTypeOptions.map((option) => {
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
          name="experienceLevel"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Experience level</FormLabel>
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
                  {experienceLevelOptions.map((option) => {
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
          name="workSetting"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Work setting</FormLabel>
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
                  {workSettingOptions.map((option) => {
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
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location</FormLabel>
              <FormControl>
                <Input placeholder="Enter location" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="numberOfCandidate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Number of candidate</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Enter number of candidate"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="deadline"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deadline</FormLabel>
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

        <Card className="col-span-1 sm:col-span-2 py-4 gap-2 shadow-xs">
          <CardHeader className="px-4">
            <CardTitle>Salary Information</CardTitle>
          </CardHeader>
          <CardContent className="px-4 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <FormField
              control={form.control}
              name="salary.isNegotiable"
              render={({ field }) => (
                <FormItem className="col-span-1 sm:col-span-2">
                  <div
                    className={cn(
                      "flex flex-row items-center justify-between rounded-lg border p-3 shadow-xs",
                      !!form.formState.errors.salary?.isNegotiable &&
                        "border-destructive"
                    )}
                  >
                    <div className="space-y-0.5">
                      <FormLabel>Salary Negotiable</FormLabel>
                      <FormDescription>
                        Mark this if the salary can be adjusted based on
                        experience or skills.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {!form.watch("salary.isNegotiable") && (
              <>
                <FormField
                  control={form.control}
                  name="salary.currency"
                  render={({ field }) => (
                    <FormItem className="flex flex-col col-span-1 sm:col-span-2">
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
                                  const isSelected =
                                    field.value === option.code;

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
                                          isSelected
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
                  name="salary.min"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Minimum Salary</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Enter amount"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="salary.max"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Maximum Salary</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Enter amount"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}
          </CardContent>
        </Card>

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
          name="qualifications"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Qualifications</FormLabel>
              <FormControl>
                <RichTextEditor
                  {...field}
                  throttleDelay={100}
                  className={cn("h-full min-h-56 w-full min-w-0 rounded-lg", {
                    "border-destructive focus-within:border-destructive":
                      form.formState.errors.qualifications,
                  })}
                  editorContentClassName="overflow-auto h-full flex grow"
                  output="html"
                  placeholder="Enter qualifications"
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
          name="responsibilities"
          render={({ field }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Responsibities</FormLabel>
              <FormControl>
                <RichTextEditor
                  {...field}
                  throttleDelay={100}
                  className={cn("h-full min-h-56 w-full min-w-0 rounded-lg", {
                    "border-destructive focus-within:border-destructive":
                      form.formState.errors.responsibilities,
                  })}
                  editorContentClassName="overflow-auto h-full flex grow"
                  output="html"
                  placeholder="Enter responsibilities"
                  editable={true}
                  editorClassName="focus:outline-hidden px-3 py-3 h-full grow"
                />
              </FormControl>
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
            {isFormSubmitting ? <Spinner /> : "Submit"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
