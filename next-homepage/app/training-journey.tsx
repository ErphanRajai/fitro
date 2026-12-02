"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function TrainingJourney({ children }: { children: ReactNode }) {
  const journey = useRef<HTMLDivElement>(null);
  const walker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const panel = journey.current;
    const marker = walker.current;
    if (!panel || !marker) return;
    const stops = Array.from(panel.querySelectorAll<HTMLElement>(".training-step-stop"));
    if (stops.length < 2) return;

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const compact = matchMedia("(max-width: 700px)");
    let current = 0;
    let destination = 0;
    let motion: Animation | undefined;

    function point(stop: HTMLElement) {
      const bounds = stop.getBoundingClientRect();
      const panelBounds = panel!.getBoundingClientRect();
      const x = bounds.left - panelBounds.left + bounds.width / 2;
      const y = bounds.top - panelBounds.top;
      return `translate(${x}px, ${y}px)`;
    }

    function settle() {
      marker!.style.transform = point(stops[current]);
      marker!.dataset.ready = "true";
    }

    function walk() {
      if (motion || current >= destination || reducedMotion.matches) return;
      const next = current + 1;
      marker!.dataset.walking = "true";
      motion = marker!.animate([
        { transform: point(stops[current]) }, { transform: point(stops[next]) },
      ], { duration: compact.matches ? 1650 : 2100, easing: "ease-in-out" });
      motion.onfinish = () => {
        current = next;
        motion = undefined;
        delete marker!.dataset.walking;
        settle();
        walk();
      };
    }

    const resize = new ResizeObserver(settle);
    resize.observe(panel);
    settle();

    const view = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const index = stops.indexOf(entry.target as HTMLElement);
        destination = Math.max(destination, compact.matches ? index : stops.length - 1);
        view.unobserve(entry.target);
      }
      walk();
    }, { threshold: .65 });
    for (const stop of stops) view.observe(stop);

    function respectMotionPreference() {
      if (reducedMotion.matches) {
        motion?.cancel();
        motion = undefined;
        delete marker!.dataset.walking;
        settle();
      } else {
        walk();
      }
    }
    reducedMotion.addEventListener("change", respectMotionPreference);

    return () => {
      resize.disconnect();
      view.disconnect();
      reducedMotion.removeEventListener("change", respectMotionPreference);
      motion?.cancel();
      delete marker.dataset.walking;
    };
  }, []);

  return (
    <div className="training-journey glass-surface" ref={journey}>
      {children}
      <span className="training-walker" ref={walker} aria-hidden="true"><span /></span>
    </div>
  );
}
