export type IndonesiaZoneId = "WIB" | "WITA" | "WIT";

export interface IndonesiaZoneConfig {
  id: IndonesiaZoneId;
  label: string;
  region: string;
  offsetHours: number;
  utcLabel: string;
}

export const INDONESIA_ZONES: Record<IndonesiaZoneId, IndonesiaZoneConfig> = {
  WIB: {
    id: "WIB",
    label: "Waktu Indonesia Barat",
    region: "Sumatra, Jawa, Kalbar, Kalteng",
    offsetHours: 7,
    utcLabel: "UTC+7",
  },
  WITA: {
    id: "WITA",
    label: "Waktu Indonesia Tengah",
    region: "Bali, NTB, NTT, Kalsel, Kaltim, Sulawesi",
    offsetHours: 8,
    utcLabel: "UTC+8",
  },
  WIT: {
    id: "WIT",
    label: "Waktu Indonesia Timur",
    region: "Maluku, Maluku Utara, Papua",
    offsetHours: 9,
    utcLabel: "UTC+9",
  },
};

export const INDONESIA_ZONE_LIST: IndonesiaZoneConfig[] = [
  INDONESIA_ZONES.WIB,
  INDONESIA_ZONES.WITA,
  INDONESIA_ZONES.WIT,
];

const WEEKDAYS_ID = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

const MONTHS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

export interface ZoneTimeSnapshot {
  zone: IndonesiaZoneConfig;
  currentYear: number;
  formattedDate: string;
  formattedClock: string;
  targetYear: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
  yearProgressPercent: number;
}

export function pad2(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, "0");
}

export function getZoneYear(nowMs: number, offsetHours: number): number {
  const shifted = new Date(nowMs + offsetHours * 3_600_000);
  return shifted.getUTCFullYear();
}

export function getZoneTimeSnapshot(
  nowMs: number,
  zoneId: IndonesiaZoneId,
  explicitTargetYear?: number
): ZoneTimeSnapshot {
  const zone = INDONESIA_ZONES[zoneId];
  const offsetMs = zone.offsetHours * 3_600_000;
  const shifted = new Date(nowMs + offsetMs);

  const currentYear = shifted.getUTCFullYear();
  const month = MONTHS_ID[shifted.getUTCMonth()];
  const dayOfMonth = pad2(shifted.getUTCDate());
  const weekday = WEEKDAYS_ID[shifted.getUTCDay()];
  const clockHours = pad2(shifted.getUTCHours());
  const clockMinutes = pad2(shifted.getUTCMinutes());
  const clockSeconds = pad2(shifted.getUTCSeconds());

  const targetYear = explicitTargetYear ?? currentYear + 1;

  const targetUtcMs = Date.UTC(targetYear, 0, 1, 0, 0, 0) - offsetMs;
  const diffMs = Math.max(0, targetUtcMs - nowMs);
  const isReached = targetUtcMs <= nowMs;

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;

  const startOfYearUtcMs = Date.UTC(currentYear, 0, 1, 0, 0, 0) - offsetMs;
  const nextYearUtcMs = Date.UTC(currentYear + 1, 0, 1, 0, 0, 0) - offsetMs;
  const rawProgress =
    ((nowMs - startOfYearUtcMs) / (nextYearUtcMs - startOfYearUtcMs)) * 100;
  const yearProgressPercent = Math.min(100, Math.max(0, rawProgress));

  return {
    zone,
    currentYear,
    formattedDate: `${weekday}, ${dayOfMonth} ${month} ${currentYear}`,
    formattedClock: `${clockHours}:${clockMinutes}:${clockSeconds}`,
    targetYear,
    days,
    hours,
    minutes,
    seconds,
    isReached,
    yearProgressPercent,
  };
}
