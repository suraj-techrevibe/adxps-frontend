"use client";

import {
  AlertCircleIcon,
  AlertTriangleIcon,
  ArmchairIcon,
  CrownIcon,
  HeartIcon,
  Loader2Icon,
  MinusIcon,
  PlusIcon,
  StarIcon,
  TicketIcon,
  UsersIcon,
} from "lucide-react";
import React from "react";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@workspace/ui/components/drawer";
import { Badge } from "@workspace/ui/components/badge";
import { toast } from "@workspace/ui/components/sonner";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import { Alert, AlertDescription, AlertTitle } from "@workspace/ui/components/alert";
import { FreeEventReserveFormDialog } from "@/components/event-detail/free-event-reserve-form-dialog";

import { cn } from "@workspace/ui/lib/utils";
import { EventInfo } from "@workspace/types/event";
import {
  useCheckoutEventTicketsMutation,
  useCustomPriceCheckoutMutation,
  useValidatePromotionMutation,
} from "@/store/api/eventApi";
import { getCurrencySymbol } from "@workspace/utils/get-currency-symbol";
import { roundOffFractionalNumber } from "@workspace/utils/round-off-fractional-number";

type EventTicketActionCardProps = {
  eventInfo: EventInfo;
  hideMobileUI?: boolean;
};

type TicketUrgency =
  | { type: "critical"; remaining: number }
  | { type: "warning"; remaining: number }
  | null;

function getTicketUrgency(ticket: EventInfo["tickets"][number]): TicketUrgency {
  const remaining = ticket.total - ticket.sold;
  if (remaining <= 0) return null;
  if (remaining <= 10) return { type: "critical", remaining };
  if (remaining / ticket.total <= 0.2) return { type: "warning", remaining };
  return null;
}

function isTicketSoldOut(ticket: EventInfo["tickets"][number]): boolean {
  return ticket.isLimited && ticket.total - ticket.sold <= 0;
}

function TicketUrgencyAlerts({ tickets }: { tickets: EventInfo["tickets"] }) {
  const urgent = tickets
    .map((t) => ({ ticket: t, urgency: getTicketUrgency(t) }))
    .filter((x) => x.urgency !== null);

  if (urgent.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      {urgent.map(({ ticket, urgency }) =>
        urgency!.type === "critical" ? (
          <Alert key={ticket.variant} variant="destructive">
            <AlertTriangleIcon className="size-4" />
            <AlertTitle>Only {urgency!.remaining} left for {ticket.variant}!</AlertTitle>
            <AlertDescription>Book now before they&apos;re gone.</AlertDescription>
          </Alert>
        ) : (
          <Alert
            key={ticket.variant}
            className="border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200"
          >
            <TicketIcon className="size-4 text-amber-500" />
            <AlertTitle className="text-amber-800 dark:text-amber-300">
              {ticket.variant} tickets are selling fast!
            </AlertTitle>
            <AlertDescription className="text-amber-700 dark:text-amber-400">
              Only {urgency!.remaining} remaining — hurry!
            </AlertDescription>
          </Alert>
        )
      )}
    </div>
  );
}

function hasMixedPricing(tickets: EventInfo["tickets"]): boolean {
  return tickets.some((t) => t.price === 0) && tickets.some((t) => t.price > 0);
}

