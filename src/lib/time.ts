/** Hours a timezone is ahead of the visitor at `date` (negative when behind). */
export function hoursAhead(date: Date, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
  );
  const zoneOffset =
    (asUtc - Math.floor(date.getTime() / 60_000) * 60_000) / 3_600_000;
  const visitorOffset = -date.getTimezoneOffset() / 60;
  return zoneOffset - visitorOffset;
}

/** Hour of day (0 to 23) in a timezone. */
export function hourIn(date: Date, timeZone: string): number {
  return Number(
    new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone,
    }).format(date),
  );
}

/** Whether an hour falls outside a 7:00 to 22:00 day. */
export const isNight = (hour: number) => hour < 7 || hour >= 22;
