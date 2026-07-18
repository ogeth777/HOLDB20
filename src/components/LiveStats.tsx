"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import AnimatedNumber from "@/components/AnimatedNumber";
import { formatNumber, formatUsd } from "@/lib/format";
import type { LiveStats } from "@/lib/stats";

type Props = {
  onStats?: (stats: LiveStats) => void;
};

function formatIsoToTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(d);
}

export default function LiveStats({ onStats }: Props) {
  const [stats, setStats] = useState<LiveStats | null>(null);
  const lastUpdated = stats?.updatedAt ? formatIsoToTime(stats.updatedAt) : "—";

  useEffect(() => {
    let alive = true;

    const load = async () => {
      try {
        const res = await fetch("/api/stats", { cache: "no-store" });
        const json = (await res.json()) as LiveStats;
        if (!alive) return;
        setStats(json);
        onStats?.(json);
      } catch {
        if (!alive) return;
        setStats(null);
      }
    };

    void load();
    const id = window.setInterval(load, 20000);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, [onStats]);

  const card = (label: string, value: ReactNode) => (
    <div className="rounded-2xl border border-panel-border bg-panel px-5 py-4 backdrop-blur-xl">
      <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
        {label}
      </div>
      <div className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-fg">
        {value}
      </div>
    </div>
  );

  return (
    <section className="mt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-fg">
              Live Stats
            </h2>
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {card(
            "Trading Volume",
            <AnimatedNumber
              value={stats?.tradingVolumeUsd ?? null}
              format={(v) => formatUsd(v)}
            />,
          )}
          {card(
            "Price",
            <AnimatedNumber
              value={stats?.priceUsd ?? null}
              format={(v) =>
                new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 6,
                }).format(v)
              }
              duration={0.8}
            />,
          )}
          {card(
            "Market Cap",
            <AnimatedNumber
              value={stats?.marketCapUsd ?? null}
              format={(v) => formatUsd(v)}
            />,
          )}
          {card(
            "Liquidity",
            <AnimatedNumber
              value={stats?.liquidityUsd ?? null}
              format={(v) => formatUsd(v)}
            />,
          )}
          {card(
            "Total Holders",
            <AnimatedNumber
              value={stats?.holders ?? null}
              format={(v) => formatNumber(v, { compact: true })}
            />,
          )}
          {card("Last Updated", <span className="font-mono text-[18px]">{lastUpdated}</span>)}
        </div>
      </div>
    </section>
  );
}
