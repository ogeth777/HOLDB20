"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import AnimatedNumber from "@/components/AnimatedNumber";
import { clamp, formatUsd } from "@/lib/format";

const GOAL = 1_000_000;

type Props = {
  tradingVolumeUsd: number | null;
};

export default function VolumeProgress({ tradingVolumeUsd }: Props) {
  const volume = tradingVolumeUsd ?? 0;
  const progress = clamp(volume / GOAL, 0, 1);
  const progressPct = progress * 100;
  const remaining = Math.max(0, GOAL - volume);

  const milestones = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const n = (i + 1) * 100_000;
        const label = n === 1_000_000 ? "$1M" : `$${n / 1000}K`;
        const pct = (i + 1) * 10;
        return { n, label, pct };
      }),
    [],
  );

  return (
    <section className="mt-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-[28px] border border-panel-border bg-panel px-5 py-7 backdrop-blur-xl sm:px-8 sm:py-10">
          <div className="flex flex-col gap-2">
            <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
              $1,000,000 Trading Volume
            </div>
            <div className="text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">
              Community Progress
            </div>
          </div>

          <div className="mt-8">
            <div className="no-scrollbar overflow-x-auto">
              <div className="relative min-w-[900px] pb-10 lg:min-w-0">
                <div className="relative h-20 rounded-[22px] border border-panel-border bg-panel-strong shadow-[0_0_0_1px_rgba(0,82,255,0.08),0_30px_120px_rgba(0,82,255,0.14)]">
                  <div className="absolute inset-0 rounded-[22px] bg-[radial-gradient(1100px_100px_at_0%_50%,rgba(0,82,255,0.18),transparent_70%)]" />
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-[22px] bg-[linear-gradient(90deg,rgba(0,82,255,0.95),rgba(43,121,255,0.9),rgba(255,255,255,0.08))]"
                    style={{ width: `${Math.max(0.3, progress * 100)}%` }}
                    animate={{ width: `${Math.max(0.3, progress * 100)}%` }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="absolute inset-0 rounded-[22px] opacity-70 blur-xl bg-[radial-gradient(400px_90px_at_30%_50%,rgba(255,255,255,0.16),transparent_72%)]" />
                  </motion.div>

                  <div className="absolute inset-0 rounded-[22px] [mask-image:linear-gradient(to_right,black_20%,transparent_88%)]">
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)] opacity-0 animate-[drift_6s_ease-in-out_infinite]" />
                  </div>
                  <div className="absolute inset-x-0 top-[18px] grid grid-cols-10 px-7 sm:px-10">
                    {milestones.map((m) => {
                      const reached = progressPct >= m.pct - 0.001;
                      return (
                        <div key={m.n} className="flex flex-col items-center text-center">
                      <div
                        className={[
                          "h-3 w-3 rounded-full border",
                          reached
                            ? "border-[rgba(255,255,255,0.55)] bg-[rgba(234,240,255,0.95)] shadow-[0_0_0_1px_rgba(0,82,255,0.25),0_0_26px_rgba(0,82,255,0.35)]"
                            : "border-panel-border bg-[rgba(255,255,255,0.08)]",
                        ].join(" ")}
                      />
                      <div className="mt-4 text-center">
                        <div className="text-[11px] font-semibold tracking-[-0.01em] text-fg">
                          {m.label}
                        </div>
                        <div className="mt-0.5 text-[10px] font-medium tracking-[0.14em] uppercase text-muted">
                          {m.pct}%
                        </div>
                      </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-panel-border bg-panel px-5 py-4 backdrop-blur-xl">
                <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
                  Current Trading Volume
                </div>
                <div className="mt-2 text-[26px] font-semibold tracking-[-0.03em] text-fg">
                  <AnimatedNumber
                    value={tradingVolumeUsd}
                    format={(v) => formatUsd(v)}
                    placeholder="$0"
                  />
                </div>
              </div>
              <div className="rounded-2xl border border-panel-border bg-panel px-5 py-4 backdrop-blur-xl">
                <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
                  Current Progress %
                </div>
                <div className="mt-2 text-[26px] font-semibold tracking-[-0.03em] text-fg">
                  <AnimatedNumber
                    value={tradingVolumeUsd === null ? null : progressPct}
                    format={(v) =>
                      `${new Intl.NumberFormat("en-US", {
                        maximumFractionDigits: 1,
                      }).format(v)}%`
                    }
                    placeholder="0%"
                  />
                </div>
              </div>
              <div className="rounded-2xl border border-panel-border bg-panel px-5 py-4 backdrop-blur-xl">
                <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
                  Remaining Volume to Goal
                </div>
                <div className="mt-2 text-[26px] font-semibold tracking-[-0.03em] text-fg">
                  <AnimatedNumber
                    value={tradingVolumeUsd === null ? null : remaining}
                    format={(v) => formatUsd(v)}
                    placeholder={formatUsd(GOAL)}
                  />
                </div>
              </div>
            </div>

            {progress >= 1 ? (
              <motion.div
                className="mt-8 rounded-2xl border border-panel-border bg-[linear-gradient(180deg,rgba(0,82,255,0.20),rgba(255,255,255,0.06))] px-6 py-6 backdrop-blur-xl"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-lg font-semibold tracking-[-0.02em] text-fg">
                  🎉 Community Goal Completed!
                </div>
                <div className="mt-1 text-sm text-muted">Community Reward Unlocked</div>
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