export function EventTicketActionCard({
  eventInfo,
  hideMobileUI = false,
}: EventTicketActionCardProps) {
  const [bookedTickets, setBookedTickets] = React.useState(
    eventInfo.tickets.reduce(
      (acc, ticket) => {
        acc[ticket.variant] = 0;
        return acc;
      },
      {} as Record<string, number>
    )
  );
  const [selectedVariant, setSelectedVariant] = React.useState<string>("");
  const [isFreeEventDialogOpen, setIsFreeEventDialogOpen] =
    React.useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = React.useState<boolean>(false);
  const [promotionCode, setPromotionCode] = React.useState("");
  const [appliedPromotion, setAppliedPromotion] = React.useState<{
    code: string;
    discountAmount: number;
    total: number;
  } | null>(null);

  const totalAmount = React.useMemo(() => {
    return Object.entries(bookedTickets).reduce(
      (total, [variant, quantity]) => {
        const ticket = eventInfo.tickets.find((t) => t.variant === variant);
        return total + (ticket ? ticket.price * quantity : 0);
      },
      0
    );
  }, [bookedTickets, eventInfo.tickets]);

  const totalTickets = React.useMemo(() => {
    return Object.values(bookedTickets).reduce(
      (sum, quantity) => sum + quantity,
      0
    );
  }, [bookedTickets]);

  const displayedTotalAmount = appliedPromotion?.total ?? totalAmount;

  const allSold =
    eventInfo.tickets.length > 0 &&
    eventInfo.tickets.every((ticket) => isTicketSoldOut(ticket));

  const variantStyles = [
    { border: "border-l-purple-500", icon: "text-purple-500", Icon: StarIcon },
    { border: "border-l-blue-500", icon: "text-blue-500", Icon: ArmchairIcon },
    { border: "border-l-emerald-500", icon: "text-emerald-500", Icon: UsersIcon },
    { border: "border-l-amber-500", icon: "text-amber-500", Icon: CrownIcon },
    { border: "border-l-rose-500", icon: "text-rose-500", Icon: HeartIcon },
  ];

  const isMixed = hasMixedPricing(eventInfo.tickets);

  function getBadgeClass(remaining: number) {
    if (remaining <= 5) return "bg-red-100 text-red-800 hover:bg-red-100 dark:bg-red-900 dark:text-red-200";
    if (remaining <= 10) return "bg-amber-100 text-amber-800 hover:bg-amber-100 dark:bg-amber-900 dark:text-amber-200";
    return "bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900 dark:text-green-200";
  }

  const [checkoutEventTickets, { isLoading: isBuying }] =
    useCheckoutEventTicketsMutation();

  const [customPriceCheckout, { isLoading: isDonating }] = useCustomPriceCheckoutMutation();
  const [validatePromotion, { isLoading: isValidatingPromotion }] =
    useValidatePromotionMutation();

  React.useEffect(() => {
    setAppliedPromotion(null);
  }, [totalTickets, totalAmount]);

  async function handleApplyPromotion() {
    if (!promotionCode.trim() || totalTickets === 0) {
      toast.error("Select tickets before applying a promo code");
      return;
    }
    try {
      const tickets = Object.entries(bookedTickets)
        .filter(([, quantity]) => quantity > 0)
        .map(([variant, quantity]) => ({ variant, quantity }));
      const result = await validatePromotion({
        slug: eventInfo.slug,
        body: { code: promotionCode.trim(), tickets },
      }).unwrap();
      setPromotionCode(result.code);
      setAppliedPromotion(result);
    } catch (error: unknown) {
      setAppliedPromotion(null);
      toast.error("This promo code is invalid or no longer available");
    }
  }

  function handleUpdateQuantity(
    action: "add" | "remove",
    ticketVariant: string
  ) {
    if (action === "add") {
      setBookedTickets((prev) => {
        const currentQuantity = prev[ticketVariant] ?? 0;
        const totalQuantity = Object.values(prev).reduce(
          (sum, quantity) => sum + quantity,
          0
        );

        if (totalQuantity >= 10) {
          return prev;
        }

        return {
          ...prev,
          [ticketVariant]: currentQuantity + 1,
        };
      });
    }

    if (action === "remove") {
      setBookedTickets((prev) => {
        const currentQuantity = prev[ticketVariant] ?? 0;

        return {
          ...prev,
          [ticketVariant]: Math.max(currentQuantity - 1, 0),
        };
      });
    }
  }

  async function handleBuyTickets() {
    try {
      if (totalTickets === 0 || totalTickets > 10) {
        return;
      }

      const parsedBookedTickets = Object.entries(bookedTickets)
        .map(([key, value]) => ({
          variant: key,
          quantity: value,
        }))
        .filter((ticket) => ticket.quantity > 0);

      const res = await checkoutEventTickets({
        slug: eventInfo.slug,
        body: {
          tickets: parsedBookedTickets,
          ...(appliedPromotion ? { promoCode: appliedPromotion.code } : {}),
        },
      }).unwrap();
      window.location.href = res.url;
    } catch (error: unknown) {
      let errorMessage = "Failed to buy tickets";

      if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    }
  }

  async function handlePaidTicket(ticket: EventInfo["tickets"][number]) {
    try {
      const res = await customPriceCheckout({
        slug: eventInfo.slug,
        body: {
          amount: ticket.price,
          currency: eventInfo.currency ?? "AUD",
          ticketVariant: ticket.variant,
        },
      }).unwrap();
      if (res.url) window.location.href = res.url;
    } catch (error: unknown) {
      let errorMessage = "Failed to process payment";

      if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    }
  }

  const isProcessing = isBuying || isDonating;

  return (
    <>
      <Card className={`gap-4 h-fit ${hideMobileUI ? 'flex flex-col' : 'hidden lg:flex'}`}>
        <CardHeader className={cn(eventInfo.isFree && !isMixed && "hidden")}>
          <CardTitle className="text-lg">Tickets</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            <TicketUrgencyAlerts tickets={eventInfo.tickets} />

            {isMixed ? (
              <div className="grid grid-cols-1 gap-3">
                {eventInfo.tickets.map((ticket, index) => {
                  const remainingTickets = ticket.total - ticket.sold;
                  const isFree = ticket.price === 0;
                  const vs = variantStyles[index % variantStyles.length]!;

                  return (
                    <div
                      key={ticket.variant}
                      className="border rounded-lg p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <vs.Icon className={`size-5 ${vs.icon}`} />
                          <div>
                            <h5 className="font-medium">{ticket.variant}</h5>
                            <h4 className="text-xl font-bold">
                              {isFree ? "Free" : `$${ticket.price}`}
                            </h4>
                          </div>
                        </div>
                          {!eventInfo.isExternalEvent && remainingTickets <= 20 && remainingTickets > 0 && (
                          <Badge className={`rounded-full ${getBadgeClass(remainingTickets)}`}>
                            <TicketIcon className="size-3" />
                            {remainingTickets}&nbsp;left
                          </Badge>
                        )}
                        {ticket.isLimited && remainingTickets === 0 && (
                          <Badge variant="destructive" className="rounded-full">
                            Sold out
                          </Badge>
                        )}
                      </div>

                      {isTicketSoldOut(ticket) ? (
                        <p className="text-sm text-destructive font-semibold">
                          Already sold out
                        </p>
                      ) : (
                        <Button
                          className="w-full"
                          variant={isFree ? "outline" : undefined}
                          disabled={isProcessing}
                          onClick={
                            isFree
                              ? () => {
                                  setSelectedVariant(ticket.variant);
                                  setIsFreeEventDialogOpen(true);
                                }
                              : () => handlePaidTicket(ticket)
                          }
                        >
                          {isProcessing && !isFree ? (
                            <Loader2Icon className="size-4 animate-spin mr-2" />
                          ) : null}
                          {isFree ? "Reserve Free Ticket" : `Pay $${ticket.price}`}
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <>
                {eventInfo.tickets.map((ticket, index) => {
                  const remainingTickets = ticket.total - ticket.sold;
                  const vs = variantStyles[index % variantStyles.length]!;
                  const { Icon } = vs;

                  return (
                    <div key={index} className={`border-l-4 ${vs.border} border p-4 rounded-lg space-y-2`}>
                      <div className="flex justify-between gap-2 items-start">
                        <div className="flex items-center gap-2">
                          <Icon className={`size-5 shrink-0 ${vs.icon}`} />
                          <div className="flex flex-col">
                            <h5 className="font-medium">{ticket.variant}</h5>
                            <h4 className="text-xl font-bold">
                              {eventInfo.isFree
                                ? "Free"
                                : `${
                                    eventInfo.currency
                                      ? getCurrencySymbol(eventInfo.currency)
                                      : ""
                                  }${ticket.price}`}
                            </h4>
                          </div>
                        </div>

                        {(!eventInfo.isExternalEvent || ticket.isLimited) &&
                          remainingTickets > 0 && remainingTickets <= 20 && (
                          <Badge className={`rounded-full ${getBadgeClass(remainingTickets)}`}>
                            <TicketIcon className="size-3" />
                            {remainingTickets}&nbsp;left
                          </Badge>
                        )}
                        {ticket.isLimited && remainingTickets === 0 && (
                          <Badge variant="destructive" className="rounded-full">
                            Sold out
                          </Badge>
                        )}
                      </div>

                      {!eventInfo.isExternalEvent && !eventInfo.isFree && (
                        isTicketSoldOut(ticket) ? (
                          <p className="text-sm text-destructive font-semibold">
                            Already sold out
                          </p>
                        ) : (
                          <div className="flex gap-4 items-end justify-between">
                            <p className="text-sm text-muted-foreground">Quantity</p>
                            <div className="flex gap-4 items-center">
                              <Button
                                size="icon"
                                variant="outline"
                                disabled={
                                  !bookedTickets[ticket.variant] ||
                                  bookedTickets[ticket.variant] === 0
                                }
                                onClick={() =>
                                  handleUpdateQuantity("remove", ticket.variant)
                                }
                              >
                                <MinusIcon />
                              </Button>

                              <p className="font-semibold">
                                {bookedTickets[ticket.variant] ?? "0"}
                              </p>

                              <Button
                                size="icon"
                                variant="outline"
                                disabled={
                                  totalTickets >= 10 ||
                                  bookedTickets[ticket.variant]! >= remainingTickets
                                }
                                onClick={() =>
                                  handleUpdateQuantity("add", ticket.variant)
                                }
                              >
                                <PlusIcon />
                              </Button>
                            </div>
                          </div>
                        )
                      )}

                      {!eventInfo.isExternalEvent && eventInfo.isFree && (
                        isTicketSoldOut(ticket) ? (
                          <p className="text-sm text-destructive font-semibold">
                            Already sold out
                          </p>
                        ) : (
                          <Button
                            className="w-full"
                            onClick={() => {
                              setSelectedVariant(ticket.variant);
                              setIsFreeEventDialogOpen(true);
                            }}
                          >
                            Reserve {ticket.variant}
                          </Button>
                        )
                      )}
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </CardContent>

          <CardFooter className="flex-col gap-3">
          {eventInfo.isExternalEvent ? (
            <Link
              prefetch={false}
              href={eventInfo.redirectLink ?? ""}
              target="_blank"
              className="w-full"
            >
              <Button className="w-full">Get Tickets</Button>
            </Link>
          ) : isMixed ? null : (
            <>
              {eventInfo.isFree ? (
                allSold ? (
                  <p className="text-sm text-muted-foreground text-center py-2">
                    No tickets available - all sold
                  </p>
                ) : null
              ) : allSold ? (
                <p className="text-sm text-muted-foreground text-center py-2">
                  Already sold out - all tickets sold
                </p>
              ) : (
                <>
                  {totalTickets > 0 && (
                    <div className="flex justify-between gap-2 items-center w-full">
                      <div>
                        <p className="text-sm text-muted-foreground">Total</p>
                        <p className="text-sm text-muted-foreground">
                          ({totalTickets} tickets)
                        </p>
                      </div>

                      <h5 className="text-2xl font-extrabold">
                        {appliedPromotion && (
                          <span className="mr-2 text-sm font-normal text-muted-foreground line-through">
                            {eventInfo.currency ? getCurrencySymbol(eventInfo.currency) : ""}{roundOffFractionalNumber(totalAmount, 2)}
                          </span>
                        )}
                        {eventInfo.currency
                          ? getCurrencySymbol(eventInfo.currency)
                          : ""}
                        {roundOffFractionalNumber(displayedTotalAmount, 2)}
                      </h5>
                    </div>
                  )}

                  <div className="flex gap-2 w-full">
                    <Input
                      value={promotionCode}
                      onChange={(event) => setPromotionCode(event.target.value)}
                      placeholder="Promo code or voucher"
                      aria-label="Promo code or voucher"
                      disabled={isProcessing}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleApplyPromotion}
                      disabled={isProcessing || isValidatingPromotion || totalTickets === 0}
                    >
                      {isValidatingPromotion ? "Checking..." : "Apply"}
                    </Button>
                  </div>
                  {appliedPromotion && (
                    <div className="flex justify-between text-sm w-full">
                      <span className="text-green-600">{appliedPromotion.code} applied</span>
                      <span className="font-semibold text-green-600">
                        Save {eventInfo.currency ? getCurrencySymbol(eventInfo.currency) : ""}
                        {roundOffFractionalNumber(appliedPromotion.discountAmount, 2)}
                      </span>
                    </div>
                  )}

                  {totalTickets >= 10 && (
                    <Alert>
                      <AlertCircleIcon />
                      <AlertDescription>
                        Ticket limit exceeded. Maximum 10 per transaction.
                      </AlertDescription>
                    </Alert>
                  )}

                  <Button
                    className="w-full"
                    onClick={handleBuyTickets}
                    disabled={
                      totalTickets === 0 || totalTickets > 10 || isProcessing
                    }
                  >
                    {isProcessing ? (
                      <Loader2Icon className="size-4 animate-spin" />
                    ) : (
                      "Buy Tickets"
                    )}
                  </Button>
                </>
              )}
            </>
          )}
        </CardFooter>
      </Card>

      <FreeEventReserveFormDialog
        eventInfo={eventInfo}
        isDialogOpen={isFreeEventDialogOpen}
        handleChangeDialog={(value) => setIsFreeEventDialogOpen(value)}
        defaultVariant={selectedVariant}
      />

      {!hideMobileUI && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t px-6 w-full h-20 z-0">
        <div className="flex items-center justify-between w-full h-full">
          <div>
            {eventInfo.isFree || isMixed ? (
              <h3 className="text-xl font-extrabold">
                {isMixed ? "Get Tickets" : "Free"}
              </h3>
            ) : allSold ? (
              <h3 className="text-xl font-extrabold text-destructive">
                Already sold out
              </h3>
            ) : (
              <>
                {totalTickets > 0 ? (
                  <div>
                    <div className="text-sm text-muted-foreground">
                      {totalTickets} ticket{totalTickets > 1 ? "s" : ""}
                      &nbsp;selected
                    </div>
                    <div className="text-xl font-extrabold">
                      {appliedPromotion && <span className="mr-2 text-sm font-normal text-muted-foreground line-through">{eventInfo.currency ? getCurrencySymbol(eventInfo.currency) : "$"}{roundOffFractionalNumber(totalAmount, 2)}</span>}
                      {eventInfo.currency ? getCurrencySymbol(eventInfo.currency) : "$"}{roundOffFractionalNumber(displayedTotalAmount, 2)}
                    </div>
                  </div>
                ) : (
                  <h3 className="text-xl font-extrabold">
                    {eventInfo.currency
                      ? getCurrencySymbol(eventInfo.currency)
                      : ""}
                    {eventInfo.tickets.length > 0
                      ? Math.min(
                          ...eventInfo.tickets.map((ticket) => ticket.price)
                        )
                      : 0}
                    <span className="text-sm text-muted-foreground font-normal ml-1">
                      onwards
                    </span>
                  </h3>
                )}
              </>
            )}
          </div>

          {eventInfo.isExternalEvent ? (
            <Link
              prefetch={false}
              href={eventInfo.redirectLink ?? ""}
              target="_blank"
            >
              <Button>Get Tickets</Button>
            </Link>
          ) : allSold ? (
            <Badge variant="destructive" className="rounded-full px-3 py-1.5">
              Sold out
            </Badge>
          ) : isMixed ? (
            <Button onClick={() => setIsDrawerOpen(true)}>
              Select Tickets
            </Button>
          ) : (
            <Button onClick={() => setIsDrawerOpen(true)}>
              Select Tickets
            </Button>
          )}
        </div>
      </div>
      )}

      {!hideMobileUI && (
      <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Tickets</DrawerTitle>
            <DrawerDescription className="sr-only">
              Select tickets
            </DrawerDescription>
          </DrawerHeader>

          <div className="flex-1 min-h-0 overflow-y-auto space-y-4 px-4">
            <TicketUrgencyAlerts tickets={eventInfo.tickets} />

            {isMixed ? (
              <div className="grid grid-cols-1 gap-3">
                {eventInfo.tickets.map((ticket, index) => {
                  const remainingTickets = ticket.total - ticket.sold;
                  const isFree = ticket.price === 0;
                  const vs = variantStyles[index % variantStyles.length]!;

                  return (
                    <div
                      key={ticket.variant}
                      className="border rounded-lg p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <vs.Icon className={`size-5 ${vs.icon}`} />
                          <div>
                            <h5 className="font-medium">{ticket.variant}</h5>
                            <h4 className="text-xl font-bold">
                              {isFree ? "Free" : `$${ticket.price}`}
                            </h4>
                          </div>
                        </div>
                        {remainingTickets <= 20 && remainingTickets > 0 && (
                          <Badge className={`rounded-full ${getBadgeClass(remainingTickets)}`}>
                            <TicketIcon className="size-3" />
                            {remainingTickets}&nbsp;left
                          </Badge>
                        )}
                        {ticket.isLimited && remainingTickets === 0 && (
                          <Badge variant="destructive" className="rounded-full">
                            Sold out
                          </Badge>
                        )}
                      </div>

                      {(!ticket.isLimited || remainingTickets > 0) && (
                        isFree ? (
                          <Button
                            className="w-full"
                            variant="outline"
                            onClick={() => {
                              setSelectedVariant(ticket.variant);
                              setIsFreeEventDialogOpen(true);
                              setIsDrawerOpen(false);
                            }}
                          >
                            Reserve Free Ticket
                          </Button>
                        ) : (
                          <Button
                            className="w-full"
                            disabled={isProcessing}
                            onClick={() => handlePaidTicket(ticket)}
                          >
                            {isProcessing ? (
                              <Loader2Icon className="size-4 animate-spin mr-2" />
                            ) : null}
                            Pay ${ticket.price}
                          </Button>
                        )
                      )}
                      {isTicketSoldOut(ticket) && (
                        <p className="text-sm text-destructive font-semibold">
                          Already sold out
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <>
                {eventInfo.tickets.map((ticket, index) => {
                  const remainingTickets = ticket.total - ticket.sold;
                  const vs = variantStyles[index % variantStyles.length]!;
                  const { Icon } = vs;

                  return (
                    <div key={index} className={`border-l-4 ${vs.border} border p-4 rounded-lg space-y-2`}>
                      <div className="flex justify-between gap-2 items-start">
                        <div className="flex items-center gap-2">
                          <Icon className={`size-5 shrink-0 ${vs.icon}`} />
                          <div className="flex flex-col">
                            <h5 className="font-medium">{ticket.variant}</h5>
                            <h4 className="text-xl font-bold">
                              {eventInfo.isFree
                                ? "Free"
                                : `${
                                    eventInfo.currency
                                      ? getCurrencySymbol(eventInfo.currency)
                                      : ""
                                  }${ticket.price}`}
                            </h4>
                          </div>
                        </div>

                        {(!eventInfo.isExternalEvent || ticket.isLimited) &&
                          remainingTickets > 0 && remainingTickets <= 20 && (
                          <Badge className={`rounded-full ${getBadgeClass(remainingTickets)}`}>
                            <TicketIcon className="size-3" />
                            {remainingTickets}&nbsp;left
                          </Badge>
                        )}
                        {ticket.isLimited && remainingTickets === 0 && (
                          <Badge variant="destructive" className="rounded-full">
                            Sold out
                          </Badge>
                        )}
                      </div>

                      {!eventInfo.isExternalEvent && !eventInfo.isFree && (
                        isTicketSoldOut(ticket) ? (
                          <p className="text-sm text-destructive font-semibold">
                            Already sold out
                          </p>
                        ) : (
                          <div className="flex gap-4 items-end justify-between">
                            <p className="text-sm text-muted-foreground">Quantity</p>
                            <div className="flex gap-4 items-center">
                              <Button
                                size="icon"
                                variant="outline"
                                disabled={
                                  !bookedTickets[ticket.variant] ||
                                  bookedTickets[ticket.variant] === 0
                                }
                                onClick={() =>
                                  handleUpdateQuantity("remove", ticket.variant)
                                }
                              >
                                <MinusIcon />
                              </Button>

                              <p className="font-semibold">
                                {bookedTickets[ticket.variant] ?? "0"}
                              </p>

                              <Button
                                size="icon"
                                variant="outline"
                                disabled={
                                  totalTickets >= 10 ||
                                  bookedTickets[ticket.variant]! >= remainingTickets
                                }
                                onClick={() =>
                                  handleUpdateQuantity("add", ticket.variant)
                                }
                              >
                                <PlusIcon />
                              </Button>
                            </div>
                          </div>
                        )
                      )}

                      {!eventInfo.isExternalEvent && eventInfo.isFree && (
                        isTicketSoldOut(ticket) ? (
                          <p className="text-sm text-destructive font-semibold">
                            Already sold out
                          </p>
                        ) : (
                          <Button
                            className="w-full"
                            onClick={() => {
                              setSelectedVariant(ticket.variant);
                              setIsFreeEventDialogOpen(true);
                            }}
                          >
                            Reserve {ticket.variant}
                          </Button>
                        )
                      )}
                    </div>
                  );
                })}

                {!eventInfo.isFree && (
                  <>
                    {totalTickets > 0 && (
                      <div className="flex justify-between gap-2 items-center w-full">
                        <div>
                          <p className="text-sm text-muted-foreground">Total</p>
                          <p className="text-sm text-muted-foreground">
                            ({totalTickets} tickets)
                          </p>
                        </div>

                        <h5 className="text-2xl font-extrabold">
                          {appliedPromotion && (
                            <span className="mr-2 text-sm font-normal text-muted-foreground line-through">
                              {eventInfo.currency ? getCurrencySymbol(eventInfo.currency) : ""}{roundOffFractionalNumber(totalAmount, 2)}
                            </span>
                          )}
                          {eventInfo.currency
                            ? getCurrencySymbol(eventInfo.currency)
                            : ""}
                          {roundOffFractionalNumber(displayedTotalAmount, 2)}
                        </h5>
                      </div>
                    )}

                    {totalTickets >= 10 && (
                      <Alert>
                        <AlertCircleIcon />
                        <AlertDescription>
                          Ticket limit exceeded. Maximum 10 per transaction.
                        </AlertDescription>
                      </Alert>
                    )}
                  </>
                )}

                {allSold && (
                  <p className="text-sm text-muted-foreground text-center py-2">
                    {eventInfo.isFree
                      ? "No tickets available - all sold"
                      : "Already sold out - all tickets sold"}
                  </p>
                )}
              </>
            )}
          </div>

          <DrawerFooter>
            {!isMixed && !eventInfo.isExternalEvent && !eventInfo.isFree && !allSold && (
              <>
                <div className="flex gap-2 w-full">
                  <Input
                    value={promotionCode}
                    onChange={(event) => setPromotionCode(event.target.value)}
                    placeholder="Promo code or voucher"
                    aria-label="Promo code or voucher"
                    disabled={isProcessing}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleApplyPromotion}
                    disabled={isProcessing || isValidatingPromotion || totalTickets === 0}
                  >
                    {isValidatingPromotion ? "Checking..." : "Apply"}
                  </Button>
                </div>
                {appliedPromotion && (
                  <p className="text-sm text-green-600">
                    {appliedPromotion.code} applied — save {eventInfo.currency ? getCurrencySymbol(eventInfo.currency) : ""}
                    {roundOffFractionalNumber(appliedPromotion.discountAmount, 2)}
                  </p>
                )}
              </>
            )}
            {!isMixed && !eventInfo.isExternalEvent && !eventInfo.isFree && !allSold && (
              <Button
                onClick={handleBuyTickets}
                disabled={
                  totalTickets === 0 || totalTickets > 10 || isProcessing
                }
              >
                {isProcessing ? (
                  <Loader2Icon className="size-4 animate-spin" />
                ) : (
                  "Buy Tickets"
                )}
              </Button>
            )}

            {isMixed && (
              <Button variant="outline" onClick={() => setIsDrawerOpen(false)}>
                Close
              </Button>
            )}

            {!isMixed && (
              <Button variant="outline" onClick={() => setIsDrawerOpen(false)}>
                Close
              </Button>
            )}
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      )}
    </>
  );
}
