"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getZoneTimeSnapshot,
  type IndonesiaZoneId,
  type ZoneTimeSnapshot,
} from "@/lib/indonesia-time";

interface CountdownContextValue {
  zone: IndonesiaZoneId;
  setZone: (zone: IndonesiaZoneId) => void;
  nowMs: number | null;
  snapshot: ZoneTimeSnapshot | null;
}

const CountdownContext = createContext<CountdownContextValue | null>(null);

function currentSecondMs(): number {
  return Math.floor(Date.now() / 1000) * 1000;
}

export function CountdownProvider({ children }: { children: ReactNode }) {
  const [zone, setZone] = useState<IndonesiaZoneId>("WIB");
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    let timeoutId: number;

    const scheduleTick = () => {
      const now = Date.now();
      const aligned = Math.floor(now / 1000) * 1000;
      setNowMs((prev) => (prev === aligned ? prev : aligned));
      const delay = 1000 - (now % 1000) + 5;
      timeoutId = window.setTimeout(scheduleTick, delay);
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        window.clearTimeout(timeoutId);
        scheduleTick();
      }
    };

    timeoutId = window.setTimeout(() => {
      setNowMs(currentSecondMs());
      scheduleTick();
    }, 0);

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const snapshot = useMemo(
    () => (nowMs !== null ? getZoneTimeSnapshot(nowMs, zone) : null),
    [nowMs, zone]
  );

  const value = useMemo(
    () => ({ zone, setZone, nowMs, snapshot }),
    [zone, nowMs, snapshot]
  );

  return <CountdownContext value={value}>{children}</CountdownContext>;
}

export function useCountdown(): CountdownContextValue {
  const context = useContext(CountdownContext);
  if (!context) {
    throw new Error("useCountdown harus dipakai di dalam <CountdownProvider>");
  }
  return context;
}
