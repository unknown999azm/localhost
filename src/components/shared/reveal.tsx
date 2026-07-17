"use client";

import { Children, isValidElement, useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** y | x — direction the element travels in from */
  direction?: "y" | "x";
}

export function Reveal({ children, className, delay = 0, direction = "y" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "reveal transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] motion-reduce:transition-none",
        !visible && direction === "y" && "translate-y-6 opacity-0",
        !visible && direction === "x" && "translate-x-6 opacity-0 rtl:-translate-x-6",
        visible && "translate-y-0 translate-x-0 opacity-100",
        "motion-reduce:translate-y-0 motion-reduce:translate-x-0 motion-reduce:opacity-100",
        className,
      )}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  /** ms between each child's reveal */
  stagger?: number;
  direction?: "y" | "x";
}

export function RevealGroup({ children, className, stagger = 90, direction = "y" }: RevealGroupProps) {
  return (
    <>
      {Children.map(children, (child, index) =>
        isValidElement(child) ? (
          <Reveal key={child.key ?? index} delay={index * stagger} className={className} direction={direction}>
            {child}
          </Reveal>
        ) : (
          child
        ),
      )}
    </>
  );
}
