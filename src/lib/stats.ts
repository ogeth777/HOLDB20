export type LiveStats = {
  tradingVolumeUsd: number | null;
  priceUsd: number | null;
  marketCapUsd: number | null;
  liquidityUsd: number | null;
  holders: number | null;
  updatedAt: string;
};

export function emptyStats(now = new Date()): LiveStats {
  return {
    tradingVolumeUsd: null,
    priceUsd: null,
    marketCapUsd: null,
    liquidityUsd: null,
    holders: null,
    updatedAt: now.toISOString(),
  };
}

export function num(v: unknown): number | null {
  if (v === null || v === undefined) return null;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v === "string") {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

