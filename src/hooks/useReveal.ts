"use client";

import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    document.documentElement.setAttribute("data-reveal-ready", "true");
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => obs.observe(el));
    return () => {
      obs.disconnect();
      document.documentElement.removeAttribute("data-reveal-ready");
    };
  }, []);
}
