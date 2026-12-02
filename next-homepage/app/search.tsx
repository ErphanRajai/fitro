"use client";

import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { defaults, gymFilterFields, readFilters } from "./gyms/directory-data";
import { GymFilterFields } from "./gyms/gym-filter-fields";
import type { VisitTimes } from "./gyms/visit-clock";
import { gyms } from "./site";

export function GymSearch() {
  const [filters, setFilters] = useState(defaults);
  const [cityDraft, setCityDraft] = useState("");
  const [amenityDraft, setAmenityDraft] = useState("");
  const [initialVisitTimes, setInitialVisitTimes] = useState<VisitTimes | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const filterForm = useRef<HTMLFormElement>(null);
  const activeFields = gymFilterFields.filter((name) => filters[name] !== defaults[name]);
  const selectedCount = activeFields.length;
  const filterCount = selectedCount.toLocaleString("fa-IR");

  function openFilters() {
    const form = filterForm.current;
    const panel = dialog.current;
    if (!form || !panel) return;
    setCityDraft(filters.gx_city);
    setAmenityDraft(filters.gx_amenity);
    setInitialVisitTimes({ gx_entry: filters.gx_entry, gx_exit: filters.gx_exit });
    for (const name of gymFilterFields) {
      if (name === "gx_city" || name === "gx_amenity" || name === "gx_entry" || name === "gx_exit") continue;
      const control = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement;
      control.value = filters[name];
    }
    panel.showModal();
    (form.elements.namedItem("gx_city") as HTMLInputElement).focus();
  }

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, name) => params.set(name, String(value)));
    setFilters(readFilters(params));
    dialog.current?.close();
  }

  return (
    <div className="finder">
      <form id="home-gym-search" action={gyms} method="get" role="search" aria-label="جست‌وجوی باشگاه" className="search-bar home-search-bar glass-surface">
        <div className="home-search-field">
          <Search className="search-icon" size={21} aria-hidden="true" />
          <input type="search" name="gx_q" aria-label="نام باشگاه، محله یا رشته" placeholder="نام باشگاه، محله یا رشته" maxLength={120} autoComplete="off" enterKeyHint="search" />
        </div>
        {activeFields.map((name) => <input key={name} type="hidden" name={name} value={filters[name]} />)}
        <button className="search-submit" type="submit" name="gx_view" value="grid">پیدا کردن باشگاه</button>
      </form>
      <div className="home-search-actions">
        <button className="home-search-action" type="button" aria-haspopup="dialog" aria-controls="home-search-filters"
          aria-label={selectedCount ? `فیلترها، ${filterCount} فعال` : undefined} onClick={openFilters}>
          <SlidersHorizontal size={17} aria-hidden="true" />
          فیلترها
          {selectedCount > 0 && <span aria-hidden="true">{filterCount}</span>}
        </button>
        <button className="home-search-action home-map-action" form="home-gym-search" formAction={`${gyms}#gym-map`}
          type="submit" name="gx_view" value="map">
          <MapPin size={17} aria-hidden="true" />
          دیدن روی نقشه
        </button>
      </div>
      <dialog id="home-search-filters" className="filter-dialog gym-filter-dialog glass-surface" ref={dialog} aria-labelledby="filter-title"
        onClose={(event) => {
          if (!event.currentTarget.open) setInitialVisitTimes(null);
        }} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="dialog-inner">
          <div className="dialog-heading">
            <h2 id="filter-title">فیلترهای پیشرفته</h2>
            <button type="button" className="icon-button" aria-label="بستن" onClick={() => dialog.current?.close()}><X size={21} /></button>
          </div>
          <form ref={filterForm} onSubmit={applyFilters}>
            <GymFilterFields city={cityDraft} onCityChange={setCityDraft}
              amenities={amenityDraft} onAmenitiesChange={setAmenityDraft} initialVisitTimes={initialVisitTimes} />
            <div className="dialog-actions">
              <button className="primary-link" type="submit">اعمال فیلترها</button>
              <button className="plain-button" type="button" onClick={() => {
                setFilters(defaults);
                dialog.current?.close();
              }}>پاک کردن فیلترها</button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}


