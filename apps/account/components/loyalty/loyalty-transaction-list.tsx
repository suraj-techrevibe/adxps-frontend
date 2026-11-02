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

import {
  LoyaltyTransactionTypeEnum,
  ModifiedLoyaltyTransaction,
} from "@workspace/types/loyalty";
import { cn } from "@workspace/ui/lib/utils";
import { useGetMyLoyaltyTransactionsQuery } from "@/store/api/loyalty-api";
import { loyaltyTransactionTypes } from "@/constants/loyalty-transaction-types";
import { loyaltyTransactionSources } from "@/constants/loyalty-transaction-sources";

function getLoyaltyTransactionDescription(
  transaction: ModifiedLoyaltyTransaction
): string {
  const { transactionType, source } = transaction;
  const points = Math.abs(transaction.points);

  if (transactionType === LoyaltyTransactionTypeEnum.EXPIRE) {
    return `${points} coins expired.`;
  }

  const verb = loyaltyTransactionTypes.find((t) => t.value === transactionType);
  const context = loyaltyTransactionSources.find((s) => s.value === source);

  if (!verb || !context) {
    return source;
  }

  if (
    transactionType === LoyaltyTransactionTypeEnum.REFUND ||
    transactionType === LoyaltyTransactionTypeEnum.CANCEL
  ) {
    return `${points} coins were ${verb.label.toLowerCase()} for ${context.label.toLocaleLowerCase()}.`;
  }

  return `You ${verb.label.toLowerCase()} ${points} coins for ${context.label.toLowerCase()}.`;
}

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
            const transactionTypeOption = loyaltyTransactionTypes.find(
              (i) => i.value === item.transactionType
            );

            const transactionLabel = getLoyaltyTransactionDescription(item);

            return (
              <Item variant="outline" key={item.id}>
                <ItemMedia
                  variant="icon"
                  className={cn(transactionTypeOption?.className)}
                >
                  {item.transactionType === LoyaltyTransactionTypeEnum.EARN ? (
                    <TrendingUpIcon />
                  ) : (
                    <TrendingDownIcon />
                  )}
                </ItemMedia>
                <ItemContent>
                  <ItemTitle className="line-clamp-1">
                    {transactionLabel}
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
