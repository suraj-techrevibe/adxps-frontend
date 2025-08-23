import React from "react";

import Image from "next/image";
import { TravelFlightDeal, TravelTypeEnum } from "@/types/travel";

type TravelFlightDealCardProps = {
  travelFlightDealInfo: TravelFlightDeal;
};

export function TravelFlightDealCard({
  travelFlightDealInfo,
}: TravelFlightDealCardProps) {
  return (
    <div className="relative w-full h-[280px] rounded-xl border shadow-sm py-4 px-4">
      <div className="absolute inset-x-0 top-0 h-full w-full overflow-hidden rounded-xl z-0">
        <Image
          unoptimized={true}
          src={travelFlightDealInfo.cover}
          alt="cover"
          width={280}
          height={280}
          className="w-full h-full object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-black/10 z-10 rounded-xl" />

      <div className="relative z-10 text-center flex flex-col justify-end items-center gap-2 w-full h-full">
        <div className="bg-white px-2 py-0.5 rounded-md">
          <p className="text-xs font-semibold">
            {travelFlightDealInfo.airlines}
          </p>
        </div>

        <div className="flex flex-col items-center gap-1">
          <div className="bg-primary px-2 py-1 rounded-md">
            <p className="text-white text-sm font-bold">
              {travelFlightDealInfo.departureLocation}&nbsp;to&nbsp;
              {travelFlightDealInfo.destinationLocation}
            </p>
          </div>
          <div className="bg-primary px-2 py-1 rounded-md">
            <p className="capitalize text-white text-sm font-bold">
              {travelFlightDealInfo.ticketCategory
                .split("_")
                .join(" ")
                .toLowerCase()}
              &nbsp; &middot; &nbsp;
              {travelFlightDealInfo.travelType
                .split("_")
                .join(" ")
                .toLowerCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {`$${travelFlightDealInfo.price}`.split("").map((c, i) => {
            return (
              <div
                key={i}
                className="bg-white w-9 h-12 rounded-md flex justify-center items-center"
              >
                <p className="text-3xl font-extrabold text-black">{c}</p>
              </div>
            );
          })}
        </div>

        <div className="flex gap-1">
          <div className="bg-white px-2 py-0.5 rounded-md">
            <p className="text-xs font-semibold">onwards</p>
          </div>

          <div className="bg-white px-2 py-0.5 rounded-md">
            <p className="text-xs font-semibold">per person</p>
          </div>
        </div>

        <div className="bg-white px-2 py-0.5 rounded-md">
          <p className="text-xs font-semibold">
            {travelFlightDealInfo.departureDate}&nbsp;
            {travelFlightDealInfo.travelType === TravelTypeEnum.RETURN &&
            travelFlightDealInfo.returnDate
              ? `- ${travelFlightDealInfo.returnDate}`
              : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
