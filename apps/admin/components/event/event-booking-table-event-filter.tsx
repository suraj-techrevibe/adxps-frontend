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
import { useDebounce } from "@workspace/ui/hooks/use-debounce";

interface EventBookingTableEventFilterProps<TData, TValue> {
  column?: Column<TData, TValue>;
}

export function EventBookingTableEventFilter<TData, TValue>({
  column,
}: EventBookingTableEventFilterProps<TData, TValue>) {
  const [searchText, setSearchText] = React.useState<string>("");
  const debouncedSearchText = useDebounce(searchText);

  const { data: events } = useGetEventsQuery(
    `limit=5&page=1&keywords=${debouncedSearchText}`
  );

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="default">
          <PlusCircleIcon />
          Event
          {!!column?.getFilterValue() && (
            <div className="rounded-full text-[10px] bg-primary text-background size-4 flex justify-center items-center">
              1
            </div>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0" align="start">
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search event..."
            value={searchText}
            onValueChange={setSearchText}
          />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup>
              {events?.results.map((option) => {
                const isSelected = column?.getFilterValue() === option.id;

                return (
                  <CommandItem
                    key={option.id}
                    onSelect={() => {
                      if (isSelected) {
                        column?.setFilterValue(undefined);
                      } else {
                        column?.setFilterValue(option.id);
                      }
                    }}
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
                    <span className="line-clamp-2">{option.title}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>

          {!!column?.getFilterValue() && (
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
