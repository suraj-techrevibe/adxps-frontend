"use client";

import React from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  SearchIcon,
  SlidersHorizontalIcon,
} from "lucide-react";

import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@workspace/ui/components/dialog";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
import { useDebounce } from "@workspace/ui/hooks/use-debounce";
import {
  EventPromotionDiscountTypeEnum,
  EventPromotionStatusEnum,
  EventPromotionTypeEnum,
} from "@workspace/types/event";
import {
  useChangePromotionStatusMutation,
  useCreatePromotionMutation,
  useGetEventsQuery,
  useGetPromotionAnalyticsQuery,
  useGetPromotionsQuery,
} from "@/store/api/event-api";

const pageSizes = [10, 25, 50];

export function EventPromotionsPage() {
  const [view, setView] = React.useState<EventPromotionTypeEnum>(
    EventPromotionTypeEnum.PROMO_CODE,
  );
  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState<"ALL" | EventPromotionStatusEnum>(
    "ALL",
  );
  const [filterEventId, setFilterEventId] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const debouncedSearch = useDebounce(search, 300);
  const query = React.useMemo(() => {
    const params = new URLSearchParams({
      limit: String(pageSize),
      page: String(pageSize ? page : 1),
      type: view,
    });
    if (debouncedSearch.trim()) params.set("code", debouncedSearch.trim());
    if (status !== "ALL") params.set("status", status);
    if (filterEventId) params.set("eventId", filterEventId);
    return params.toString();
  }, [debouncedSearch, filterEventId, page, pageSize, status, view]);
  const { data, isLoading, isFetching } = useGetPromotionsQuery(query);
  const { data: analytics } = useGetPromotionAnalyticsQuery();
  const { data: events } = useGetEventsQuery("limit=100&page=1");
  const [createPromotion, { isLoading: isCreating }] =
    useCreatePromotionMutation();
  const [changeStatus] = useChangePromotionStatusMutation();
  const [eventId, setEventId] = React.useState("");
  const [code, setCode] = React.useState("");
  const [discountValue, setDiscountValue] = React.useState("10");
  const [promotionType, setPromotionType] =
    React.useState<EventPromotionTypeEnum>(EventPromotionTypeEnum.PROMO_CODE);
  const [recipientEmail, setRecipientEmail] = React.useState("");
  const [discountType, setDiscountType] =
    React.useState<EventPromotionDiscountTypeEnum>(
      EventPromotionDiscountTypeEnum.PERCENTAGE,
    );
  const [validFrom, setValidFrom] = React.useState("");
  const [validUntil, setValidUntil] = React.useState("");
  const [minimumOrderAmount, setMinimumOrderAmount] = React.useState("");
  const [maximumDiscountAmount, setMaximumDiscountAmount] = React.useState("");
  const [usageLimit, setUsageLimit] = React.useState("");
  const [perCustomerLimit, setPerCustomerLimit] = React.useState("");
  const [eligibleTicketVariants, setEligibleTicketVariants] = React.useState<
    string[]
  >([]);
  const [createOpen, setCreateOpen] = React.useState(false);
  const selectedEvent = events?.results.find((item) => item.id === eventId);
  const selectedTickets = selectedEvent?.tickets ?? [];

  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, filterEventId, status, view]);

  async function handleCreate(event: React.FormEvent) {
    event.preventDefault();
    if (!eventId || !code.trim())
      return toast.error("Select an event and enter a code");
    try {
      await createPromotion({
        eventId,
        body: {
          code,
          type: promotionType,
          recipientEmail:
            promotionType === EventPromotionTypeEnum.VOUCHER
              ? recipientEmail || null
              : null,
          discountType,
          discountValue: Number(discountValue),
          currency: selectedEvent?.currency ?? "AUD",
          eligibleTicketVariants,
          minimumOrderAmount: minimumOrderAmount
            ? Number(minimumOrderAmount)
            : 0,
          maximumDiscountAmount: maximumDiscountAmount
            ? Number(maximumDiscountAmount)
            : null,
          validFrom: validFrom ? new Date(validFrom).toISOString() : null,
          validUntil: validUntil ? new Date(validUntil).toISOString() : null,
          usageLimit: usageLimit ? Number(usageLimit) : null,
          perCustomerLimit: perCustomerLimit ? Number(perCustomerLimit) : null,
          status: EventPromotionStatusEnum.ACTIVE,
        },
      }).unwrap();
      setCode("");
      setRecipientEmail("");
      setEligibleTicketVariants([]);
      setPage(1);
      setCreateOpen(false);
      toast.success("Promotion created");
    } catch {
      toast.error("Unable to create promotion");
    }
  }

  async function toggleStatus(promotion: {
    id: string;
    eventId: string | null;
    status: EventPromotionStatusEnum;
  }) {
    if (!promotion.eventId) return;
    try {
      await changeStatus({
        eventId: promotion.eventId,
        promotionId: promotion.id,
        status:
          promotion.status === EventPromotionStatusEnum.ACTIVE
            ? EventPromotionStatusEnum.PAUSED
            : EventPromotionStatusEnum.ACTIVE,
      }).unwrap();
    } catch {
      toast.error("Unable to update promotion status");
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">
              Total{" "}
              {view === EventPromotionTypeEnum.VOUCHER
                ? "vouchers"
                : "promo codes"}
            </p>
            <p className="text-3xl font-bold">{data?.totalResults ?? 0}</p>
            <p className="text-xs text-muted-foreground">
              Matching current filters
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Redemptions</p>
            <p className="text-3xl font-bold">
              {analytics?.summary.redemptions ?? 0}
            </p>
            <p className="text-xs text-muted-foreground">
              Successful paid bookings
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Discount given</p>
            <p className="text-3xl font-bold">
              {analytics?.summary.discountAmount ?? 0}
            </p>
            <p className="text-xs text-muted-foreground">
              Total customer savings
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">Net revenue</p>
            <p className="text-3xl font-bold">
              {analytics?.summary.netRevenue ?? 0}
            </p>
            <p className="text-xs text-muted-foreground">
              After promotion discounts
            </p>
          </CardContent>
        </Card>
      </div>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => {
              setPromotionType(EventPromotionTypeEnum.PROMO_CODE);
              setDiscountType(EventPromotionDiscountTypeEnum.PERCENTAGE);
              setCreateOpen(true);
            }}
          >
            <PlusIcon className="mr-2 size-4" />
            Add promo code
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setPromotionType(EventPromotionTypeEnum.VOUCHER);
              setDiscountType(EventPromotionDiscountTypeEnum.STORED_VALUE);
              setCreateOpen(true);
            }}
          >
            <PlusIcon className="mr-2 size-4" />
            Add voucher
          </Button>
        </div>
        <DialogContent className="w-[calc(100%-1rem)] max-h-[calc(100dvh-1rem)] max-w-4xl overflow-y-auto p-4 sm:w-[calc(100%-2rem)] sm:p-6 lg:max-w-6xl">
          <DialogHeader>
            <DialogTitle>Create event promotion</DialogTitle>
            <DialogDescription>
              Configure the discount, eligibility, validity, and usage rules.
            </DialogDescription>
          </DialogHeader>
          <div className="mb-4 rounded-md border bg-muted/40 p-3 text-sm text-muted-foreground">
            {promotionType === EventPromotionTypeEnum.VOUCHER ? (
              <>
                <strong className="text-foreground">Voucher example:</strong>{" "}
                `EVT-GIFT-500` gives a stored balance of 500{" "}
                {selectedEvent?.currency ?? "AUD"}; partial use preserves the
                remaining balance.
              </>
            ) : discountType === EventPromotionDiscountTypeEnum.PERCENTAGE ? (
              <>
                <strong className="text-foreground">Percentage example:</strong>{" "}
                `EARLYBIRD20` gives 20% off eligible tickets until expiry.
              </>
            ) : (
              <>
                <strong className="text-foreground">
                  Fixed amount example:
                </strong>{" "}
                `WELCOME10` saves 10 {selectedEvent?.currency ?? "AUD"} when the
                minimum order rule is satisfied.
              </>
            )}
          </div>
          <form
            onSubmit={handleCreate}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={eventId}
              onChange={(e) => {
                setEventId(e.target.value);
                setEligibleTicketVariants([]);
              }}
            >
              <option value="">Select event</option>
              {(events?.results ?? []).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
            <Input
              placeholder="Code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
            />
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={promotionType}
              onChange={(e) => {
                const next = e.target.value as EventPromotionTypeEnum;
                setPromotionType(next);
                setDiscountType(
                  next === EventPromotionTypeEnum.VOUCHER
                    ? EventPromotionDiscountTypeEnum.STORED_VALUE
                    : EventPromotionDiscountTypeEnum.PERCENTAGE,
                );
              }}
            >
              <option value={EventPromotionTypeEnum.PROMO_CODE}>
                Promo code
              </option>
              <option value={EventPromotionTypeEnum.VOUCHER}>
                Event voucher
              </option>
            </select>
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={discountType}
              onChange={(e) =>
                setDiscountType(
                  e.target.value as EventPromotionDiscountTypeEnum,
                )
              }
            >
              <option value={EventPromotionDiscountTypeEnum.PERCENTAGE}>
                Percentage
              </option>
              <option value={EventPromotionDiscountTypeEnum.FIXED}>
                Fixed amount
              </option>
              <option
                value={EventPromotionDiscountTypeEnum.STORED_VALUE}
                disabled={promotionType !== EventPromotionTypeEnum.VOUCHER}
              >
                Stored value
              </option>
            </select>
            <Input
              type="number"
              min="0"
              max={
                discountType === EventPromotionDiscountTypeEnum.PERCENTAGE
                  ? "100"
                  : undefined
              }
              placeholder={
                discountType === EventPromotionDiscountTypeEnum.PERCENTAGE
                  ? "Discount %"
                  : "Amount"
              }
              value={discountValue}
              onChange={(e) => setDiscountValue(e.target.value)}
            />
            {promotionType === EventPromotionTypeEnum.VOUCHER && (
              <Input
                type="email"
                placeholder="Recipient email (optional)"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
              />
            )}
            <Input
              type="datetime-local"
              value={validFrom}
              onChange={(e) => setValidFrom(e.target.value)}
              aria-label="Valid from"
            />
            <Input
              type="datetime-local"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              aria-label="Valid until"
            />
            <Input
              type="number"
              min="0"
              placeholder="Minimum order amount"
              value={minimumOrderAmount}
              onChange={(e) => setMinimumOrderAmount(e.target.value)}
            />
            <Input
              type="number"
              min="0"
              placeholder="Maximum discount amount"
              value={maximumDiscountAmount}
              onChange={(e) => setMaximumDiscountAmount(e.target.value)}
            />
            <Input
              type="number"
              min="1"
              placeholder="Total usage limit"
              value={usageLimit}
              onChange={(e) => setUsageLimit(e.target.value)}
            />
            <Input
              type="number"
              min="1"
              placeholder="Per-customer limit"
              value={perCustomerLimit}
              onChange={(e) => setPerCustomerLimit(e.target.value)}
            />
            {selectedTickets.length > 0 && (
              <div className="rounded-md border p-3 sm:col-span-2 lg:col-span-2">
                <p className="mb-2 text-sm font-medium">
                  Eligible ticket types (leave empty for all)
                </p>
                <div className="flex flex-wrap gap-3">
                  {selectedTickets.map((ticket) => (
                    <label
                      key={ticket.variant}
                      className="flex items-center gap-2 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={eligibleTicketVariants.includes(
                          ticket.variant,
                        )}
                        onChange={(e) =>
                          setEligibleTicketVariants((current) =>
                            e.target.checked
                              ? [...current, ticket.variant]
                              : current.filter(
                                  (value) => value !== ticket.variant,
                                ),
                          )
                        }
                      />
                      {ticket.variant}
                    </label>
                  ))}
                </div>
              </div>
            )}
            <Button
              type="submit"
              className="w-full sm:w-auto"
              disabled={isCreating}
            >
              Create
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardHeader>
          <CardTitle>Event promotions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={
                view === EventPromotionTypeEnum.PROMO_CODE
                  ? "default"
                  : "outline"
              }
              onClick={() => setView(EventPromotionTypeEnum.PROMO_CODE)}
            >
              Promo codes
            </Button>
            <Button
              variant={
                view === EventPromotionTypeEnum.VOUCHER ? "default" : "outline"
              }
              onClick={() => setView(EventPromotionTypeEnum.VOUCHER)}
            >
              Event vouchers
            </Button>
          </div>
          <div className="grid gap-3 lg:grid-cols-[1fr_180px_220px_auto]">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
              <Input
                className="pl-9"
                placeholder="Search by code"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={status}
              onChange={(e) => setStatus(e.target.value as typeof status)}
            >
              <option value="ALL">All statuses</option>
              {Object.values(EventPromotionStatusEnum).map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
            <select
              className="h-10 rounded-md border bg-background px-3 text-sm"
              value={filterEventId}
              onChange={(e) => setFilterEventId(e.target.value)}
            >
              <option value="">All events</option>
              {(events?.results ?? []).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setStatus("ALL");
                setFilterEventId("");
                setPage(1);
              }}
            >
              <SlidersHorizontalIcon className="mr-2 size-4" />
              Reset
            </Button>
          </div>
          <div className="hidden grid-cols-[minmax(220px,1.4fr)_minmax(150px,1fr)_minmax(110px,.8fr)_minmax(100px,.8fr)_minmax(180px,1.2fr)_120px] items-center gap-3 border-b pb-2 text-xs font-semibold uppercase text-muted-foreground md:grid">
            <span>Code / event</span>
            <span>Rule</span>
            <span>Usage</span>
            <span>Status</span>
            <span>Validity / recipient</span>
            <span className="text-right">Action</span>
          </div>
          {isLoading || isFetching ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Loading promotions...
            </p>
          ) : (data?.results ?? []).length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No promotions match the current filters.
            </p>
          ) : (
            <div className="divide-y">
              {data?.results.map((promotion) => (
                <div
                  key={promotion.id}
                  className="grid gap-3 py-4 md:grid-cols-[minmax(220px,1.4fr)_minmax(150px,1fr)_minmax(110px,.8fr)_minmax(100px,.8fr)_minmax(180px,1.2fr)_120px] md:items-center"
                >
                  <div>
                    <p className="font-semibold">{promotion.code}</p>
                    <p className="text-xs text-muted-foreground">
                      {events?.results.find(
                        (item) => item.id === promotion.eventId,
                      )?.title ?? "Event"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm">
                      {promotion.discountType ===
                      EventPromotionDiscountTypeEnum.PERCENTAGE
                        ? `${promotion.discountValue}% off`
                        : `${promotion.discountValue} ${promotion.currency}`}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {promotion.eligibleTicketVariants.length
                        ? promotion.eligibleTicketVariants.join(", ")
                        : "All ticket types"}
                    </p>
                  </div>
                  <div className="text-sm">
                    {promotion.type === EventPromotionTypeEnum.VOUCHER
                      ? `${promotion.balance ?? 0} ${promotion.currency} left`
                      : `${promotion.usedCount}${promotion.usageLimit ? `/${promotion.usageLimit}` : ""} used`}
                  </div>
                  <div>
                    <Badge
                      variant={
                        promotion.status === EventPromotionStatusEnum.ACTIVE
                          ? "default"
                          : "secondary"
                      }
                    >
                      {promotion.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {promotion.validUntil
                      ? `Until ${new Date(promotion.validUntil).toLocaleDateString()}`
                      : "No expiry"}
                    {promotion.recipientEmail ? (
                      <>
                        <br />
                        {promotion.recipientEmail}
                      </>
                    ) : null}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="md:justify-self-end"
                    onClick={() => toggleStatus(promotion)}
                  >
                    {promotion.status === EventPromotionStatusEnum.ACTIVE ? (
                      <PauseIcon className="mr-1 size-3" />
                    ) : (
                      <PlayIcon className="mr-1 size-3" />
                    )}
                    {promotion.status === EventPromotionStatusEnum.ACTIVE
                      ? "Pause"
                      : "Activate"}
                  </Button>
                </div>
              ))}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <div className="text-sm text-muted-foreground">
              {data?.totalResults ?? 0} result(s)
            </div>
            <div className="flex items-center gap-2">
              <select
                className="h-9 rounded-md border bg-background px-2 text-sm"
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
              >
                {pageSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}/page
                  </option>
                ))}
              </select>
              <Button
                size="sm"
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
              >
                <ChevronLeftIcon className="size-4" />
              </Button>
              <span className="text-sm">
                Page {data?.page ?? page} of {data?.totalPages ?? 1}
              </span>
              <Button
                size="sm"
                variant="outline"
                disabled={page >= (data?.totalPages ?? 1)}
                onClick={() => setPage((current) => current + 1)}
              >
                <ChevronRightIcon className="size-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
