"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Progressive-enhancement scroll reveal.
 *
 * Elements marked with the `data-reveal` attribute are hidden only while the
 * `.js-reveal` class is present on <html> (added by an inline bootstrap script
 * before paint). With JavaScript disabled the class is never added, so all
 * content remains visible. When IntersectionObserver is unavailable or the user
 * prefers reduced motion, every target is revealed immediately.
 */
export function ScrollReveal() {
  // Re-scan on every client-side navigation: this component lives in the root
  // layout (which persists between routes), so new `data-reveal` targets mounted
  // by the incoming page must be observed or they would stay at opacity 0.
  const pathname = usePathname();

  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (targets.length === 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typeof IntersectionObserver === "undefined" || prefersReduced) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
