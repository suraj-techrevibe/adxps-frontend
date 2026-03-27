import { MapPinIcon } from "lucide-react";

import { EventInfo } from "@workspace/types/event";

type Props = { venue: EventInfo["venue"] };

export function EventDetailLocation({ venue }: Props) {
  const embedUrl = venue.coordinates
    ? `https://maps.google.com/maps?q=${venue.coordinates.lat},${venue.coordinates.lng}&z=15&output=embed`
    : null;

  return (
    <div className="space-y-3">
      <h4 className="text-xl font-bold">Location</h4>

      <div className="flex gap-3 items-start">
        <div className="size-10 bg-primary rounded-lg flex justify-center items-center shrink-0">
          <MapPinIcon className="size-5 text-background" />
        </div>
        <div className="space-y-0.5">
          <p className="text-sm font-medium">{venue.name}</p>
          <p className="text-sm text-muted-foreground">
            {[venue.streetAddress, venue.city, venue.state, venue.country]
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>
      </div>

      {embedUrl && (
        <div className="rounded-xl overflow-hidden border h-[220px]">
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  );
}
