import { CalendarIcon, Clock } from "lucide-react";
import { formatInTimeZone } from "date-fns-tz";

import { Separator } from "@workspace/ui/components/separator";
import { cn } from "@workspace/ui/lib/utils";
import { EventInfo } from "@workspace/types/event";

type Props = { schedule: EventInfo["schedule"] };

type EventInfoProps = { eventInfo: Partial<EventInfo> };


/** Converts an ISO date string to the Google Calendar format: YYYYMMDDTHHmmssZ */
function toGCalDate(iso: string): string {
  return iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "").replace(/Z$/, "Z");
}

export function EventDetailSchedule({ schedule, eventInfo }: Props & EventInfoProps) {

  const handleAddToCalendar = (start: string, end: string) => {
    const title = eventInfo?.title ?? "Event";
    const details = eventInfo?.description ?? "";
    const location = eventInfo?.venue?.city ?? "";

    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      details,
      location,
      dates: `${toGCalDate(start)}/${toGCalDate(end)}`,
      ctz: schedule.timezone,
    });

    window.open(
      `https://calendar.google.com/calendar/render?${params.toString()}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="space-y-3">
      <h4 className="text-xl font-bold">Date and Time</h4>

      <div
        className={cn(
          "flex flex-col gap-4",
          schedule.occurrences.length > 1 && "border p-4 rounded-xl"
        )}
      >
        {schedule.occurrences.map((occurrence, index) => (
          <div key={index}>
            {schedule.occurrences.length > 1 && (
              <h4 className="font-bold text-base mb-2">Day {index + 1}</h4>
            )}

            <div className="flex gap-3 items-start">
              <div className="size-10 bg-primary rounded-lg flex justify-center items-center shrink-0">
                <CalendarIcon className="size-5 text-background" />
              </div>
              <div className="space-y-0.5">
                <p className="text-sm font-medium">
                  {formatInTimeZone(
                    occurrence.start,
                    schedule.timezone,
                    "EEEE, d MMMM yyyy"
                  )}
                </p>
                <p className="text-sm text-muted-foreground">
                  {formatInTimeZone(occurrence.start, schedule.timezone, "h:mm a")}
                  {" – "}
                  {formatInTimeZone(occurrence.end, schedule.timezone, "h:mm a")}
                </p>
                {occurrence.entry && (
                  <p className="text-xs text-muted-foreground/70 flex items-center gap-1">
                    <Clock className="size-3" />
                    Doors Open: {formatInTimeZone(occurrence.entry, schedule.timezone, "h:mm a")}
                  </p>
                )}
                <button
                  className="text-sm text-primary font-medium hover:underline"
                  onClick={() => handleAddToCalendar(occurrence.start, occurrence.end)}
                >
                  + Add to Calendar
                </button>
              </div>
            </div>

            {schedule.occurrences.length > 1 &&
              index < schedule.occurrences.length - 1 && (
                <Separator className="mt-4" />
              )}
          </div>
        ))}
      </div>
    </div>
  );
}
