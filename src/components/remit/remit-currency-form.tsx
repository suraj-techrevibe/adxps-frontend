"use client";

import {
  CheckIcon,
  ChevronsUpDownIcon,
  Loader2Icon,
  XIcon,
} from "lucide-react";
import { toast } from "sonner";
import React, { useState } from "react";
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
} from "@/components/ui/form";
import {
  useCreateRemitCurrencyMutation,
  useGetRemitCurrenciesQuery,
  useLazyGetRemitCurrencyByIdQuery,
  useUpdateRemitCurrencyMutation,
} from "@/store/api/remitApi";
import {
  remitCurrencyFormSchema,
  RemitCurrencyFormValues,
} from "@/schemas/remit-schema";
import { Input } from "@/components/ui/input";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useDebounce } from "@/hooks/use-debounce";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type RemitCurrencyFormProps = {
  isEditing?: boolean;
};

export function RemitCurrencyForm({
  isEditing = false,
}: RemitCurrencyFormProps) {
  const params = useParams<{ currencyId?: string }>();
  const [searchText, setSearchText] = useState<string>("");
  const debouncedSearchText = useDebounce(searchText);

  const { data: remitCurrencies } = useGetRemitCurrenciesQuery(
    `limit=5&page=1&code=${debouncedSearchText}`
  );
  const [getRemitCurrencyById] = useLazyGetRemitCurrencyByIdQuery();

  const [createRemitCurrency, { isLoading: isCurrencyCreating }] =
    useCreateRemitCurrencyMutation();
  const [updateRemitCurrency, { isLoading: isCurrencyUpdating }] =
    useUpdateRemitCurrencyMutation();

  const form = useForm<RemitCurrencyFormValues>({
    mode: "onSubmit",
    resolver: zodResolver(remitCurrencyFormSchema),
    defaultValues: {
      code: "",
      rate: "",
      countryCode: "",
      fee: "",
      isBaseCurrency: false,
      isConversionRestricted: false,
      allowedTargetCurrencies: [],
    },
  });

  async function handleFormSubmit(formValues: RemitCurrencyFormValues) {
    try {
      const payload = {
        ...formValues,
        rate: Number(formValues.rate),
        fee: Number(formValues.fee),
      };

      if (isEditing && params.currencyId) {
        await updateRemitCurrency({
          id: params.currencyId,
          body: payload,
        }).unwrap();
        toast.success("Update currency successfully");
      } else {
        await createRemitCurrency(payload).unwrap();
        form.reset();
        toast.success("Create currency successfully");
      }
    } catch {
      toast.error(
        isEditing ? "Failed to update currency" : "Failed to create currency"
      );
    }
  }

  async function handleGetRemitCurrencyById() {
    try {
      if (!params.currencyId) {
        throw new Error("Currency id is required");
      }

      const response = await getRemitCurrencyById(params.currencyId).unwrap();
      form.setValue("code", response.code);
      form.setValue("rate", response.rate.toString());
      form.setValue("countryCode", response.countryCode);
      form.setValue("fee", response.fee.toString());
      form.setValue("isBaseCurrency", response.isBaseCurrency);
      form.setValue("isConversionRestricted", response.isConversionRestricted);
      form.setValue(
        "allowedTargetCurrencies",
        response.allowedTargetCurrencies
      );
    } catch {
      toast.error("Failed to fetch currency");
    }
  }

  React.useEffect(() => {
    if (isEditing) {
      handleGetRemitCurrencyById();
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
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Code</FormLabel>
              <FormControl>
                <Input placeholder="Enter code" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="rate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Rate</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter rate" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="countryCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country Code</FormLabel>
              <FormControl>
                <Input placeholder="Enter country code" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="fee"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fee</FormLabel>
              <FormControl>
                <Input type="number" placeholder="Enter fee" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Card className="col-span-1 sm:col-span-2 py-4 gap-2">
          <CardHeader className="px-4">
            <CardTitle>Currency Settings</CardTitle>
          </CardHeader>
          <CardContent className="px-4 grid grid-cols-1 gap-4">
            <FormField
              control={form.control}
              name="isBaseCurrency"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Base currency</FormLabel>
                    <FormDescription>
                      Mark this currency as the base for all exchange rates.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="isConversionRestricted"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Conversion Restricted</FormLabel>
                    <FormDescription>
                      Enable restrictions on currency conversion.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            {form.watch("isConversionRestricted") && (
              <FormField
                control={form.control}
                name="allowedTargetCurrencies"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Allowed Currencies</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            className={cn(
                              "w-full justify-between hover:bg-background hover:text-foreground",
                              !field.value.length &&
                                "text-muted-foreground hover:text-muted-foreground"
                            )}
                          >
                            {field.value.length ? (
                              <div className="flex gap-1">
                                {field.value.map((currency) => {
                                  return (
                                    <Badge
                                      key={currency}
                                      variant="outline"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        field.onChange(
                                          field.value.filter(
                                            (c) => c !== currency
                                          )
                                        );
                                      }}
                                    >
                                      {currency}
                                      <XIcon className="size-3" />
                                    </Badge>
                                  );
                                })}
                              </div>
                            ) : (
                              "Select currencies"
                            )}

                            <ChevronsUpDownIcon className="opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent align="start" className="w-[300px] p-0">
                        <Command>
                          <CommandInput
                            placeholder="Search currency..."
                            className="h-9"
                            value={searchText}
                            onValueChange={setSearchText}
                          />
                          <CommandList>
                            <CommandEmpty>No currency found.</CommandEmpty>
                            <CommandGroup>
                              {remitCurrencies?.results
                                .filter((currency) => {
                                  if (isEditing && params.currencyId) {
                                    return currency.id !== params.currencyId;
                                  } else {
                                    return true;
                                  }
                                })
                                .map((currency) => {
                                  const isSelected = field.value.some(
                                    (c) => c === currency.code
                                  );

                                  return (
                                    <CommandItem
                                      key={currency.code}
                                      value={currency.code}
                                      onSelect={() => {
                                        field.onChange(
                                          isSelected
                                            ? field.value.filter(
                                                (c) => c !== currency.code
                                              )
                                            : [...field.value, currency.code]
                                        );
                                      }}
                                    >
                                      {currency.code}
                                      <CheckIcon
                                        className={cn(
                                          "ml-auto",
                                          field.value.includes(currency.code)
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
            )}
          </CardContent>
        </Card>

        <div className="col-span-1 sm:col-span-2 flex justify-end">
          <Button
            type="submit"
            className="min-w-24"
            disabled={isCurrencyCreating || isCurrencyUpdating}
          >
            {isCurrencyCreating || isCurrencyUpdating ? (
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
