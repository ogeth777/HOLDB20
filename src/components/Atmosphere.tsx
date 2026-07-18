"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

type Particle = {
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
};

function seeded(n: number) {
  let t = n + 0x6d2b79f5;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export default function Atmosphere() {
  const particles = useMemo<Particle[]>(() => {
    const count = 42;
    return Array.from({ length: count }, (_, i) => {
      const a = seeded(i * 13 + 1);
      const b = seeded(i * 17 + 7);
      const c = seeded(i * 23 + 11);
      const d = seeded(i * 29 + 19);
      const e = seeded(i * 31 + 29);
      const size = Math.round(2 + c * 4);
      const duration = 4.8 + d * 6.2;
      const delay = e * 2.4;
      return {
        left: `${Math.round(a * 1000) / 10}%`,
        top: `${Math.round(b * 1000) / 10}%`,
        size,
        delay,
        duration,
        opacity: 0.14 + c * 0.22,
      };
    });
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_14%_10%,rgba(0,82,255,0.18),transparent_60%),radial-gradient(900px_500px_at_92%_22%,rgba(43,121,255,0.12),transparent_55%),radial-gradient(900px_700px_at_50%_110%,rgba(255,255,255,0.06),transparent_55%)]" />
      <motion.div
        aria-hidden
        className="absolute -left-44 top-[-220px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(0,82,255,0.65),rgba(0,82,255,0.08)_55%,transparent_72%)] blur-3xl"
        animate={{ y: [0, -18, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -right-56 top-[8%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(43,121,255,0.55),rgba(43,121,255,0.06)_55%,transparent_74%)] blur-3xl"
        animate={{ y: [0, 16, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute left-[18%] top-[62%] h-[520px] w-[780px] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.09),transparent)] blur-3xl"
        animate={{ x: [0, 28, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 opacity-[0.55] [mask-image:radial-gradient(circle_at_center,black_60%,transparent_92%)]">
        {particles.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[rgba(255,255,255,0.65)] blur-[0.6px]"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animation: `particle ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(0,82,255,0.16),transparent_45%),radial-gradient(circle_at_100%_30%,rgba(0,82,255,0.12),transparent_52%),linear-gradient(to_bottom,rgba(5,7,11,0.5),rgba(5,7,11,0.95))]" />
    </div>
  );
}

