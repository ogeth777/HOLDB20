export function formatUsd(value: number, opts?: { compact?: boolean }) {
  const compact = opts?.compact ?? true;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: compact ? 0 : 2,
    notation: compact ? "compact" : "standard",
  }).format(value);
}

export function formatNumber(value: number, opts?: { compact?: boolean }) {
  const compact = opts?.compact ?? true;
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: compact ? 0 : 2,
    notation: compact ? "compact" : "standard",
  }).format(value);
}

export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

