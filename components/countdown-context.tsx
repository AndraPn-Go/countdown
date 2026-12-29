"use client";

import {
  createContext,
  useContext,
  useEffect,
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

export function CountdownProvider({ children }: { children: ReactNode }) {
  const [zone, setZone] = useState<IndonesiaZoneId>("WIB");
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    const syncTime = () => setNowMs(Date.now());
    syncTime();
    const interval = window.setInterval(syncTime, 250);
    return () => window.clearInterval(interval);
  }, []);

  const snapshot = nowMs !== null ? getZoneTimeSnapshot(nowMs, zone) : null;

  return (
    <CountdownContext value={{ zone, setZone, nowMs, snapshot }}>
      {children}
    </CountdownContext>
  );
}

export function useCountdown(): CountdownContextValue {
  const context = useContext(CountdownContext);
  if (!context) {
    throw new Error("useCountdown harus dipakai di dalam <CountdownProvider>");
  }
  return context;
}
