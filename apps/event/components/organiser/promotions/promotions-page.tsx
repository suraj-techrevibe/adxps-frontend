"use client";

import React from "react";
import { PlusIcon, PauseIcon, PlayIcon } from "lucide-react";

import { Badge } from "@workspace/ui/components/badge";
import { Button } from "@workspace/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card";
import { Input } from "@workspace/ui/components/input";
import { toast } from "@workspace/ui/components/sonner";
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
  const [view, setView] = React.useState<EventPromotionTypeEnum>(EventPromotionTypeEnum.PROMO_CODE);
  const { data: promotions, isLoading } = useGetPromotionsQuery(`limit=100&page=1&type=${view}`);
  const { data: analytics } = useGetPromotionAnalyticsQuery();
  const [createPromotion, { isLoading: isCreating }] = useCreatePromotionMutation();
  const [changeStatus] = useChangePromotionStatusMutation();
  const [eventId, setEventId] = React.useState("");
  const [code, setCode] = React.useState("");
  const [discountType, setDiscountType] = React.useState<EventPromotionDiscountTypeEnum>(EventPromotionDiscountTypeEnum.PERCENTAGE);
  const [promotionType, setPromotionType] = React.useState<EventPromotionTypeEnum>(EventPromotionTypeEnum.PROMO_CODE);
  const [discountValue, setDiscountValue] = React.useState("10");
  const [recipientEmail, setRecipientEmail] = React.useState("");
  const [validFrom, setValidFrom] = React.useState("");
  const [validUntil, setValidUntil] = React.useState("");
  const [minimumOrderAmount, setMinimumOrderAmount] = React.useState("");
  const [maximumDiscountAmount, setMaximumDiscountAmount] = React.useState("");
  const [usageLimit, setUsageLimit] = React.useState("");
  const [perCustomerLimit, setPerCustomerLimit] = React.useState("");
  const [eligibleTicketVariants, setEligibleTicketVariants] = React.useState<string[]>([]);

  const selectedEvent = events?.results.find((item) => item.id === eventId);
  const selectedTickets = selectedEvent?.tickets ?? [];

  async function handleCreate(event: React.FormEvent) {
    event.preventDefault();
    if (!eventId || !code.trim()) {
      toast.error("Select an event and enter a code");
      return;
    }
    try {
      await createPromotion({
        eventId,
        body: {
          code,
          type: promotionType,
          recipientEmail: promotionType === EventPromotionTypeEnum.VOUCHER ? recipientEmail || null : null,
          discountType,
          discountValue: Number(discountValue),
          currency: events?.results.find((item) => item.id === eventId)?.currency ?? "AUD",
          eligibleTicketVariants,
          minimumOrderAmount: minimumOrderAmount ? Number(minimumOrderAmount) : 0,
          maximumDiscountAmount: maximumDiscountAmount ? Number(maximumDiscountAmount) : null,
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
      toast.success("Promotion created");
    } catch {
      toast.error("Unable to create promotion");
    }
  }

  async function togglePromotion(promotion: { id: string; eventId: string | null; status: EventPromotionStatusEnum }) {
    if (!promotion.eventId) return;
    try {
      await changeStatus({
        eventId: promotion.eventId,
        promotionId: promotion.id,
        status: promotion.status === EventPromotionStatusEnum.ACTIVE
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
          <Card key={label as string}><CardContent className="pt-6"><p className="text-sm text-muted-foreground">{label}</p><p className="text-2xl font-bold">{value}</p></CardContent></Card>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle>Create promotion</CardTitle></CardHeader>
        <CardContent>
          <div className="mb-4 rounded-md border bg-muted/40 p-3 text-sm text-muted-foreground">
            {promotionType === EventPromotionTypeEnum.VOUCHER ? (
              <><strong className="text-foreground">Voucher example:</strong> `EVT-GIFT-500` gives the recipient a stored balance of 500 {selectedEvent?.currency ?? "AUD"}. A 30 {selectedEvent?.currency ?? "AUD"} booking leaves 470 remaining.</>
            ) : discountType === EventPromotionDiscountTypeEnum.PERCENTAGE ? (
              <><strong className="text-foreground">Promo code example:</strong> `EARLYBIRD20` gives 20% off eligible tickets until the configured end date.</>
            ) : (
              <><strong className="text-foreground">Promo code example:</strong> `WELCOME10` gives a fixed 10 {selectedEvent?.currency ?? "AUD"} discount, subject to the minimum order and usage limits.</>
            )}
          </div>
          <form onSubmit={handleCreate} className="grid gap-4 md:grid-cols-3">
            <select className="h-10 rounded-md border bg-background px-3 text-sm" value={eventId} onChange={(e) => { setEventId(e.target.value); setEligibleTicketVariants([]); }}>
              <option value="">Select event</option>
              {(events?.results ?? []).map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
            </select>
            <Input placeholder="Code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} />
            <select className="h-10 rounded-md border bg-background px-3 text-sm" value={promotionType} onChange={(e) => {
              const next = e.target.value as EventPromotionTypeEnum;
              setPromotionType(next);
              setDiscountType(next === EventPromotionTypeEnum.VOUCHER ? EventPromotionDiscountTypeEnum.STORED_VALUE : EventPromotionDiscountTypeEnum.PERCENTAGE);
            }}>
              <option value={EventPromotionTypeEnum.PROMO_CODE}>Promo code</option>
              <option value={EventPromotionTypeEnum.VOUCHER}>Event voucher</option>
            </select>
            <select className="h-10 rounded-md border bg-background px-3 text-sm" value={discountType} onChange={(e) => setDiscountType(e.target.value as EventPromotionDiscountTypeEnum)}>
              <option value={EventPromotionDiscountTypeEnum.PERCENTAGE}>Percentage</option>
              <option value={EventPromotionDiscountTypeEnum.FIXED}>Fixed amount</option>
              <option value={EventPromotionDiscountTypeEnum.STORED_VALUE} disabled={promotionType !== EventPromotionTypeEnum.VOUCHER}>Stored value</option>
            </select>
            <Input type="number" min="0" placeholder="Value" value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} />
            {promotionType === EventPromotionTypeEnum.VOUCHER && <Input type="email" placeholder="Recipient email (optional)" value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} />}
            <Input type="datetime-local" value={validFrom} onChange={(e) => setValidFrom(e.target.value)} aria-label="Valid from" placeholder="Valid from" />
            <Input type="datetime-local" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} aria-label="Valid until" placeholder="Valid until" />
            <Input type="number" min="0" placeholder="Minimum order amount" value={minimumOrderAmount} onChange={(e) => setMinimumOrderAmount(e.target.value)} />
            <Input type="number" min="0" placeholder="Maximum discount amount" value={maximumDiscountAmount} onChange={(e) => setMaximumDiscountAmount(e.target.value)} />
            <Input type="number" min="1" placeholder="Total usage limit" value={usageLimit} onChange={(e) => setUsageLimit(e.target.value)} />
            <Input type="number" min="1" placeholder="Per-customer limit" value={perCustomerLimit} onChange={(e) => setPerCustomerLimit(e.target.value)} />
            {selectedTickets.length > 0 && (
              <div className="rounded-md border p-3 md:col-span-2">
                <p className="mb-2 text-sm font-medium">Eligible ticket types (leave empty for all)</p>
                <div className="flex flex-wrap gap-3">
                  {selectedTickets.map((ticket) => (
                    <label key={ticket.variant} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" checked={eligibleTicketVariants.includes(ticket.variant)} onChange={(e) => setEligibleTicketVariants((current) => e.target.checked ? [...current, ticket.variant] : current.filter((value) => value !== ticket.variant))} />
                      {ticket.variant}
                    </label>
                  ))}
                </div>
              </div>
            )}
            <Button type="submit" disabled={isCreating}><PlusIcon className="mr-2 size-4" />Create</Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <Button variant={view === EventPromotionTypeEnum.PROMO_CODE ? "default" : "outline"} onClick={() => setView(EventPromotionTypeEnum.PROMO_CODE)}>Promo codes</Button>
        <Button variant={view === EventPromotionTypeEnum.VOUCHER ? "default" : "outline"} onClick={() => setView(EventPromotionTypeEnum.VOUCHER)}>Event vouchers</Button>
      </div>

      <Card>
        <CardHeader><CardTitle>Promotions</CardTitle></CardHeader>
        <CardContent>
          {isLoading ? <p className="text-sm text-muted-foreground">Loading promotions...</p> : (promotions?.results ?? []).length === 0 ? (
            <p className="text-sm text-muted-foreground">No promotions created yet.</p>
          ) : (
            <div className="divide-y">
              {(promotions?.results ?? []).map((promotion) => (
                <div key={promotion.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div>
                    <p className="font-semibold">{promotion.code}</p>
                    <p className="text-sm text-muted-foreground">{events?.results.find((item) => item.id === promotion.eventId)?.title ?? "Event"}</p>
                    <p className="text-xs text-muted-foreground">
                      {promotion.type === EventPromotionTypeEnum.VOUCHER ? `Balance: ${promotion.balance ?? promotion.discountValue} ${promotion.currency}` : `${promotion.usedCount}${promotion.usageLimit ? `/${promotion.usageLimit}` : ""} used`}
                      {promotion.validUntil ? ` · Until ${new Date(promotion.validUntil).toLocaleDateString()}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm">{promotion.discountValue}{promotion.discountType === EventPromotionDiscountTypeEnum.PERCENTAGE ? "%" : ` ${promotion.currency}`}</span>
                    <Badge variant={promotion.status === EventPromotionStatusEnum.ACTIVE ? "default" : "secondary"}>{promotion.status}</Badge>
                    <Button size="sm" variant="outline" onClick={() => togglePromotion(promotion)}>
                      {promotion.status === EventPromotionStatusEnum.ACTIVE ? <PauseIcon className="mr-1 size-3" /> : <PlayIcon className="mr-1 size-3" />}
                      {promotion.status === EventPromotionStatusEnum.ACTIVE ? "Pause" : "Activate"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
