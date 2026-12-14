import type { Component } from "vue";
export interface Numeric {
  value: number | null;
  precision?: number;
  unit?: string;
}
export interface Metric extends Numeric {
  title: string;
  icon?: Component;
  trend?: number | null;
  trendLabel?: string;
  reverse?: boolean;
}
export function formatNumber(value: number | null, precision?: number) {
  if (value == null || !Number.isFinite(value)) return "—";
  const digits = Number.isFinite(precision)
    ? Math.min(20, Math.max(0, Math.trunc(precision)))
    : undefined;
  return value.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits ?? 20
  });
}
