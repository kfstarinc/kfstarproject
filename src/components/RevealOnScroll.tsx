"use client";

import { useEffect, useRef, useState } from "react";

type RevealVariant = "up" | "left" | "right" | "zoom";

const VARIANT_HIDDEN: Record<RevealVariant, string> = {
  up: "translate-y-6 opacity-0",
  left: "-translate-x-7 opacity-0",
  right: "translate-x-7 opacity-0",
  zoom: "scale-95 opacity-0",
};

const VARIANT_VISIBLE = "translate-y-0 translate-x-0 scale-100 opacity-100";

export function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? VARIANT_VISIBLE : VARIANT_HIDDEN[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
