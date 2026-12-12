"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll-linked fade-in.
 *
 * Deliberately fails open: the element renders visible, and JS has to *arm* it
 * before it can ever be hidden. If IntersectionObserver is missing, blocked, or
 * throws, the content simply stays on the page.
 *
 * Anything already in the viewport at hydration is armed and released in the
 * same layout effect, so there is no flash of hidden content above the fold.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    const alreadyVisible =
      rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (alreadyVisible) {
      // Armed *and* shown before paint: final state, nothing to animate.
      setArmed(true);
      setShown(true);
      return;
    }

    setArmed(true);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Component = Tag as "div";
  return (
    <Component
      // The ref type widens across the allowed tags; they are all HTMLElements.
      ref={ref as React.Ref<HTMLDivElement>}
      className={`v2-reveal ${armed ? "is-armed" : ""} ${
        shown ? "is-in" : ""
      } ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Component>
  );
}
