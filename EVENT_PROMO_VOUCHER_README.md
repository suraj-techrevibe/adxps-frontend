# Event Promo Code and Voucher Implementation

## Supported features

- Percentage promo codes, for example `EARLYBIRD20` gives 20% off eligible tickets.
- Fixed-amount promo codes, for example `WELCOME10` gives 10 AUD off.
- Stored-value event vouchers, for example `EVT-GIFT-500` starts with a 500 AUD balance.
- Event and ticket-type eligibility.
- Valid-from and valid-until dates.
- Minimum order and maximum discount rules.
- Total usage and per-customer limits.
- Optional voucher recipient email.
- Partial voucher redemption and balance tracking.
- Customer checkout validation and discounted Stripe pricing.
- Organizer and admin management tabs for promo codes and event vouchers.
- Redemption, discount, gross subtotal, and net revenue analytics.

## Portal coverage

### Organizer portal

The Promotions page allows organizers to select an event, choose Promo Code or Event Voucher, configure the discount/value, define ticket eligibility, validity, limits, recipient, and activate or pause the promotion.

### Admin portal

The Event Promotions page allows administrators to create and monitor promotions across events, switch between promo codes and vouchers, view balances and usage, pause or activate entries, and review aggregate analytics.

### Customer booking

The event ticket checkout accepts either a promo code or voucher code. The backend validates the event, tickets, validity, limits, balance, and customer rules before creating the Stripe session. The checkout shows the applied code and savings.

## Backend rules

- Discount calculations are always performed server-side.
- Codes are normalized case-insensitively.
- Voucher balance and usage updates are transaction-safe.
- Duplicate Stripe webhook processing does not create duplicate bookings.
- Failed payments, cancellations, and refunds restore promotion usage or voucher balance where applicable.
- Existing `/vouchers` remains the separate loyalty-points voucher workflow.

## Verification

Type checks pass for the backend, event frontend, and admin frontend. The backend production build passes. Next.js production builds may require network access to download configured Google Fonts.
