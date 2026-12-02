"use client";

import { ArrowDownUp, ChevronDown, Dumbbell, Grid2X2, MapPin, Search, SlidersHorizontal, UsersRound, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { admissions, defaults, gymFilterFields, readFilters, sorts, sports, type Filters } from "./directory-data";
import { GymFilterFields } from "./gym-filter-fields";
import type { VisitTimes } from "./visit-clock";

const fields = [
  { name: "gx_city", label: "شهر", Icon: MapPin },
  { name: "gx_sport", label: "رشته", Icon: Dumbbell, values: sports },
  { name: "gx_amenity", label: "امکانات و خدمات", Icon: Grid2X2 },
  { name: "gx_gender", label: "جنسیت", Icon: UsersRound, values: admissions },
  { name: "gx_sort", label: "مرتب‌سازی", Icon: ArrowDownUp, values: sorts },
] as const;

export function DirectorySearch({ filters, onChange }: {
  filters: Filters;
  onChange: (filters: Filters) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogForm = useRef<HTMLFormElement>(null);
  const [cityDraft, setCityDraft] = useState("");
  const [amenityDraft, setAmenityDraft] = useState("");
  const [initialVisitTimes, setInitialVisitTimes] = useState<VisitTimes | null>(null);
  const count = gymFilterFields.filter((name) => filters[name] !== defaults[name]).length;

  function openFilters(field: (typeof fields)[number]["name"] = "gx_city") {
    const form = dialogForm.current;
    if (!form || !dialog.current) return;
    setCityDraft(filters.gx_city);
    setAmenityDraft(filters.gx_amenity);
    setInitialVisitTimes({ gx_entry: filters.gx_entry, gx_exit: filters.gx_exit });
    for (const name of gymFilterFields) {
      if (name === "gx_city" || name === "gx_amenity" || name === "gx_entry" || name === "gx_exit") continue;
      const control = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement;
      control.value = filters[name];
    }
    dialog.current.showModal();
    const target = field === "gx_amenity"
      ? form.querySelector<HTMLInputElement>("[data-amenities-search]")
      : form.elements.namedItem(field) as HTMLElement;
    target?.focus();
  }

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => params.set(key, String(value)));
    params.set("gx_q", input.current?.value ?? filters.gx_q);
    params.set("gx_box", filters.gx_box);
    onChange(readFilters(params));
    dialog.current?.close();
  }

  return (
    <div className="finder directory-finder">
      <form
        action="/gyms"
        method="get"
        role="search"
        aria-label="جست‌وجوی باشگاه"
        className="search-bar glass-surface"
        onSubmit={(event) => {
          event.preventDefault();
          onChange({ ...filters, gx_q: input.current?.value.trim() ?? "" });
        }}
      >
        <Search className="search-icon" size={21} aria-hidden="true" />
        <input key={filters.gx_q} ref={input} name="gx_q" type="search" autoComplete="off" maxLength={100}
          defaultValue={filters.gx_q} aria-label="نام، محله، امکانات یا رشته"
          placeholder="نام باشگاه، محله یا رشته" />
        <button type="button" className="search-filter" aria-label="فیلترها" aria-haspopup="dialog"
          aria-controls="directory-filters" onClick={() => openFilters()}>
          <SlidersHorizontal size={20} aria-hidden="true" />
          {count > 0 && <span className="filter-dot" />}
        </button>
        <button className="search-submit" type="submit" aria-label="جست‌وجو">
          <span>جست‌وجو</span><Search className="mobile-search-icon" size={19} aria-hidden="true" />
        </button>
      </form>
      <div className="filter-list" aria-label="فیلترهای جست‌وجو">
        {fields.map((field) => {
          const { name, label, Icon } = field;
          const active = filters[name] !== defaults[name];
          const labels: Record<string, string> = "values" in field ? field.values : {};
          return (
            <button key={name} type="button" className="filter-chip glass-surface" data-active={active}
              aria-haspopup="dialog" aria-controls="directory-filters" onClick={() => openFilters(name)}>
              <Icon size={16} aria-hidden="true" />
              <span>{active ? labels[filters[name]] ?? filters[name] : label}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <dialog ref={dialog} id="directory-filters" className="filter-dialog gym-filter-dialog glass-surface"
        aria-labelledby="directory-filter-title" onClose={(event) => {
          if (!event.currentTarget.open) setInitialVisitTimes(null);
        }} onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="dialog-inner">
          <div className="dialog-heading">
            <h2 id="directory-filter-title">فیلترهای جست‌وجو</h2>
            <button type="button" className="icon-button" aria-label="بستن" onClick={() => dialog.current?.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <form ref={dialogForm} onSubmit={applyFilters}>
            <GymFilterFields city={cityDraft} onCityChange={setCityDraft}
              amenities={amenityDraft} onAmenitiesChange={setAmenityDraft} initialVisitTimes={initialVisitTimes} />
            <div className="dialog-actions">
              <button className="primary-link" type="submit">اعمال فیلترها</button>
              <button className="plain-button" type="button" onClick={() => {
                onChange({ ...defaults, gx_q: input.current?.value ?? filters.gx_q });
                dialog.current?.close();
              }}>پاک کردن فیلترها</button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}
