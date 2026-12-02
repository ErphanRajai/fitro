"use client";

import { ArrowLeft, ChevronDown, LocateFixed, Map, MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { liveCoaches } from "../site";
import { sports } from "../gyms/directory-data";
import { Combobox } from "../combobox";
import { CoachMapPicker } from "./coach-map-picker";
import { coachFilters, coachRadius, fetchCoaches, radii, type CoachFilters, type CoachPage, type Location } from "./coach-data";

const initialFilters: CoachFilters = { city: "", district: "", sport: "", at: "", only: false };
const radiusLabel = (radius: number) => `${radius.toLocaleString("fa-IR")} کیلومتر`;
const cityOptions = [
  "تهران", "مشهد", "اصفهان", "کرج", "شیراز", "تبریز", "قم", "اهواز", "کرمانشاه",
  "ارومیه", "رشت", "زاهدان", "همدان", "کرمان", "یزد", "اردبیل", "بندرعباس",
  "اراک", "قزوین", "سنندج",
];
const sportOptions = Object.values(sports);
type Query = { filters: CoachFilters; radius: number; location: Location | null; cursors: number[] };

export function CoachDirectory() {
  const [filters, setFilters] = useState(initialFilters);
  const [radius, setRadius] = useState(10);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [placeDraft, setPlaceDraft] = useState({ city: "", district: "" });
  const [location, setLocation] = useState<Location | null>(null);
  const [locationStatus, setLocationStatus] = useState("");
  const [locating, setLocating] = useState(false);
  const [query, setQuery] = useState<Query | null>(null);
  const [result, setResult] = useState<CoachPage | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [point, setPoint] = useState<[number, number] | null>(null);
  const [pickerRadius, setPickerRadius] = useState(10);
  const dialog = useRef<HTMLDialogElement>(null);
  const placeDialog = useRef<HTMLDialogElement>(null);
  const geoRequest = useRef(0);
  const selectPoint = useCallback((coordinates: [number, number]) => setPoint(coordinates), []);
  const placeLabel = [filters.city, filters.district].filter(Boolean).join("، ");

  useEffect(() => {
    function sync() {
      const params = new URLSearchParams(window.location.search);
      const next = coachFilters(params);
      const kilometers = coachRadius(params.get("radius"));
      geoRequest.current++;
      setLocating(false);
      setLocationStatus("");
      setLocation(null);
      setFilters(next);
      setRadius(kilometers);
      setQuery({ filters: next, radius: kilometers, location: null, cursors: [0] });
      setStatus("loading");
    }
    sync();
    window.addEventListener("popstate", sync);
    return () => {
      geoRequest.current++;
      window.removeEventListener("popstate", sync);
    };
  }, []);

  useEffect(() => {
    if (!query) return;
    const controller = new AbortController();
    const page = query.cursors.length;
    void fetchCoaches(query.filters, query.radius, query.location, page, query.cursors[page - 1], controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return;
        setResult(data);
        setStatus("ready");
      }).catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });
    return () => controller.abort();
  }, [query]);

  function search(nextLocation = location, kilometers = radius) {
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(filters)) {
      const normalized = typeof value === "boolean" ? (value ? "1" : "") : value.trim();
      if (normalized) url.searchParams.set(key, normalized);
      else url.searchParams.delete(key);
    }
    if (kilometers !== 10) url.searchParams.set("radius", String(kilometers));
    else url.searchParams.delete("radius");
    if (url.href !== window.location.href) window.history.pushState(null, "", url);
    setResult(null);
    setStatus("loading");
    setQuery({ filters, radius: kilometers, location: nextLocation, cursors: [0] });
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    search();
  }

  function requestLocation() {
    if (!navigator.geolocation) {
      setLocationStatus("موقعیت در این مرورگر در دسترس نیست. از نقشه یا فیلتر محله استفاده کن.");
      return;
    }
    const request = ++geoRequest.current;
    setLocating(true);
    setLocationStatus("اجازهٔ دریافت موقعیت رو در مرورگر بررسی کن.");
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      if (request !== geoRequest.current) return;
      setLocating(false);
      if (!Number.isFinite(coords.accuracy) || coords.accuracy > 1000) {
        setLocationStatus("دقت موقعیت کافی نیست. می‌تونی نقطه رو روی نقشه انتخاب کنی.");
        return;
      }
      const next: Location = { coordinates: [coords.longitude, coords.latitude], accuracy: coords.accuracy };
      setLocation(next);
      setLocationStatus("موقعیت دستگاه برای این جست‌وجو انتخاب شد.");
      search(next);
    }, () => {
      if (request !== geoRequest.current) return;
      setLocating(false);
      setLocationStatus("موقعیت دستگاه دریافت نشد. می‌تونی نقطه رو روی نقشه انتخاب کنی.");
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
  }

  function openPlace() {
    setPlaceDraft({ city: filters.city, district: filters.district });
    placeDialog.current?.showModal();
    placeDialog.current?.querySelector<HTMLInputElement>('input[name="city"]')?.focus();
  }

  function applyPlace(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFilters((previous) => ({ ...previous, city: placeDraft.city.trim(), district: placeDraft.district.trim() }));
    placeDialog.current?.close();
  }

  function openPicker() {
    setPoint(location?.coordinates ?? null);
    setPickerRadius(radius);
    dialog.current?.showModal();
    setPickerOpen(true);
  }

  function confirmPoint() {
    if (!point) return;
    geoRequest.current++;
    setLocating(false);
    const next = { coordinates: point };
    setLocation(next);
    setRadius(pickerRadius);
    setLocationStatus("نقطهٔ انتخابی روی نقشه برای این جست‌وجو استفاده می‌شه.");
    dialog.current?.close();
    search(next, pickerRadius);
  }

  function navigate(cursors: number[]) {
    if (!query) return;
    setStatus("loading");
    setQuery({ ...query, cursors });
  }

  return (
    <>
      <section className="coach-hero" aria-labelledby="coach-title">
        <img className="scene-photo" src="/images/coaches-hero-1200.webp"
          srcSet="/images/coaches-hero-480.webp 480w, /images/coaches-hero-768.webp 768w, /images/coaches-hero-1200.webp 1200w, /images/coaches-hero-1672.webp 1672w"
          sizes="100vw" alt="" fetchPriority="high" />
        <div className="frame coach-hero-inner">
          <h1 id="coach-title">مربی مناسب،<br /><em>در باشگاه نزدیک.</em></h1>
          <p>مربی‌ها رو بر اساس رشته، محل تمرین و زمان مراجعه پیدا کن.</p>
        </div>
      </section>

      <div className="frame coach-body">
        <form action="/coaches" method="get" role="search" aria-label="جست‌وجوی مربی" className="coach-search glass-surface" onSubmit={submit}>
          <div className="coach-fields">
            <Combobox label="رشته یا تخصص" name="sport" placeholder="مثلاً بدنسازی" value={filters.sport}
              options={sportOptions} onChange={(sport) => setFilters((previous) => ({ ...previous, sport }))} />
            <div className="coach-field">
              <span id="coach-place-label">شهر یا محله</span>
              <button className="coach-input coach-place-trigger" type="button" aria-labelledby="coach-place-label coach-place-value"
                aria-haspopup="dialog" aria-controls="coach-place-dialog" onClick={openPlace}>
                <MapPin size={18} aria-hidden="true" />
                <span id="coach-place-value" data-placeholder={!placeLabel}>{placeLabel || "مثلاً تهران یا ونک"}</span>
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <input type="hidden" name="city" value={filters.city} />
              <input type="hidden" name="district" value={filters.district} />
            </div>
            <button type="submit" className="search-submit coach-submit"><Search size={18} aria-hidden="true" /> پیدا کردن مربی</button>
          </div>
          <div className="coach-actions">
            <button className="coach-filter-trigger" type="button" aria-expanded={filtersOpen} aria-controls="coach-advanced-filters"
              onClick={() => setFiltersOpen((open) => !open)}>
              <SlidersHorizontal size={17} aria-hidden="true" /> فیلترها <ChevronDown size={15} aria-hidden="true" />
            </button>
            <div className="coach-location-control">
              <button type="button" disabled={locating} aria-describedby="coach-location-usage" onClick={requestLocation}>
                <LocateFixed size={18} aria-hidden="true" /> موقعیت من
              </button>
              <button type="button" className="coach-map-open" aria-label="انتخاب موقعیت روی نقشه"
                aria-haspopup="dialog" aria-controls="coach-map-dialog" onClick={openPicker}>
                <Map size={19} aria-hidden="true" />
              </button>
            </div>
            {location && <button type="button" className="text-link" onClick={() => {
              geoRequest.current++;
              setLocating(false);
              setLocation(null);
              setLocationStatus("موقعیت پاک شد.");
              search(null);
            }}>پاک‌کردن موقعیت</button>}
          </div>
          <p className="coach-location-note" id="coach-location-usage">موقعیت فقط برای همین جست‌وجو استفاده می‌شه.</p>
          <div className="coach-advanced" id="coach-advanced-filters" hidden={!filtersOpen}>
            <label className="coach-field">زمان مراجعه به وقت تهران
              <span className="coach-input"><input name="at" type="datetime-local" value={filters.at}
                onChange={(event) => setFilters((previous) => ({ ...previous, at: event.target.value }))} /></span>
            </label>
            <label className="coach-field">شعاع موقعیت
              <span className="coach-input">
                <select name="radius" value={radius} onChange={(event) => setRadius(Number(event.target.value))}>
                  {radii.map((value) => <option value={value} key={value}>{radiusLabel(value)}</option>)}
                </select>
              </span>
            </label>
            <label className="coach-checkbox">
              <input name="only" type="checkbox" value="1" checked={filters.only}
                onChange={(event) => setFilters((previous) => ({ ...previous, only: event.target.checked }))} />
              فقط گزینه‌های قابل استفاده
            </label>
            <p className="coach-location-note">شعاع، فاصلهٔ مستقیم تا باشگاهه.</p>
          </div>
          <span className="coach-location-status" role="status">{locationStatus}</span>
        </form>

        <section className="coach-results" aria-labelledby="coach-results-title">
          <div className="section-heading">
            <h2 id="coach-results-title">مربیان فیت‌رو</h2>
            {status === "ready" && result && <span className="coach-count">{result.coaches.length.toLocaleString("fa-IR")} مربی در این صفحه</span>}
          </div>
          {status === "loading" && <div className="coach-notice" role="status">در حال بررسی محل فعالیت و سانس‌ها…</div>}
          {status === "error" && <div className="coach-notice" role="status">
            <p>فهرست مربیان بارگذاری نشد.</p>
            <button className="text-link" type="button" onClick={() => query && navigate(query.cursors)}>تلاش دوباره</button>
            <a href={liveCoaches} className="text-link">فهرست مربیان در سایت فیت‌رو <ArrowLeft size={16} aria-hidden="true" /></a>
          </div>}
          {status === "ready" && result?.savedPreview && <div className="coach-notice" role="status">
            <p>در آخرین خروجی ذخیره‌شدهٔ فیت‌رو، مربی‌ای برای نمایش نبود.</p>
            <a href={liveCoaches} className="text-link">دیدن فهرست زندهٔ مربیان <ArrowLeft size={16} aria-hidden="true" /></a>
          </div>}
          {status === "ready" && !result?.savedPreview && !result?.coaches.length && <div className="coach-notice" role="status">
            <p>مربی با همکاری و ساعت مناسب پیدا نشد.</p>
            <p>محله، رشته یا زمان مراجعه رو تغییر بده و دوباره جست‌وجو کن.</p>
          </div>}
          {status === "ready" && query?.location && result && !result.savedPreview && !result.located &&
            <p className="coach-location-note" role="status">فیت‌رو این جست‌وجو رو بدون موقعیت پردازش کرد.</p>}
          {status === "ready" && result && result.coaches.length > 0 &&
            <ul className="coach-results-list" role="list">
              {result.coaches.map((coach, index) => (
                <li className="coach-notice" key={`${coach.name}-${index}`}>
                  <h3>{coach.name}</h3>
                  {coach.description && <p>{coach.description}</p>}
                  {coach.venue && <p>{coach.venue}</p>}
                  {coach.distance && <p>{coach.distance}</p>}
                  {coach.admission && <p>{coach.admission}</p>}
                  {coach.href && <a className="text-link" href={coach.href}>دیدن جزئیات <ArrowLeft size={16} aria-hidden="true" /></a>}
                </li>
              ))}
            </ul>}
          {status === "ready" && query && (query.cursors.length > 1 || result?.next != null) &&
            <nav className="coach-pagination" aria-label="صفحه‌های مربیان">
              {query.cursors.length > 1 && <button className="text-link" type="button"
                onClick={() => navigate(query.cursors.slice(0, -1))}>صفحه قبل</button>}
              {result?.next != null && <button className="text-link" type="button"
                onClick={() => navigate([...query.cursors, result.next!])}>صفحه بعد</button>}
            </nav>}
        </section>
      </div>

      <dialog className="filter-dialog coach-place-dialog glass-surface" ref={placeDialog} id="coach-place-dialog" aria-labelledby="coach-place-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) placeDialog.current?.close();
        }}>
        <div className="dialog-inner">
          <div className="dialog-heading">
            <h2 id="coach-place-title">شهر یا محله</h2>
            <button type="button" className="icon-button" aria-label="بستن" onClick={() => placeDialog.current?.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <form onSubmit={applyPlace}>
            <Combobox label="شهر" name="city" placeholder="مثلاً تهران" value={placeDraft.city}
              options={cityOptions} onChange={(city) => setPlaceDraft((previous) => ({ ...previous, city }))} />
            <label className="coach-field">محله
              <span className="coach-input"><input name="district" value={placeDraft.district} maxLength={100}
                placeholder="مثلاً ونک" onChange={(event) => setPlaceDraft((previous) => ({ ...previous, district: event.target.value }))} /></span>
            </label>
            <button type="submit" className="primary-link">تأیید شهر و محله</button>
          </form>
        </div>
      </dialog>

      <dialog className="coach-map-dialog glass-surface" ref={dialog} id="coach-map-dialog" aria-labelledby="coach-map-title"
        onClose={() => setPickerOpen(false)} onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="coach-map-content">
          <div className="coach-map-heading">
            <h2 id="coach-map-title">انتخاب موقعیت روی نقشه</h2>
            <button type="button" className="icon-button" aria-label="بستن نقشه" onClick={() => dialog.current?.close()}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <p>روی نقشه بزن تا نقطهٔ جست‌وجو رو مشخص کنی.</p>
          {pickerOpen && <CoachMapPicker point={point} radius={pickerRadius} onPick={selectPoint} />}
          <div className="coach-map-footer">
            <label className="coach-map-radius">شعاع موقعیت
              <span><select value={pickerRadius} onChange={(event) => setPickerRadius(Number(event.target.value))}>
                {radii.map((value) => <option value={value} key={value}>{radiusLabel(value)}</option>)}
              </select><ChevronDown size={15} aria-hidden="true" /></span>
            </label>
            <button type="button" className="primary-link" disabled={!point} onClick={confirmPoint}>
              <MapPin size={17} aria-hidden="true" /> تأیید موقعیت
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
