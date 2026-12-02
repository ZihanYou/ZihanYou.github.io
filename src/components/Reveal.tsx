"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

type Phase = "idle" | "wait" | "in";

export function Reveal({
  children,
  variant = "block",
}: {
  children: ReactNode;
  variant?: "block" | "children";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const visible = el.getBoundingClientRect().top < window.innerHeight * 0.92;
    if (reduce || visible) {
      setPhase("in");
      return;
    }
    setPhase("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("in");
        observer.disconnect();
      },
      { threshold: 0.16 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal reveal-${variant} is-${phase}`}>
      {children}
    </div>
  );
}
