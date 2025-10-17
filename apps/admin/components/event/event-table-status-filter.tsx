import * as React from "react";
import { Table } from "@tanstack/react-table";
import { CheckIcon, PlusCircleIcon } from "lucide-react";

import {
  Command,
  CommandGroup,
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

const eventStatusOptions = [
  {
    label: "Published",
    key: "isHidden",
    inverse: true,
  },
  {
    label: "Pinned",
    key: "isFeatured",
    inverse: false,
  },
];

interface EventTableStatusFilterProps<TData> {
  table: Table<TData>;
}

export function EventTableStatusFilter<TData>({
  table,
}: EventTableStatusFilterProps<TData>) {
  const activeCount = eventStatusOptions.filter((option) => {
    const column = table.getColumn(option.key);
    const value = column?.getFilterValue();
    return option.inverse ? value === false : value === true;
  }).length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="default">
          <PlusCircleIcon />
          Status
          {activeCount > 0 && (
            <div className="rounded-full text-[10px] bg-primary text-background size-4 flex justify-center items-center">
              {activeCount}
            </div>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-40 p-0" align="start">
        <Command>
          <CommandList>
            <CommandGroup>
              {eventStatusOptions.map((option) => {
                const column = table.getColumn(option.key);

                const isSelected =
                  typeof column?.getFilterValue() !== "boolean"
                    ? false
                    : option.inverse
                      ? !column?.getFilterValue()
                      : column?.getFilterValue();

                return (
                  <CommandItem
                    key={option.label}
                    onSelect={() => {
                      if (isSelected) {
                        column?.setFilterValue(undefined);
                      } else {
                        column?.setFilterValue(option.inverse ? false : true);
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
                    <span>{option.label}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>

          {activeCount > 0 && (
            <>
              <CommandSeparator />
              <CommandGroup>
                <CommandItem
                  onSelect={() => {
                    eventStatusOptions.forEach((o) => {
                      table.getColumn(o.key)?.setFilterValue(undefined);
                    });
                  }}
                  className="justify-center text-center"
                >
                  Clear filters
                </CommandItem>
              </CommandGroup>
            </>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  );
}
