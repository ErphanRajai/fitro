"use client";

import { ArrowLeft, Dumbbell, MapPin, Search } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { liveGyms } from "../site";
import { defaults, filterGyms, loadGyms, parseBounds, readFilters, type Bounds, type Filters, type Gym } from "./directory-data";
import { DirectorySearch } from "./directory-search";
import { GymMap } from "./gym-map";
import { tehranVenues, type PublicVenue } from "./tehran-venues";
import { VenueDetails } from "./venue-details";

export function GymDirectory() {
  const [filters, setFilters] = useState(defaults);
  const [gyms, setGyms] = useState<Gym[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, retry] = useState(0);
  const [selection, setSelection] = useState<string>();
  const results = useMemo(() => filterGyms(gyms, filters), [gyms, filters]);
  const publicResults = useMemo(() => filterGyms(tehranVenues, filters) as PublicVenue[], [filters]);
  const bounds = useMemo(() => parseBounds(filters.gx_box), [filters.gx_box]);
  const publicSelection = publicResults.find((venue) => venue.id === selection);
  const selected = publicSelection ?? results.find((gym) => gym.id === selection);
  const hasFilters = (Object.keys(defaults) as (keyof Filters)[]).some((key) =>
    key !== "gx_entry" && key !== "gx_exit" && filters[key] !== defaults[key]);
  const hasVisitTimes = Boolean(filters.gx_entry || filters.gx_exit);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.hash && url.searchParams.get("gx_view") === "map") {
      document.getElementById("gym-map")?.scrollIntoView();
    }
  }, []);

  useEffect(() => {
    function syncLocation() {
      setFilters(readFilters(new URLSearchParams(window.location.search)));
      setSelection(undefined);
    }
    syncLocation();
    window.addEventListener("popstate", syncLocation);
    return () => window.removeEventListener("popstate", syncLocation);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => {
      controller.abort();
      setStatus("error");
    }, 15000);
    void loadGyms(controller.signal).then((data) => {
      if (controller.signal.aborted) return;
      setGyms(data);
      setStatus("ready");
    }).catch(() => {
      if (!controller.signal.aborted) setStatus("error");
    }).finally(() => window.clearTimeout(timeout));
    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [attempt]);

  function updateFilters(next: Filters) {
    const url = new URL(window.location.href);
    for (const key of Object.keys(defaults) as (keyof Filters)[]) {
      if (next[key] === defaults[key]) url.searchParams.delete(key);
      else url.searchParams.set(key, next[key]);
    }
    url.searchParams.delete("gx_page");
    if (url.href !== window.location.href) window.history.pushState(null, "", url);
    setFilters(next);
    setSelection(undefined);
  }

  const selectGym = useCallback((id: string) => setSelection(id), []);

  function searchArea([west, south, east, north]: Bounds) {
    updateFilters({ ...filters, gx_box: [south, west, north, east].map((value) => value.toFixed(6)).join(",") });
  }

  return (
    <>
      <section className="hero directory-hero" aria-labelledby="directory-title">
        <img className="scene-photo" src="/images/gyms-hero-900.webp"
          srcSet="/images/gyms-hero-420.webp 420w, /images/gyms-hero-640.webp 640w, /images/gyms-hero-900.webp 900w, /images/gyms-hero-1254.webp 1254w"
          sizes="100vw" alt="" fetchPriority="high" />
        <div className="frame directory-hero-inner">
          <h1 id="directory-title">نزدیک خانه، محل کار،<br /><em>هرجا که می‌خوای.</em></h1>
          <p>با یک عضویت، به باشگاه‌های مختلف دسترسی داشته باش.</p>
          <DirectorySearch filters={filters} onChange={updateFilters} />
        </div>
      </section>

      <div className="frame directory-layout">
        <section className="directory-results" aria-labelledby="directory-results-heading">
          <div className="directory-section-heading">
            <h2 id="directory-results-heading">باشگاه‌های فیت‌رو</h2>
            {status === "ready" && <span className="directory-result-count" aria-live="polite">
              {results.length.toLocaleString("fa-IR")} باشگاه
            </span>}
          </div>
          {bounds && <button type="button" className="text-link" onClick={() => updateFilters({ ...filters, gx_box: "" })}>
            پاک کردن محدودهٔ نقشه
          </button>}
          {hasVisitTimes && <div className="directory-notice directory-visit-preference" role="status">
            <h3>زمان دلخواه تمرین</h3>
            {filters.gx_entry && <p>ورود <bdi>{filters.gx_entry}</bdi></p>}
            {filters.gx_exit && <p>خروج <bdi>{filters.gx_exit}</bdi></p>}
            <p>ساعت مراجعه رو با باشگاه تأیید کن.</p>
          </div>}

          {status === "loading" && <div className="directory-notice" role="status">در حال بارگذاری باشگاه‌ها…</div>}
          {status === "error" && (
            <div className="directory-notice" role="status">
              <h3>فهرست باشگاه‌ها بارگذاری نشد.</h3>
              <button type="button" className="text-link" onClick={() => {
                setStatus("loading");
                retry((value) => value + 1);
              }}>تلاش دوباره</button>
              <a className="text-link" href={liveGyms}>دیدن فهرست در سایت فیت‌رو <ArrowLeft size={15} aria-hidden="true" /></a>
            </div>
          )}
          {status === "ready" && !results.length && (
            <div className="directory-notice">
              <Search size={24} aria-hidden="true" />
              <h3>{hasFilters ? "باشگاهی با این فیلترها پیدا نشد." : "فعلاً باشگاهی برای نمایش نیست."}</h3>
              {hasFilters ? (
                <button type="button" className="text-link" onClick={() => updateFilters(defaults)}>پاک کردن جست‌وجو و فیلترها</button>
              ) : <p>می‌تونی محدودهٔ تهران رو روی نقشه بررسی کنی.</p>}
            </div>
          )}

          {results.length > 0 && <ul className="directory-result-list" role="list">
            {results.map((gym) => (
              <li className="directory-result" key={gym.id} data-selected={selected?.id === gym.id}>
                <div className="directory-result-name"><Dumbbell size={20} aria-hidden="true" /><h3>{gym.title}</h3></div>
                {(gym.city || gym.neighborhood || gym.address) && <p><MapPin size={15} aria-hidden="true" />
                  {[gym.city, gym.neighborhood, gym.address].filter(Boolean).join("، ")}
                </p>}
                {gym.points !== null && <p>{gym.points.toLocaleString("fa-IR")} امتیاز ورود</p>}
                <div className="directory-result-actions">
                  {gym.href && <a className="text-link" href={gym.href}>جزئیات باشگاه <ArrowLeft size={15} aria-hidden="true" /></a>}
                  {gym.coordinates && <button className="text-link" type="button" aria-pressed={selected?.id === gym.id}
                    onClick={() => selectGym(gym.id)}>روی نقشه</button>}
                </div>
              </li>
            ))}
          </ul>}
        </section>

        <section id="gym-map" className="directory-map-panel" aria-labelledby="directory-map-heading">
          <div className="directory-section-heading">
            <h2 id="directory-map-heading">نقشهٔ باشگاه‌ها</h2>
            <span className="directory-result-count"><MapPin size={16} aria-hidden="true" />تهران</span>
          </div>
          <GymMap gyms={results} publicVenues={publicResults} bounds={bounds} selected={selected} onSelect={selectGym} onSearchArea={searchArea} />
          {publicResults.length > 0 && <p className="directory-public-note">نشان‌های ورزشی از منابع عمومی هستند. عضویت این مکان‌ها در فیت‌رو تأیید نشده است.</p>}
          {publicSelection ? <VenueDetails venue={publicSelection} /> : selected && <div className="directory-map-selection" aria-live="polite">
            <strong>{selected.title}</strong>
            {selected.href && <a className="text-link" href={selected.href}>جزئیات باشگاه <ArrowLeft size={15} aria-hidden="true" /></a>}
          </div>}
        </section>
      </div>
    </>
  );
}
