"use client";

import * as React from "react";
import { Column } from "@tanstack/react-table";
import { CheckIcon, PlusCircleIcon } from "lucide-react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@workspace/ui/components/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { Button } from "@workspace/ui/components/button";

import { cn } from "@workspace/ui/lib/utils";
import { useGetEventsQuery } from "@/store/api/event-api";

interface EventBookingTableTicketTypeFilterProps<TData, TValue> {
  column?: Column<TData, TValue>;
}

export function EventBookingTableTicketTypeFilter<TData, TValue>({
  column,
}: EventBookingTableTicketTypeFilterProps<TData, TValue>) {
  const { data: events } = useGetEventsQuery("limit=1000&page=1");

  const variants = React.useMemo(() => {
    if (!events?.results) return [];
    const variantSet = new Set<string>();
    for (const event of events.results) {
      for (const ticket of event.tickets ?? []) {
        variantSet.add(ticket.variant);
      }
    }
    return Array.from(variantSet).sort();
  }, [events]);

  const selectedVariants = (column?.getFilterValue() as string[]) ?? [];

  const toggleVariant = (variant: string) => {
    const isSelected = selectedVariants.includes(variant);
    const updated = isSelected
      ? selectedVariants.filter((v) => v !== variant)
      : [...selectedVariants, variant];
    column?.setFilterValue(updated.length > 0 ? updated : undefined);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="default">
          <PlusCircleIcon />
          Ticket Type
          {selectedVariants.length > 0 && (
            <div className="rounded-full text-[10px] bg-primary text-background size-4 flex justify-center items-center">
              {selectedVariants.length}
            </div>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0" align="start">
        <Command shouldFilter={false}>
          <CommandInput placeholder="Search ticket type..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup>
              {variants.map((variant) => {
                const isSelected = selectedVariants.includes(variant);

                return (
                  <CommandItem
                    key={variant}
                    onSelect={() => toggleVariant(variant)}
                  >
                    <div
                      className={cn(
                        "flex size-4 items-center justify-center rounded-[4px] border",
                        isSelected
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-input [&_svg]:invisible"
                      )}
                    >
                      <CheckIcon className="text-primary-foreground size-3.5" />
                    </div>
                    <span>{variant}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>

          {selectedVariants.length > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup>
                <CommandItem
                  onSelect={() => column?.setFilterValue(undefined)}
                  className="justify-center text-center"
                >
                  Clear filter
                </CommandItem>
              </CommandGroup>
            </>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  );
}
