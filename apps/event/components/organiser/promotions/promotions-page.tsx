"use client";

import React from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  PauseIcon,
  PlayIcon,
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
  EventPromotionTypeEnum,
  EventPromotionStatusEnum,
} from "@workspace/types/event";
import {
  useChangePromotionStatusMutation,
  useCreatePromotionMutation,
  useGetMyEventsQuery,
  useGetPromotionsQuery,
  useGetPromotionAnalyticsQuery,
} from "@/store/api/eventApi";

export function OrganizerPromotionsPage() {
  const { data: events } = useGetMyEventsQuery("limit=100&page=1");
  const [view, setView] = React.useState<EventPromotionTypeEnum>(
    EventPromotionTypeEnum.PROMO_CODE,
  );
  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState<"ALL" | EventPromotionStatusEnum>(
    "ALL",
  );
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);
  const debouncedSearch = useDebounce(search, 300);
  const query = React.useMemo(() => {
    const params = new URLSearchParams({
      limit: String(pageSize),
      page: String(page),
      type: view,
    });
    if (debouncedSearch.trim()) params.set("code", debouncedSearch.trim());
    if (status !== "ALL") params.set("status", status);
    return params.toString();
  }, [debouncedSearch, page, pageSize, status, view]);
  const {
    data: promotions,
    isLoading,
    isFetching,
  } = useGetPromotionsQuery(query);
  const { data: analytics } = useGetPromotionAnalyticsQuery();
  const [createPromotion, { isLoading: isCreating }] =
    useCreatePromotionMutation();
  const [changeStatus] = useChangePromotionStatusMutation();
  const [eventId, setEventId] = React.useState("");
  const [code, setCode] = React.useState("");
  const [discountType, setDiscountType] =
    React.useState<EventPromotionDiscountTypeEnum>(
      EventPromotionDiscountTypeEnum.PERCENTAGE,
    );
  const [promotionType, setPromotionType] =
    React.useState<EventPromotionTypeEnum>(EventPromotionTypeEnum.PROMO_CODE);
  const [discountValue, setDiscountValue] = React.useState("10");
  const [recipientEmail, setRecipientEmail] = React.useState("");
  const [validFrom, setValidFrom] = React.useState("");
  const [validUntil, setValidUntil] = React.useState("");
  const [minimumOrderAmount, setMinimumOrderAmount] = React.useState("");
  const [maximumDiscountAmount, setMaximumDiscountAmount] = React.useState("");
  const [usageLimit, setUsageLimit] = React.useState("");
  const [perCustomerLimit, setPerCustomerLimit] = React.useState("");
  const [eligibleTicketVariants, setEligibleTicketVariants] = React.useState<
    string[]
  >([]);
  const [formErrors, setFormErrors] = React.useState<{
    eventId?: string;
    code?: string;
    discountValue?: string;
  }>({});
  const [createOpen, setCreateOpen] = React.useState(false);

  const selectedEvent = events?.results.find((item) => item.id === eventId);
  const selectedTickets = selectedEvent?.tickets ?? [];

  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, status, view]);

  async function handleCreate(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors: {
      eventId?: string;
      code?: string;
      discountValue?: string;
    } = {};

    if (!eventId) {
      nextErrors.eventId = "Please select an event.";
    }
    if (!code.trim()) {
      nextErrors.code = "Please enter a promo or voucher code.";
    }
    if (
      discountValue === "" ||
      Number.isNaN(Number(discountValue)) ||
      Number(discountValue) <= 0
    ) {
      nextErrors.discountValue = "Please enter a discount value greater than 0.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      toast.error(
        nextErrors.eventId || nextErrors.code || nextErrors.discountValue || "Please fix the highlighted fields."
      );
      return;
    }

    setFormErrors({});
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
          currency:
            events?.results.find((item) => item.id === eventId)?.currency ??
            "AUD",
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
      setValidFrom("");
      setValidUntil("");
      setMinimumOrderAmount("");
      setMaximumDiscountAmount("");
      setUsageLimit("");
      setPerCustomerLimit("");
      setEligibleTicketVariants([]);
      setCreateOpen(false);
      toast.success("Promotion created");
    } catch {
      toast.error("Unable to create promotion");
    }
  }

  async function togglePromotion(promotion: {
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
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          ["Redemptions", analytics?.summary.redemptions ?? 0],
          ["Gross subtotal", analytics?.summary.grossSubtotal ?? 0],
          ["Discount given", analytics?.summary.discountAmount ?? 0],
          ["Net revenue", analytics?.summary.netRevenue ?? 0],
        ].map(([label, value]) => (
          <Card key={label as string}>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-2xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Dialog
        open={createOpen}
        onOpenChange={(open) => {
          setCreateOpen(open);
          if (!open) setFormErrors({});
        }}
      >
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
        <DialogContent className="w-[calc(100%-1rem)] max-h-[calc(100dvh-1rem)] max-w-4xl overflow-y-auto p-4 sm:w-[calc(100%-2rem)] sm:p-6 lg:max-w-5xl">
          <DialogHeader>
            <DialogTitle>Create promotion</DialogTitle>
            <DialogDescription>
              Configure the discount, eligibility, validity, and usage rules.
            </DialogDescription>
          </DialogHeader>
          <div className="mb-4 rounded-md border bg-muted/40 p-3 text-sm text-muted-foreground">
            {promotionType === EventPromotionTypeEnum.VOUCHER ? (
              <>
                <strong className="text-foreground">Voucher example:</strong>{" "}
                `EVT-GIFT-500` gives the recipient a stored balance of 500{" "}
                {selectedEvent?.currency ?? "AUD"}. A 30{" "}
                {selectedEvent?.currency ?? "AUD"} booking leaves 470 remaining.
              </>
            ) : discountType === EventPromotionDiscountTypeEnum.PERCENTAGE ? (
              <>
                <strong className="text-foreground">Promo code example:</strong>{" "}
                `EARLYBIRD20` gives 20% off eligible tickets until the
                configured end date.
              </>
            ) : (
              <>
                <strong className="text-foreground">Promo code example:</strong>{" "}
                `WELCOME10` gives a fixed 10 {selectedEvent?.currency ?? "AUD"}{" "}
                discount, subject to the minimum order and usage limits.
              </>
            )}
          </div>
          <form
            onSubmit={handleCreate}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <div className="space-y-1">
              <select
                aria-invalid={Boolean(formErrors.eventId)}
                className="h-10 w-full rounded-md border bg-background px-3 text-sm aria-invalid:border-destructive"
                value={eventId}
                onChange={(e) => {
                  setEventId(e.target.value);
                  setEligibleTicketVariants([]);
                  if (e.target.value) {
                    setFormErrors((prev) => ({ ...prev, eventId: undefined }));
                  }
                }}
              >
                <option value="">Select event</option>
                {(events?.results ?? []).map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
              {formErrors.eventId && (
                <p className="text-xs text-destructive">{formErrors.eventId}</p>
              )}
            </div>
            <div className="space-y-1">
              <Input
                placeholder="Code"
                aria-invalid={Boolean(formErrors.code)}
                value={code}
                onChange={(e) => {
                  const val = e.target.value.toUpperCase();
                  setCode(val);
                  if (val.trim()) {
                    setFormErrors((prev) => ({ ...prev, code: undefined }));
                  }
                }}
              />
              {formErrors.code && (
                <p className="text-xs text-destructive">{formErrors.code}</p>
              )}
            </div>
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
            <div className="space-y-1">
              <Input
                type="number"
                min="0"
                placeholder="Value"
                aria-invalid={Boolean(formErrors.discountValue)}
                value={discountValue}
                onChange={(e) => {
                  setDiscountValue(e.target.value);
                  if (Number(e.target.value) > 0) {
                    setFormErrors((prev) => ({
                      ...prev,
                      discountValue: undefined,
                    }));
                  }
                }}
              />
              {formErrors.discountValue && (
                <p className="text-xs text-destructive">
                  {formErrors.discountValue}
                </p>
              )}
            </div>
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
              placeholder="Valid from"
            />
            <Input
              type="datetime-local"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              aria-label="Valid until"
              placeholder="Valid until"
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
              <PlusIcon className="mr-2 size-4" />
              Create
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <div className="flex gap-2">
        <Button
          variant={
            view === EventPromotionTypeEnum.PROMO_CODE ? "default" : "outline"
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

      <Card>
        <CardHeader>
          <CardTitle>Promotions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 lg:grid-cols-[1fr_180px_auto]">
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
            <Button
              variant="outline"
              onClick={() => {
                setSearch("");
                setStatus("ALL");
                setPage(1);
              }}
            >
              <SlidersHorizontalIcon className="mr-2 size-4" />
              Reset
            </Button>
          </div>
          <div className="hidden grid-cols-[minmax(220px,1.5fr)_minmax(150px,1fr)_minmax(110px,.9fr)_minmax(100px,.9fr)_minmax(180px,1fr)_120px] items-center gap-3 border-b pb-2 text-xs font-semibold uppercase text-muted-foreground md:grid">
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
          ) : (promotions?.results ?? []).length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No promotions match the current filters.
            </p>
          ) : (
            <div className="divide-y">
              {promotions?.results.map((promotion) => (
                <div
                  key={promotion.id}
                  className="grid gap-3 py-4 md:grid-cols-[minmax(220px,1.5fr)_minmax(150px,1fr)_minmax(110px,.9fr)_minmax(100px,.9fr)_minmax(180px,1fr)_120px] md:items-center"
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
                      ? `Until ${new Date(promotion.validUntil).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}`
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
                    onClick={() => togglePromotion(promotion)}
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
              {promotions?.totalResults ?? 0} result(s)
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
                <option value={10}>10/page</option>
                <option value={25}>25/page</option>
                <option value={50}>50/page</option>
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
                Page {promotions?.page ?? page} of {promotions?.totalPages ?? 1}
              </span>
              <Button
                size="sm"
                variant="outline"
                disabled={page >= (promotions?.totalPages ?? 1)}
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
