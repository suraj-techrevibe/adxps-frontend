"use client";

import { Table } from "@tanstack/react-table";

import { DataTableViewOptions } from "@/components/shared/data-table-view-options";
import { DataTableFacetedFilter } from "@/components/shared/data-table-faceted-filter";
import { TaxExpertBookingTableSearchInput } from "@/components/taxation/tax-expert-booking-table-search-input";

import { taxExpertBookingColumnHeaderMaps } from "@/constants/taxation/tax-expert-booking-column-headers";
import { bookingWorkflowStatuses } from "@/constants/shared/booking-workflow-statuses";
import { bookingPaymentStatuses } from "@/constants/shared/booking-payment-statuses";

import { FiscalYearFilter } from "@/components/shared/fiscal-year-filter";

interface TaxExpertBookingTableToolbarProps<TData> {
  table: Table<TData>;
  searchText: string;
  onSearchChange: (value: string) => void;
  workflowStatusFilter: string[];
  onWorkflowStatusFilterChange: (value: string[]) => void;
  paymentStatusFilter: string[];
  onPaymentStatusFilterChange: (value: string[]) => void;
  fiscalYearFilter?: string[];
  onFiscalYearFilterChange?: (value: string[]) => void;
}

export function TaxExpertBookingTableToolbar<TData>({
  table,
  searchText,
  onSearchChange,
  workflowStatusFilter,
  onWorkflowStatusFilterChange,
  paymentStatusFilter,
  onPaymentStatusFilterChange,
  fiscalYearFilter = [],
  onFiscalYearFilterChange,
}: TaxExpertBookingTableToolbarProps<TData>) {
  return (
    <div className="flex gap-2 items-center justify-between">
      <div className="flex flex-1 items-center gap-2">
        <TaxExpertBookingTableSearchInput
          value={searchText}
          onChange={onSearchChange}
        />

        {/* <DataTableFacetedFilter
          title="Status"
          options={bookingWorkflowStatuses}
          selectedValues={workflowStatusFilter}
          onSelectionChange={onWorkflowStatusFilterChange}
        />

        <DataTableFacetedFilter
          title="Payment Status"
          options={bookingPaymentStatuses}
          selectedValues={paymentStatusFilter}
          onSelectionChange={onPaymentStatusFilterChange}
        /> */}

        <FiscalYearFilter
          value={fiscalYearFilter}
          onChange={onFiscalYearFilterChange || (() => {})}
        />
      </div>

      <div className="flex items-center gap-2">
        <DataTableViewOptions
          table={table}
          columnHeaderMaps={taxExpertBookingColumnHeaderMaps}
        />
      </div>
    </div>
  );
}
