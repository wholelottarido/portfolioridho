"use client";

import { useEffect, useState } from "react";

const format = (timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone }).format(new Date());

/** Current time in the owner's time zone. Server HTML shows only the zone, so nothing mismatches on hydration. */
export function LocalTime({ timeZone, zoneLabel }: { timeZone: string; zoneLabel: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format(timeZone));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <span className="tabular-nums">
      {time ? <time>{time}</time> : null}
      {time ? " " : null}
      {zoneLabel}
    </span>
  );
}
