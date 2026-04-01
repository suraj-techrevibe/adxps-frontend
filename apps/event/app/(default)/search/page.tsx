import React from "react";
import { Metadata } from "next";
import { CalendarXIcon, CloudAlertIcon } from "lucide-react";

import { EventCard } from "@/components/shared/event-card";
import { EventInfo } from "@workspace/types/event";

function getEventStatus(eventInfo: EventInfo): "upcoming" | "ongoing" | "ended" {
  const now = new Date();
  const start = eventInfo.schedule.occurrences[0]?.start
    ? new Date(eventInfo.schedule.occurrences[0].start)
    : null;
  const lastOccurrence =
    eventInfo.schedule.occurrences[eventInfo.schedule.occurrences.length - 1];
  const end = lastOccurrence?.end ? new Date(lastOccurrence.end) : null;
  if (!start) return "ended";
  if (now < start) return "upcoming";
  if (end && now > end) return "ended";
  return "ongoing";
}
import { SearchFilter } from "@/components/search/search-filter";
import { SearchPagination } from "@/components/search/search-pagination";
import { SearchFilterSheet } from "@/components/search/search-filter-sheet";

import { getPublicEvents } from "@/services/get-public-events";
import { parseSearchParam } from "@workspace/utils/parse-search-params";

export const metadata: Metadata = {
  title: "Search - AD Events",
  description:
    "Discover upcoming AD events with our easy-to-use search tool. Explore conferences, workshops, and activities tailored to your interests and location.",
};

type EventSearchPageProps = {
  searchParams: Promise<{
    keywords?: string | string[];
    location?: string | string[];
    category?: string | string[];
    dateFrom?: string | string[];
    page?: string | string[];
    limit?: string | string[];
  }>;
};

function extractParams(params: Awaited<EventSearchPageProps["searchParams"]>) {
  const keywords = parseSearchParam(params.keywords, "string");
  const location = parseSearchParam(params.location, "string");
  const category = parseSearchParam(params.category, "string");
  const dateFrom = parseSearchParam(params.dateFrom, "string");

  const page = parseInt(parseSearchParam(params.page, "string", "1"), 10);
  const limit = parseInt(parseSearchParam(params.limit, "string", "6"), 10);

  return { keywords, location, category, dateFrom, page, limit };
}

export default async function EventSearchPage({
  searchParams,
}: EventSearchPageProps) {
  const resolvedSearchParams = await searchParams;
  const extractedSearchParams = extractParams(resolvedSearchParams);

  const queryParams = new URLSearchParams(
    Object.entries({
      page: extractedSearchParams.page.toString(),
      limit: extractedSearchParams.limit.toString(),
      ...(extractedSearchParams.keywords.length && {
        keywords: extractedSearchParams.keywords,
      }),
      ...(extractedSearchParams.location.length && {
        location: extractedSearchParams.location,
      }),
      ...(extractedSearchParams.category.length && {
        category: extractedSearchParams.category,
      }),
      ...(extractedSearchParams.dateFrom.length && {
        dateFrom: extractedSearchParams.dateFrom,
      }),
    })
  );
  const events = await getPublicEvents(queryParams.toString());

  if (!events) {
    return (
      <div className="flex flex-col gap-3 items-center justify-center py-12">
        <CloudAlertIcon className="size-12" />

        <div className="text-center">
          <h3 className="font-bold text-xl">Failed to display events</h3>
          <p className="text-sm text-muted-foreground max-w-xl">
            We couldn&apos;t load events at the moment. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="w-full max-w-[80rem] mx-auto">
      <div className="px-6 py-12 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="hidden lg:block lg:col-span-1">
          <SearchFilter extractedSearchParams={extractedSearchParams} />
        </div>

        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="scroll-m-20 text-2xl font-bold tracking-tight">
                Events
              </h2>
              <p className="text-sm text-muted-foreground">
                ({events.totalResults} results found)
              </p>
            </div>

            <SearchFilterSheet extractedSearchParams={extractedSearchParams} />
          </div>

          {events.results.length === 0 ? (
            <div className="flex flex-col gap-3 items-center justify-center py-12">
              <CalendarXIcon className="size-12" />

              <div className="text-center">
                <h3 className="font-bold text-xl">No Events Found</h3>
                <p className="text-sm text-muted-foreground max-w-xl">
                  Try adjusting your filters or search terms to explore more
                  options.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.results.map((option) => {
                const status = getEventStatus(option);
                return (
                  <EventCard
                    key={option.id}
                    eventInfo={option}
                    status={status === "ended" ? "ended" : "upcoming"}
                    textColor="text-black"
                  />
                );
              })}
            </div>
          )}

          {events.totalPages > 1 && (
            <SearchPagination
              page={extractedSearchParams.page}
              totalPages={events.totalPages}
              searchParams={resolvedSearchParams}
            />
          )}
        </div>
      </div>
    </main>
  );
}
