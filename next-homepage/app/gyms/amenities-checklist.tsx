"use client";

import { ChevronDown, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { normalize, readAmenities } from "./directory-data";
import styles from "./amenities-checklist.module.css";

const amenities = [
  "پارکینگ", "رختکن", "کمد", "دوش", "استخر", "سونا", "جکوزی", "بوفه", "مربی خصوصی",
  "کلاس گروهی", "ماساژ", "فیزیوتراپی", "حوله", "آب‌سردکن", "وای‌فای",
];

const label = "امکانات و خدمات";

export function AmenitiesChecklist({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const id = useId();
  const field = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const selected = readAmenities(value);
  const options = amenities.filter((option) => normalize(option).includes(normalize(query)));

  useEffect(() => {
    if (!open) return;
    function closeOnOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !field.current?.contains(event.target)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [open]);

  function toggle(option: string) {
    const checked = selected.some((item) => normalize(item) === normalize(option));
    const next = checked ? selected.filter((item) => normalize(item) !== normalize(option)) : [...selected, option];
    onChange(next.join("،"));
  }

  return (
    <div className={styles.field} ref={field} onBlur={(event) => {
      const nextFocus = event.relatedTarget;
      if (nextFocus && nextFocus !== event.currentTarget.closest("dialog") && !event.currentTarget.contains(nextFocus)) {
        setOpen(false);
        setQuery("");
      }
    }} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        search.current?.focus();
      }
    }}>
      <label htmlFor={id}>{label}</label>
      <input type="hidden" name="gx_amenity" value={value} />
      <div className={styles.control}>
        <input id={id} ref={search} data-amenities-search type="text" autoComplete="off" value={query}
          placeholder="جست‌وجو" onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }} onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              if (open) list.current?.querySelector<HTMLInputElement>("input")?.focus();
              else setOpen(true);
            } else if (event.key === "Enter" && open) {
              event.preventDefault();
              if (options.length === 1) toggle(options[0]);
            }
          }} />
        <button type="button" className={styles.toggle} aria-label="فهرست امکانات و خدمات" aria-expanded={open}
          aria-controls={`${id}-options`} onClick={() => {
            setQuery("");
            setOpen(!open);
          }}><ChevronDown size={16} aria-hidden="true" /></button>
        <div className={styles.options} ref={list} id={`${id}-options`} role="group" aria-label={label} hidden={!open}>
          {options.map((option) => (
            <label className={styles.option} key={option}>
              <input type="checkbox" checked={selected.some((item) => normalize(item) === normalize(option))}
                onChange={() => toggle(option)} />
              <span>{option}</span>
            </label>
          ))}
          {!options.length && <p role="status">گزینه‌ای پیدا نشد.</p>}
        </div>
      </div>
      {selected.length > 0 && <ul className={styles.selections} aria-label="امکانات و خدمات انتخاب‌شده">
        {selected.map((option) => (
          <li key={option}>
            <button type="button" aria-label={`حذف ${option}`} onClick={() => {
              search.current?.focus();
              toggle(option);
            }}><span>{option}</span><X size={14} aria-hidden="true" /></button>
          </li>
        ))}
      </ul>}
    </div>
  );
}
