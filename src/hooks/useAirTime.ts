"use client";

import { useEffect, useState } from "react";

export type AirTime = {
  /** 1 = lunes … 7 = domingo. */
  weekday: number;
  /** Minutos desde las 00:00, con segundos como fracción. */
  minutes: number;
  /** "15:42:07" */
  label: string;
};

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/**
 * La hora de la agencia, segundo a segundo.
 * `?hora=15:30` la fija (en un día hábil) para mostrar la demo a cualquier hora.
 */
export function useAirTime(timeZone: string) {
  const [time, setTime] = useState<AirTime | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const forced = new URLSearchParams(location.search).get("hora")?.match(/^(\d{1,2}):(\d{2})$/);
    const mountedAt = Date.now();

    const tick = () => {
      if (forced) {
        const secs = (+forced[1] * 60 + +forced[2]) * 60 + (Date.now() - mountedAt) / 1000;
        setTime(from(3, secs));
        return;
      }
      const parts = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
      setTime(from(WEEKDAYS.indexOf(parts.weekday) + 1, +parts.hour * 3600 + +parts.minute * 60 + +parts.second));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return time;
}

function from(weekday: number, secs: number): AirTime {
  const s = Math.floor(secs) % 86_400;
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    weekday,
    minutes: s / 60,
    label: `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`,
  };
}
