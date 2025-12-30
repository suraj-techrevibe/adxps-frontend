"use client";

import React from "react";
import { format } from "date-fns";
import { CloudAlertIcon, TrendingDownIcon, TrendingUpIcon } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@workspace/ui/components/item";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@workspace/ui/components/pagination";
import { Skeleton } from "@workspace/ui/components/skeleton";

import { cn } from "@workspace/ui/lib/utils";
import { LoyaltyTransactionTypeEnum } from "@workspace/types/loyalty";
import { useGetMyLoyaltyTransactionsQuery } from "@/store/api/loyalty-api";
import { LoyaltyTransactionTypes } from "@/constants/loyalty-transaction-types";
import { LoyaltyTransactionSources } from "@/constants/loyalty-transaction-sources";

export function LoyaltyTransactionList() {
  const [pagination, setPagination] = React.useState({
    limit: 5,
    page: 1,
  });

  const {
    data: loyaltyTransactions,
    isLoading,
    isSuccess,
  } = useGetMyLoyaltyTransactionsQuery(
    `limit=${pagination.limit}&page=${pagination.page}`
  );

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Array.from({
            length: 5,
          }).map((_, index) => {
            return <Skeleton key={index} className="w-full h-18 bg-accent" />;
          })}
        </CardContent>
      </Card>
    );
  }

  if (!isSuccess) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <CloudAlertIcon />
              </EmptyMedia>
              <EmptyTitle>Failed to load transactions</EmptyTitle>
              <EmptyDescription>
                We couldn&apos;t load transactions at the moment. Please try
                again later.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </CardContent>
      </Card>
    );
  }

  if (loyaltyTransactions.results.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <CloudAlertIcon />
              </EmptyMedia>
              <EmptyTitle>No transactions found</EmptyTitle>
              <EmptyDescription>
                No transactions found. Start earning rewards to see activity
                here.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ItemGroup className="gap-2">
          {loyaltyTransactions.results.map((item) => {
            const typeOption = LoyaltyTransactionTypes.find(
              (i) => i.value === item.transactionType
            );

            return (
              <Item variant="outline" key={item.id}>
                <ItemMedia variant="icon" className={cn(typeOption?.className)}>
                  {item.transactionType === LoyaltyTransactionTypeEnum.EARN ? (
                    <TrendingUpIcon />
                  ) : (
                    <TrendingDownIcon />
                  )}
                </ItemMedia>
                <ItemContent>
                  <ItemTitle className="line-clamp-1">
                    {LoyaltyTransactionSources.find(
                      (i) => i.value === item.source
                    )?.label ?? "N/A"}
                  </ItemTitle>
                  <ItemDescription>
                    {format(item.createdAt, "PPp")}
                  </ItemDescription>
                </ItemContent>
                <ItemContent className="flex-none text-center">
                  <ItemTitle className="text-xl font-bold">
                    {item.points}
                  </ItemTitle>
                </ItemContent>
              </Item>
            );
          })}
        </ItemGroup>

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
                aria-disabled={
                  pagination.page === loyaltyTransactions.totalPages
                }
                className={cn(
                  "cursor-pointer",
                  pagination.page === loyaltyTransactions.totalPages &&
                    "pointer-events-none opacity-50"
                )}
                onClick={() =>
                  setPagination((prev) => ({ ...prev, page: prev.page + 1 }))
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </CardContent>
    </Card>
  );
}
