"use client";

import React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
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
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { VisaStatusEnum } from "@/schemas/shared-schema";
import { TaxReturnFormValues } from "@/schemas/tax-return-schema";
import { visaStatusOptions } from "@/constants/shared/visa-status-options";

export function TaxReturnSecondForm() {
  const form = useFormContext<TaxReturnFormValues>();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Visa Information</p>
          <p className="text-muted-foreground text-sm">
            Please provide your current visa status and Medicare eligibility.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="visaStatus"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Visa status</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select visa status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {visaStatusOptions.map((option) => {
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

          {[VisaStatusEnum.Citizen, VisaStatusEnum.PermanentResident].includes(
            form.watch("visaStatus") as VisaStatusEnum
          ) && (
            <FormField
              control={form.control}
              name="hasMedicare"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Do you have Medicare?</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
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
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Work Information</p>
          <p className="text-muted-foreground text-sm">
            Please provide your job title, Tax File Number, and number of jobs
            held this year.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="workPosition"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Work position</FormLabel>
                <FormControl>
                  <Input placeholder="Enter work position" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="taxFileNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tax file number</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="Enter tax file number"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="numberOfJobsOnTax"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Number of jobs on tax</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="Enter number of jobs"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">ABN Information</p>
          <p className="text-muted-foreground text-sm">
            Please provide your ABN, income earned through it, and any
            associated claimable expenses.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="abn.hasIncomeOnABN"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Do you have income on ABN?</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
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

          {form.watch("abn.hasIncomeOnABN") === "yes" && (
            <>
              <FormField
                control={form.control}
                name="abn.abnNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ABN</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter your abn"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="abn.incomeOnABN"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Income on ABN</FormLabel>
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
                name="abn.totalClaimableExpenses"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Total claimable expenses</FormLabel>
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
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">Share Market Information</p>
          <p className="text-muted-foreground text-sm">
            Please specify if you engaged in share market trading during the
            year and provide details of any income earned.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="shareMarket.hasShareMarketTrade"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Do you have trade in the share market?</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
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

          {form.watch("shareMarket.hasShareMarketTrade") === "yes" && (
            <FormField
              control={form.control}
              name="shareMarket.incomeOnShareMarket"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Income on share market</FormLabel>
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
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="leading-none font-semibold">
            Spouse and Family Information
          </p>
          <p className="text-muted-foreground text-sm">
            Provide details about your spouse and dependents to ensure accurate
            assessment of your family tax situation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <FormField
            control={form.control}
            name="spouse.hasSpouseForFullYear"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Did you have a spouse throughout the full financial year?
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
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

          {form.watch("spouse.hasSpouseForFullYear") === "yes" && (
            <>
              <FormField
                control={form.control}
                name="spouse.firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Spouse&apos;s first name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter first name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Spouse&apos;s last name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter last name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.dateOfBirth"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Spouse&apos;s date of birth</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full pl-3 text-left font-normal hover:bg-background",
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
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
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
                name="spouse.numberOfChildren"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of children</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter number of children"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.taxFileNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Spouse&apos;s tax file number</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Enter tax file number"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="spouse.hasResidency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Does your spouse hold Australian residency?
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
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
                name="spouse.taxableIncome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What is your Spouse Taxable Income?</FormLabel>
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
        </div>
      </div>
    </div>
  );
}
