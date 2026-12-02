"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function FadeIn({ children, delay = 0, className }: FadeInProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReduced || mediaQuery.matches) {
      setHidden(false);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const isBelowFold = node.getBoundingClientRect().top > window.innerHeight;
    if (!isBelowFold) {
      setHidden(false);
      return;
    }

    setHidden(true);

    const revealIfReached = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.95) {
        setHidden(false);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting || revealIfReached()) {
          setHidden(false);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(node);

    const onScroll = () => {
      if (revealIfReached()) {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [prefersReduced]);

  return (
    <m.div
      ref={ref}
      initial={false}
      animate={hidden ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </m.div>
  );
}
