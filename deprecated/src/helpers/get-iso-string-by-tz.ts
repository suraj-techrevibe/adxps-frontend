import { format } from "date-fns";
import { fromZonedTime } from "date-fns-tz";

export function getIsoStringByTz(date: Date, time: string, timezone: string) {
  const dateTimeString = `${format(date, "yyyy-MM-dd")}T${time}`;
  const utcDate = fromZonedTime(dateTimeString, timezone);

  return utcDate.toISOString();
}
