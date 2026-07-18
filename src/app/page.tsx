"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import VolumeProgress from "@/components/VolumeProgress";
import type { LiveStats as LiveStatsType } from "@/lib/stats";

export default function Home() {
  const [stats, setStats] = useState<LiveStatsType | null>(null);

  useEffect(() => {
    let alive = true;

    const load = async () => {
      try {
        const res = await fetch("/api/stats", { cache: "no-store" });
        const json = (await res.json()) as LiveStatsType;
        if (!alive) return;
        setStats(json);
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
  }, []);

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-20">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl border border-panel-border bg-panel backdrop-blur-xl shadow-[0_0_0_1px_rgba(0,82,255,0.12),0_18px_90px_rgba(0,82,255,0.12)]" />
              <div className="text-sm font-semibold tracking-[0.08em] uppercase text-fg">
                HOLDB20
              </div>
            </div>
            <a
              data-cursor="hover"
              href="https://x.com/OG_Cryptooo"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-panel-border bg-panel px-4 py-2 text-xs font-medium tracking-[0.16em] uppercase text-muted backdrop-blur-xl transition-colors hover:text-fg"
            >
              X
            </a>
          </div>

          <div className="mt-12 sm:mt-16">
            <div className="max-w-3xl">
              <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
                Community Project
              </div>
              <h1 className="mt-4 text-balance text-[42px] font-semibold leading-[1.06] tracking-[-0.05em] text-fg sm:text-[58px]">
                Hold Together.
                <br />
                <span className="bg-[linear-gradient(90deg,#EAF0FF,rgba(0,82,255,0.95),rgba(43,121,255,0.9))] bg-clip-text text-transparent">
                  Unlock Together.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg">
                Help the community reach the final trading volume goal to unlock the
                Community Reward.
              </p>
            </div>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <VolumeProgress tradingVolumeUsd={stats?.tradingVolumeUsd ?? null} />
        </motion.div>

        <section className="mt-14">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[28px] border border-panel-border bg-panel px-6 py-7 backdrop-blur-xl sm:px-8 sm:py-9">
                <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
                  Reward Eligibility
                </div>
                <div className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-fg">
                  Hold at least $3 worth of HOLDB20
                </div>
                <div className="mt-3 text-sm leading-7 text-muted">
                  To qualify for the Community Reward, simply hold at least{" "}
                  <span className="font-semibold text-fg">$3 worth of HOLDB20</span>.
                  <div className="mt-2">No wallet connection is required.</div>
                </div>
              </div>

              <div className="rounded-[28px] border border-panel-border bg-panel px-6 py-7 backdrop-blur-xl sm:px-8 sm:py-9">
                <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-muted">
                  How It Works
                </div>
                <ol className="mt-5 space-y-4">
                  {[
                    "Buy HOLDB20.",
                    "Hold at least $3 worth of HOLDB20.",
                    "Help the community reach $1,000,000 trading volume.",
                    "Once the community reaches 100%, the Community Reward is unlocked.",
                    "Eligible holders can participate in the reward distribution.",
                  ].map((step, idx) => (
                    <li key={idx} className="flex gap-4">
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-panel-border bg-panel-strong text-xs font-semibold text-fg">
                        {idx + 1}
                      </div>
                      <div className="text-sm leading-7 text-muted">{step}</div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-16 border-t border-panel-border/70 pt-10">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-2 text-sm text-muted">
              <div className="font-semibold text-fg">HOLDB20</div>
              <div>Community Project</div>
              <div>All statistics update automatically.</div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
