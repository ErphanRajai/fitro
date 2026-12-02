"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { Filters } from "./directory-data";
import styles from "./visit-clock.module.css";

const clockFields = [
  { name: "gx_entry", label: "ورود" },
  { name: "gx_exit", label: "خروج" },
] as const;
const hours = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
const periods = ["AM", "PM"] as const;
const persianNumbers = new Intl.NumberFormat("fa-IR");

type ClockField = (typeof clockFields)[number];
type Period = (typeof periods)[number];
export type VisitTimes = Pick<Filters, ClockField["name"]>;

export function VisitClocks({ initialTimes }: { initialTimes: VisitTimes }) {
  const id = useId();
  const [times, setTimes] = useState(initialTimes);
  const [clock, setClock] = useState<{ field: ClockField; open: boolean } | null>(null);
  const [period, setPeriod] = useState<Period>("AM");
  const [tabHour, setTabHour] = useState(12);
  const [animate, setAnimate] = useState(true);
  const fieldset = useRef<HTMLFieldSetElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const keyboardFocus = useRef<HTMLButtonElement>(null);
  const activeTrigger = useRef<HTMLButtonElement>(null);
  const openClock = clock?.open ? clock.field : null;
  const activeTime = clock ? times[clock.field.name] : "";
  const activeHour = activeTime ? Number(activeTime.slice(0, 2)) % 12 || 12 : null;

  useEffect(() => {
    if (openClock && !animate) keyboardFocus.current?.focus();
  }, [openClock, animate]);

  useEffect(() => {
    if (!openClock) return;
    function dismissOnOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !fieldset.current?.contains(event.target)) closeClock();
    }
    document.addEventListener("pointerdown", dismissOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", dismissOnOutsidePointer);
  }, [openClock]);

  function closeClock() {
    setClock((current) => current?.open ? { ...current, open: false } : current);
  }

  function save(hour: number, half: Period, minutes = "00") {
    if (!openClock) return;
    const hour24 = (hour % 12) + (half === "PM" ? 12 : 0);
    setTimes({ ...times, [openClock.name]: `${String(hour24).padStart(2, "0")}:${minutes}` });
  }

  function navigateHours(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const next = hours[(index + step + hours.length) % hours.length];
    setTabHour(next);
    dial.current?.querySelector<HTMLButtonElement>(`[data-hour="${next}"]`)?.focus();
  }

  return (
    <fieldset ref={fieldset} className={styles.times}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeClock();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !openClock) return;
        event.preventDefault();
        event.stopPropagation();
        setAnimate(false);
        closeClock();
        activeTrigger.current?.focus();
      }}>
      <legend className={styles.legend}>زمان دلخواه تمرین</legend>
      <div className={styles.picker}>
        <div className={styles.triggers}>
          {clockFields.map((field) => {
            const value = times[field.name];
            const hour24 = Number(value.slice(0, 2));
            const label = value
              ? `${persianNumbers.format(hour24 % 12 || 12)}:${value.slice(3).replace(/\d/g, (digit) => persianNumbers.format(Number(digit)))} ${hour24 >= 12 ? "PM" : "AM"}`
              : "";
            return (
              <div key={field.name}>
                <input type="hidden" name={field.name} value={value} />
                <button type="button" className={styles.trigger} aria-expanded={openClock?.name === field.name}
                  aria-controls={`${id}-dial`} onClick={(event) => {
                    setAnimate(event.detail > 0);
                    if (openClock?.name === field.name) {
                      closeClock();
                      return;
                    }
                    activeTrigger.current = event.currentTarget;
                    setClock({ field, open: true });
                    setPeriod(hour24 >= 12 ? "PM" : "AM");
                    setTabHour(value ? hour24 % 12 || 12 : 12);
                  }}>
                  {field.label}
                  {label && <bdi className={styles.selectedTime}>{label}</bdi>}
                </button>
              </div>
            );
          })}
        </div>
        <div ref={dial} id={`${id}-dial`} role="group" aria-label={`ساعت ${clock?.field.label ?? ""}`}
          className={styles.dial} data-open={Boolean(openClock)} data-motion={animate ? "on" : "off"}
          data-from={clock?.field.name} inert={!openClock}>
          {activeHour !== null && <span className={styles.hand} aria-hidden="true" style={{ rotate: `${activeHour * 30}deg` }} />}
          <div className={styles.hours} role="group" aria-label="ساعت">
            {hours.map((hour, index) => {
              const angle = index * Math.PI / 6;
              return (
                <button key={hour} type="button" className={styles.hour} data-hour={hour}
                  ref={hour === tabHour ? keyboardFocus : undefined}
                  style={{ left: `${50 + 38 * Math.sin(angle)}%`, top: `${50 - 38 * Math.cos(angle)}%` }}
                  aria-pressed={hour === activeHour} tabIndex={hour === tabHour ? 0 : -1}
                  onKeyDown={(event) => navigateHours(event, index)}
                  onClick={() => {
                    setTabHour(hour);
                    if (openClock && hour === activeHour) {
                      setTimes({ ...times, [openClock.name]: "" });
                    } else {
                      save(hour, period);
                    }
                  }}>
                  {persianNumbers.format(hour)}
                </button>
              );
            })}
          </div>
          <div className={styles.periods} role="group" aria-label="قبل یا بعد از ظهر" dir="ltr">
            {periods.map((half) => (
              <button key={half} type="button" aria-pressed={period === half} onClick={() => {
                setPeriod(half);
                if (activeHour !== null) save(activeHour, half, activeTime.slice(3));
              }}>{half}</button>
            ))}
          </div>
        </div>
      </div>
    </fieldset>
  );
}
