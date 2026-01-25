"use client";

import React from "react";
import { Column } from "@tanstack/react-table";

import { Input } from "@workspace/ui/components/input";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";

interface EventBookingTableSearchInputProps<TData, TValue> {
  text: string;
  handleChangeText: (value: string) => void;
}

export function EventBookingTableSearchInput<TData, TValue>({
  text,
  handleChangeText,
}: EventBookingTableSearchInputProps<TData, TValue>) {
  const [searchText, setSearchText] = React.useState(text);

  const debouncedSearchText = useDebounce(searchText);

  React.useEffect(() => {
    handleChangeText(debouncedSearchText);
  }, [debouncedSearchText]);

  return (
    <Input
      placeholder="Search..."
      className="w-full sm:w-auto sm:min-w-64"
      value={searchText}
      onChange={(event) => setSearchText(event.target.value)}
    />
  );
}
