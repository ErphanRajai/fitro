"use client";

import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { gyms } from "./site";

const genderOptions = [
  { value: "", label: "همه" },
  { value: "women", label: "پذیرش بانوان" },
  { value: "men", label: "پذیرش آقایان" },
  { value: "mixed", label: "پذیرش هر دو گروه" },
];

const emptyFilters = { gx_city: "", gx_amenity: "", gx_gender: "" };
const fields = ["gx_city", "gx_amenity", "gx_gender"] as const;

export function GymSearch() {
  const [filters, setFilters] = useState(emptyFilters);
  const dialog = useRef<HTMLDialogElement>(null);
  const filterForm = useRef<HTMLFormElement>(null);
  const selectedCount = fields.filter((name) => filters[name]).length;
  const filterCount = selectedCount.toLocaleString("fa-IR");

  function openFilters() {
    const form = filterForm.current;
    const panel = dialog.current;
    if (!form || !panel) return;
    for (const name of fields) {
      const control = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement;
      control.value = filters[name];
    }
    panel.showModal();
    (form.elements.namedItem("gx_city") as HTMLInputElement).focus();
  }

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setFilters({
      gx_city: String(data.get("gx_city") ?? "").trim(),
      gx_amenity: String(data.get("gx_amenity") ?? "").trim(),
      gx_gender: String(data.get("gx_gender") ?? ""),
    });
    dialog.current?.close();
  }

  return (
    <div className="finder">
      <form id="home-gym-search" action={gyms} method="get" role="search" aria-label="جست‌وجوی باشگاه" className="search-bar home-search-bar glass-surface">
        <div className="home-search-field">
          <Search className="search-icon" size={21} aria-hidden="true" />
          <input type="search" name="gx_q" aria-label="نام باشگاه، محله یا رشته" placeholder="نام باشگاه، محله یا رشته" maxLength={120} autoComplete="off" enterKeyHint="search" />
        </div>
        {fields.map((name) => filters[name] && <input key={name} type="hidden" name={name} value={filters[name]} />)}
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
      <dialog id="home-search-filters" className="filter-dialog glass-surface" ref={dialog} aria-labelledby="filter-title" onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="dialog-inner">
          <div className="dialog-heading">
            <h2 id="filter-title">فیلترهای جست‌وجو</h2>
            <button type="button" className="icon-button" aria-label="بستن" onClick={() => dialog.current?.close()}><X size={21} /></button>
          </div>
          <form ref={filterForm} onSubmit={applyFilters}>
            <label>شهر<input name="gx_city" maxLength={100} placeholder="مثلاً تهران" /></label>
            <label>امکانات<input name="gx_amenity" maxLength={100} placeholder="مثلاً استخر یا پارکینگ" /></label>
            <label>پذیرش ورزشکار<select name="gx_gender" defaultValue="">
              {genderOptions.map(({ value, label }) => <option value={value} key={value}>{label}</option>)}
            </select></label>
            <p>نتایج پذیرش بانوان و آقایان می‌تونه شامل باشگاه‌های مختلط هم باشه. سانس‌ها رو در صفحهٔ باشگاه ببین.</p>
            <div className="dialog-actions">
              <button className="primary-link" type="submit">اعمال فیلترها</button>
              <button className="plain-button" type="button" onClick={() => {
                setFilters(emptyFilters);
                dialog.current?.close();
              }}>پاک کردن فیلترها</button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}


