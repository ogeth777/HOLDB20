"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function isFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(pointer: fine)")?.matches ?? false;
}

export default function ProCursor() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const s = useMotionValue(1);

  const sx = useSpring(x, { damping: 26, stiffness: 520, mass: 0.25 });
  const sy = useSpring(y, { damping: 26, stiffness: 520, mass: 0.25 });
  const ss = useSpring(s, { damping: 24, stiffness: 420, mass: 0.28 });

  const hovering = useRef(false);

  useEffect(() => {
    setEnabled(isFinePointer());
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add("cursor-none");
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!active) setActive(true);
    };

    const setHover = (next: boolean) => {
      if (hovering.current === next) return;
      hovering.current = next;
      s.set(next ? 1.75 : 1);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return setHover(false);
      const hit = target.closest(
        "a,button,[role='button'],input,select,textarea,[data-cursor='hover']",
      );
      setHover(Boolean(hit));
    };

    const onDown = () => s.set(hovering.current ? 1.5 : 0.9);
    const onUp = () => s.set(hovering.current ? 1.75 : 1);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      document.body.classList.remove("cursor-none");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [active, enabled, s, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-50"
      style={{
        translateX: sx,
        translateY: sy,
        opacity: active ? 1 : 0,
      }}
    >
      <motion.div
        className="relative"
        style={{
          translateX: "-50%",
          translateY: "-50%",
          scale: ss,
        }}
      >
        <div className="absolute inset-0 -z-10 h-9 w-9 rounded-full bg-glow blur-lg opacity-70" />
        <div className="h-3 w-3 rounded-full bg-[rgba(234,240,255,0.92)] shadow-[0_0_0_1px_rgba(0,82,255,0.35),0_0_28px_rgba(0,82,255,0.35)]" />
      </motion.div>
    </motion.div>
  );
}
