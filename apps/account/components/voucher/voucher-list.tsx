"use client";

import React from "react";
import { CloudAlertIcon } from "lucide-react";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty";
import VoucherCard from "@/components/voucher/voucher-card";
import { Skeleton } from "@workspace/ui/components/skeleton";

import { useGetMyVouchersQuery } from "@/store/api/voucher-api";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@workspace/ui/components/pagination";
import { cn } from "@workspace/ui/lib/utils";

export function VoucherList() {
  const [pagination, setPagination] = React.useState({
    limit: 5,
    page: 1,
  });

  const {
    data: vouchers,
    isLoading,
    isSuccess,
  } = useGetMyVouchersQuery(
    `limit=${pagination.limit}&page=${pagination.page}`
  );

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({
          length: 5,
        }).map((_, index) => {
          return <Skeleton key={index} className="w-full h-18 bg-accent" />;
        })}
      </div>
    );
  }

  if (!isSuccess) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CloudAlertIcon />
          </EmptyMedia>
          <EmptyTitle>Failed to load vouchers</EmptyTitle>
          <EmptyDescription>
            We couldn&apos;t load vouchers at the moment. Please try again
            later.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  if (vouchers.results.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CloudAlertIcon />
          </EmptyMedia>
          <EmptyTitle>No vouchers found</EmptyTitle>
          <EmptyDescription>
            No vouchers found. Redeem your AD Coins to see vouchers here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <section className="space-y-4">
      {vouchers.results.map((voucher) => {
        return <VoucherCard key={voucher.id} voucher={voucher} />;
      })}

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              aria-disabled={pagination.page === 1}
              className={cn(
                "cursor-pointer",
                pagination.page === 1 && "pointer-events-none opacity-50"
              )}
              onClick={() =>
                setPagination((prev) => ({ ...prev, page: prev.page - 1 }))
              }
            />
          </PaginationItem>

          <PaginationItem>
            <PaginationNext
              aria-disabled={pagination.page === vouchers.totalPages}
              className={cn(
                "cursor-pointer",
                pagination.page === vouchers.totalPages &&
                  "pointer-events-none opacity-50"
              )}
              onClick={() =>
                setPagination((prev) => ({ ...prev, page: prev.page + 1 }))
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </section>
  );
}
