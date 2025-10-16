// import axios from "axios";

// import {
//   TravelContactSubmitPayload,
//   TravelFlightBooking,
//   TravelFlightBookingCreatePayload,
//   TravelPackageBooking,
//   TravelPackageBookingCreatePayload,
// } from "@/types/travel";
// import { EmptyResponse } from "@/types/response";

// export async function createTravelFlightBooking(
//   payload: TravelFlightBookingCreatePayload
// ) {
//   const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/travel/flight-booking";
//   const res = await axios.post<TravelFlightBooking>(baseUrl, payload);
//   return res.data;
// }

// export async function createTravelPackageBooking(
//   payload: TravelPackageBookingCreatePayload
// ) {
//   const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/travel/package-booking";
//   const res = await axios.post<TravelPackageBooking>(baseUrl, payload);
//   return res.data;
// }

// export async function submitTravelContact(payload: TravelContactSubmitPayload) {
//   const baseUrl = process.env.NEXT_PUBLIC_API_URL + "/travel/contact";
//   const res = await axios.post<EmptyResponse>(baseUrl, payload);
//   return res.data;
// }
