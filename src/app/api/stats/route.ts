import { emptyStats, num, type LiveStats } from "@/lib/stats";

type DexPair = {
  liquidity?: { usd?: number | string };
  volume?: { h24?: number | string };
  priceUsd?: number | string;
  marketCap?: number | string;
  fdv?: number | string;
};

type DexResponse = {
  pairs?: DexPair[];
};

function pickBestPair(pairs: DexPair[]): DexPair | null {
  if (!Array.isArray(pairs) || pairs.length === 0) return null;
  let best = pairs[0];
  let bestScore = num(best?.liquidity?.usd) ?? 0;
  for (const p of pairs) {
    const score = num(p?.liquidity?.usd) ?? 0;
    if (score > bestScore) {
      best = p;
      bestScore = score;
    }
  }
  return best ?? null;
}

async function fromDexscreener(token: string): Promise<LiveStats> {
  const res = await fetch(
    `https://api.dexscreener.com/latest/dex/tokens/${encodeURIComponent(token)}`,
    { cache: "no-store" },
  );

  if (!res.ok) return emptyStats();

  const json = (await res.json()) as DexResponse;
  const pair = pickBestPair(json.pairs ?? []);
  if (!pair) return emptyStats();

  const tradingVolumeUsd = num(pair?.volume?.h24);
  const priceUsd = num(pair?.priceUsd);
  const liquidityUsd = num(pair?.liquidity?.usd);
  const marketCapUsd = num(pair?.marketCap) ?? num(pair?.fdv);

  return {
    tradingVolumeUsd,
    priceUsd,
    marketCapUsd,
    liquidityUsd,
    holders: null,
    updatedAt: new Date().toISOString(),
  };
}

async function fromCustom(url: string): Promise<LiveStats> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return emptyStats();
  const json = (await res.json()) as Record<string, unknown>;
  return {
    tradingVolumeUsd: num(json.tradingVolumeUsd ?? json.volumeUsd ?? json.volume),
    priceUsd: num(json.priceUsd ?? json.price),
    marketCapUsd: num(json.marketCapUsd ?? json.mcap ?? json.marketCap),
    liquidityUsd: num(json.liquidityUsd ?? json.liquidity),
    holders: num(json.holders ?? json.totalHolders),
    updatedAt: new Date().toISOString(),
  };
}

export async function GET() {
  const custom = process.env.HOLDB20_STATS_URL;
  const token = process.env.HOLDB20_TOKEN_ADDRESS;

  try {
    const data = custom
      ? await fromCustom(custom)
      : token
        ? await fromDexscreener(token)
        : emptyStats();

    return Response.json(data, {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch {
    return Response.json(emptyStats(), {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  }
}
