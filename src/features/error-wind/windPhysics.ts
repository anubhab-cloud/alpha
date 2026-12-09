export interface WindStreak {
  top: string;
  width: number;
  duration: number;
  delay: number;
  opacity: number;
}

export const WIND_HISTORY_LEN = 120;

export const DEFAULT_WIND_STREAKS: WindStreak[] = [
  { top: "14%", width: 180, duration: 2.6, delay: 0, opacity: 0.45 },
  { top: "24%", width: 240, duration: 3.1, delay: -1.1, opacity: 0.35 },
  { top: "38%", width: 150, duration: 2.2, delay: -0.6, opacity: 0.5 },
  { top: "52%", width: 260, duration: 2.9, delay: -1.8, opacity: 0.32 },
  { top: "68%", width: 190, duration: 2.4, delay: -0.9, opacity: 0.42 },
  { top: "82%", width: 220, duration: 3.3, delay: -2.1, opacity: 0.3 },
];

export function gustAt(timeSec: number): number {
  const base = Math.sin(timeSec * 1.6) * 0.5 + 0.5;
  const surge = Math.pow(Math.sin(timeSec * 0.65) * 0.5 + 0.5, 3) * 2.1;
  const flutter = Math.sin(timeSec * 7.2) * 0.18;
  return base * 0.65 + surge + flutter;
}
