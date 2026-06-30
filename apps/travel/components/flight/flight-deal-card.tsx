import React from "react";
import Image from "next/image";
import { ArrowRightIcon } from "lucide-react";

import { TravelFlightDeal, TravelTypeEnum } from "@workspace/types/travel";

type FlightDealCardProps = {
  travelFlightDealInfo: TravelFlightDeal;
};

const cardBgs = ["bg-[#EEF2FF]", "bg-white"];

export function FlightDealCard({ travelFlightDealInfo }: FlightDealCardProps) {
  const bg = cardBgs[parseInt(travelFlightDealInfo.id.slice(-1), 16) % cardBgs.length];

  return (
    <div className={`relative w-full h-[220px] rounded-2xl overflow-hidden flex ${bg}`}>
      {/* Left: text + button */}
      <div className="relative z-10 flex flex-col justify-between p-6 w-[55%]">
        <div className="flex flex-col gap-1.5">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">
            {travelFlightDealInfo.airlines}
          </p>
          <h3 className="font-display text-xl font-bold text-[#2A2662] leading-tight">
            {travelFlightDealInfo.departureLocation}
            {" → "}
            {travelFlightDealInfo.destinationLocation}
          </h3>
          <p className="text-xs text-gray-400 capitalize">
            {travelFlightDealInfo.ticketCategory.split("_").join(" ").toLowerCase()}
            {travelFlightDealInfo.travelType === TravelTypeEnum.RETURN && travelFlightDealInfo.returnDate
              ? ` · ${travelFlightDealInfo.departureDate} – ${travelFlightDealInfo.returnDate}`
              : ` · ${travelFlightDealInfo.departureDate}`}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 bg-[#F97316] hover:bg-[#ea6c0a] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer">
            Book Now <ArrowRightIcon className="w-3.5 h-3.5" />
          </span>
          <span className="text-base font-bold text-[#2A2662]">
            ${travelFlightDealInfo.price}
          </span>
        </div>
      </div>

      {/* Right: image with fade */}
      <div className="absolute right-0 top-0 bottom-0 w-[52%]">
        <Image
          unoptimized={true}
          src={travelFlightDealInfo.cover}
          alt={`${travelFlightDealInfo.departureLocation} to ${travelFlightDealInfo.destinationLocation}`}
          fill
          className="object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${bg === "bg-white" ? "from-white" : "from-[#EEF2FF]"} via-transparent to-transparent`} />
      </div>
    </div>
  );
}
