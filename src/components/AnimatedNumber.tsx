"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { animate } from "framer-motion";

type Props = {
  value: number | null;
  format: (n: number) => string;
  className?: string;
  duration?: number;
  placeholder?: string;
};

export default function AnimatedNumber({
  value,
  format,
  className,
  duration = 0.9,
  placeholder = "—",
}: Props) {
  const [display, setDisplay] = useState<string>(placeholder);
  const prev = useRef<number | null>(null);

  const initial = useMemo(() => {
    if (value === null) return null;
    if (!Number.isFinite(value)) return null;
    return value;
  }, [value]);

  useEffect(() => {
    if (initial === null) return;

    const from = prev.current ?? initial;
    prev.current = initial;

    const controls = animate(from, initial, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(v) {
        setDisplay(format(v));
      },
    });

    return () => controls.stop();
  }, [duration, format, initial]);

  return (
    <span
      className={className}
      aria-label={value === null ? placeholder : value !== null ? format(value) : placeholder}
    >
      {initial === null ? placeholder : display}
    </span>
  );
}
