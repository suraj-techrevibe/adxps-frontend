import { format } from "date-fns";
import { fromZonedTime } from "date-fns-tz";

export function convertTo12HourFormat(time: string): string {
  const twelveHourRegex = /^([0]?[1-9]|1[0-2]):([0-5][0-9])\s?(AM|PM)$/i;

  if (twelveHourRegex.test(time.trim())) {
    return time.toUpperCase().replace(/\s+/g, " ");
  }

  const [hrs, mins] = time.split(":");
  let hours = parseInt(hrs, 10);
  const minutes = parseInt(mins, 10);

  if (
    isNaN(hours) ||
    isNaN(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return "00:00 AM";
  }

  const period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  const hourStr = hours.toString().padStart(2, "0");
  const minuteStr = minutes.toString().padStart(2, "0");

  return `${hourStr}:${minuteStr} ${period}`;
}

export function getTzAbbreviation(
  timezone: string,
  date: Date = new Date()
): string {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: timezone,
    timeZoneName: "short",
  };
  const formatter = new Intl.DateTimeFormat("en-AU", options);
  const parts = formatter.formatToParts(date);
  const tzPart = parts.find((part) => part.type === "timeZoneName");
  return tzPart ? tzPart.value : "";
}

export function getIsoStringByTz(date: Date, time: string, timezone: string) {
  const dateTimeString = `${format(date, "yyyy-MM-dd")}T${time}`;
  const utcDate = fromZonedTime(dateTimeString, timezone);

  return utcDate.toISOString();
}
