"use client";

import React from "react";
import { Column } from "@tanstack/react-table";

import { Input } from "@workspace/ui/components/input";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";

interface LoyaltyTransactionTableSearchInputProps<TData, TValue> {
  column?: Column<TData, TValue>;
}

export function LoyaltyTransactionTableSearchInput<TData, TValue>({
  column,
}: LoyaltyTransactionTableSearchInputProps<TData, TValue>) {
  const [searchText, setSearchText] = React.useState(
    (column?.getFilterValue() as string) ?? ""
  );

  const debouncedSearchText = useDebounce(searchText);

  React.useEffect(() => {
    column?.setFilterValue(debouncedSearchText);
  }, [debouncedSearchText, column]);

  return (
    <Input
      placeholder="Search by email"
      className="w-full sm:w-auto sm:min-w-64"
      value={searchText}
      onChange={(event) => setSearchText(event.target.value)}
    />
  );
}
