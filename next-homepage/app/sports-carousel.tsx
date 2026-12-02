"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { ScenePhoto, type Scene } from "./scene-photo";
import { gymResults } from "./site";

const sports = [
  { name: "بدنسازی", text: "تمرین قدرتی و وزنه", image: "strength", position: "42% 54%" },
  { name: "شنا", query: "استخر", text: "استخر و تمرین در آب", image: "swimming", position: "50% 53%" },
  { name: "بوکس", text: "بوکس و ورزش‌های رزمی", image: "boxing", position: "center 37%" },
  { name: "یوگا", text: "تعادل و انعطاف‌پذیری", image: "yoga", position: "50% 48%" },
  { name: "کراس‌فیت", query: "کراس فیت", text: "تمرین قدرتی و استقامتی", image: "crossfit", position: "50% 56%" },
  { name: "پدل", text: "زمین پدل و بازی دونفره", image: "padel", position: "50% 57%" },
] satisfies { name: string; text: string; query?: string; image: Scene; position: string }[];

const initialSport = 1;
const slideInterval = 5000;
const sportCount = sports.length;
const slides = [...sports, ...sports, ...sports];
type MouseDrag = { pointerId: number; startX: number; startScroll: number; moved: boolean };

function nearbySports(index: number) {
  return [(index + sportCount - 1) % sportCount, index, (index + 1) % sportCount];
}

function midpoint(element: Element) {
  const { left, width } = element.getBoundingClientRect();
  return left + width / 2;
}

function centerCard(rail: HTMLDivElement | null, index: number, behavior: ScrollBehavior) {
  const card = rail?.children[index];
  if (rail && card) {
    const offset = midpoint(card) - midpoint(rail);
    rail.scrollTo({ left: rail.scrollLeft + offset, behavior });
  }
}

export function SportsCarousel() {
  const rail = useRef<HTMLDivElement>(null);
  const nearestIndex = useRef(sportCount + initialSport);
  const lastMovement = useRef(0);
  const settleTimer = useRef<number | undefined>(undefined);
  const drag = useRef<MouseDrag | null>(null);
  const didDrag = useRef(false);
  const [activeIndex, setActiveIndex] = useState(initialSport);
  const [revealedSports, setRevealedSports] = useState(() => new Set(nearbySports(initialSport)));

  useLayoutEffect(() => {
    const element = rail.current;
    if (!element) return;
    const recenter = () => centerCard(element, nearestIndex.current, "instant");
    element.style.scrollSnapType = "none";
    recenter();
    element.style.removeProperty("scroll-snap-type");
    const observer = new ResizeObserver(recenter);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;

    function play() {
      if (drag.current) return;
      if (performance.now() - lastMovement.current < slideInterval) return;
      if (element?.matches(":focus-visible") || element?.querySelector(":focus-visible")) return;

      lastMovement.current = performance.now();
      centerCard(element, nearestIndex.current + 1, "smooth");
    }

    function updateTimer() {
      window.clearInterval(timer);
      if (visible && !document.hidden && !reducedMotion.matches) {
        lastMovement.current = performance.now();
        timer = window.setInterval(play, 250);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      updateTimer();
    }, { threshold: 0.5 });
    observer.observe(element);
    document.addEventListener("visibilitychange", updateTimer);
    reducedMotion.addEventListener("change", updateTimer);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateTimer);
      reducedMotion.removeEventListener("change", updateTimer);
      window.clearInterval(timer);
      window.clearTimeout(settleTimer.current);
    };
  }, []);

  function updateActive() {
    const element = rail.current;
    if (!element) return nearestIndex.current;
    lastMovement.current = performance.now();

    const first = midpoint(element.children[0]);
    const stride = first - midpoint(element.children[1]);
    const indexAtCenter = Math.round((first - midpoint(element)) / stride);
    const closestIndex = Math.min(slides.length - 1, Math.max(0, indexAtCenter));

    if (nearestIndex.current !== closestIndex) {
      nearestIndex.current = closestIndex;
      const activeSport = closestIndex % sportCount;
      setActiveIndex(activeSport);
      setRevealedSports((revealed) => {
        const nearby = nearbySports(activeSport);
        return nearby.every((sport) => revealed.has(sport)) ? revealed : new Set([...revealed, ...nearby]);
      });
    }

    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      if (drag.current) return;
      const index = nearestIndex.current;
      const middleIndex = sportCount + index % sportCount;
      if (index === middleIndex) return;

      // Move to the identical slide in the middle copy after the native snap.
      nearestIndex.current = middleIndex;
      centerCard(element, middleIndex, "instant");
    }, 150);
    return closestIndex;
  }

  function showCard(index: number) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    centerCard(rail.current, index, reducedMotion ? "instant" : "smooth");
  }

  function beginDrag(event: PointerEvent<HTMLDivElement>) {
    lastMovement.current = performance.now();
    didDrag.current = false;
    if (event.pointerType === "mouse" && event.button === 0) {
      drag.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startScroll: event.currentTarget.scrollLeft,
        moved: false,
      };
    }
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const session = drag.current;
    if (!session || session.pointerId !== event.pointerId) return;

    const offset = event.clientX - session.startX;
    const element = event.currentTarget;
    if (!session.moved) {
      if (Math.abs(offset) < 6) return;
      session.moved = true;
      didDrag.current = true;
      element.dataset.dragging = "true";
      element.setPointerCapture(event.pointerId);
    }
    element.scrollLeft = session.startScroll - offset;
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const session = drag.current;
    if (!session || session.pointerId !== event.pointerId) return;
    drag.current = null;
    if (session.moved) {
      const index = updateActive();
      delete event.currentTarget.dataset.dragging;
      showCard(index);
    }
  }

  return (
    <div className="sports-carousel">
      <div
        ref={rail}
        className="sports-rail"
        role="group"
        aria-label="رشته‌های ورزشی"
        tabIndex={0}
        onScroll={updateActive}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onPointerLeave={(event) => {
          if (!drag.current?.moved) endDrag(event);
        }}
        onClickCapture={(event) => {
          if (didDrag.current && event.detail > 0) {
            event.preventDefault();
            didDrag.current = false;
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            const step = event.key === "ArrowLeft" ? 1 : -1;
            showCard(nearestIndex.current + step);
          }
        }}
      >
        {slides.map((sport, index) => {
          const isCopy = index < sportCount || index >= sportCount * 2;
          const isActive = index % sportCount === activeIndex;
          return (
            <a
              key={index}
              className="sport"
              data-active={isActive}
              aria-current={!isCopy && isActive ? "true" : undefined}
              aria-hidden={isCopy || undefined}
              tabIndex={isCopy ? -1 : undefined}
              draggable={false}
              href={gymResults(sport.query ?? sport.name)}
              onClick={(event) => {
                if (index === nearestIndex.current || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                showCard(index);
              }}
            >
              <div className="sport-photo">
                {revealedSports.has(index % sportCount) && (
                  <ScenePhoto scene={sport.image} sizes="(max-width: 700px) max(84vw, 420px), (max-width: 1138px) 74vw, 840px" position={sport.position} />
                )}
              </div>
              <span className="sport-content"><strong>{sport.name}</strong><small>{sport.text}</small></span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

